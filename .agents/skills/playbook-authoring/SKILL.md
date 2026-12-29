---
name: playbook-authoring
description: Detailed chapter authoring template (4-part inverted pyramid modeled on Chapter 4) and full directory responsibility map for b2b-meta-ads-playbook (owengo-playbook). Load when writing, upgrading, or reorganizing Playbook chapters, templates, tools, or routes.
---

# Playbook Authoring Guide

Load this skill whenever upgrading or adding chapters, templates, experiments, tools, or routes in `b2b-meta-ads-playbook`.

## 核心章节升级规范（样板章标准）

后续升级 **第 5 章**、**第 3 章** 及其他核心实战章节时，统一以全站样板章 [src/content/docs/b2b-meta-ads/chapters/04-conditional-lead-form.md](src/content/docs/b2b-meta-ads/chapters/04-conditional-lead-form.md) 为模板，严格按**四段式倒金字塔结构**改写：

1. **首屏：老板 30 秒决策框（TL;DR）**
   - 直接用结论回答老板最关心的成本、ROI 逻辑或风控取舍，不堆砌铺垫背景；
   - 用清晰边界表给出“何时立即执行 / 何时过严或暂缓 / 不可突破底线”。
2. **中段：投手一键复制区（双场景模板）**
   - 把英文文案、脚本、字段结构、工作流节点参数或表单逻辑拆成可直接复制的代码块；
   - 按真实外贸业务差异拆分场景（如 **标准批发 / OEM 定制品** vs **工业设备 / 元器件**，或 **海外栈 vs 国内团队栈**），示例阈值必须注明“配置示例，实盘按自身门槛校准”。
3. **排错与边界清单（Decision Tree）**
   - 统一采用 `如果 X → 排查 Y → 动作 Z` 句式，聚焦一线高频卡点（花不出钱、垃圾填表、开口率低、CAPI 断链等），禁止泛泛而谈“注意优化”。
4. **底部：实盘锚点与克制收口**
   - 挂入 1 个关联至 `/b2b-meta-ads/experiments/` 与 `/b2b-meta-ads/experiments/exp-template/` 的 `[Observed]` 实盘观察对比表，无实盘数据时一律显式填 `[待补充实盘数据]`，截图槽保留 `[Pending: 待补充真实脱敏素材]`；
   - 章末仅留克制的版本更新指引与主理人联络入口（公众号 / X / 微信通过 `https://owengo.space` 与仓库 Issues 承接），严禁卖课或强推销话术。

---

## 目录职责地图

| 路径 | 职责说明 |
| :--- | :--- |
| `astro.config.mjs` | Starlight 全局配置、正式域名 `https://playbook.owengo.space`、简体中文根语言、分册侧边栏导航 |
| `src/content.config.ts` | Astro 7 Content Layer 文档集合配置（`docsLoader` + `docsSchema`） |
| `src/content/docs/index.mdx` | 全站首页（主推第一册《外贸 B2B Meta 广告实战指南》，明确当前版本与 `[Observed]` 承诺） |
| `src/content/docs/b2b-meta-ads/index.md` | 第一册总览页（`/b2b-meta-ads/` 挂载入口与完整阅读地图） |
| `src/content/docs/b2b-meta-ads/changelog.md` | 第一册版本迭代更新日志（每次实质更新必改） |
| `src/content/docs/about/` | 主理人说明与资料核验方法（平台资料 / 配置建议 / 实盘观察三分法与勘误入口） |
| `src/content/docs/b2b-meta-ads/troubleshooting/` | 问题诊断中心（总索引 + 6 篇按症状排查指南：零消耗、询盘质量、低成本无订单、WA 不回复、CAPI 断点、加预算成本） |
| `src/content/docs/b2b-meta-ads/chapters/` | 第一册 7 大核心实战章节（`01`–`07`，第 2–7 章均按四段式样板章结构维护） |
| `src/content/docs/b2b-meta-ads/templates/` | 第一册 12 份开箱即用 SOP 模板（`index.md` + `01`–`12`） |
| `src/content/docs/b2b-meta-ads/resources/` | 表格下载中心（4 份 UTF-8 with BOM CSV 空白跟进/复盘模板说明） |
| `src/content/docs/b2b-meta-ads/glossary/` | Facebook / Meta 广告核心指标口径速查表（CPM / CTR / CPL / CPQL / CAC / ROAS） |
| `src/content/docs/b2b-meta-ads/updates/` | 平台机制与后台选项变化核对记录 |
| `src/components/Head.astro` | Starlight `<head>` 覆盖组件：注入动态分享图、本地行为事件、页面级 JSON-LD（`TechArticle` / `WebApplication` / `BreadcrumbList`） |
| `src/components/tools/` | 零后端纯前端交互工具 Astro 组件（共 10 款，Client-side 计算、自检、二维码与链接编码） |
| `src/content/docs/b2b-meta-ads/tools/` | 第一册在线实战工具区（`/b2b-meta-ads/tools/` 挂载入口与 10 款工具页） |
| `src/content/docs/b2b-meta-ads/experiments/` | 第一册脱敏实战实验区（规范说明 + `exp-template.md` + 后续 `[Observed]` 实验记录） |
| `src/pages/rss.xml.ts` | 由 `changelog.md` 生成的版本订阅 RSS Feed（`/rss.xml`） |
| `src/scripts/` | 前端共享模块（`clipboard.ts` 复制反馈、`activity.ts` 本地粗粒度事件派发） |
| `scripts/` | 工程与发布脚本（`verify.mjs` 静态校验、`check-ui.mjs` Playwright 全站与交互测试、`check-live.mjs` 线上验收、`release.mjs` 人工审批发布、`search_review.py` GSC 复盘） |
| `public/downloads/` | 静态可下载配套模板文件（4 份 UTF-8 with BOM CSV 空白表） |
| `public/images/` | 架构图与分区 Open Graph 分享封面图（`b2b-meta-loop.svg`、`share-*.png`） |
| `public/robots.txt` | 搜索引擎抓取规则与 Sitemap 指引（`https://playbook.owengo.space/sitemap-index.xml`） |
| `public/llms.txt` | 面向 AI 搜索与大模型检索的站点结构索引 |
