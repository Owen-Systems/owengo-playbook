---
title: 第一册总览：《外贸 B2B Meta 广告实战指南》
description: OwenGo Playbook 第一册（V0.1.7）：聚焦 Meta Andromeda 算法下的 B2B 精准获客闭环（Broad + Conditional Logic + CAPI），含 7 章实战、12 份模板、6 款在线工具与脱敏实验区。
---

:::note[所属系列：OwenGo Playbook 第一册 · V0.1.7 · 2026-12-02 更新]
本手册独立挂载于 `/b2b-meta-ads/`，为 **Owen 的出海实战活文档（Living Playbook）** 的第一册主推实战指南。站点预留了独立路由结构，后续同域名 `https://playbook.owengo.space` 下新增其他出海专题手册时，本手册所有 URL 均可长期保持稳定不变。

第 2–7 章均已完成四段式样板章结构。本版上线条件表单分支逻辑自检器，补齐第 1 章与模板 04，并新增锚点、工具索引同步和广告账户 ID 校验。详见 [版本更新日志](/b2b-meta-ads/changelog/)。
:::

## 核心获客闭环：2026 外贸 B2B 三角模型

1. **[第 1–3 章] 素材即定向（Broad）**：在 Meta Andromeda 检索排序体系下放弃高 CPM 窄兴趣词，通过国家三梯队隔离与前 3 秒视觉贴纸（OCR）+ 英文 B 端行话口播（ASR）直接筛选采购商；
2. **[第 4 章] 表单加摩擦（Conditional Logic）**：用 `Higher Intent` + 条件逻辑在提交前硬拦截 C 端散客与低 MOQ 请求（`Close Form`），并通过手打公司官网/工作邮箱打破陈旧自动填充；
3. **[第 5–7 章] 转化回传与业务闭环（CAPI + SLA）**：通过 Make + 飞书/Google Sheets 打通 3 秒入库推送，在 48 小时内完成 `QualifiedLead` 反向回传驯化账户，并配套 CBO 常青放量、自动化止损规则与 5 分钟 WhatsApp 破冰。

---

## 全册阅读路径

### 一、核心实战（7 章）

| 章节 | 核心主题 | 关键交付与对应模板 |
| :--- | :--- | :--- |
| [第 1 章](/b2b-meta-ads/chapters/01-algorithm-and-mindset/) | 底层重构：为什么投的 Meta 全是散客与垃圾询盘？ | Andromeda 逻辑拆解、三类买家画像、[模板 01](/b2b-meta-ads/templates/01-buyer-persona-matrix/) |
| [第 2 章（样板章）](/b2b-meta-ads/chapters/02-account-and-sandbox/) | 防跑偏基建：国家梯度划分与冷启动沙盒 | 30 秒决策框、双场景沙盒、排错树、Tier 1/2/3 与黑名单、命名字典、[模板 02/03/04](/b2b-meta-ads/templates/02-country-tiers-blacklist/) |
| [第 3 章（样板章）](/b2b-meta-ads/chapters/03-creative-as-targeting/) | 素材即定向：用前 3 秒“劝退 C 端，吸住大 B” | 30 秒决策框、标准批发与工业设备双场景脚本、排错树、[模板 05/06/07](/b2b-meta-ads/templates/05-video-script-library/) |
| [第 4 章（样板章）](/b2b-meta-ads/chapters/04-conditional-lead-form/) | 询盘防火墙：高意向条件表单配置实战 | 30 秒决策框、双场景代码模板、排错树、[模板 08](/b2b-meta-ads/templates/08-conditional-form-and-wa-link/) |
| [第 5 章（样板章）](/b2b-meta-ads/chapters/05-nocode-capi-loop/) | 零代码闭环：秒级推送与 CAPI 回传驯化算法 | 30 秒决策框、Google/飞书双栈代码块、排错树、[模板 09/10](/b2b-meta-ads/templates/09-lead-tracker-capi-sheet/) |
| [第 6 章（样板章）](/b2b-meta-ads/chapters/06-scaling-and-risk-rules/) | 科学放量与夜间风控：ABO 到 CBO 常青池 | 30 秒决策框、双场景放量规则、排错树、Post ID 与 CBO、[模板 11](/b2b-meta-ads/templates/11-automated-rules-and-reporting/) |
| [第 7 章（样板章）](/b2b-meta-ads/chapters/07-sales-follow-up-sop/) | 临门一脚：业务承接、背调与 48 小时分级 SOP | 30 秒决策框、双场景破冰、排错树、背调与 48h 分级、[模板 12](/b2b-meta-ads/templates/12-whatsapp-scripts-and-sla/) |

### 二、在线工具、配套模板、实验区与版本日志

- **在线实战工具（零后端纯静态，共 6 款）**。前往 [在线工具总览](/b2b-meta-ads/tools/)，包含 [CPQL 与自动化规则阈值计算器](/b2b-meta-ads/tools/cpql-rule-calculator/)、[WhatsApp 预填链接生成器](/b2b-meta-ads/tools/wa-link-generator/)、[三层级广告命名生成器](/b2b-meta-ads/tools/naming-generator/)、[CAPI 与飞书/企微群卡片 JSON 生成器](/b2b-meta-ads/tools/capi-payload-builder/) 和 [国家梯队与必排黑名单一键复制器](/b2b-meta-ads/tools/country-tier-builder/)、[条件表单分支逻辑自检器](/b2b-meta-ads/tools/form-logic-checker/)。
- **直接取用可复制模板**：前往 [配套模板库总览（12 份）](/b2b-meta-ads/templates/)
- **追踪实盘 A/B 实验**：前往 [脱敏实战实验区](/b2b-meta-ads/experiments/) 与 [标准实验记录模板（EXP）](/b2b-meta-ads/experiments/exp-template/)
- **追踪每周修订进度**：查看 [版本更新日志（Changelog）](/b2b-meta-ads/changelog/)
