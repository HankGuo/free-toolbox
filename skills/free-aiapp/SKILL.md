---
name: free-aiapp
description: 零成本跑通 AI 应用原型。当开发者想给产品加 AI 功能(问答/摘要/翻译)、不想先花钱买 API 才发现不可行时使用。直接生成 Cloudflare Worker 代理完整代码和 Langfuse 观测接入代码。需海外网络环境。
---

# 零成本跑通 AI 应用原型

**网络要求**:需海外网络环境(整包都需要,没有代理不要用)
**适合谁**:想给产品加 AI 功能的开发者
**解决什么**:不想先花钱买 API 才发现不可行
**不适合谁**:没有海外网络环境的人(整包都连不上);要直接上生产大流量的(免费额度是用来验证原型的)
**预计用时**:30~60 分钟

## 工具(2026-09-13 核验)

全部无需信用卡。

| 工具 | 免费额度(核验值) | 注册 | 国内可达性 |
|---|---|---|---|
| OpenRouter | 约 19 个 :free 模型;20 次/分钟、50 次/天(充值 $10 → 1000 次/天);DeepSeek 免费版已下架,阵容轮换 | Google/GitHub/邮箱 | 主站直连;api 子域未能实测 |
| Cloudflare Workers | 10 万请求/天;KV/D1/R2 免费额度 | 邮箱 | 控制台直连;*.workers.dev 被墙 |
| Langfuse | 5 万 units/月;30 天保留;2 用户 | Google/GitHub | 直连 |

## 工作流程

1. **渐进式收集信息**:① 想做什么功能(问答/摘要/翻译) ② 技术栈。规则:一次最多问用户 2 个,给默认值,允许说"跳过",不要一次性甩问卷。
2. **执行步骤**:
   1. OpenRouter 登录 → 建 Key → 挑一个 :free 模型(阵容轮换,以页面为准)。验收:调用一次成功。
   2. Cloudflare Workers 部署代理(你直接写 Worker 代码,Key 放环境变量)。验收:curl 通。**workers.dev 被墙,面向国内用户要绑自有域名**。
   3. Langfuse 接入观测(你直接写接入代码)。验收:Traces 有记录。
3. **直接产出成品**:
   - `worker.js`:Worker 完整代码。规范:fetch 监听,把请求转发到 OpenRouter 的 chat completions 接口,Authorization 从环境变量(OPENROUTER_API_KEY)读取、绝不写死在代码里,处理 CORS 头,含 curl 自测命令注释。
   - Langfuse 接入代码:在 Worker 内上报 trace/generation(名称、模型、输入、输出),Key 同样走环境变量,附 Langfuse 后台查看路径说明。
   这是与普通推荐的核心区别:直接生成可部署的代码文件到当前工作目录,而不是只甩链接。
4. **收尾验收清单**:① curl 打 Worker 地址能拿到模型回复 ② Langfuse 后台 Traces 有记录 ③ 用户知道免费额度上限(50 次/天)和 workers.dev 被墙、要面向国内用户必须绑自有域名。后台入口:openrouter.com、dash.cloudflare.com、langfuse.com。

## 铁律

- 工具的免费额度/注册要求/可达性只能使用上方「工具」小节内嵌的核验值,不得编造或夸大。
- 免费条款随时会变,引导用户时提醒以官网当时页面为准(OpenRouter 的 :free 模型阵容轮换,尤其要以页面为准)。
- 需要外部网站的环节,主动说明:要不要注册、要不要信用卡、要不要手机验证(本场景三个工具都无需手机验证)。
