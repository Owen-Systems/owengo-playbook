---
title: 版本更新日志（Changelog）
description: 记录《外贸 B2B Meta 广告实战指南》每个版本的章节增补、SOP 修订与脱敏实战实验入库情况。
---

本手册遵循 **Living Playbook（活文档）** 迭代机制：每当出现新的实盘实验结论、Meta 后台规则变更或 SOP 参数调优，均在此同步留下版本记录。

---

## V0.4.1（2026-12-31）— 搜索降噪、模板上下文联动、移动端收紧与四站/双许可同步

- **站内搜索降噪与 SEO 修复**：在 [PageTitle](/) 的眉标/「配套直达」及 [Footer](/) 的「下一步实操」与家族底栏补充 `data-pagefind-ignore`，避免 48 页重复命中高频词；在 [Head.astro](/) 将首页 `og:type` 修正为 `website`，并为 `404.html` 补充 `<meta name="robots" content="noindex" />`。
- **12 份模板与常用参考页接入联动**：在 `src/data/relations.ts` 新增 12 份 SOP 模板及 [7 天排期](/b2b-meta-ads/roadmap/)、[指标速查](/b2b-meta-ads/glossary/)、[表格下载](/b2b-meta-ads/resources/) 的眉标、岗位胶囊、配套直达 pill 与文末「下一步实操」卡片；其中 [模板 12](/b2b-meta-ads/templates/12-whatsapp-scripts-and-sla/) 自然衔接 `speak.owengo.space`。
- **移动端顶底栏收紧**：手机端顶栏 `<Search />` 左侧新增紧凑的 `自测 ↗`（`audit.owengo.space`）直达按钮；10 款工具页隐藏冗余的上一页/下一页框；移动端家族底栏压缩为紧凑换行链接流。
- **补记近期四站互链与双许可提交**：同步记录此前已合入 `main` 的 `speak.owengo.space`（OWENGO. Speak 外贸防丢单实战室）四站互链（`2f833ae` / `282f759`）与 `MIT` + `CC BY-NC-SA 4.0` 双许可 `LICENSE`（`06c7883`），并在家族底栏与 [关于页](/about/) 显式说明使用边界。本版未新增实盘数据。

## V0.4.0（2026-12-25）— 产品化工具矩阵、首页岗位工作台、文章↔工具联动与 OWENGO 家族统一

- **OWENGO 产品家族统一顶栏 / 底栏**：覆写 Starlight `SiteTitle`、`Header` 与 `Footer` 组件，采用 `OWENGO.` + `PLAYBOOK` 胶囊标识，桌面端内置 `OWENGO 主站` 与 `漏损自测 Audit ↗` 直达入口；底栏统一为深墨青三站互联结构并署名 Owen / 公众号「跨境欧文」，关于页补充三站协作表。
- **首页岗位切换与问题导航**：上线 [HomeWorkspace](/) 四大岗位水平切换工作台（老板 / 投手 / 业务员 / 技术自动化），老板视角首位对接 `OWENGO. Audit`；整理 01–06 投放症状诊断矩阵、6 款精选工具示意图卡片与三站协作/主理人说明。
- **免费工具库产品化展示**：[工具总览](/b2b-meta-ads/tools/) 升级为 `index.mdx`，上线 5 类阶段筛选（全部 11 / 投放前 4 / 接单与筛选 3 / 承接与复盘 3 / 老板独立自测 1）与岗位组合筛选，并为 10 款站内工具 + `OWENGO. Audit` 绘制专属原创内联 SVG 迷你示意图；保留底部完整速查表与全部原有计算逻辑。
- **教程↔工具自然联动与文章视觉**：建立全站 `src/data/relations.ts` 数据关联层，为 7 章、10 款工具与 6 篇诊断指南自动注入 `PageTitle` 眉标/岗位胶囊/配套直达 pill、章节顶部 2px 阅读进度条及文末「下一步实操」卡片；新增 2 张原创原理 SVG（[CPL 与 CPQL 成本核算对比](/images/cpql-funnel-economics.svg)、[业务 5 分钟破冰与 48h 分级流转](/images/sales-48h-sla-flow.svg)）并补齐第 1/3/7 章正文工具链接；增强 H2 松石青导引条、首页微网格底纹与移动端表格横向滚动/44px 触控区。
- **工程验收修复**：`scripts/verify.mjs` 适配 `tools/index.mdx`；`scripts/check-ui.mjs` 改为 `port: 0` 自动分配空闲端口（避免 Windows 保留端口冲突），并新增首页岗位切换与工具库分类筛选回归断言。本版未新增实盘数据。

## V0.3.3（2026-12-25）— OWENGO 视觉全量对齐、跨年文案去硬编码与工具交互优化

- **OWENGO 视觉资产与品牌统一**：重绘 `favicon.svg`、4 张原理 SVG 图解与 5 张 1200×630 社媒分享封面（`og-cover.png` 及 `share-*.png`），全面对齐深墨青 / 松石青视觉系统；修复 `.owen-card-preview-btn` 暗色模式按钮对比度；将 `jsonLd`、`<head>` 兜底、`rss.xml`、`404`、派发清单、工具摘要、`README.md` 与 `llms.txt` 统一为 `OWENGO. Playbook`；侧边栏术语同步为「国家梯队与地区排除生成器」。
- **首页外链与跨年文案收口**：首页「按岗位开始」补齐 `audit.owengo.space` 新窗口外链属性与 `↗` 标识，并将第二行标签调整为岗位语义「主管」；本地 `activity.ts` 新增 `audit_click` 粗粒度事件；在 [工具总览](/b2b-meta-ads/tools/)、`llms.txt` 与 `README.md` 同步独立诊断工具入口；清理 [第 4 章](/b2b-meta-ads/chapters/04-conditional-lead-form/)、模板 07/08/12 与 [WhatsApp 工具](/b2b-meta-ads/tools/wa-link-generator/) 中的硬编码 `2026` 话术，改为 `latest` / `[Year]`。
- **核心工具交互优化**：[CPQL 计算器](/b2b-meta-ads/tools/cpql-rule-calculator/) 将可选批次复核移至主 KPI 卡片下方并清理废弃 DOM；[条件表单自检器](/b2b-meta-ads/tools/form-logic-checker/) 支持 `Pass / Warn / Fail` 三级状态配色；[WhatsApp 生成器](/b2b-meta-ads/tools/wa-link-generator/) 首屏空号不再直接弹黄框并新增折叠式「业务员主动破冰快速填空」；[国家梯队工具](/b2b-meta-ads/tools/country-tier-builder/) 新增一键填入常见 6 国排除参考与清空按钮（保持默认不勾选）。本版未新增实盘数据。

## V0.3.2（2026-12-21）— 工具联动与本地暂存、3 张原理图解与 7 天落地排期

- **工具体验与联动**：为 [销售漏斗计算器](/b2b-meta-ads/tools/funnel-review/) 增加批发/工业双演示情景与清空按钮；为 [上线检查表](/b2b-meta-ads/tools/launch-checklist/) 增加纯本地 `localStorage` 进度自动暂存（清空时同步移除）；打通 [广告命名生成器](/b2b-meta-ads/tools/naming-generator/) → [UTM 生成器](/b2b-meta-ads/tools/utm-builder/) 一键带入参数。
- **原理图解与视觉减噪**：新增 3 张纯原理示意 SVG（前 3 秒安全区、Q1–Q4 表单分流树、ABO→CBO 流转图）嵌入第 3、4、6 章，并折叠第 1–7 章末尾的 `[Pending]` 待补截图清单（保留全部 `[Observed]` 对照表）。
- **新手落地与团队协同**：新增 [首次上线 7 天落地排期](/b2b-meta-ads/roadmap/) 与分册总览页「老板一键复制派发清单」；扩充 [指标与实操术语速查](/b2b-meta-ads/glossary/)（新增 ABO/CBO、Broad、Post ID、CAPI、Lead ID 等 8 组术语）；为 6 篇诊断指南补充「最容易误判的坑与验收指标」。本版未新增实盘数据。

## V0.3.1（2026-12-13）— 侧边栏与工具体验统一、RSS 内容补全与工程文档对齐

- 重组左侧边栏与 `llms.txt` 分组：将问题诊断中心（6 篇）、参考与资料（表格下载 / 指标速查 / 平台核对 / 关于页）和 10 款实战工具按使用顺序独立成组，修复 README 工具路由写法并补齐目录地图与 `AGENTS.md` 同步。
- 统一 4 款新增工具前端行为：为 [UTM 生成器](/b2b-meta-ads/tools/utm-builder/)、[销售漏斗](/b2b-meta-ads/tools/funnel-review/)、[上线检查表](/b2b-meta-ads/tools/launch-checklist/) 与 [询盘评分器](/b2b-meta-ads/tools/lead-score/) 补全 `astro:page-load` 幂等初始化；为上线检查表改用非阻塞双次点击清空确认，为询盘评分器增加「复制分级结论」按钮。
- 完善 `/rss.xml` 订阅输出（补充 `Content-Type` 头与各版本更新摘要 `<description>`），优化 `scripts/verify.mjs` 侧边栏解析。本版为工程结构与交互规范整理，未新增实盘数据。

## V0.3.0（2026-12-13）— 上线前检查、来源标记与销售复盘

- 新增[上线检查表](/b2b-meta-ads/tools/launch-checklist/)、[UTM 生成器](/b2b-meta-ads/tools/utm-builder/)和[销售漏斗](/b2b-meta-ads/tools/funnel-review/)，更新模板 02、04、实验记录模板与第 2 章的地区和语言判断依据。
- [诊断中心](/b2b-meta-ads/troubleshooting/)增加零消耗、加预算后成本变化、CAPI 回传三个排查流程。修订表单模拟和国家名单工具提示。
- 优化首页与工具导航，增加手动发布验收、浏览器回归测试及本地搜索数据复盘。没有新增实盘数据。

## V0.2.0（2026-12-13）— 按问题找答案，按有效询盘算成本

- 改写首页、总览及七章搜索标题，修订第 1 章的数据与算法边界。新增[问题诊断](/b2b-meta-ads/troubleshooting/)、[指标速查](/b2b-meta-ads/glossary/)、[作者与方法](/about/)和[平台核对记录](/b2b-meta-ads/updates/)。
- 新增[询盘评分器](/b2b-meta-ads/tools/lead-score/)，扩充预算测算、WhatsApp 二维码和[下载资料](/b2b-meta-ads/resources/)。评分与测算均为配置示例，未新增实盘结论。
- 新增 RSS、页面分享封面、站内行为事件接口和发布验收。未接入外部统计。

## V0.1.7（2026-12-02）— 全书核心章样板化闭环、条件表单自检器上线与校验护栏升级

第 2–7 章现均完成四段式样板章结构，本版合并章节补强与工具、校验护栏更新。

- 按四段式标准重构 [第 2 章](/b2b-meta-ads/chapters/02-account-and-sandbox/)、[第 6 章](/b2b-meta-ads/chapters/06-scaling-and-risk-rules/) 与 [第 7 章](/b2b-meta-ads/chapters/07-sales-follow-up-sop/)：补齐老板决策表、双场景复制区、各四条排错路径与实盘对照占位表。
- 保留 Page 5 项清单、国家梯队、ABO、命名字典及 §2.6 原锚点；保留赛马、Post ID 两种提取法、CBO、报表参数、背调与 48h SLA。补充语种筛选、贴文兼容、低频样本和状态核验边界，未实测指标和截图继续留空。
- 清理第 1 章过时版本标签，为 [模板 04](/b2b-meta-ads/templates/04-launch-preflight-checklist/) 第 02 / 03 / 10 / 11 / 12 项补齐工具链接。同步首页和分册总览版本与日期。
- 新增第 6 款 [条件表单分支逻辑自检器](/b2b-meta-ads/tools/form-logic-checker/)：标准批发 / OEM 与工业设备 / 元器件双场景，覆盖基础合规检查、Q1–Q4 买家路径模拟与自检报告复制。同步侧边栏、六款工具索引及章节 / 模板交叉链接。
- 升级 `scripts/verify.mjs`：核对构建 HTML 的 fragment 锚点、工具页面与侧边栏 / 双索引同步，并拦截疑似 Meta Ad Account ID。未实测指标和截图继续保留 `[待补充实盘数据]` / `[Pending: 待补充真实脱敏素材]`。

---

## V0.1.6（2026-12-01）— 第 3 章样板章重构、国家梯队工具上线与工程自动化校验

- **Batch 1 · P0 修复**。修复第 4 章 CPQL 公式显示，对齐三层级命名工具与模板 03 的切角规则，修订第 3 章及模板 05、07 的广告合规措辞。更新第 5 章及 CAPI 工具的 Make Unix 秒映射，支持浏览器本地测试邮箱和电话的 SHA-256。补充 CPQL 与 WhatsApp 工具入口、工业设备破冰话术、CSV 导入提示及模板与实验区说明。
- **Batch 2 · 工具易用性与站点校验**。四款原有工具复用剪贴板反馈，支持页面切换后初始化。命名工具默认填入当前年月并支持带表头 TSV，CPQL 工具在输入未完成时保留上次结果，WhatsApp 工具可将多行话术压成单行，CAPI 工具支持标签页键盘导航。优化浅色和深色主题下的提示与预览样式。启用 Starlight `lastUpdated`、`editLink` 并加入 `BreadcrumbList` JSON-LD。新增 `npm run verify` 与 GitHub Actions CI，校验构建、站内链接、LaTeX、Meta Token、Git 草稿跟踪及版本同步。
- **Batch 3 · 第 3 章与工具 5**。按四段式标准重构 [第 3 章](/b2b-meta-ads/chapters/03-creative-as-targeting/)，包含决策边界、标准批发与工业设备双场景脚本、四条排错路径及待实测的 `[Observed]` 对照表。新增 [国家梯队与必排黑名单一键复制器](/b2b-meta-ads/tools/country-tier-builder/)，支持复制纳入、排除及 ISO 摘要，提示混投、名单冲突、GCC 语言和参考预算。同步首页、分册总览、侧边栏、工具总览和 `llms.txt`。

---

## V0.1.5（2026-11-28）— 上线第 3、4 款零后端在线工具（三层级命名与 CAPI/群卡片 JSON）

### 已完成内容
1. **上线第 3、4 款零后端纯前端工具（对应 [Issue #2](https://github.com/Owen-Systems/owengo-playbook/issues/2)）**：
   - **[Meta 三层级广告命名生成器](/b2b-meta-ads/tools/naming-generator/)**：严格对齐 [模板 03](/b2b-meta-ads/templates/03-naming-convention-generator/) 字典，支持 ABO/CBO 与 `PostID-xxx` 模式切换、英文 Hook 自动驼峰转换、自动剥离破坏拆分归因的下划线与非法字符，以及一键复制三层级名称或 TSV 表格行；
   - **[CAPI QualifiedLead 与飞书/企微群卡片 JSON 生成器](/b2b-meta-ads/tools/capi-payload-builder/)**：本地组装严格合法的 Meta Conversions API（CRM `action_source: "system_generated"`）请求体 JSON 与飞书 `interactive` / 企业微信 `markdown` 群通知卡片 JSON（内置 Make 动态变量模板、脱敏演示预览与 Access Token 安全边界提示）。
2. **全站交叉链接与索引同步**：
   - 在 [第 2 章](/b2b-meta-ads/chapters/02-account-and-sandbox/)、[第 5 章](/b2b-meta-ads/chapters/05-nocode-capi-loop/)、[模板 03](/b2b-meta-ads/templates/03-naming-convention-generator/)、[模板 10](/b2b-meta-ads/templates/10-make-capi-webhook-blueprint/)、[工具总览](/b2b-meta-ads/tools/)、侧边栏配置及 `public/llms.txt` 同步挂载 4 款工具直达入口。

---

## V0.1.4（2026-11-28）— 第 5 章样板章重构、模板 09 CSV 下载与页面级 JSON-LD

### 已完成内容
1. **[第 5 章样板章重构](/b2b-meta-ads/chapters/05-nocode-capi-loop/)（对应 [Issue #1](https://github.com/Owen-Systems/owengo-playbook/issues/1)）**：
   - 按 `AGENTS.md` 四段式标准重写：新增“老板 30 秒决策框（5 分钟响应 + 48h 分级 + 中小预算替代信号边界）”、“海外 `Google Sheets` vs 国内 `飞书多维表格` 双栈一键复制代码区”、4 条 `如果 X → 排查 Y → 动作 Z` CAPI 排错决策树，以及关联 `experiments/` 的 `[Observed]` 实盘占位表。
2. **模板 09 `.csv` 静态表头下载**：
   - 新增 `/downloads/meta-b2b-lead-tracker-template.csv`（UTF-8 with BOM，兼容 Excel / Google Sheets / 飞书多维表格），并在 [模板 09](/b2b-meta-ads/templates/09-lead-tracker-capi-sheet/) 与第 5 章提供直达下载链接。
3. **页面级 JSON-LD 结构化数据**：
   - 新增 `src/components/Head.astro` 覆盖组件并接入 `astro.config.mjs`：自动为各文档页面生成 `TechArticle` 结构化数据，为在线工具页生成 `WebApplication` 结构化数据，提升搜索引擎与 AI 检索引用的语义精准度。

---

## V0.1.3（2026-11-28）— 上线首批 2 款零后端在线实战工具

### 已完成内容
1. **新增独立在线实战工具区（[`/b2b-meta-ads/tools/`](/b2b-meta-ads/tools/)）**：
   - **[B2B CPQL 算账与自动化规则阈值计算器](/b2b-meta-ads/tools/cpql-rule-calculator/)**：支持按单笔平均毛利、允许获客占比、合格成单率与表单有效率实时测算 `Max CAC`、`Target CPQL`、`Target CPL`、ABO/CBO 预算区间及 Meta 后台 3 套 Automated Rules 建议阈值（内置标准批发/OEM 与工业设备演示情景，不上传任何经营数据）。
   - **[WhatsApp B2B 预填话术链接生成器](/b2b-meta-ads/tools/wa-link-generator/)**：内置第 4 章场景 A/B 与 5 分钟破冰预设，自动剥离 `+` 号/空格并完成 URL 编码、支持 220 字符移动端截断提醒与新窗口真机试跳。
2. **全站导航与交叉链接同步**：
   - 更新首页、第一册总览页、第 4 章、第 6 章、模板 08、模板 11 及 `public/llms.txt` 路由索引，打通“阅读 SOP → 在线算阈值/生成链接 → 粘贴进 Meta 后台”的实用闭环。

---

## V0.1.2（2026-11-27）— 第 4 章样板章重构与核心章节写作标准沉淀

### 已完成内容
1. **[第 4 章样板章重构](/b2b-meta-ads/chapters/04-conditional-lead-form/)**：
   - 按“老板 30 秒决策框（CPL vs CPQL + 适用/过度拦截边界）→ 投手双场景一键复制区（标准批发/OEM + 工业设备/元器件）→ `如果 X → 排查 Y → 动作 Z` 排错决策树 → 关联 `experiments/` 的 `[Observed]` 实盘占位表与克制收口”四段式倒金字塔全面重写；
   - 保持零虚构实盘数据原则，所有未实测对比指标统一填 `[待补充实盘数据]`。
2. **写作规范固化（[AGENTS.md](https://github.com/Owen-Systems/owengo-playbook/blob/main/AGENTS.md)）**：
   - 新增“核心章节升级规范（样板章标准）”，将第 4 章的四段式结构锁定为后续升级第 5 章、第 3 章的统一标准。

---

## V0.1.1（2026-11-27）— 深度内容补强与门面精修

### 已完成内容
1. **核心章节实战边界与排错补强**：
   - **[第 1 章](/b2b-meta-ads/chapters/01-algorithm-and-mindset/)**：补充适用范围与 CPL、CPQL 核算公式，预留实盘对照表。
   - **[第 2 章](/b2b-meta-ads/chapters/02-account-and-sandbox/)**：新增“2.6 账户防封、合规红线与资产备份”，覆盖英文 Privacy Policy URL、医学/专利措辞拒审雷区及 BM 像素与备用广告账户隔离策略。
   - **[第 4 章](/b2b-meta-ads/chapters/04-conditional-lead-form/) & [模板 08](/b2b-meta-ads/templates/08-conditional-form-and-wa-link/)**：新增“跨品类 Q2 拦截题改写对照表”（覆盖高客单设备 `MOQ=1`、大宗原材/包材、OEM/ODM 定制）以及“高摩擦导致花不出钱 / CPL 飙升”的 3 步阶梯排查路径。
   - **[第 5 章](/b2b-meta-ads/chapters/05-nocode-capi-loop/) & [模板 10](/b2b-meta-ads/templates/10-make-capi-webhook-blueprint/)**：新增小预算账户 CAPI 中间事件替代方案、海外 `Google Sheets` 与国内`飞书多维表格`双栈落地差异说明，以及上线前 4 步测试验收清单。
2. **视觉、门面与 SEO/GEO 实体强化**：
   - 新增全链路闭环架构图（`/images/b2b-meta-loop.svg`）嵌入首页与第 5 章，直观串联素材、表单、Make 与 CAPI 反馈环；
   - 新增 `1200×630` 静态分享封面图（`/og-cover.png`）、自定义中文 `404.md`、以及绑定 `Owen Systems` 与 `https://owengo.space` 的 JSON-LD 结构化数据；
   - 将侧边栏“配套模板库（12 份）”设为默认折叠，突出 7 大主线章节，并清理 `README.md` 未填社媒占位符。

---

## V0.1（2026-11-27）— 文档站初始化、架构对齐与核心 SOP 迁移

### 已完成内容
1. **工程与多册扩展底座**：
   - 基于 Astro Starlight 完成纯静态简体中文文档站搭建，正式域名锁定为 `https://playbook.owengo.space`；
   - 将《外贸 B2B Meta 广告实战指南》作为 OwenGo Playbook 第一册独立挂载于 `/b2b-meta-ads/` 路径下，预留同域名扩展多册实战指南的路由空间；
   - 启用站内静态全文检索（Pagefind）、`robots.txt`、`sitemap-index.xml`、面向 AI 检索的 `/llms.txt` 与 GitHub 仓库入口（`Owen-Systems/owengo-playbook`）。
2. **全书 7 大核心章节结构搭建**：完成第 1 章至第 7 章完整框架与“必备脱敏截图（`[Pending]`）”清单初始化。
3. **核心 SOP 草稿（附件 A–D）正式迁入**：
   - **第 2 章 / 模板 02、03、04、11**：迁入 Tier 1/2/3 国家梯队划分与必排黑名单、ABO 冷启动沙盒参数、三层级广告命名规范与字典、冷启动 12 项上线自检表。
   - **第 3 章 / 模板 05、06**：迁入前 3 秒防 C 端拍摄剪辑 3 铁律、气动升降桌 3 套中英文完整分镜脚本（示意案例）及工厂 B-Roll 10 镜清单。
   - **第 4 章 / 模板 08**：迁入 Higher Intent + Conditional Logic Q1–Q4 英文问题库、分支跳转逻辑与 End Card A/B（含 `wa.me` 预填链接格式）。
   - **第 5 章 / 模板 09、10**：迁入 Meta Lead ID 归因字段、国际区号单引号防公式报错处理、`REGEXREPLACE` 一键 WhatsApp 公式，以及 Make + 飞书/Google Sheets + CAPI `QualifiedLead` 双向回传参数规范。
   - **第 6 章 / 模板 11**：迁入 Post ID 提取 2 种标准方法、CBO 常青放量池架构与 3 套 Automated Rules 参数表（标注为参考阈值）。
   - **第 7 章 / 模板 12**：迁入业务员 5 分钟 WhatsApp 破冰英文模板与 48 小时线索分级 SLA 框架。
4. **脱敏实战实验区与工程规范初始化**：建立 `[Observed]` 实验记录标准、`EXP-YYYYMM-NN` 标准模板，以及根目录 `AGENTS.md` 和 `.docx` 本地草稿 `.gitignore` 隔离规则。

---

## 后续版本迭代路线（规划）

> 注：以下迭代顺序以真实投放测试进度为准，所有新增截图与指标均须先完成脱敏与 `[Observed]` 核验后再并入对应版本。

第 2–7 章已全部完成四段式样板章结构。后续 V0.2–V0.4 聚焦 `[Observed]` 真实投放数据、真实脱敏截图及由此驱动的实盘校准。

- **V0.2（素材与表单验证）**。补齐第 3、4 章的首批脱敏截图与 `[Observed]` 对照数据。
- **V0.3（技术闭环验证）**。补齐第 5 章 Make 节点连线、表格入库与 Events Manager 回传状态的真实脱敏截图，并记录验证结果。
- **V0.4（全书实盘校准）**。补齐第 1、2、6、7 章脱敏报表及 WhatsApp 破冰实录，在 [脱敏实战实验区](/b2b-meta-ads/experiments/) 录入可核验记录。
