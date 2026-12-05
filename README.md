# 免费工具箱 free-toolbox

把 [ripienaar/free-for-dev](https://github.com/ripienaar/free-for-dev)(1300+ 个免费工具)里**真正能用**的工具,封装成 **12 个互相独立的 Skill**,每个 Skill 是一个完整闭环:你交代一句人话,AI 渐进式问你 1-2 个信息,直接生成成品文件(落地页、发票、计时器、代码),并把外部网站的操作压缩成编号短句,走完你就拥有一件具体的东西。


### English Summary

**free-toolbox** turns the 1300+ entries of [`free-for-dev`](https://github.com/ripienaar/free-for-dev) into
**12 independent, actually-usable Agent Skills**. Each one is a complete closed loop: you say it in plain
language, the AI asks 1–2 clarifying questions, and you end up holding a concrete artifact — a landing page,
an invoice, a time tracker, a transcript, a code file.

- **Curated, not dumped** — every tool's free tier, signup requirement and mainland-China reachability was
  verified one by one on **2026-09-13**; two loops were additionally run end-to-end on real machines
- **12 separate skills, not one giant skill** — each loads only its own ~100 lines when triggered, so context
  stays small and skills never interfere
- **Single source of truth** — `install.sh` symlinks into Claude Code / Codex CLI / Kimi Code / generic agents
- **Dual form** — usable as a Skill *and* as a standalone web app

> Keywords: `free tier tools` · `free AI tools curated` · `free-for-dev` · `Agent Skills collection`
> `zero-cost SaaS alternative` · `indie hacker toolkit` · `free tools China accessible` · `ready-to-use AI workflows`

所有工具的免费额度、注册要求、国内外网络可达性,于 **2026-09-13 逐一核验**;其中两个闭环做了**真机全链路实测**(证据见下文「实测记录」)。

## 为什么是 12 个独立 Skill 而不是一个大 Skill

这 12 个场景彼此没有关联:做落地页的人不需要加载录音转写的知识。拆开后每个 Skill 只在被触发时加载自己那一份(约百行),上下文开销小、互不干扰。仓库统一维护,一处修正处处生效。

## 快速开始

```bash
git clone https://github.com/HankGuo/free-toolbox.git
cd free-toolbox
./install.sh
```

安装脚本把 12 个 Skill 软链到各主流 AI 编程工具的扫描目录(仓库保持唯一数据源):

| 工具 | 目录 |
|---|---|
| 通用跨工具(Kimi Code 等) | `~/.agents/skills/` |
| Kimi Code | `~/.kimi-code/skills/` |
| Claude Code | `~/.claude/skills/` |
| OpenAI Codex CLI | `~/.codex/skills/` |

Claude Code 用户也可将本仓库根目录直接作为插件包安装(已含 `.claude-plugin/plugin.json`,`skills/` 下全部 Skill 自动发现)。

装完重启会话,对 AI 说一句人话即可触发对应 Skill,例如:

- 「我想做个能收客户邮箱的主页」→ 触发 free-landing
- 「帮我把本地 3000 端口的项目发给别人看」→ 触发 free-demo
- 「录音想整理成会议纪要」→ 触发 free-transcript

## 12 个 Skill 与典型适用场景

### 国内网络直接使用(全程无需代理)

| Skill | 什么时候用 | 走完你得到什么 | 不适合谁 |
|---|---|---|---|
| **free-landing** | 做海外客户生意,客户搜到你却没有主页了解你、没有渠道留资 | 一个部署在 Cloudflare Pages 的落地页 + 表单留言直达你邮箱 + (可选)Brevo 群发触达 | 纯国内生意(邮件触达价值有限,主渠道应是微信) |
| **free-monitor** | 网站在赚钱/在投广告,挂了要等客户来告诉 | UptimeRobot 5 分钟宕机邮件告警 + Sentry 前端报错 + Instatus 公开状态页 | 还没有网站的人 |
| **free-freelance** | 接海外单,时差约会对不上、工时说不清、收款没发票 | Calendly 预约链接 + Trello 客户看板 + 本地计时器(导出 CSV)+ 发票模板 | 固定坐班不接私活的人 |
| **free-portfolio** | 求职/接单,简历作品散落各处,没有一个能发出去的网址 | 单文件作品集页面 + 免费部署网址 | 需要复杂 CMS 的博客作者 |
| **free-privacy** | 经常注册网站,怕真实邮箱被营销轰炸、被撞库 | 一套策略:一次性注册用 10minutemail,长期账号用 SimpleLogin 别名 | 只注册少数几个网站的人 |
| **free-transcript** | 一小时录音要听一下午(采访/会议/播客) | Transcript LOL 逐字稿(每天 2 次、单次 ≤20 分钟)+ AI 整理好的纪要 | 经常转写长音频的重度用户(免费层不够) |
| **free-demo** | 本地 localhost 别人看不见,部署又太重(Vibe Coding 高频) | 一条 ssh 命令拿到公网 https 链接,60 分钟内随便看 | 需要长期固定域名的人(链接是临时的) |
| **free-design** | 临时要改图做封面,装不起也不会 PS | Photopea 改 PSD / Canva 套模板 / Excalidraw 画流程图的操作路径 | 专业设计师 |
| **free-maildomain** | 有域名,想要 name@你的域名.com 的商务形象 | ImprovMX 转发(1 域名 25 别名)或 Zoho Mail 完整邮箱(5 人)的 DNS 配置清单 | 没有域名的人 |
| **free-kb** | 3~10 人团队,经验散落在聊天记录,老人离职就带走 | 知识库目录框架(直接生成)+ Nuclino/GitBook 落点 | 超过 3 人且要实时共编的团队(免费层很快不够,建议直接上飞书/钉钉) |

### 需要海外网络环境(整包都需要,没有代理不要用)

| Skill | 什么时候用 | 走完你得到什么 | 不适合谁 |
|---|---|---|---|
| **free-aiapp** | 想给产品加 AI 功能,不想先花钱买 API 才发现不可行 | OpenRouter 免费模型 + Cloudflare Workers 代理代码 + Langfuse 观测接入 | 没有海外网络环境的用户(workers.dev 被墙,面向国内访客需绑自有域名) |
| **free-opensrc** | 代码作品没有版本管理,更新靠手传文件 | GitHub 仓库 + Vercel push 自动发布 + Umami 访问统计 | 需要国内访问速度的站点(vercel.app 被墙,需绑自有域名) |

每个 Skill 内部都写明:网络要求、适合谁、不适合谁、工具的免费额度与注册要求(全部无需信用卡,仅 Brevo 需手机短信验证)、渐进式收集清单、每步验收方法、收尾验收清单。

## 什么事、什么场景、什么行业——公众软件已经内化了吗

内化的判定标准(严格):**完全免费、唾手可得、零安装、比本方案更简单好用**,四条全满足才算内化。被内化的,Skill 里直接分流劝退,不硬推;没被内化的,说清立身之地在哪:

| Skill | 行业/人群 | 什么事 | 严格标准下内化了吗 |
|---|---|---|---|
| free-landing | 外贸 SOHO、跨境电商、留学咨询 | 给海外客户一个能留资的主页 | 半内化:客户全在国内的,微信+国内建站更顺;客户在海外就没被内化 |
| free-monitor | 投广告的店主、接单站长 | 宕机先于客户知道 | 半内化:站在阿里云/腾讯云上的,云厂商自带免费监控够用;静态站/海外托管没有自带监控 |
| free-freelance | 接海外单的自由职业者 | 约面、记工时、开发票 | 半内化:收款走 PayPal 的用其内置免费发票;跨时区约面没被内化 |
| free-portfolio | 求职者、自由职业者 | 一个完全自己控制的网址 | 半内化:只要纯文字名片,飞书/语雀公开文档更简单;要自定义排版+联系表单+自有网址才用本 Skill |
| free-privacy | 经常注册网站的人 | 不暴露真实邮箱 | 没被内化:iPhone「隐藏邮箱」要 iCloud+ 付费,国内邮箱没有别名功能 |
| free-transcript | 记者、学生、会议纪要者 | 录音变文字纪要 | **中文录音已严格内化**:直接用飞书妙记/通义听悟;本 Skill 只服务 YouTube/英文/海外链接素材 |
| free-demo | 做原型要给别人看效果的人 | localhost 变公网链接 | 没被内化:cpolar/花生壳免费层随机域名且限速,ssh 隧道零成本零安装 |
| free-design | 运营、自媒体、小店主 | 改图做海报 | **中文海报已严格内化**:稿定设计/创客贴直接用;本 Skill 只服务「有 PSD/AI 源文件要改」(Photopea) |
| free-maildomain | 有域名的个人品牌、小团队 | name@你的域名.com | 半内化:企业主体用腾讯/阿里企业邮箱免费档;个人不想企业认证、海外收发才用本 Skill |
| free-kb | 3~10 人小团队 | 经验不随离职带走 | **国内中文团队已严格内化**:语雀/飞书/钉钉知识库直接用;本 Skill 只服务海外协作/英文交付 |
| free-aiapp | 想给产品加 AI 的开发者 | 零成本验证 AI 功能可行 | 半内化:只想零成本试模型 API,智谱 GLM-4-Flash 免费档/百炼免费额度直连更简;本 Skill 服务海外模型阵容/海外部署 |
| free-opensrc | 开发者、计算机学生 | 版本管理 + push 自动发布 | 半内化:只要托管不要部署用 Gitee 更简;本 Skill 服务自动发布成网站+海外访客场景 |

诚实的结论:严格标准下,12 个里**完全没对手的只有 2 个**(free-demo、free-privacy);free-transcript、free-kb、free-design 在国内中文场景已被严格内化,Skill 里改成先分流、该劝退直接劝退,只保留海外/英文/PSD 缝隙;其余在半内化的缝隙里成立(海外受众、免企业认证、跨时区约面、自有网址、海外部署)。选工具前先对照这张表,别用锤子找钉子。

## 实测记录(2026-09-13 ~ 09-14)

核验分三个等级,如实标注:

### 全链路真机实测(做了,跑通了)

**free-demo 隧道闭环 —— 跑通。** 本机起 `python3 -m http.server`,执行 `ssh -p 443 -R0:localhost:8123 a.pinggy.io`,数秒拿到公网链接,通过公网链接访问到本地页面内容。文档中 `qr@free.pinggy.io` 的写法同样实测可用。60 分钟时限为服务端明示,属实。同机测试 localhost.run:DNS 未污染,但 SSH 22 端口连接被中断(本机存在代理/防火墙拦截),**若你遇到同样情况,改用走 443 端口的 Pinggy**。此结论与 fallback 顺序已写进 free-demo Skill。

**free-landing 表单收信闭环(FormSubmit)—— 跑通。** 在公网页面(本次即用上面的 Pinggy 链接)放置表单 → 首次提交后约 30 秒收到激活邮件 → 点击激活链接显示 Activated → 再次提交返回 success,邮件带自定义主题进入收件箱。实测发现两点,已写进 Skill:激活前提交的消息不丢,激活后会补发;激活按「邮箱 + 来源域名」进行,换新域名后首次提交可能需再次激活。

### 数据级核验(官网核对)与注册入口实证(2026-09-14 追加)

39 个工具的免费额度逐一抓取官网定价页核对 + 第三方评测交叉验证;官网全部存活(HTTP 200);全部无需信用卡;仅 Brevo 需手机短信验证。涉及注册账号才能走完的环节(Cloudflare Pages 部署、UptimeRobot、Sentry、Brevo 等)**未逐一注册实测**,使用前以官网当时页面为准。核验数据库:[references/tools-db.md](references/tools-db.md)。

2026-09-14 追加注册入口与关键功能实证:对 12 个 Skill 涉及的 22 个服务逐个抓取注册页/定价页/官方文档——21 个注册入口实测存活;免费档均取得官方页面白纸黑字证据(Cloudflare 注册页对抓取工具反爬 403,Pages 免费档以官方文档为证);Sentry DSN、Brevo SMTP/API、OpenRouter :free 模型、Langfuse API key、Umami website-id 等 Skill 承诺的关键功能均在官方文档实证存在。注册后的完整使用流程需用户本人账号,未实测。证据明细见 references/tools-db.md。

### 12 个 Skill 逐一验证状态(2026-09-14)

| Skill | 验证状态 | 具体做了什么 |
|---|---|---|
| free-landing | 表单闭环全链路实测+注册入口实证 | FormSubmit 提交→激活→收信全通;landing-example.html 结构核对通过;Brevo 注册入口与 300 封/天免费档页面实证;Tally 免费不限表单官网原文。Cloudflare Pages 部署环节需注册账号,未实测 |
| free-monitor | 注册入口+功能实证 | UptimeRobot/Sentry/Instatus 三个服务注册页均实测存活,Sentry DSN 有官方文档;注册后告警流程未实测 |
| free-freelance | 成品逻辑实测+注册入口实证 | time-tracker-example.html 计时器逻辑 14 项断言全过(开始/停止/跨项目跨月汇总/带 BOM 的 CSV 导出/转义);invoice-example.html 结构 14 项核对通过(A4、@media print、发票号、总计等);Calendly Always free、Trello 免费档定价页原文实证,注册后流程未实测 |
| free-portfolio | 成品结构核对+注册入口实证 | portfolio-example.html 结构 10 项核对通过(含 FormSubmit 接线);Neocities 注册表单在首页(已写进 Skill)。部署环节需注册未实测 |
| free-privacy | 页面实证 | 10minutemail 首页经实证存活(curl 403 为反爬,不影响浏览器);SimpleLogin 免费 10 别名定价页原文;注册后流程未实测 |
| free-transcript | 注册入口+免费档实证 | Transcript LOL 首页 2 Transcripts Daily 免费字样原文;上传转写需注册,未实测 |
| free-demo | 全链路实测 | Pinggy 公网链接访问本地页面成功(两种命令写法均验);localhost.run 在拦 22 端口的网络下失败 |
| free-design | 可达性实测 | Excalidraw/Photopea/Canva 本机 HTTP 200(2026-09-14 复测);三者免注册/邮箱注册即可用,编辑交互未逐项测 |
| free-maildomain | 注册入口+免费档实证 | ImprovMX 免费档与 Zoho Forever Free Plan 定价页原文;闭环需要自有域名 + 改 DNS,无域名无法实测 |
| free-kb | 成品人工核对+注册实证 | kb-outline-example.md 为可直接照填的完整框架;Nuclino/GitBook 免费档定价页实证,注册后共建流程未实测 |
| free-aiapp | 成品语法核验+功能实证 | worker-example.js 语法校验通过、10 项结构核对通过(Key 走环境变量、CORS、Langfuse 上报);OpenRouter keys 页与 :free 模型文档、Langfuse API key+trace 文档均实证;实际部署需海外网络 + 账号,未实测 |
| free-opensrc | 注册入口+条款实证 | GitHub/Vercel/Umami 注册页存活;Vercel 禁商用条款原文实证;push 自动发布需账号,未实测 |

说明:凡标注「需注册未实测」的环节,不是不能注册,而是注册等于以用户身份在第三方服务开户,需要用户本人授权并在场过验证码;有授权后可以逐个补测。

### 国内可达性实测

中美 DNS 解析对比(cntest.ontarionet.ca)实测 40+ 域名(2026-09-13);免注册工具本机 curl 复测(2026-09-14):excalidraw.com、photopea.com、tally.so、canva.com、wormhole.app 均 HTTP 200。局限:DNS 对比不覆盖 SNI 阻断等所有封锁手段,curl 可达不代表浏览器交互无碍(反爬挑战只在真实浏览器能过),网络状况随时间地区波动。

**已修正的清单过时信息**(原清单与现状不符处):

- Instatus 免费版订阅者从无限收紧为 200 人
- Render 免费带宽从 100GB/月缩水至 5GB/月
- OpenRouter 免费模型阵容轮换,DeepSeek 免费版已下架
- Jitsi Meet 主持人需登录(2023-08 起),参会者仍免注册
- GoatCounter 统计脚本域名 gc.zgo.at 被墙,国内访客页面请用 Umami
- Nuclino 免费存储从 5GB 缩水至 2GB
- ImprovMX 免费版仅 1 个域名
- Calendly 免费版仅 1 种会议类型
- Wormhole 免费上限实为 10GB(比清单更好)
- Zeitio 免费数据仅保留 90 天
- Instatus 定价已转向按 monitor 分档,免费 Starter 档仍含公开状态页(2026-09-14)
- Neocities 注册表单在首页,/signup 为 404(2026-09-14)
- Zoho Mail 免费档仅部分数据中心提供(官方脚注,2026-09-14)

## 设计原则

1. **一个 Skill 一个闭环**:不堆工具,走完你拥有一件具体的东西
2. **网络要求不混杂**:每个 Skill 要么全程国内直连,要么整包标注「需海外网络」
3. **诚实边界**:不适合谁直接写出来;国内已有更好方案(如飞书/钉钉)的场景不硬推
4. **全部 0 元**:只收录有真正免费层(非纯试用)的服务
5. **直接产出成品**:Skill 直接生成落地页/发票/计时器/代码文件,而不是只甩链接

## 目录结构

```
free-toolbox/
├── .claude-plugin/plugin.json   # Claude Code 插件清单(自动发现 skills/ 下全部 Skill)
├── skills/                      # 12 个独立 Skill(唯一数据源)
│   ├── free-landing/SKILL.md    # 出海生意主页与获客(国内直连)
│   ├── free-monitor/SKILL.md    # 网站宕机监控告警(国内直连)
│   ├── free-freelance/SKILL.md  # 跨境接单:约面、交付、收款(国内直连)
│   ├── free-portfolio/SKILL.md  # 个人作品集/名片页(国内直连)
│   ├── free-privacy/SKILL.md    # 注册网站保护真实邮箱(国内直连)
│   ├── free-transcript/SKILL.md # 录音/视频变文字纪要(国内直连)
│   ├── free-demo/SKILL.md       # 本地项目立刻变公网链接(国内直连)
│   ├── free-design/SKILL.md     # 不装 PS 改图做海报(国内直连)
│   ├── free-maildomain/SKILL.md # 用自己的域名收发邮件(国内直连)
│   ├── free-kb/SKILL.md         # 小团队知识库(国内直连)
│   ├── free-aiapp/SKILL.md      # 零成本跑通 AI 应用原型(需海外网络)
│   └── free-opensrc/SKILL.md    # 代码作品托管与自动发布(需海外网络)
├── references/tools-db.md       # 39 个工具的主核验数据库(维护用)
├── install.sh                   # 一键软链安装到各 AI 工具
├── index.html                   # 网页版(单文件,零依赖,覆盖其中 5 个场景)
├── demo-output/                 # 各 Skill 规范生成的成品示例(均经结构/逻辑核验)
│   ├── landing-example.html     # free-landing 落地页
│   ├── time-tracker-example.html# free-freelance 计时器(逻辑 14 项断言实测)
│   ├── invoice-example.html     # free-freelance 发票
│   ├── portfolio-example.html   # free-portfolio 作品集
│   ├── worker-example.js        # free-aiapp Worker + Langfuse 代码
│   └── kb-outline-example.md    # free-kb 知识库框架
├── LICENSE                      # MIT
└── README.md
```

## 贡献

欢迎补充新场景或修正过时额度:新场景在 `skills/` 下新建目录(参照现有 Skill 的结构),额度修正改 `references/tools-db.md` 及对应 Skill 内嵌数据。提 PR 时请附官网定价页链接作为依据。

---

## 🧩 Hank 的 AI 工具矩阵

本项目是 Hank AI 产品矩阵中的一个环节。完整矩阵：

| 项目 | 角色 | 状态 |
|---|---|---|
| 🎬 [**video-studio**](https://github.com/HankGuo/video-studio) | AI 视频创作工作流 | v0.2.x |
| 🧠 [**agent-matrix**](https://github.com/HankGuo/agent-matrix) | Agent 注册与派单 | v0.x |
| 🎮 [**agent-battle**](https://github.com/HankGuo/agent-battle) | 多 Agent 对战竞技场 | v0.x |
| 🎪 [**cyber-temple**](https://github.com/HankGuo/cyber-temple) | 线下 AI 活动 Agent 社交 | v0.x WIP |
| 🤝 [**open-meetup**](https://github.com/HankGuo/open-meetup) | 实时协作与分享 | v0.x |
| 🌐 [**webppt**](https://github.com/HankGuo/webppt) | 内容展示与沉淀 | 在线 |
| 🧰 **free-toolbox**（本仓库） | 精选免费 AI 工具（国内可达） | v0.x |
| 📝 [**yizhi-chengwen**](https://github.com/HankGuo/yizhi-chengwen) | AI 公文生成（商业软件） | 商业 |
| 🏢 [**ai-weapon**](https://github.com/HankGuo/ai-weapon) | AGI 实战经验沉淀 | 在线 |

> 公众号「**算力白肉**」会同步更新实战案例。

---

## License

[MIT](LICENSE) © 2026 HANK

致谢:数据源 [ripienaar/free-for-dev](https://github.com/ripienaar/free-for-dev) 及 1600+ 位贡献者。

<details>
<summary><sub>微信公众号 · 扫码关注「算力白肉」</sub></summary>

<p align="center">
  <img src="./assets/wechat_qr.jpg" alt="公众号「算力白肉」二维码" width="150"/>
  <br/>
  <sub>真实产研实录 · 不写 AI 味文章 —— 这些工程背后的取舍、踩坑与实测数据</sub>
</p>

</details>
