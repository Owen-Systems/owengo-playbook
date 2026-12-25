---
title: B2B Facebook 广告视频怎么拍？｜第 3 章
description: 从前三秒采购门槛到工厂实拍，用批发和工业品两组英文脚本设计素材对照。
---

> 参考阈值（源自初始 SOP 草稿，实盘前需按品类与目标 CPL 校准）。

## 一、老板 30 秒决策框（TL;DR）

:::note[Broad 下，先用前 3 秒筛掉不匹配的点击]
Broad 给系统更宽的交付范围，窄兴趣词很难直接辨认采购身份和订单量。让顶部横幅（OCR 可读）和首句口播（ASR 可转写）在前 3 秒同时说清 **卖给谁、接什么订单**，例如在画面写批发 MOQ、开口说 `Sourcing desks for wholesale?`。静音观众可从横幅读到门槛，开启声音的买家能听到熟悉的采购用语。点击前的自筛选有助于减少销售处理低匹配询盘的工时，是否划算用销售核验后的 CPQL 判断。

Meta 公布的广告检索机制会学习用户与广告互动。把 OCR 和 ASR 用作素材设计方法，交付结果以实盘对照为准。[Meta Engineering 的 Andromeda 技术说明](https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/)
:::

| 决策状态 | 明确触发条件 | 对应管理动作 |
| :--- | :--- | :--- |
| **立即重拍或改造前 3 秒** | 销售核验发现大量个人自用或低于 MOQ 的询盘、同口径比较时 3 秒留存偏低，或首屏把批发品拍成了单件零售种草 | 先重剪首帧与首句，补上真实采购门槛和生产证据。现有画面无法证明卖点时补拍。 |
| **先上线，跑满测试周期测钩子** | 已有真实车间或产线实拍，首屏买家身份、门槛与表单一致 | 先上 3 条视频 + 1 组轮播测同一切角的微差异。视频组一次只改首帧或首句，轮播作为独立格式对照。按预设周期观察，审核异常按第三节处理。 |
| **不可突破的底线** | 任一素材上线前 | 严禁只用白底图或网图拼凑。严禁违规医疗、绝对化或未授权专利宣称，逐项按 [第 2 章 §2.6](/b2b-meta-ads/chapters/02-account-and-sandbox/#26-账户防封合规红线与资产备份b2b-高发避坑) 检查。 |

## 二、投手一键复制区（双场景模板）

> **配置示例（实盘按自家产线与检测报告校准）**。脚本中的 MOQ、装柜量、包装体积和运费节省率须用实际证据替换。体积按实测箱规，运费按同航线、同计价条件的可核验报价比较。缺少支持材料时删去具体数字和宣称。剪辑完成后，建议用[三层级广告命名生成器](/b2b-meta-ads/tools/naming-generator/)统一切角与素材代号，发布前再过一遍[上线 12 项检查表](/b2b-meta-ads/tools/launch-checklist/)。

### 场景 A：标准批发 / OEM 定制品

#### 拍摄与剪辑 3 条铁律

![竖屏 9:16 前 3 秒 B2B 防 C 端素材安全区布局图](/images/creative-3s-layout.svg)

1. **顶部常驻贴纸**。在顶部预留约 15% 安全区，放黑底黄字或黑底白字横幅，例如 `B2B WHOLESALE ONLY | MOQ 50+ PCS`。逐版位预览，确认文字未被平台界面遮挡。
2. **前 5 秒讲采购行话，关键词放进前 3 秒**。首句从 `Wholesale`、`Sourcing`、`Distributor` 或 `OEM` 中选最贴近买家的一项，接着交代 MOQ 或项目应用。字幕跟随实录口播。
3. **用真实机械音和动作展示差异**。保留把手、气流或检测设备的实录声，在前 5 秒拍出无电源线推行、气弹簧升降等关键动作，口播优先清晰可辨。

#### 切角一：微创新与高溢价型

```text
对象：电商大卖、家具分销商
顶部常驻贴纸：Wholesale & Distributors Wanted | MOQ: 50 PCS | Cordless Pneumatic Design

0–3s
画面：先拍电源线，再切到单手操作气动把手，桌子离开插座推行。
EN: Sourcing standing desks for wholesale?
中：正在采购批发用升降桌？

3–12s
画面：实拍气弹簧升降、桌面倾斜、折叠嵌套。
EN: Our cordless pneumatic desk has no electric motor to maintain. It offers smooth gas-spring adjustment, multi-angle tilt and fold-and-nest storage.
中：这款无线气动桌没有需要维护的电机，支持气弹簧升降、多角度倾斜和折叠嵌套收纳。

12–20s
画面：实拍包装测试与箱规测量。有对应证据时标注 [实测箱规] 和 [同条件运费差异]。
EN: Compare the flat-pack dimensions with your current carton. Ask for packing details to estimate freight for your route.
中：把平板包装尺寸与现用箱规对照，索取包装数据后可按你的航线估算运费。

20–28s
画面：实拍款式与批发价目表封面。
EN: Tap Learn More for tiered wholesale pricing and sample options.
中：点击了解更多，获取阶梯批发报价与打样选项。
```

#### 切角二：源头工厂实力与定制型

```text
对象：OEM/ODM 品牌商、进口商
顶部常驻贴纸：Direct Factory | OEM/ODM Custom Tooling | MOQ: 100 PCS

0–3s
画面：激光切割与立柱特写，业务经理在车间开口。
EN: Sourcing OEM height-adjustable desks?
中：正在采购 OEM 升降桌？

3–12s
画面：焊接、喷涂和气弹簧循环测试，按可公开的实拍工序剪辑。
EN: See how we cut, weld and powder-coat the frame. Ask for the gas spring cycle-test conditions and results.
中：看桌架如何切割、焊接与喷涂。欢迎索取气弹簧循环测试条件与结果。

12–20s
画面：工程师审阅 CAD，切成品打托和装柜。有凭据时展示 [可用产能] 和 [装柜量]。
EN: Share your desktop dimensions, branding and tooling needs. We’ll review options and confirm capacity for your order.
中：发来桌面尺寸、标识与工装需求。我们会评估可做的选项，并确认本单可用产能。

20–28s
画面：产品手册和金属色卡。
EN: Tap Learn More for our OEM specification catalog and a factory-direct quotation.
中：点击了解更多，索取 OEM 规格目录和工厂报价。
```

#### 切角三：暴力测试与工程交付型

```text
对象：商业及院校项目承包商
顶部常驻贴纸：Commercial Projects | Pneumatic Desks | Test Data on Request

0–3s
画面：拍测试台施加负载和计数器，记录真实工况。
EN: Specifying desks for commercial projects?
中：正在为商业项目选配桌具？

3–12s
画面：拍壁厚测量、气弹簧循环或脚轮磨损测试，标出报告对应的负载、工况与循环数。
EN: Sourcing desks for schools, offices or institutional projects? Review the load and cycle-test conditions for your application.
中：正在为学校、办公室或机构项目采购桌具？按你的使用场景核对负载和循环测试条件。

12–20s
画面：展示获准公开的项目实拍，或使用厂内样品验收和包装演示。
EN: Share your project layout and delivery requirements, and we can review available CAD drawings, compliance documents, and packaging options with you.
中：发来项目布局与交付要求，我们可和你一起核对可提供的 CAD 图纸、合规文件与包装选项。

20–28s
画面：工程师审阅脱敏图纸和物料清单。
EN: Send your spec sheet or BOQ for a project quotation.
中：提交规格表或工程量清单，获取项目报价。
```

完整脚本库与独立工程交付扩展项见 [模板 05](/b2b-meta-ads/templates/05-video-script-library/)。

### 场景 B：工业设备 / 元器件

#### 0–28 秒实拍分镜

```text
顶部安全区常驻贴纸：INDUSTRIAL SOURCING | CAD & DATASHEET | FOB / CIF QUOTE

0–3s
画面：设备工位或机加工零件近景，首帧叠上安全区贴纸。
EN: Sourcing components for a production line?
中：正在为产线采购元器件？

3–10s
画面：拍加工面和量具读数，叠加对应图号的 [关键尺寸与加工公差]。
EN: Send your drawing. We’ll review machining tolerances and critical dimensions.
中：发来图纸，我们会核对加工公差与关键尺寸。

10–18s
画面：拍循环测试台和计数器，标注该型号的 [负载 / 工况 / 循环次数]。
EN: Review the cycle-test conditions and results. Request the CAD file and datasheet for integration.
中：核对循环测试的工况和结果，索取 CAD 文件和数据表用于集成评估。

18–28s
画面：工厂负责人确认应用工位，工程师复核图纸，最后切到表单 CTA。
EN: Share your application, order quantity and destination port. Request an FOB or CIF quote.
中：提交应用场景、订单数量和目的港，索取 FOB 或 CIF 报价。
```

#### 英文广告正文与标题

```text
Primary Text:
For plant owners, procurement managers, R&D engineers and system integrators sourcing [equipment or component] for [industrial application].

• Drawing review: Send your revision, critical dimensions and machining tolerances.
• Engineering evaluation: Request the model-specific cycle-test conditions and results, CAD file and datasheet.
• Quotation: Share your application, quantity and destination port for an FOB or CIF quote.

Tap Learn More to submit your project requirements.

Headline:
Industrial Components | Request CAD & FOB/CIF Quote
```

#### 素材与文案复用

- **车间与实验室 B-Roll 10 镜**。集中拍摄切割、焊接、表面处理、部件检测、包装与装柜。每段记下对应型号、工序和可公开范围，便于同切角换首镜。[模板 06](/b2b-meta-ads/templates/06-factory-broll-shotlist/)
- **工程采购 CAD / 参数轮播**。首卡用实物搭配获准公开的 CAD 局部图或关键参数，顶部标采购身份或 MOQ。后续卡片依次给出接口尺寸、公差、可核验的测试条件与包装规格，末卡引导索取图纸或报价。工程买家可以静音浏览并核对参数。
- **Primary Text / Headline 公式**。正文按「采购身份与门槛 → 三项工程或交付证据 → 表单后可获取的资料」写，标题按「产品或用途 + 一项明确所得」写。[模板 07](/b2b-meta-ads/templates/07-english-ad-copy-library/)

## 三、排错与边界清单（Decision Tree）

1. **如果 3 秒 Hook Rate 偏低或测试组迟迟花不出钱** → **排查** 是否有足够展示、素材是否通过审核、预算和国家范围是否限制交付。已有展示时，按同版位同口径看 3 秒播放次数 ÷ 展示次数，并检查首帧和首句 → **动作** 交付受阻先修广告组设置。展示正常但留存偏低时，固定正文与表单，只替换首镜或首句。
2. **如果视频 CTR 看似很高，但点进来的全是 C 端个人买家或低于 MOQ 散客** → **排查** 销售核验的询盘身份、首屏是否像零售展示，以及素材和表单是否写了同一个 MOQ → **动作** 首帧加真实接单门槛，首句点名批发或工程角色，并核对表单跳转条件。改后按合格线索数及 CPQL 比较。
3. **如果素材前期表现稳定，但很快出现频次升高（Frequency > 2.5）与 CPL 连续上涨** → **排查** 同一观察窗口的频次、CPM、链接 CTR 和合格线索率，并回看表单是否同期修改 → **动作** 若重复曝光与点击走弱同时出现，保留原采购切角，轮换首镜或首句，并与原版同口径比较。Frequency > 2.5 仅作排查参考，按自身品类、投放周期和基线校准。
4. **如果视频或文案因医疗联想词、专利宣称或绝对化词汇被 Meta 拒审或限流** → **排查** 审核提示及横幅、字幕、口播、广告正文和落地页，逐项核对 [第 2 章 §2.6](/b2b-meta-ads/chapters/02-account-and-sandbox/#26-账户防封合规红线与资产备份b2b-高发避坑) → **动作** 商业和院校项目换回实际用途描述，删除无授权专利与无法举证的绝对化措辞，同步修改各处再送审。

## 四、实盘锚点与克制收口

在同一国家梯队、版位、表单、预算与观测窗口下，比较传统开头和前 3 秒 B2B 开头。销售按同一采购身份和接单门槛核验线索。在 [脱敏实战实验区](/b2b-meta-ads/experiments/) 复制 [标准实验记录模板（EXP）](/b2b-meta-ads/experiments/exp-template/) 建档。

| 对照维度 | 对照组：传统种草/无前 3 秒过滤素材 [Observed] | 实验组：本章前 3 秒 OCR+ASR 过滤素材 [Observed] |
| :--- | :--- | :--- |
| 观测时间窗口 | `[待补充实盘数据]` | `[待补充实盘数据]` |
| 适用前提（行业、客单、目标市场） | `[待补充实盘数据]` | `[待补充实盘数据]` |
| 样本花费、展示量与表单数 | `[待补充实盘数据]` | `[待补充实盘数据]` |
| 3 秒 Hook Rate 与视频完播率 | `[待补充实盘数据]` | `[待补充实盘数据]` |
| 合格 B 端线索数与有效率 | `[待补充实盘数据]` | `[待补充实盘数据]` |
| CPL 与 CPQL | `[待补充实盘数据]` | `[待补充实盘数据]` |

<details>
<summary>待补充真实脱敏素材清单（[Pending]）</summary>

- `[Pending: 待补充真实脱敏素材]` 视频前 3 秒定格截图与顶部贴纸、口播转写标注。
- `[Pending: 待补充真实脱敏素材]` 对照组与实验组的 3 秒留存率、完播率与有效询盘率对比报表。

</details>

素材的采购门槛写清后，接着配置 [第 4 章：高意向条件表单](/b2b-meta-ads/chapters/04-conditional-lead-form/)。

本章修订记录见 [更新日志](/b2b-meta-ads/changelog/)。业务交流与纠错可通过 [主理人主站](https://owengo.space)（公众号 / X / 微信）或 [仓库 Issues](https://github.com/Owen-Systems/owengo-playbook/issues)。
