---
title: Facebook 广告询盘质量差，怎么筛掉个人买家？
description: 核对素材、表单和销售定义，避免把工业试样当成零售。
---

先按用途复核原始提交。把明确自用、转售、生产测试、用途未知分别统计。无法联系时单独记录，别把它算进个人自用。

## 从哪一步开始改？

| 现象 | 先核实 | 只改一个变量 |
| --- | --- | --- |
| 反复问单件包邮 | 首帧是否只展示零售价 | 将首帧改为实际供货对象和包装单位 |
| 明明选了个人自用却进销售表 | 是否所有分支都到了提交页 | 用[分支模拟](/b2b-meta-ads/tools/form-logic-checker/)核对出口，再在后台预览 |
| 工程客户被起订量拦住 | 是否先问数量才问用途 | 把应用放在数量前，保留项目试样选项 |

## 可以直接替换的第一问

~~~text
What will the product be used for?
Resale or private label
Production or project testing
Personal use
Other / need help choosing
~~~

批发客户追问首批数量，测试客户追问应用和批产条件，其他用途先人工确认。参考[英文表单](/b2b-meta-ads/templates/08-conditional-form-and-wa-link/)与[评分器](/b2b-meta-ads/tools/lead-score/)。

## 怎么判断有没有误伤？

在相同市场与跟进窗口比较合格数、待确认数和有效成本。若无效提交减少但项目试样也消失，先回看分支，再决定是否保留门槛。

[返回问题诊断中心](/b2b-meta-ads/troubleshooting/) · [实验记录模板](/b2b-meta-ads/experiments/exp-template/)
