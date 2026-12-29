# OWENGO. Playbook — Owen 的出海实战活文档（Living Playbook）

> **当前版本：`V0.4.0`（2026-12-25）** ｜ **Owen Systems 出品 · Owen 主理**
>
> **Owen 主站**：[https://owengo.space](https://owengo.space) ｜ **询盘漏损自测器**：[https://audit.owengo.space](https://audit.owengo.space) ｜ **在线文档**：[https://playbook.owengo.space](https://playbook.owengo.space) ｜ **外贸防丢单实战室**：[https://speak.owengo.space](https://speak.owengo.space) ｜ **GitHub**：[Owen-Systems/owengo-playbook](https://github.com/Owen-Systems/owengo-playbook)
>
> **定位**：Owen 的出海实战活文档（Living Playbook）——按主题分册沉淀、随一线实战实验持续迭代。**当前第一册聚焦《外贸 B2B Meta 广告实战指南》**，独立挂载于 [`/b2b-meta-ads/`](https://playbook.owengo.space/b2b-meta-ads/)，为后续同域名下拓展更多出海专题手册预留独立路由空间。

---

## 使用方法

先用真实供货条件选择市场，在广告中说明采购用途，按表单和销售反馈核对合格成本。数字均按页面标注的示意口径使用。平台机理、测试假设和已验证记录分开维护。

## 第一册阅读路径

| 模块 | 仓库路径 | 在线路由 | 内容说明 |
| :--- | :--- | :--- | :--- |
| **第一册总览** | `src/content/docs/b2b-meta-ads/index.md` | `/b2b-meta-ads/` | 《外贸 B2B Meta 广告实战指南》总目录与阅读索引 |
| **问题诊断中心** | `src/content/docs/b2b-meta-ads/troubleshooting/` | `/b2b-meta-ads/troubleshooting/` | 面向“花不出钱 / 散客多 / 低成本没订单 / WA 不回复 / CAPI 断链 / 加预算成本涨”的 6 篇症状排查指南 |
| **核心实战（7 章）** | `src/content/docs/b2b-meta-ads/chapters/` | `/b2b-meta-ads/chapters/` | 全员四段式样板结构：第 1 章底层重构与 CPQL → 第 2 章国家梯队与合规防封 → 第 3 章前 3 秒防 C 端素材 → 第 4 章条件逻辑表单 → 第 5 章 Make/飞书 + CAPI 闭环 → 第 6 章 CBO 放量与风控 → 第 7 章业务承接与 48h 分级 |
| **配套模板库（12 份）** | `src/content/docs/b2b-meta-ads/templates/` | `/b2b-meta-ads/templates/` | 覆盖买家画像、国家黑名单、命名生成器、上线自检、中英文视频脚本、B-Roll 清单、文案库、跨品类条件表单与 WA 链接、询盘管理表、海外/国内双栈 Make/CAPI 蓝图、自动化规则、WhatsApp 破冰与分级 SLA |
| **在线实战工具（10 款）** | `src/content/docs/b2b-meta-ads/tools/` | `/b2b-meta-ads/tools/` | CPQL 与规则阈值计算器、国家梯队与地区排除一键复制器、三层级广告命名生成器、上线 12 项交互检查表、UTM 链接生成器、条件表单分支逻辑自检器、WhatsApp 预填链接与二维码生成器、询盘质量评分器、CAPI 与飞书/企微群卡片 JSON 生成器、外贸销售漏斗与回报计算器 |
| **参考与表格下载** | `src/content/docs/b2b-meta-ads/{resources,glossary,updates}/` | `/b2b-meta-ads/resources/` | 4 份 UTF-8 CSV 空白跟进/复盘表下载、指标口径速查表、Meta 平台机制核对记录与关于页面 |
| **脱敏实战实验区** | `src/content/docs/b2b-meta-ads/experiments/` | `/b2b-meta-ads/experiments/` | 沉淀带 `[Observed]` 标签与严格脱敏处理的实盘 A/B 对照实验（已备好 `EXP` 标准实验记录模板） |
| **版本更新日志** | `src/content/docs/b2b-meta-ads/changelog.md` | `/b2b-meta-ads/changelog/` | 追踪每次 SOP 修订、新增模板与实验结论的版本演进 |

---

## 数据真实性承诺

- 本库严禁编造任何投放数据、后台截图或成交案例。
- 所有实测数据与复盘案例在收录前均须经过脱敏核查并显式标注 `[Observed]`（附观测周期、花费、展示、表单、行业、客单与市场）；暂无实测数据的位置统一标注 `[Pending]`，SOP 默认阈值与算术模型均标明“参考阈值 / 推演模型”。
- 本地源草稿（`*.docx`）已通过 `.gitignore` 严格隔离，永不进入公开仓库提交。
- 协作约束详见根目录 [`AGENTS.md`](./AGENTS.md)。

---

## 本地开发与构建

本站点基于 **Astro Starlight** 构建，纯静态输出，零后端依赖，支持 **Cloudflare Workers Static Assets**（通过根目录 `wrangler.jsonc`）及 Cloudflare Pages 静态托管。

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发预览
npm run dev

# 3. 生产静态构建（生成 dist/ 与 Pagefind 站内搜索索引）
npm run build

# 4. 本地预览构建产物
npm run preview
```

### 人工批准发布

首次准备运行 npm ci 和 npx playwright install chromium --only-shell。登录已绑定 owengo.space 的账号时运行 npm run release:login，按提示在 Cloudflare 官方页面批准设备请求。Windows 使用独立的 OwenGo-Playbook-CLI 配置，避免覆盖默认账号。npm run release:target 只读核对域名与项目。

审核并推送之后，确认远端验证通过，由负责人在干净的 main 分支执行 **npm run release**。这条命令就是本次人工批准。命令会检查远端提交、正式域名与 Worker 绑定、完整构建、移动端及桌面端测试，部署后核查站点地图内的每一页。GitHub Actions 只做验证，不保存 Cloudflare 密钥。

若只有最后的线上检查失败，先执行 npm run check:live，核对 Cloudflare 的版本记录和线上页面。确认发布异常时，在现有 Worker 的部署记录中选择此前验收过的版本回滚，再核对正式域名。不要改绑域名。


## 持续迭代与交流

- **Owen 主站 / 项目总览**：[https://owengo.space](https://owengo.space)（主理人介绍与联络方式统一收口于此）
- **追踪更新**：欢迎在 [GitHub 仓库](https://github.com/Owen-Systems/owengo-playbook) 点击 **Star** 订阅后续实盘更新。
- **纠错与交流**：欢迎提交 [GitHub Issue](https://github.com/Owen-Systems/owengo-playbook/issues) 或参照 [`AGENTS.md`](./AGENTS.md) 发起 Pull Request。

## 版本验收与增长复盘

- 本地执行 npm run verify，再执行 npx playwright install chromium --only-shell 和 npm run check:ui。后者检查站点地图内全部页面的桌面及移动宽度、H1 与图片替代文字，并测试预算边界、二维码下载与询盘分级。
- 发布后执行 npm run check:live。逐页比较站点地图、版本、标题和规范地址，核验 RSS。线上检查失败时先核对实际绑定域名的 Cloudflare 项目、分支与发布日志，勿在其他账号创建同名项目。
- 每月使用 Search Console 比较最近两个完整的 28 天。按品牌与非品牌查询分开记录展示、点击、CTR、平均位置、获得点击的页面及索引排除原因。新页面记录首个完整窗口，样本不足不推断趋势。按实际查询选择下一轮诊断题，避免重复建页。
- 浏览器内的 playbook:action 事件仅含 group 与 action。区分工具首次交互、工具入口点击、复制成功、代码复制点击、下载点击和联络入口点击，不记录输入值或具体链接。未接收集服务，不能据此统计全站人数。点击不代表文件保存或咨询完成。

### 本地比较搜索表现

从 Search Console 效果报告分别导出两个等长、筛选条件一致的单周期 ZIP，保存在忽略目录 .growth/。不要使用平台的对比模式导出。运行 python scripts/search_review.py .growth/previous.zip .growth/current.zip。支持简体中文或英文的查询与网页 CSV，也可传两个解压目录。可通过 --brand 自定义品牌正则表达式。

报告按导出行计算点击、展示与加权 CTR，单列有展示但尚无点击的页面，不输出原始查询。导出行可能被截断或隐藏，缺少行不等于零曝光。索引覆盖与排名在 Search Console 单独核对。
