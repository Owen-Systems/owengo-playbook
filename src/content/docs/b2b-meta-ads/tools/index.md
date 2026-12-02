---
title: 在线实战工具总览（零后端纯静态）
description: 面向外贸 B2B 投手的 6 款浏览器本地工具，涵盖 CPQL 规则、WhatsApp 预填链接、广告命名、CAPI 与群卡片 JSON、国家梯队与条件表单分支自检。
---

:::note[运行与隐私说明]
本工具区全部组件均在你的浏览器本地即时计算，**零后端接口、零数据上传、零外部统计跟踪**，可放心填入真实的订单毛利与手机号进行参数测算和真机测试；生成 CAPI / Webhook 配置时切勿向公开仓库提交真实 Access Token。
:::

## 已上线工具（V0.1.7 · 共 6 款）

| 工具名称 | 核心用途 | 对应章节 / 模板 |
| :--- | :--- | :--- |
| [**B2B CPQL 算账与自动化规则阈值计算器**](/b2b-meta-ads/tools/cpql-rule-calculator/) | 根据单笔毛利、获客占比、成单率与表单有效率，一键换算账户专属的 `Target CPQL`、`Target CPL`、ABO/CBO 预算及 Meta 后台 3 套风控规则参数 | [第 1 章](/b2b-meta-ads/chapters/01-algorithm-and-mindset/) · [第 6 章](/b2b-meta-ads/chapters/06-scaling-and-risk-rules/) · [模板 11](/b2b-meta-ads/templates/11-automated-rules-and-reporting/) |
| [**WhatsApp B2B 预填话术链接生成器**](/b2b-meta-ads/tools/wa-link-generator/) | 自动剥离手机号中的 `+` 号、空格与横杠，将英文话术转为合规 `%20` 编码的 `wa.me` 链接，并支持新窗口真机试跳 | [第 4 章](/b2b-meta-ads/chapters/04-conditional-lead-form/) · [模板 08](/b2b-meta-ads/templates/08-conditional-form-and-wa-link/) · [第 7 章](/b2b-meta-ads/chapters/07-sales-follow-up-sop/) |
| [**Meta 三层级广告命名生成器**](/b2b-meta-ads/tools/naming-generator/) | 对齐模板 03 词典，实时拼接 Campaign / Ad Set / Ad 规范名称、自动转驼峰 Hook 并清洗破坏拆分归因的下划线，支持复制 TSV 表格行 | [第 2 章](/b2b-meta-ads/chapters/02-account-and-sandbox/) · [模板 03](/b2b-meta-ads/templates/03-naming-convention-generator/) · [模板 04](/b2b-meta-ads/templates/04-launch-preflight-checklist/) |
| [**CAPI QualifiedLead 与飞书/企微群卡片 JSON 生成器**](/b2b-meta-ads/tools/capi-payload-builder/) | 生成可直接粘贴进 Make HTTP 模块的 Meta CAPI CRM 请求体与飞书互动卡片 / 企微 Markdown 合法 JSON，含安全提醒与卡片预览 | [第 5 章](/b2b-meta-ads/chapters/05-nocode-capi-loop/) · [模板 10](/b2b-meta-ads/templates/10-make-capi-webhook-blueprint/) · [模板 09](/b2b-meta-ads/templates/09-lead-tracker-capi-sheet/) |
| [**国家梯队与必排黑名单一键复制器**](/b2b-meta-ads/tools/country-tier-builder/) | 按梯队复制投放、排除名单及 ISO 摘要，核对跨梯队混选、名单冲突、GCC 语言与参考预算 | [第 2 章](/b2b-meta-ads/chapters/02-account-and-sandbox/) · [模板 02](/b2b-meta-ads/templates/02-country-tiers-blacklist/) · [模板 04](/b2b-meta-ads/templates/04-launch-preflight-checklist/) |
| [**条件表单分支逻辑自检器**](/b2b-meta-ads/tools/form-logic-checker/) | 双场景核对表单基础配置、Q1–Q4 放行与拦截路径，复制自检报告与分支摘要 | [第 4 章](/b2b-meta-ads/chapters/04-conditional-lead-form/) · [模板 08](/b2b-meta-ads/templates/08-conditional-form-and-wa-link/) · [模板 04](/b2b-meta-ads/templates/04-launch-preflight-checklist/) |

---

## 后续工具方向

V0.1 规划的交互工具已全部上线，后续工具将按真实实验反馈迭代。
