---
title: 03 Meta 广告三层级命名生成器与字典
description: 对应第 2 章：Campaign / Ad Set / Ad 三层级标准命名公式、切角/格式/载体缩写字典及表格自动拼接公式。
---

> 参考阈值（源自初始 SOP 草稿，实盘前需按品类与目标 CPL 校准）。

> 对应章节：[第 2 章：防跑偏基建与冷启动沙盒](/b2b-meta-ads/chapters/02-account-and-sandbox/) ｜ 在线工具：[**Meta 三层级广告命名生成器（交互生成与一键复制）**](/b2b-meta-ads/tools/naming-generator/) ｜ 状态：SOP 已就绪（源自附件草稿 A.3）

## 1. 三层级命名公式与标准示例

| 层级 | 标准命名结构 | 正确示范 |
| :--- | :--- | :--- |
| **Campaign（广告系列）** | `[产品]_[预算模式]_[地区梯队]_[目标]_[上线年月]` | `Desk_ABO_T1-US_Leads_202611`<br/>`Desk_CBO_T1-Scale_ConvLeads_202612` |
| **Ad Set（广告组）** | `[国家代码]_[受众类型]_[年龄段]_[版位]_[切角代码]` | `US_Broad_28-65_FeedReels_ANG1-Factory` |
| **Ad（广告）** | `[切角前缀]-[格式]-[编号]_[前3秒Hook摘要]_[落地载体]_[PostID状态]` | `ANG2-VID-01_CordlessPneumatic_IF_PostID-982341234` |

Ad Set 使用完整切角代码（如 `ANG1-Factory`），Ad 取第一个短横杠前的短前缀（如 `ANG1`）。

## 2. 全团队统一缩写字典

| 类别 | 缩写代码 | 对应含义 |
| :--- | :--- | :--- |
| **预算模式** | `ABO` / `CBO` | 广告组预算（测试期）/ 广告系列预算（放量池） |
| **优化目标** | `Leads` / `ConvLeads` | 普通线索目标 / 转化线索目标（接入 CAPI 后使用） |
| **切角代码** | `ANG1-Factory` | 源头工厂实力 / OEM & ODM 定制 |
| **切角代码** | `ANG2-Feature` | 产品微创新 / 高溢价差异化卖点 |
| **切角代码** | `ANG3-Test` | 暴力极限测试 / 商业工程交付背书 |
| **素材格式** | `VID` / `IMG` / `CAR` | 视频 / 单图 / 轮播图 |
| **落地载体** | `IF` / `LP` / `WA` | 即时表单（Instant Form）/ 独立站落地页 / 直跳 WhatsApp |
| **PostID 状态** | `NewPost` / `PostID-xxx` | 新建广告贴 / 复用已验证的 Post ID |

## 3. 电子表格自动拼接公式（Google Sheets / Excel）

在表格中按列录入参数（假设 `A2`=产品，`B2`=预算模式，`C2`=地区梯队，`D2`=目标，`E2`=年月；`F2`=国家代码，`G2`=受众，`H2`=年龄，`I2`=版位，`J2`=切角代码；`K2`=格式，`L2`=编号，`M2`=Hook 英文短语，`N2`=载体，`O2`=PostID 状态），即可直接生成规范命名：

```text
# Campaign 命名生成公式
=A2 & "_" & B2 & "_" & C2 & "_" & D2 & "_" & E2

# Ad Set 命名生成公式
=F2 & "_" & G2 & "_" & H2 & "_" & I2 & "_" & J2

# Ad 命名生成公式
=IFERROR(LEFT(J2, FIND("-", J2)-1), J2) & "-" & K2 & "-" & L2 & "_" & M2 & "_" & N2 & "_" & O2
```
