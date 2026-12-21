---
title: Facebook 广告如何加预算与设置自动规则？｜第 6 章
description: 核对 ABO 测试、Post ID 兼容性与 CBO 预算，在启用自动止损前检查样本和销售延迟。
---

## 一、老板 30 秒决策框（TL;DR）

:::note[把测试预算与放量预算分开管理]
ABO 胜出后，优先把兼容的胜出 `Post ID` 放入独立 CBO 常青池，保留原帖社交证明，同时保留 ABO 的测试基线。在原测试组直接把预算放大到 2–4 倍属于大幅编辑，可能重新进入学习、放大 CPL 波动。CBO 让预算在已验证资产间分配，再由三套规则限定损失与加减预算；**不保证成本必然下降，也不继承原组学习状态**。[Meta 对学习期重大编辑的提示](https://secure.facebook.com/business/tools/ads-manager/tips?locale=en_GB)
:::

| 决策状态 | 明确触发条件 | 对应管理动作 |
| :--- | :--- | :--- |
| **何时晋级 CBO** | 按参考窗口观察 48–72h，素材已有 3–5 个经销售核验的合格 B 端线索，CPL / CPQL 在自身门槛内 | 核验 Post ID 与表单兼容性，迁入同梯队常青池；这些数量是配置示例，不是统计显著性证明 |
| **何时留在 ABO 继续赛马或淘汰** | 尚无足够合格样本、质量待核验，或已触发预设止损线 | 留组补足观察；触及止损线则关停，不凭少量低价表单晋级 |
| **不可突破底线** | 所有放量系列启用前 | 必须先按自身 Target CPL 换算 3 套规则阈值；夜间必须挂规则 1 止损；不得跨梯队混投 |

## 二、投手一键复制区（双场景模板）

![ABO 赛马测试到 CBO 常青池放量流转图](/images/abo-to-cbo-flow.svg)

> 以下全部预算、年龄、观察窗口与规则参数都是**配置示例 / 参考阈值（源自初始 SOP 草稿，实盘前需按品类与目标 CPL 校准）**，不是账户实测表现。字段按账户实际界面核对。

### 场景 A：标准批发 / OEM（参考目标 CPL 换算）

先用 [CPQL 与规则阈值计算器](/b2b-meta-ads/tools/cpql-rule-calculator/) 根据真实毛利与漏斗估算 Target CPL，再将下方占位符换成账户币种的数值。公式是配置说明，不能直接粘贴为 Meta 条件表达式。未知输入保留待核验，不把计算结果当实测。

```text
配置示例 / 参考阈值（实盘按自身门槛校准）
T = [自身 Target CPL]
Rule 1 / 夜间与日常止损
  Scope: All active ads
  Time Range: Today
  Conditions (AND): Amount Spent > 1.5*T; Leads < 1
  Action: Turn off ads
  Schedule: Continuously
Rule 2 / CBO 阶梯加预算
  Scope: Selected CBO campaigns
  Time Range: Last 3 days, excluding today
  Conditions (AND): Leads > 3; CPL < T; Frequency < 2.5
  Action: Increase daily budget by 15%
  Maximum daily budget: [负责人批准的硬上限]
  Schedule: Daily 08:00（广告账户时区；每日至多一次）
Rule 3 / 成本劣变保护
  Scope: Selected CBO campaigns
  Time Range: Last 3 days, excluding today
  Conditions (AND): CPL > 1.45*T; Amount Spent > 2.5*T
  Action: Decrease daily budget by 15%
  Minimum daily budget: [负责人批准的保底下限]
  Schedule: Daily（每日至多一次，与规则 2 错开）
```

### 场景 B：高客单工业设备（高毛利低频单）

高毛利不能直接等于可高价买表单。先按合格成单率及有效率换算 T，并由工程销售核验真实应用。低频样本不宜仅凭 CPL 自动加预算；本配置让规则 2 先通知负责人，审核 CPQL 后才晋级自动加预算。

```text
配置示例 / 参考阈值（实盘按自身门槛校准）
T = [工业设备自身 Target CPL，按毛利 / 获客占比 / 成单率 / 有效率换算]
Rule 1 / 必须启用夜间止损
  Scope: All active ads
  Time Range: Today
  Conditions (AND): Amount Spent > 1.5*T; Leads < 1
  Action: Turn off ads
  Schedule: Continuously
Rule 2 / 低频样本放量审核
  Scope: Selected CBO campaigns
  Time Range: Last 3 days, excluding today
  Conditions (AND): Leads > 3; CPL < T; Frequency < 2.5
  Action: Send notification only
  人工核验: Qualified / CPQL / 工况匹配 / 工程销售承接能力
  审核通过后: 切换为 Increase daily budget by 15%
  Maximum daily budget: [审批上限]
  Schedule: Daily 08:00（广告账户时区；每日至多一次）
Rule 3 / 成本劣变保护
  Scope: Selected CBO campaigns
  Time Range: Last 3 days, excluding today
  Conditions (AND): CPL > 1.45*T; Amount Spent > 2.5*T
  Action: Decrease daily budget by 15%
  Minimum daily budget: [审批下限]
  Schedule: Daily（每日至多一次，与规则 2 错开）
```

以上比例沿用 [计算器](/b2b-meta-ads/tools/cpql-rule-calculator/) 的参考换算口径；下方保留草稿美元阈值供对照，不能与换算后配置混用。Leads 是表单数量，不等于 Qualified；自动规则字段不支持的组合改用通知加人工审核，不得假设已生效。上线后核对规则执行历史、时区、范围与硬上限。

### 6.1 48~72 小时冷启动赛马裁决与止损标准

在新素材进入第 2 章的 ABO 测试沙盒后，按以下节律执行裁决（以下均为 **参考阈值**，需按目标 CPL 比例换算）：

1. **观察周期**：给足 **48~72 小时**，不在上线几小时内仅凭几美元波动手痒关停；
2. **明确止损线**：单条素材累计花费达到 **1~1.5 倍目标 CPL** 且 **0 表单**，同时 **CTR 低于 0.8%** 时，果断关停该条素材，把预算让给同组其他变体；
3. **晋级标准**：当某条素材稳定跑出 **3~5 个合格 B 端线索** 时，不要暴力拉高原 ABO 组预算，而是提取它的 `Post ID` 进入 CBO 常青池。

---

### 6.2 提取胜出素材 `Post ID`（锁定社交证明）的 2 种标准方法

重新上传素材会创建新贴文，不能假定继承原帖互动。对兼容格式，通过 `Post ID` 复用可保留原帖关联的点赞与评论等社交证明；不代表继承原广告组学习状态：

- **方法一（预览链接法）**：在 Ads Manager 中选中胜出广告点击 **Preview（预览）** → 点击右上角分享菜单中的 **Share a link → Facebook post with comments** → 从打开的网页 URL 末尾提取数字 ID；
- **方法二（Business Suite 后台法）**：进入 **Meta Business Suite → Content / Posts（或 Page Posts → Ads Posts）**，找到对应广告贴，复制后台显示的完整贴文 ID（不要凭数字长度猜测，也不要复制广告 ID）。

在后续建立 CBO 放量广告时，创建 Ad 层级不再重新上传视频，而是选择 **`Use Existing Post（使用现有贴文）`** 并填入该 `Post ID`。

---

### 6.3 搭建 CBO 常青放量池（防偏食与素材代谢）

CBO（Advantage+ Campaign Budget）常青池负责承接所有从 ABO 跑出来的胜出资产，核心配置如下：

1. **起步预算（参考阈值）**：设为单个胜出 ABO 组日预算的 **3~5 倍**（例如单组测试 `$40/天` 时，CBO 起步设 `$120~$150/天`）；
2. **设置 `Ad Set Spend Limits` 防偏食**：CBO 必须保持同梯队；如果池内包含多个国家组或不同受众组，务必为各 Ad Set 设置 **每日最低花费保底（如总预算的 `30%~50%`）**，防止预算过度集中；各组最低花费之和不得超过总预算，不能给每组都机械设置 50%。最低花费不保证交付；
3. **动态保持 3~5 条胜出素材代谢**：常青池不是一劳永逸，每周向池内补充经过 ABO 验证的新胜出 `Post ID`；当某条素材的 **频次（Frequency）超过 `2.5~3.0`** 且 **CPL 连续 3 天上涨** 时，果断关停替换，防止受众审美疲劳。

---

### 6.4 3 套自动化风控规则（Automated Rules）参数

在 Meta Ads Manager 的 **Automated Rules（自动化规则）** 中预先配置以下 3 套规则，由系统替你全天候看盘。

:::caution[参考阈值提示]
下表中的 `$45`、`$35`、`$50`、`$80`、`$300`、`$60` 均源自初始草稿中“假设目标 CPL ≈ $30~$35”的 **参考阈值**。配置进自己账户时，**务必**按上方模板重新换算：规则 1 花费线 `1.5 × T`，规则 2 CPL 目标线 `T`，规则 3 CPL 线 `1.45 × T` 且花费线 `2.5 × T`；预算上限与下限另由负责人批准。旧美元值只作草稿对照，不能当作换算后的配置。
:::

| 规则名称 | 应用范围 | 触发条件（Conditions） | 执行动作（Action） | 运行计划（Schedule） |
| :--- | :--- | :--- | :--- | :--- |
| **规则 1：夜间/日常素材止损** | 所有投放中广告（All active ads） | 今天花费 `> 1.5 倍目标 CPL`（参考：`> $45`）**且** Leads `< 1` | 关闭广告（Turn off ads） | 连续运行（Continuously） |
| **规则 2：胜出 CBO 自动加预算** | 指定 CBO 放量系列 | 过去 3 天（不含今天）Leads `> 3` **且** CPL `< 目标线`（参考：`< $35`）**且** 频次 `< 2.5` | 每日预算增加 **`15%`**（设定硬上限如 `$300`，每天最多执行一次） | 每天上午 **08:00** 定时运行 |
| **规则 3：成本劣变降级保护** | 指定 CBO 放量系列 | 过去 3 天 CPL `> 劣变红线`（参考：`> $50`）**且** 花费 `> $80` | 每日预算减少 **`15%`**（设定保底下限如 `$60`，每天最多执行一次） | 每日定时审计 |

---

### 6.5 每日 3 分钟自定义报表审计

不要使用 Meta 默认数据列看 B2B 效果（默认列塞满了参考价值有限的互动数字）。在 Ads Manager 自定义列中按漏斗顺序只看关键指标：
- **前端吸睛与过滤效率**：CPM、CTR (Link Click-Through Rate)、3-Second Video Plays 比例；
- **表单与后端质量指标**：Leads、Cost per Lead (CPL)、以及配合第 5 章 CAPI 回传后的 **Qualified Leads 与 CPQL（单条有效 B 端成本）**；
- **疲劳预警**：Frequency（频次）。

> 完整规则表与自定义列模板见：[模板 11：赛马止损决策表、自动化规则与 B2B 自定义数据列](/b2b-meta-ads/templates/11-automated-rules-and-reporting/)。

---

## 三、排错与边界清单（Decision Tree）

以下数值均是待校准的配置示例。

1. **如果提取不到 `Post ID` 或选择 `Use Existing Post` 时提示无法复用带条件表单的贴文 → 排查** Page / 广告账户权限、贴文 ID 是否误用广告 ID，以及原贴格式、目标和表单是否兼容 **→ 动作** 用两种提取法交叉核对并预览完整提交路径；仍不支持则新建绑定原合规表单的广告，单独记录新素材映射，不能宣称继承原帖互动。
2. **如果 CBO 常青池预算严重偏食，只把钱花给单个国家或单条旧素材 → 排查** 地区 / 广告花费、Qualified 与 CPQL，核对 Spend Limits 是否可用 **→ 动作** 跨梯队先拆系列；同梯队组可设总和不超过预算的保底，单条素材不足曝光则回独立 ABO 验证，不能用广告组限额保证每条素材均分。
3. **如果规则 1（夜间/日常止损）频繁误杀刚起量的新素材 → 排查** Target CPL 是否套用旧品类、Today 时区、表单归因延迟、执行范围和规则日志 **→ 动作** 修复统计或映射问题，再按已核验目标重新换算阈值；新素材回 ABO 控额测试，不关闭夜间规则裸跑。
4. **如果 CBO 池内主力素材 `Frequency > 2.5` 且 CPL 连续 3 天上涨（疑似素材疲劳） → 排查** 同口径窗口、受众重叠、销售质量与表单链路 **→ 动作** 确认疲劳后降级或停掉旧素材，补入 ABO 验证的新 Post ID；不要只靠扩大预算对抗疲劳。

## 四、实盘锚点与克制收口

### `[Observed]` 实盘对照表（待实测）

当前没有录入本对照的真实数据，`[Observed]` 仅预留记录结构，不代表已获得效果结论。请在 [脱敏实战实验区](/b2b-meta-ads/experiments/) 复制 [标准实验记录模板](/b2b-meta-ads/experiments/exp-template/) 建档。回填必须写明观测窗口、花费 / 展示 / 表单数及行业 / 客单 / 目标市场。组合对照只能评价整套流程，单项效果需另做单变量实验。

| 对照维度 | 对照组：ABO 原组直接翻倍加预算 | 实验组：Post ID 进 CBO + 3 套自动化风控 |
| :--- | :--- | :--- |
| 观测时间窗口 | `[待补充实盘数据]` | `[待补充实盘数据]` |
| 适用前提：行业 / 客单 / 目标市场 | `[待补充实盘数据]` | `[待补充实盘数据]` |
| 样本量：花费 / 展示 / 表单数 | `[待补充实盘数据]` | `[待补充实盘数据]` |
| CPL / Qualified 数 / CPQL | `[待补充实盘数据]` | `[待补充实盘数据]` |
| 规则触发次数 / 停投与预算变化 | `[待补充实盘数据]` | `[待补充实盘数据]` |
| Frequency / 素材更替 | `[待补充实盘数据]` | `[待补充实盘数据]` |

<details>
<summary>待补充真实脱敏素材清单（[Pending]）</summary>

- `[Pending: 待补充真实脱敏素材]` `Post ID` 提取红框指引与 `Use Existing Post` 填入界面截图
- `[Pending: 待补充真实脱敏素材]` Meta `Automated Rules` 3 套规则完整参数配置界面截图
- `[Pending: 待补充真实脱敏素材]` B2B 自定义数据列审计视图截图

</details>

---

### 本章配套工具、模板与下一步

- 在线工具（按自家毛利换算 3 套规则阈值）：[B2B CPQL 算账与自动化规则阈值计算器](/b2b-meta-ads/tools/cpql-rule-calculator/)
- 配套模板：[11 赛马止损决策表、3 套自动化规则与 B2B 自定义数据列](/b2b-meta-ads/templates/11-automated-rules-and-reporting/)
- 下一章：[第 7 章：临门一脚——外贸业务端承接、背调与 48 小时分级 SOP](/b2b-meta-ads/chapters/07-sales-follow-up-sop/)

---

> **版本与交流说明**：本章随实盘反馈在 [更新日志](/b2b-meta-ads/changelog/) 持续修订。公众号 / X / 微信入口见 [owengo.space](https://owengo.space)，工程问题也可通过 [仓库 Issues](https://github.com/Owen-Systems/owengo-playbook/issues) 反馈。
