---
title: 02 国家梯队与地区排除清单
description: 对应第 2 章：Tier 1/2/3 国家分梯队隔离表、冷启动参考日预算与按履约能力决定的排除示例。
---

> 对应章节：[第 2 章：防跑偏基建与冷启动沙盒](/b2b-meta-ads/chapters/02-account-and-sandbox/) ｜ 状态：SOP 已就绪（源自附件草稿 A.1）

按单个 Ad Set 自定义投放和排除名单，可用 [国家梯队与地区排除一键复制器](/b2b-meta-ads/tools/country-tier-builder/)。

:::caution[预算说明]
下表 ABO 日预算均为 **参考阈值（源自初始 SOP 草稿，实盘前需按品类与目标 CPL 校准）**，另核对账户日消耗上限。
:::

## 1. 国家分梯队配置总表

| 梯队划分 | 覆盖国家 / 地区 | 投放重点与日预算（参考阈值） | 排除依据与语言限制 |
| :--- | :--- | :--- | :--- |
| **Tier 1（核心高客单）** | US, CA, GB, AU, NZ | 核对专业资质、合规认证与交付能力。ABO 测试建议 **`$40~$50/组/天`**（参考阈值） | 先核对无法送达或收款的地区 |
| **Tier 2（高潜力溢价）** | 欧洲核心（DE, FR, NL, IT, ES, SE, NO, DK, FI）、中东 GCC（AE, SA, QA, KW, OM, BH）、亚太（JP, KR, SG） | 中东重工程交付与 WhatsApp 沟通。欧洲重环保与合规。ABO 测试建议 **`$25~$35/组/天`**（参考阈值） | 按接单能力选择语言，不凭语言推断采购身份 |
| **Tier 3（新兴走量）** | 墨西哥（MX）、巴西（BR）、智利（CL）、越南（VN）、泰国（TH）、马来西亚（MY）。中亚市场可按业务另建广告组 | 适合推标准品、常规现货或招区域代理。ABO 测试按单组目标 CPL 换算 | 按收款与物流能力核对额外排除项 |

## 2. 一键复制参考列表（Ads Manager 粘贴用）

### 地区排除示例（Excluded Locations）

```text
India, Pakistan, Bangladesh, Nigeria, Philippines, Egypt
```

仅当上述地区都不在实际供货范围内时，才使用这份示例。没有限制时留空。每次复盘都要检查是否误排了可服务的市场。

### Tier 1 核心国家包

```text
United States, Canada, United Kingdom, Australia, New Zealand
```

### Tier 2 欧洲核心 & GCC 常见拆分包

```text
# 欧洲核心组（按语种或区位可再拆分）
Germany, France, Netherlands, Italy, Spain, Sweden, Norway, Denmark, Finland

# 中东 GCC 工程组（语言配置示例：English (All) + Arabic）
United Arab Emirates, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain
```
