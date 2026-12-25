---
title: 外贸广告免费工具｜预算、询盘分级与 WhatsApp
description: 面向外贸 B2B 投手的 10 款浏览器本地工具，涵盖询盘评分、CPQL 规则、WhatsApp 预填链接、广告命名、CAPI 与群卡片 JSON、国家梯队与条件表单分支自检。
---

> 参考阈值（源自初始 SOP 草稿，实盘前需按品类与目标 CPL 校准）。

:::note[运行与隐私说明]
计算在浏览器内完成，不向本站上传输入值。主动打开 WhatsApp 链接会将号码与预填内容交给 WhatsApp。请勿在测试中填写令牌或客户隐私。
:::

## 按任务选择

- **投放前**　[反推预算](/b2b-meta-ads/tools/cpql-rule-calculator/) → [核对市场](/b2b-meta-ads/tools/country-tier-builder/) → [广告命名](/b2b-meta-ads/tools/naming-generator/) → [上线检查](/b2b-meta-ads/tools/launch-checklist/)
- **选择接单方式**　网站用 [UTM 参数](/b2b-meta-ads/tools/utm-builder/)，即时表单用 [分支自检](/b2b-meta-ads/tools/form-logic-checker/)，会话入口用 [WhatsApp 二维码](/b2b-meta-ads/tools/wa-link-generator/)。
- **接到询盘后**　[核对采购信息](/b2b-meta-ads/tools/lead-score/) → [检查回传结构](/b2b-meta-ads/tools/capi-payload-builder/) → [复盘成交](/b2b-meta-ads/tools/funnel-review/)

## 工具清单（V0.3.3 · 共 10 款）

| 工具名称 | 核心用途 | 对应章节 / 模板 |
| :--- | :--- | :--- |
| [**B2B CPQL 算账与自动化规则阈值计算器**](/b2b-meta-ads/tools/cpql-rule-calculator/) | 根据单笔毛利、获客占比、成单率与表单有效率，一键换算账户专属的 `Target CPQL`、`Target CPL`、ABO/CBO 预算及 Meta 后台 3 套风控规则参数 | [第 1 章](/b2b-meta-ads/chapters/01-algorithm-and-mindset/) · [第 6 章](/b2b-meta-ads/chapters/06-scaling-and-risk-rules/) · [模板 11](/b2b-meta-ads/templates/11-automated-rules-and-reporting/) |
| [**国家梯队与地区排除一键复制器**](/b2b-meta-ads/tools/country-tier-builder/) | 按梯队复制投放、排除名单及 ISO 摘要，核对跨梯队混选、名单冲突、GCC 语言与参考预算 | [第 2 章](/b2b-meta-ads/chapters/02-account-and-sandbox/) · [模板 02](/b2b-meta-ads/templates/02-country-tiers-blacklist/) · [模板 04](/b2b-meta-ads/templates/04-launch-preflight-checklist/) |
| [**Meta 三层级广告命名生成器**](/b2b-meta-ads/tools/naming-generator/) | 对齐模板 03 词典，实时拼接 Campaign / Ad Set / Ad 规范名称、自动转驼峰 Hook 并清洗破坏拆分归因的下划线，支持复制 TSV 表格行 | [第 2 章](/b2b-meta-ads/chapters/02-account-and-sandbox/) · [模板 03](/b2b-meta-ads/templates/03-naming-convention-generator/) · [模板 04](/b2b-meta-ads/templates/04-launch-preflight-checklist/) |
| [**Facebook 广告上线检查表**](/b2b-meta-ads/tools/launch-checklist/) | 逐项核对 12 个发布条件，复制通过、待核实与需整改清单 | [第 2 章](/b2b-meta-ads/chapters/02-account-and-sandbox/) · [模板 04](/b2b-meta-ads/templates/04-launch-preflight-checklist/) |
| [**UTM 链接生成器**](/b2b-meta-ads/tools/utm-builder/) | 为网站落地页设置广告来源、媒介、活动与素材，保留其他查询参数及锚点 | [第 2 章](/b2b-meta-ads/chapters/02-account-and-sandbox/) · [广告命名](/b2b-meta-ads/tools/naming-generator/) |
| [**条件表单分支逻辑自检器**](/b2b-meta-ads/tools/form-logic-checker/) | 双场景核对表单基础配置、Q1–Q4 放行与拦截路径，复制自检报告与分支摘要 | [第 4 章](/b2b-meta-ads/chapters/04-conditional-lead-form/) · [模板 08](/b2b-meta-ads/templates/08-conditional-form-and-wa-link/) · [模板 04](/b2b-meta-ads/templates/04-launch-preflight-checklist/) |
| [**WhatsApp B2B 预填话术链接与二维码生成器**](/b2b-meta-ads/tools/wa-link-generator/) | 自动剥离手机号中的 `+` 号、空格与横杠，将英文话术转为合规 `%20` 编码的 `wa.me` 链接，本地生成 PNG 二维码并支持新窗口真机试跳 | [第 4 章](/b2b-meta-ads/chapters/04-conditional-lead-form/) · [模板 08](/b2b-meta-ads/templates/08-conditional-form-and-wa-link/) · [第 7 章](/b2b-meta-ads/chapters/07-sales-follow-up-sop/) |
| [**B2B 询盘质量评分器**](/b2b-meta-ads/tools/lead-score/) | 按采购用途、规格、起订量、排期与联系授权核对下一步跟进动作并复制分级结论 | [第 7 章](/b2b-meta-ads/chapters/07-sales-follow-up-sop/) · [模板 12](/b2b-meta-ads/templates/12-whatsapp-scripts-and-sla/) |
| [**CAPI QualifiedLead 与飞书/企微群卡片 JSON 生成器**](/b2b-meta-ads/tools/capi-payload-builder/) | 生成可直接粘贴进 Make HTTP 模块的 Meta CAPI CRM 请求体与飞书互动卡片 / 企微 Markdown 合法 JSON，含安全提醒、本地 SHA-256 测试与卡片预览 | [第 5 章](/b2b-meta-ads/chapters/05-nocode-capi-loop/) · [模板 10](/b2b-meta-ads/templates/10-make-capi-webhook-blueprint/) · [模板 09](/b2b-meta-ads/templates/09-lead-tracker-capi-sheet/) |
| [**外贸销售漏斗与广告回报计算器**](/b2b-meta-ads/tools/funnel-review/) | 核对从表单到成交的转化率、有效成本、ROAS 和扣除广告费后的剩余毛利 | [第 1 章](/b2b-meta-ads/chapters/01-algorithm-and-mindset/) · [成本计算器](/b2b-meta-ads/tools/cpql-rule-calculator/) |

- **独立配套诊断工具（站外链接）**：[5 层询盘漏损自测器（audit.owengo.space）↗](https://audit.owengo.space) — 面向老板 30 秒估算从广告点击到成交各层的询盘流失与预算空间。

[下载团队复盘表](/b2b-meta-ads/resources/) · [按问题排查](/b2b-meta-ads/troubleshooting/)
