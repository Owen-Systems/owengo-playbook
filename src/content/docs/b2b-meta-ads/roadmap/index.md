---
title: 首次上线 7 天落地排期｜老板、投手与业务分工
description: 把 7 章指南、12 份模板和 10 款免费工具按 Day 1–7 排成可执行上线日程，明确老板、投手、业务与技术每日交付物。
---

刚决定用 Meta（Facebook）开发外贸 B2B 询盘时，最容易出现的混乱是“素材还没拍、表格没连好就急着开跑”。按下表用 7 天逐项验收，可以把试错边界先锁住。

:::note[开始前 3 条纪律]
1. **不跨梯队混投**：Tier 1 / 2 / 3 拆开建广告组，避免预算被便宜地区吸走；
2. **不跳过模拟测试**：上线前必须用 Meta Lead Ads Testing Tool 跑通一条“提交 → 入库 → 群通知 → 回传”模拟单；
3. **48 小时必分级**：业务员不按时标记 `Qualified / Junk`，后续 CAPI 回传就无法驯化算法。
:::

## Day 1–7 团队执行排期表（配置示例）

| 天数 | 负责角色 | 核心动作 | 当日交付物 | 对应指南与工具 |
| :--- | :--- | :--- | :--- | :--- |
| **Day 1** | **老板 + 主管** | 定目标市场、算毛利边界与可承受有效成本，确认团队能做到 5 分钟响应 | 目标 CPQL / CPL 测算摘要、首期测试市场梯队 | [第 1 章](/b2b-meta-ads/chapters/01-algorithm-and-mindset/) · [获客成本计算器](/b2b-meta-ads/tools/cpql-rule-calculator/) · [模板 01](/b2b-meta-ads/templates/01-buyer-persona-matrix/) |
| **Day 2** | **投手 + 行政** | 补齐 Facebook Page 5 项信任背书、独立站英文 Privacy Policy 与 BM 多管理员备份，锁定市场排除列表与命名字典 | 国家纳入/排除清单、三层级命名字典 | [第 2 章](/b2b-meta-ads/chapters/02-account-and-sandbox/) · [国家名单工具](/b2b-meta-ads/tools/country-tier-builder/) · [命名生成器](/b2b-meta-ads/tools/naming-generator/) |
| **Day 3** | **拍摄 / 投手** | 集中拍摄车间与测试 B-Roll 10 镜，剪辑 3 条同切角前 3 秒防 C 端视频 + 1 组参数轮播图，检查合规词（避免医疗/未授权专利） | 首轮 4 条可上线素材与英文正文 | [第 3 章](/b2b-meta-ads/chapters/03-creative-as-targeting/) · [模板 05](/b2b-meta-ads/templates/05-video-script-library/) · [模板 06](/b2b-meta-ads/templates/06-factory-broll-shotlist/) · [模板 07](/b2b-meta-ads/templates/07-english-ad-copy-library/) |
| **Day 4** | **投手** | 配置 `Higher Intent` + `Conditional Logic` 表单（Q1–Q4），生成 End Card A 的 WhatsApp 预填链接并做真机试跳 | 自检通过的表单草稿与 `wa.me` 链接 | [第 4 章](/b2b-meta-ads/chapters/04-conditional-lead-form/) · [分支自检器](/b2b-meta-ads/tools/form-logic-checker/) · [WA 链接工具](/b2b-meta-ads/tools/wa-link-generator/) · [模板 08](/b2b-meta-ads/templates/08-conditional-form-and-wa-link/) |
| **Day 5** | **技术 / 投手** | 导入询盘表头 CSV（`Meta Lead ID` 设为文本），配置 Make + 飞书/Sheets 正向通知与反向 `QualifiedLead` CAPI，跑通 1 条模拟单 | 接收成功截图（`events_received: 1`）与群卡片测试图 | [第 5 章](/b2b-meta-ads/chapters/05-nocode-capi-loop/) · [JSON 生成器](/b2b-meta-ads/tools/capi-payload-builder/) · [模板 09](/b2b-meta-ads/templates/09-lead-tracker-capi-sheet/) · [模板 10](/b2b-meta-ads/templates/10-make-capi-webhook-blueprint/) |
| **Day 6** | **业务 + 投手** | 业务员演练 5 分钟破冰与 3 分钟背调；团队共同核对 12 项上线检查表并正式开启 ABO 冷启动（挂好规则 1 夜间止损） | 12 项检查交接报告、ABO 沙盒上线运行 | [上线检查表](/b2b-meta-ads/tools/launch-checklist/) · [模板 12](/b2b-meta-ads/templates/12-whatsapp-scripts-and-sla/) · [第 6 章](/b2b-meta-ads/chapters/06-scaling-and-risk-rules/) |
| **Day 7** | **全员复盘** | 确认所有线索均在 48h 内完成分级与背调；按批次记录表复盘 48–72h 数据，异常按诊断中心单变量排查 | 首周批次复盘表或 `EXP` 实验归档 | [第 7 章](/b2b-meta-ads/chapters/07-sales-follow-up-sop/) · [销售漏斗计算器](/b2b-meta-ads/tools/funnel-review/) · [表格下载](/b2b-meta-ads/resources/) · [问题诊断中心](/b2b-meta-ads/troubleshooting/) |

## 上线后遇到异常怎么走？

- **零消耗 / 展示极少** → [广告花不出去钱排查](/b2b-meta-ads/troubleshooting/no-delivery/)
- **散客多 / 质量差** → [询盘质量差排查](/b2b-meta-ads/troubleshooting/lead-quality/)
- **提交多但没订单** → [低 CPL 没订单排查](/b2b-meta-ads/troubleshooting/low-cpl/)
- **WA 不回复** → [客户不回复 WhatsApp 排查](/b2b-meta-ads/troubleshooting/no-reply/)
- **CAPI 回传失败** → [回传断点排查](/b2b-meta-ads/troubleshooting/capi-check/)
