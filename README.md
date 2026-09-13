# 免费工具箱 free-toolbox

把 [ripienaar/free-for-dev](https://github.com/ripienaar/free-for-dev)(1300+ 个免费开发工具)里**真正能用**的工具,封装成 **12 个拿来即用的场景闭环**。

每个工具的免费额度、注册要求、国内外网络可达性,均于 **2026-09-13 逐一实测核验**(核验方法与修正记录见下文)。

## 两种形态

| 形态 | 适合 | 入口 |
|---|---|---|
| **Skill(AI 助手插件)** | 想让 AI 直接帮你干完:渐进式问你 1-2 个信息,直接生成落地页、发票、代码等成品文件 | `./install.sh` 一键安装 |
| **网页版(单文件)** | 想自己浏览、照着点:场景卡片 + 一步步向导,进度自动保存 | 双击 `index.html` |

## 快速开始

### 网页版(零安装)

双击打开 `index.html`。本地单文件、无外部依赖,国内网络直接可用,手机浏览器也行。

### Skill 版(推荐)

```bash
git clone https://github.com/HankGuo/free-toolbox.git
cd free-toolbox
./install.sh
```

安装脚本把 skill 软链到各主流 AI 编程工具的扫描目录(项目目录保持唯一数据源,改一处处处生效):

| 工具 | 目录 |
|---|---|
| 通用跨工具(Kimi Code 等) | `~/.agents/skills/` |
| Kimi Code | `~/.kimi-code/skills/` |
| Claude Code | `~/.claude/skills/` |
| OpenAI Codex CLI | `~/.codex/skills/` |

Claude Code 用户也可将本仓库根目录直接作为插件包安装(已含 `.claude-plugin/plugin.json`)。

装完重启会话,对 AI 说一句人话即可触发,例如:

- 「我想做个能收客户邮箱的主页」
- 「帮我把本地 3000 端口的项目发给别人看」
- 「录音想整理成会议纪要」

## 12 个场景闭环

### 国内网络直接使用(全程无需代理)

| # | 场景 | 解决的问题 | 工具链 |
|---|---|---|---|
| 1 | 出海生意主页与获客 | 海外客户搜到你,却没有主页了解你、没有渠道留资 | Cloudflare Pages + FormSubmit + Brevo |
| 2 | 网站挂了先知道 | 广告费在烧,落地页挂了却等客户来告诉 | UptimeRobot + Sentry + Instatus |
| 3 | 跨境接单:约面、交付、收款 | 时差约会、客户催单、工时说不清、收款没发票 | Calendly + Trello + 内置计时器/发票生成 |
| 4 | 个人作品集/名片页 | 简历作品散落各处,没有一个能发出去的网址 | Cloudflare Pages / Neocities |
| 5 | 隐私注册 | 真实邮箱一给出就被营销轰炸 | 10minutemail + SimpleLogin |
| 6 | 录音变文字纪要 | 一小时录音要听一下午 | Transcript LOL + AI 整理 |
| 7 | 本地项目秒变公网链接 | localhost 别人看不见,部署又太重 | localhost.run / Pinggy(免注册,一条 ssh 命令) |
| 8 | 不装 PS 改图做海报 | 临时要改图,装不起也不会 PS | Photopea + Canva + Excalidraw |
| 9 | 域名邮箱 | QQ/163 邮箱在商务场合不正式 | ImprovMX / Zoho Mail |
| 10 | 小团队知识库 | 经验散落在聊天记录,老人离职就带走 | Nuclino + GitBook |

### 需要海外网络环境(整包都需要)

| # | 场景 | 解决的问题 | 工具链 |
|---|---|---|---|
| 11 | 零成本跑通 AI 应用 | 不想先花钱买 API 才发现不可行 | OpenRouter + Cloudflare Workers + Langfuse |
| 12 | 代码托管与自动发布 | 作品没有版本管理,更新靠手传文件 | GitHub + Vercel + Umami |

每个场景都标注:适合谁、解决什么、产生什么价值、**不适合谁**(诚实边界)、网络要求、预计用时。

## 核验方法与修正记录

数据快照:**2026-09-13**。

- **免费额度**:逐一抓取官网定价页核对 + 当年第三方评测交叉验证,共核验 39 个工具。官网全部存活(HTTP 200)。
- **国内可达性**:中美 DNS 解析对比(cntest.ontarionet.ca)实测 40+ 域名。局限:该方法不覆盖 SNI 阻断等所有封锁手段,且网络状况随时间地区波动。
- **注册要求**:全部工具无需信用卡;仅 Brevo 需手机短信验证。
- **已修正的清单过时信息**(原清单与现状不符处):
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

免费条款随时会变,使用前请以官网当时页面为准。

## 设计原则

1. **一个场景一个闭环**:不堆工具,每个场景走完你拥有一件具体的东西
2. **网络要求不混杂**:每个包要么全程国内直连,要么整包标注「需海外网络」
3. **诚实边界**:不适合谁直接写出来;国内已有更好方案(如飞书/钉钉)的场景不硬推
4. **全部 0 元**:只收录有真正免费层(非纯试用)的服务
5. **一个 Skill 内部路由**:12 个场景共享同一份核验数据库,不拆成 12 个互相干扰的插件

## 目录结构

```
free-toolbox/
├── .claude-plugin/plugin.json      # Claude Code 插件清单
├── skills/free-toolbox/            # Skill 本体(唯一数据源)
│   ├── SKILL.md                    # 行为约定:渐进式引导、直接产出成品
│   └── references/
│       ├── scenarios.md            # 12 个场景闭环
│       └── tools-db.md             # 39 个工具的核验数据库
├── install.sh                      # 一键软链安装到各 AI 工具
├── index.html                      # 网页版(单文件,零依赖)
├── demo-output/landing-example.html  # Skill 规范生成的落地页示例
├── LICENSE                         # MIT
└── README.md
```

## 贡献

欢迎补充新场景或修正过时额度:改 `skills/free-toolbox/references/` 下对应文件即可,提 PR 时请附上官网定价页链接作为依据。

## License

[MIT](LICENSE) © 2026 HANK

致谢:数据源 [ripienaar/free-for-dev](https://github.com/ripienaar/free-for-dev) 及 1600+ 位贡献者。
