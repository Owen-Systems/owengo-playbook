---
title: Facebook 外贸广告为什么总来个人买家？｜第 1 章
description: 按采购身份、需求与销售反馈定位低质量询盘，区分 CPL 和 CPQL，决定是否继续测试。
---

## 一、老板 30 秒决策框

先抽查同一产品、同一市场、同一跟进周期的询盘。把个人自用、企业试样、信息待补和无法联系分开。采购工程师可能先买一件做验证，直接按数量拦截会漏掉这类项目。

| 何时决定 | 先看什么 | 如何处理 |
| --- | --- | --- |
| 立即调整 | 个人自用集中出现在同一素材，开头只展示零售价格 | 明示用途与真实采购条件，其他设置不动 |
| 暂缓收紧 | 客户有图纸或测试计划，首单数量小 | 保留样品评估分支，让销售追问批量节点 |
| 不可突破的底线 | 还没给销售足够时间，或没有核实合格标准 | 保留待确认状态，不凭低 CPL 放量或凭邮箱域名拒单 |

### 有效询盘要花多少钱？

![CPL 与 CPQL 成本核算机制对比示意图](/images/cpql-funnel-economics.svg)

CPL = 花费 ÷ 提交数。CPQL = 花费 ÷ 合格询盘数。两者分母都按同一批次、同一去重规则统计。只有有效率的相对增幅大于 CPL 的相对增幅时，CPQL 才会下降（原值均为正）。没有合格询盘时，CPQL 留空。

用[获客成本计算器](/b2b-meta-ads/tools/cpql-rule-calculator/)检查目标能否覆盖毛利；跑出批次后用[销售漏斗与回报计算器](/b2b-meta-ads/tools/funnel-review/)核对实际成交与毛利，或直接去独立诊断站 [OWENGO. Audit（5 层询盘漏损自测器）↗](https://audit.owengo.space) 用 30 秒看清预算在哪个环节漏损最多。先确认工厂能稳定交付、素材有真实证据、业务员有能力接单，再确定测试投入。

## 二、投手一键复制区

[Meta 的 Andromeda 技术说明](https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/)介绍广告检索机制，不能据此断言某个字幕或口播会让系统只推给采购商。下面两组文案供买家自行判断是否匹配，请按实际业务替换。

### 标准批发与 OEM

~~~text
Opening: Sourcing for resale or a private label?
Question: What quantity are you planning for the first shipment?
Follow-up: Which market will you sell in?
~~~

### 工业设备与元器件

~~~text
Opening: Selecting parts for a production line?
Question: Is this for testing, replacement or a new installation?
Follow-up: Which specification should we check first?
~~~

### 三类 B 端买家画像拆解

在开始拍素材与写表单前，必须先明确你的广告究竟在跟哪一类买家对话。外贸 B2B 在 Meta 上主要触达以下三类核心买家：

1. **OEM / ODM 品牌商与进口商**：关注工厂研发、模具/结构定制能力、起订量（MOQ）、打样周期、合规认证与产能稳定性；
2. **区域批发商 / 工程承包商**：关注商业工程标准（如 BIFMA 等行业认证）、耐久测试、批量交期、整柜包装与当地招投标配套图纸/认证；
3. **跨境电商 / 零售大卖**：关注产品微创新差异化卖点、差异化毛利空间、低售后率（少退货）及扁平化打包带来的海运体积优化。

> 配套工具：可使用 [模板 01：外贸 B2B 三类买家画像与核心卖点映射表](/b2b-meta-ads/templates/01-buyer-persona-matrix/) 梳理自家产品的对应卖点。

---

## 三、排错与边界清单

- 如果兴趣越选越窄仍有散客 → 排查首帧与报价单位 → 对照测试明确批发用途的首帧，记录合格数。
- 如果用途写清仍有人误填 → 排查所有答案是否通往同一出口 → 用[表单自检器](/b2b-meta-ads/tools/form-logic-checker/)分别走一次自用、试样和批量路径。
- 如果询盘数增加但销售说质量差 → 排查重复和待跟进记录 → 统一[分级口径](/b2b-meta-ads/tools/lead-score/)，在相同窗口比较人工初筛工时与 CPQL。

## 四、[Observed] 实盘观察

[实验规范](/b2b-meta-ads/experiments/) · [实验记录模板](/b2b-meta-ads/experiments/exp-template/)

| 比较项 | 原首帧 | 明示采购用途 |
| --- | --- | --- |
| 时间、行业、客单与市场 | [待补充实盘数据] | [待补充实盘数据] |
| 花费、展示、表单、合格数与初筛工时 | [待补充实盘数据] | [待补充实盘数据] |

<details>
<summary>待补充真实脱敏素材清单（[Pending]）</summary>

首帧和销售核验记录：[Pending: 待补充真实脱敏素材]

</details>

[版本记录](/b2b-meta-ads/changelog/) · [联系 Owen](https://owengo.space) · [提交勘误](https://github.com/Owen-Systems/owengo-playbook/issues)
