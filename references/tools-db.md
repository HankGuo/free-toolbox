# 已核验工具数据库(核验日期 2026-09-13)

使用方法:引用任何工具的额度/注册要求/可达性时,只能使用本文件的数据,不要凭记忆编造。
可达性说明:「直连」= 2026-09-13 中美 DNS 对比实测未污染;「被墙」= 实测 DNS 污染;网络状况随时间地区波动。
所有列出的工具均无需信用卡,除非单独注明。

## 托管与上线

| 工具 | 免费额度(核验值) | 注册 | 国内可达性 |
|---|---|---|---|
| Cloudflare Pages | 不限站点/带宽/请求;500 次构建/月;100 项目;送 *.pages.dev + HTTPS | dash.cloudflare.com,邮箱或 Google | 直连(官网、控制台、pages.dev 均实测) |
| Neocities | 1GB 存储 / 200GB 月带宽;免费子域名 + SSL;注册表单在首页(neocities.org),/signup 是 404 | 邮箱,neocities.org | 直连 |
| Codeberg | 100 仓库(可申请提升);Codeberg Pages 静态托管 | 仅需邮箱 | 直连 |
| Render | 静态站免费;Web 服务免费但 15 分钟无流量休眠;免费带宽 5GB/月(已缩水) | GitHub/GitLab/Google/邮箱 | 直连(render.com、onrender.com) |
| surge.sh | 无限发布;自定义域名;基础 SSL | CLI 内邮箱注册 | 被墙 |
| Vercel | 100GB 流量/月;100 次部署/天;条款禁止商用 | GitHub/Google/邮箱 | 官网直连,*.vercel.app 被墙 |
| Netlify | 300 credits/月(约 15GB 带宽或 20 次生产部署) | GitHub/GitLab/邮箱 | 官网直连,*.netlify.app 被墙 |

## 表单与收集

| 工具 | 免费额度(核验值) | 注册 | 国内可达性 |
|---|---|---|---|
| Tally | 不限表单 + 不限提交;文件上传单文件 10MB;可导出 CSV | 邮箱/Google/Apple | 直连 |
| FormSubmit | 免费,HTML 表单直接 POST 到邮箱;首次使用需点一次激活邮件(实测:激活前提交的消息激活后补发;激活按邮箱+来源域名,换域名首次提交需再激活) | 免注册 | 直连(2026-09-13 全链路实测:提交→约 30 秒收激活邮件→点链接显示 Activated→再提交成功进箱) |
| Formspree | 50 提交/月(清单数据,未单独核验) | 邮箱 | 直连 |
| Web3Forms | 250 提交/月(清单数据,未单独核验) | 邮箱 | 直连 |

## 邮件与触达

| 工具 | 免费额度(核验值) | 注册 | 国内可达性 |
|---|---|---|---|
| Brevo | 300 封/天(约 9000/月);免费版发信需通过账户审核,邮件带品牌标识;注册入口 onboarding.brevo.com/account/register | 邮箱 + 手机短信验证 | 直连 |
| ImprovMX | 1 个域名、25 个别名、每天转发 500 封(注意:不是多域名) | 邮箱 | 直连 |
| Zoho Mail | 5 用户、5GB/用户;仅网页+App(无 IMAP/POP);需自带域名;免费档仅部分数据中心提供(官方脚注) | 邮箱/手机验证 | 直连(mail.zoho.com) |

## 监控与运维

| 工具 | 免费额度(核验值) | 注册 | 国内可达性 |
|---|---|---|---|
| UptimeRobot | 50 监控;5 分钟间隔;邮件/Slack 告警 | 仅需邮箱 | 直连 |
| Sentry | 5,000 errors/月;1 用户;30 天保留;另含 5GB 日志 | 邮箱/GitHub/Google | 直连 |
| Instatus | 免费 Starter 档:1 个公开状态页;订阅者上限 200 人(已收紧);定价已转向按 monitor 分档 | 仅需邮箱 | 直连(2026-09-14 实证:注册页 dashboard.instatus.com/register 存活) |

## 统计

| 工具 | 免费额度(核验值) | 注册 | 国内可达性 |
|---|---|---|---|
| Umami Cloud | 1 站点;10 万事件/月;6 个月保留 | 邮箱/GitHub/Google | 直连(cloud.umami.is 实测;面向国内访客的站点用它) |
| GoatCounter | 合理用量免费,中小商用允许 | 邮箱+密码 | 官网直连,但统计脚本域名 gc.zgo.at 被墙——国内访客的页面不要用 |

## 协作与办公

| 工具 | 免费额度(核验值) | 注册 | 国内可达性 |
|---|---|---|---|
| Trello | 卡片不限;10 看板/工作区;10 成员 | Atlassian 邮箱/Google/Apple | 直连 |
| Excalidraw | 完全免费;可多人实时协作;导出 PNG/SVG | 免注册 | 直连 |
| Wormhole | 最大 10GB;≤5GB 存 24 小时;>5GB 走 P2P;端到端加密 | 免注册 | 直连 |
| Jitsi Meet | 免费无硬性时长限制;建议 ≤35 人 | 参会免注册;主持人需 Google/GitHub/Facebook 登录 | 直连(质量看双方网络) |
| Calendly | 1 种会议类型;不限场次;自动换算访客时区 | Google/微软/邮箱 | 直连 |
| Nuclino | 50 个文档;2GB 总存储(已从 5GB 缩水) | 邮箱 | 直连 |
| GitBook | 个人免费:1 用户;基础站点数量/内容/流量不限;加成员即付费 | 邮箱/GitHub/Google | 直连 |
| HackMD | 笔记不限;团队 3 成员 + 3 邀请 | 邮箱/GitHub | 被墙 |

## 隐私与邮箱

| 工具 | 免费额度(核验值) | 注册 | 国内可达性 |
|---|---|---|---|
| SimpleLogin | 10 个邮箱别名;无限转发;可回复 | 仅需邮箱 | 直连 |
| 10minutemail | 临时邮箱,10 分钟有效,可续时 | 免注册 | 直连(2026-09-14 实证:首页存活;curl 会被 Cloudflare 反爬挑战拦截,浏览器正常) |
| Proton Pass | 密码无限;10 个别名;2FA 限 3 条 | 邮箱 | 被墙(proton.me) |

## 设计与媒体

| 工具 | 免费额度(核验值) | 注册 | 国内可达性 |
|---|---|---|---|
| Photopea | 在线 PS,全功能免费(广告支持),支持 PSD/AI/Figma 等 40+ 格式 | 免注册 | 直连 |
| Canva | 160 万+ 免费模板;470 万+ 素材;5GB 存储;AI 20 次/月 | 邮箱/Google/Facebook | 直连 |
| Figma | 免费层可协作设计 | 邮箱 | 直连(figma.com;桌面端/字体服务体验以实际为准) |
| Transcript LOL | 每天 2 次转写;单文件 ≤20 分钟;支持上传/链接/YouTube 等 | 邮箱 | 直连 |

## 演示与隧道

| 工具 | 免费额度(核验值) | 注册 | 国内可达性 |
|---|---|---|---|
| localhost.run | 永久免费;ssh -R 80:localhost:端口 localhost.run | 免注册 | 直连(DNS 未污染;但走 SSH 22 端口,代理/防火墙拦 22 时连接失败,失败换 Pinggy) |
| Pinggy | 60 分钟/次;不限流量;ssh -p 443 -R0:localhost:端口 qr@free.pinggy.io(提示密码直接回车) | 免注册 | 直连(走 443 端口,2026-09-13 全链路实测通过,60 分钟时限属实) |

## AI 与开发(海外网络)

| 工具 | 免费额度(核验值) | 注册 | 国内可达性 |
|---|---|---|---|
| OpenRouter | 约 19 个 :free 模型;20 次/分钟、50 次/天(充值 $10 → 1000 次/天);DeepSeek 免费版已下架,阵容轮换 | Google/GitHub/邮箱 | 主站直连;api 子域未能实测 |
| Cloudflare Workers | 10 万请求/天;KV/D1/R2 免费额度 | 邮箱 | 控制台直连;*.workers.dev 被墙 |
| Langfuse | 5 万 units/月;30 天保留;2 用户 | Google/GitHub | 直连 |
| GitHub | 公开/私有仓库不限;Pages 1GB/100GB 月 | 仅需邮箱 | 主站间歇性污染,时好时坏 |

## 计时与发票

| 工具 | 免费额度(核验值) | 注册 | 国内可达性 |
|---|---|---|---|
| Clockify | 用户/项目不限;报告仅最近 1 个月、仅 PDF 导出 | 邮箱/Google/Apple | 直连 |
| Zeitio | 1 用户;3 活跃项目;3 客户;每月 3 张发票;数据仅留 90 天 | 邮箱 | 直连 |

## 注册入口与关键功能实证(2026-09-14)

方法:FetchURL/curl 实抓各服务注册页、定价页与官方文档,一切以下列页面白纸黑字为准,不凭记忆。

总评:22 个服务,21 个注册入口实测存活;免费档均取得官方页面(或官方文档)证据;Cloudflare 注册页(dash.cloudflare.com/sign-up)对抓取工具返回 403 反爬挑战、内容未取证,但 Pages 免费档有官方文档为证。注册后的完整使用流程需用户本人账号,未实测。

| 服务 | 注册入口实测 URL | 免费档证据原文摘要 | 关键功能实证 |
|---|---|---|---|
| UptimeRobot | uptimerobot.com/signUp(200) | "Free $0/month…50 monitors" | 免费档含 HTTP/port/ping 监控+基础状态页 |
| Sentry | sentry.io/signup(存活) | "Create your free account" | DSN 接入:docs.sentry.io/platforms/javascript/ 含 `Sentry.init({dsn})` |
| Instatus | dashboard.instatus.com/register(200) | Starter 档 "Sign up free" | Starter 免费档含公开状态页 |
| Calendly | calendly.com/signup(200) | "Free — Always free" | 免费档含 1 事件类型+预约页 |
| Trello | trello.com/signup(202,走 Atlassian ID) | "Free $0, up to 10 collaborators" | — |
| Brevo | onboarding.brevo.com/account/register(200) | "300 emails per day"、"Free forever"(页面源码) | "Free SMTP server";developers.brevo.com API 文档存活 |
| Tally | tally.so(200) | "unlimited forms and submissions, completely free" | 表单创建即产品本体 |
| Neocities | neocities.org 首页内嵌表单(200;/signup 为 404) | Free: Storage 1 GB / Bandwidth 200 GB | — |
| SimpleLogin | app.simplelogin.io/auth/register(200) | Free Plan "10 aliases" | 别名转发/可回复官网详述 |
| Transcript LOL | transcript.lol(存活) | "2 Transcripts Daily…free every day" | — |
| ImprovMX | improvmx.com(存活) | "Free $0 — 1 domain, 25 aliases, 500/day" | 转发+API access 免费档内含 |
| Zoho Mail | 定价页含 "Sign Up Now" | "Forever Free Plan…up to 5 users" | 仅网页+App(无 IMAP/POP) |
| Nuclino | nuclino.com/pricing → GET STARTED | "Free — Up to 50 items, 2GB" | — |
| GitBook | gitbook.com/pricing(200,源码取证) | "free plan for individuals" | — |
| OpenRouter | openrouter.ai/keys(200,未登录跳 Sign In) | ":free" 免费模型变体(limits 文档) | API:/api/v1/chat/completions;GET /api/v1/key 查额度 |
| Langfuse | cloud.langfuse.com(200) | "Hobby plan for free, no credit card" | sk-lf/pk-lf API key + trace 上报(docs 完整示例) |
| GitHub | github.com/signup(FetchURL 取证;curl 403 反爬) | "Create your free account" | — |
| Vercel | vercel.com/signup(200) | "The Hobby plan is free" | 禁商用原文:"non-commercial, personal use only"(docs/plans/hobby) |
| Umami Cloud | cloud.umami.is(存活,/login 200) | "Hobby $0/month — 100K events, 1 website" | cloud 页面 head 实嵌 data-website-id tracking script |
| Cloudflare | dash.cloudflare.com/sign-up(403 反爬,未取证) | Pages "Available on all plans";"500 deploys/month on the Free plan" | developers.cloudflare.com/pages/ 官方文档 |
| 10minutemail | 10minutemail.com(首页存活) | "Free Anonymous Temporary E-mail" | curl 403 "Just a moment" 为 Cloudflare 反爬挑战,非关停 |
| GoatCounter | goatcounter.com/signup(200) | "free for reasonable public usage" | 首页含 count.js 接入示例 |
