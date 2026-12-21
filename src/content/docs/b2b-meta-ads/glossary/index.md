---
title: Facebook 广告指标与实操术语速查｜CPL、CPQL、CAC 与 ROAS
description: 用同批次数据核算表单、合格询盘和新客成本，并提供 ABO/CBO、Broad、CAPI、Post ID 与外贸交易常用术语速查。
---

## 核心投放与核算指标

| 指标 | 计算口径 | 最容易看错的地方 |
| --- | --- | --- |
| CPM | 花费 ÷ 展示 × 1000 | 展示便宜不代表采购意向高 |
| 链接 CTR | 链接点击 ÷ 展示 | 全部点击还可能包括其他互动 |
| 链接 CPC | 花费 ÷ 链接点击 | 不用所有互动做分母 |
| CPL | 花费 ÷ 表单数 | 明确是否去重 |
| 有效率 | 合格数 ÷ 同口径表单数 | 待跟进单独列示 |
| CPQL | 花费 ÷ 合格数 | 无合格样本时留空 |
| 广告获客成本 | 广告费 ÷ 新客数 | 完整 CAC 还应纳入销售等成本 |
| ROAS | 归因收入 ÷ 广告费 | 收入未扣成本，不能当作利润 |

分母为零时均标记为不可计算。统一币种、归因窗口、产品和客户批次。[测算预算](/b2b-meta-ads/tools/cpql-rule-calculator/) · [排查低 CPL](/b2b-meta-ads/troubleshooting/low-cpl/)

## Meta 广告与外贸 B2B 实操术语

| 术语 | 含义与在本手册中的用法 | 关联页面 |
| --- | --- | --- |
| **ABO / CBO** | `ABO` 按广告组独立分配日预算（冷启动测素材与市场）；`CBO`（Advantage+ Campaign Budget）在系列层级自动分配预算（常青池承接胜出素材） | [第 2 章](/b2b-meta-ads/chapters/02-account-and-sandbox/) · [第 6 章](/b2b-meta-ads/chapters/06-scaling-and-risk-rules/) |
| **Broad（宽泛定向）** | 锁定国家、年龄与版位后，不勾选行业或职位兴趣词，改由前 3 秒画面贴纸和口播让买家自筛选 | [第 1 章](/b2b-meta-ads/chapters/01-algorithm-and-mindset/) · [第 3 章](/b2b-meta-ads/chapters/03-creative-as-targeting/) |
| **Higher Intent / Conditional Logic** | 即时表单模式：开启滑动提交确认与分支条件，让个人自用或低于起订量的回答直接跳转 `Close Form`（End Card B），不计入有效 `Lead` | [第 4 章](/b2b-meta-ads/chapters/04-conditional-lead-form/) · [分支自检器](/b2b-meta-ads/tools/form-logic-checker/) |
| **Post ID / Use Existing Post** | 广告贴文的唯一数字标识；放量时选择复用现有贴文可保留历史赞评互动，避免重新上传丢失社交证明 | [第 6 章](/b2b-meta-ads/chapters/06-scaling-and-risk-rules/) |
| **CAPI（Conversions API）** | Meta 服务端事件回传接口。B2B 即时表单场景下，销售核验为 `Qualified` 后携带 `Meta Lead ID` 回传 `QualifiedLead` 训练优化模型 | [第 5 章](/b2b-meta-ads/chapters/05-nocode-capi-loop/) · [JSON 生成器](/b2b-meta-ads/tools/capi-payload-builder/) |
| **Meta Lead ID** | 每条即时表单线索生成的 15–16 位唯一 ID。在表格中必须设成**纯文本**，防止末尾变成 `000` 导致回传匹配失败 | [模板 09](/b2b-meta-ads/templates/09-lead-tracker-capi-sheet/) |
| **Speed-to-Lead** | 从买家提交表单到业务员发出第一条有效联系消息的耗时；本手册按 5 分钟作为团队内部响应目标 | [第 7 章](/b2b-meta-ads/chapters/07-sales-follow-up-sop/) |
| **MOQ / BOQ / FOB / CIF** | `MOQ` 起订量；`BOQ` 工程量清单（常见于商业工程招标）；`FOB` 装运港船上交货价；`CIF` 成本加保险费与运费到岸价 | [模板 05](/b2b-meta-ads/templates/05-video-script-library/) · [模板 08](/b2b-meta-ads/templates/08-conditional-form-and-wa-link/) |
