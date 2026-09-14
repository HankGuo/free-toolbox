/**
 * worker-example.js — Cloudflare Worker:OpenRouter 代理 + Langfuse 观测
 *
 * 部署:
 *   1. npm i -g wrangler && wrangler login
 *   2. wrangler init 后把本文件内容粘进 src/index.js
 *   3. 配置密钥(绝不写死在代码里):
 *      wrangler secret put OPENROUTER_API_KEY
 *      wrangler secret put LANGFUSE_PUBLIC_KEY   # 可选,不配则跳过观测上报
 *      wrangler secret put LANGFUSE_SECRET_KEY   # 可选
 *      LANGFUSE_HOST 可在 wrangler.toml 的 [vars] 里配,默认 https://cloud.langfuse.com
 *   4. wrangler deploy
 *
 * curl 自测(部署后执行;注意 *.workers.dev 被墙,国内访问需绑自有域名):
 *   curl -X POST https://<你的-worker 域名>/ \
 *     -H "Content-Type: application/json" \
 *     -d '{"model":"meta-llama/llama-3.3-8b-instruct:free","messages":[{"role":"user","content":"用一句话介绍你自己"}]}'
 *
 * Langfuse 后台查看路径:
 *   langfuse.com 登录 → 选你的 Project → 左侧「Traces」→ 点名为 openrouter-chat 的 trace,
 *   里面能看到 generation(模型、输入、输出)。免费额度 5 万 units/月,30 天保留。
 */

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';
const DEFAULT_MODEL = 'meta-llama/llama-3.3-8b-instruct:free'; // :free 阵容轮换,以 openrouter.ai/models 页面为准

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
  };
}

function jsonResponse(data, status) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...corsHeaders() },
  });
}

export default {
  async fetch(request, env, ctx) {
    // CORS 预检
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }
    if (request.method !== 'POST') {
      return jsonResponse({ error: '只支持 POST' }, 405);
    }
    if (!env.OPENROUTER_API_KEY) {
      return jsonResponse({ error: '服务端未配置 OPENROUTER_API_KEY(wrangler secret put)' }, 500);
    }

    let body;
    try {
      body = await request.json();
    } catch (e) {
      return jsonResponse({ error: '请求体必须是 JSON' }, 400);
    }
    const model = body.model || DEFAULT_MODEL;

    let upstream, data;
    try {
      upstream = await fetch(OPENROUTER_URL, {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer ' + env.OPENROUTER_API_KEY,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://example.com', // 换成你的站点,OpenRouter 排行榜用
          'X-Title': 'free-aiapp demo',
        },
        body: JSON.stringify({ ...body, model }),
      });
      data = await upstream.json();
    } catch (e) {
      return jsonResponse({ error: '调用 OpenRouter 失败:' + e.message }, 502);
    }

    // Langfuse 观测上报(配置了 Key 才上报;waitUntil 不阻塞返回)
    if (env.LANGFUSE_PUBLIC_KEY && env.LANGFUSE_SECRET_KEY) {
      ctx.waitUntil(reportToLangfuse(env, model, body.messages || [], data));
    }

    return jsonResponse(data, upstream.status);
  },
};

// 上报 trace + generation 到 Langfuse(公开 ingestion API,Basic Auth = public:secret)
async function reportToLangfuse(env, model, input, output) {
  const host = env.LANGFUSE_HOST || 'https://cloud.langfuse.com';
  const traceId = crypto.randomUUID();
  const generationId = crypto.randomUUID();
  const now = new Date().toISOString();
  const auth = btoa(env.LANGFUSE_PUBLIC_KEY + ':' + env.LANGFUSE_SECRET_KEY);
  try {
    await fetch(host + '/api/public/ingestion', {
      method: 'POST',
      headers: {
        'Authorization': 'Basic ' + auth,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        batch: [
          {
            id: crypto.randomUUID(),
            type: 'trace-create',
            timestamp: now,
            body: { id: traceId, name: 'openrouter-chat', input },
          },
          {
            id: crypto.randomUUID(),
            type: 'generation-create',
            timestamp: now,
            body: { id: generationId, traceId, name: 'chat-completion', model, input, output },
          },
        ],
      }),
    });
  } catch (e) {
    // 观测失败不影响主流程
    console.error('Langfuse 上报失败:', e.message);
  }
}
