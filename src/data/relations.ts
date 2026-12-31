export type RoleKey = 'boss' | 'media' | 'sales' | 'tech';
export type ToolCategory = 'pre' | 'capture' | 'close' | 'audit';

export interface ToolItem {
  id: string;
  code: string;
  title: string;
  shortDesc: string;
  href: string;
  external?: boolean;
  category: ToolCategory;
  roles: RoleKey[];
  badge: string;
  chapterLabel: string;
  chapterHref: string;
  schematic:
    | 'cpql'
    | 'country'
    | 'naming'
    | 'checklist'
    | 'utm'
    | 'form'
    | 'wa'
    | 'score'
    | 'capi'
    | 'funnel'
    | 'audit';
}

export interface QuickLink {
  label: string;
  href: string;
  external?: boolean;
  kind?: 'tool' | 'doc' | 'audit';
}

export interface NextStep {
  title: string;
  desc: string;
  href: string;
  external?: boolean;
  tag: string;
}

export interface PageRelation {
  eyebrow: string;
  roles: string[];
  quickLinks: QuickLink[];
  nextSteps: NextStep[];
  isArticle?: boolean;
}

export const ROLE_LABELS: Record<RoleKey, string> = {
  boss: '老板',
  media: '投手',
  sales: '业务员',
  tech: '技术',
};

export const TOOL_CATEGORIES: { key: ToolCategory | 'all'; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'pre', label: '投放前准备' },
  { key: 'capture', label: '接单与筛选' },
  { key: 'close', label: '承接与复盘' },
  { key: 'audit', label: '老板独立自测' },
];

export const TOOLS_CATALOG: ToolItem[] = [
  {
    id: 'cpql-rule-calculator',
    code: '01',
    title: 'CPQL 算账与规则阈值计算器',
    shortDesc: '用毛利、获客占比、成单率与有效率反推 CPL/CPQL 及 3 套自动化规则。',
    href: '/b2b-meta-ads/tools/cpql-rule-calculator/',
    category: 'pre',
    roles: ['boss', 'media'],
    badge: '纯本地运行',
    chapterLabel: '第 1 / 6 章',
    chapterHref: '/b2b-meta-ads/chapters/01-algorithm-and-mindset/',
    schematic: 'cpql',
  },
  {
    id: 'country-tier-builder',
    code: '02',
    title: '国家梯队与地区排除生成器',
    shortDesc: '按 Tier 1/2/3 复制投放与排除名单，检查跨梯队混投和 GCC 语言冲突。',
    href: '/b2b-meta-ads/tools/country-tier-builder/',
    category: 'pre',
    roles: ['media'],
    badge: '纯本地运行',
    chapterLabel: '第 2 章 · 模板 02',
    chapterHref: '/b2b-meta-ads/chapters/02-account-and-sandbox/',
    schematic: 'country',
  },
  {
    id: 'naming-generator',
    code: '03',
    title: '三层级广告命名生成器',
    shortDesc: '对齐模板 03 词典，拼接 Campaign / Ad Set / Ad 并一键带入 UTM。',
    href: '/b2b-meta-ads/tools/naming-generator/',
    category: 'pre',
    roles: ['media'],
    badge: '纯本地运行',
    chapterLabel: '第 2 / 3 章',
    chapterHref: '/b2b-meta-ads/chapters/02-account-and-sandbox/',
    schematic: 'naming',
  },
  {
    id: 'launch-checklist',
    code: '04',
    title: 'Facebook 广告上线检查表',
    shortDesc: '逐项核对 12 个发布条件并自动本地暂存，复制待核实与需整改清单。',
    href: '/b2b-meta-ads/tools/launch-checklist/',
    category: 'pre',
    roles: ['boss', 'media'],
    badge: '纯本地运行',
    chapterLabel: '第 2 章 · 模板 04',
    chapterHref: '/b2b-meta-ads/templates/04-launch-preflight-checklist/',
    schematic: 'checklist',
  },
  {
    id: 'utm-builder',
    code: '05',
    title: 'UTM 来源标记链接生成器',
    shortDesc: '规范网站落地页渠道、活动与素材参数，保留原查询参数与锚点。',
    href: '/b2b-meta-ads/tools/utm-builder/',
    category: 'capture',
    roles: ['media', 'tech'],
    badge: '纯本地运行',
    chapterLabel: '第 2 章',
    chapterHref: '/b2b-meta-ads/chapters/02-account-and-sandbox/',
    schematic: 'utm',
  },
  {
    id: 'form-logic-checker',
    code: '06',
    title: '条件表单分支逻辑自检器',
    shortDesc: '批发 / 工业双场景模拟买家填写路径，提前拦截个人自用绕行漏洞。',
    href: '/b2b-meta-ads/tools/form-logic-checker/',
    category: 'capture',
    roles: ['media'],
    badge: '纯本地运行',
    chapterLabel: '第 4 章 · 模板 08',
    chapterHref: '/b2b-meta-ads/chapters/04-conditional-lead-form/',
    schematic: 'form',
  },
  {
    id: 'wa-link-generator',
    code: '07',
    title: 'WhatsApp 链接与二维码生成器',
    shortDesc: '自动剥离号码符号并生成合规 wa.me 链接与 PNG 二维码，支持主动破冰填空。',
    href: '/b2b-meta-ads/tools/wa-link-generator/',
    category: 'capture',
    roles: ['media', 'sales'],
    badge: '纯本地运行',
    chapterLabel: '第 4 / 7 章',
    chapterHref: '/b2b-meta-ads/chapters/04-conditional-lead-form/',
    schematic: 'wa',
  },
  {
    id: 'lead-score',
    code: '08',
    title: 'B2B 询盘质量评分器',
    shortDesc: '按采购用途、规格、数量与联系授权快速分级，输出下一步追问话术。',
    href: '/b2b-meta-ads/tools/lead-score/',
    category: 'close',
    roles: ['sales', 'boss'],
    badge: '纯本地运行',
    chapterLabel: '第 7 章 · 模板 12',
    chapterHref: '/b2b-meta-ads/chapters/07-sales-follow-up-sop/',
    schematic: 'score',
  },
  {
    id: 'capi-payload-builder',
    code: '09',
    title: 'CAPI 与群通知 JSON 生成器',
    shortDesc: '组装 Meta QualifiedLead CRM 请求体与飞书/企微卡片 JSON，支持本地 SHA-256。',
    href: '/b2b-meta-ads/tools/capi-payload-builder/',
    category: 'close',
    roles: ['tech', 'media'],
    badge: '纯本地运行',
    chapterLabel: '第 5 章 · 模板 10',
    chapterHref: '/b2b-meta-ads/chapters/05-nocode-capi-loop/',
    schematic: 'capi',
  },
  {
    id: 'funnel-review',
    code: '10',
    title: '外贸销售漏斗与回报计算器',
    shortDesc: '复盘从表单到成交各环节损耗，区分收入回报 ROAS 与扣费后毛利。',
    href: '/b2b-meta-ads/tools/funnel-review/',
    category: 'close',
    roles: ['boss', 'media', 'sales'],
    badge: '纯本地运行',
    chapterLabel: '第 1 / 6 / 7 章',
    chapterHref: '/b2b-meta-ads/chapters/01-algorithm-and-mindset/',
    schematic: 'funnel',
  },
  {
    id: 'owengo-audit',
    code: 'AUDIT',
    title: '5 层询盘漏损自测器',
    shortDesc: '面向老板的独立诊断应用：30 秒估算从广告点击到成交 5 层环节的漏损账。',
    href: 'https://audit.owengo.space',
    external: true,
    category: 'audit',
    roles: ['boss'],
    badge: '独立站 ↗',
    chapterLabel: 'OWENGO. Audit',
    chapterHref: 'https://audit.owengo.space',
    schematic: 'audit',
  },
];

export const TROUBLESHOOTING_ITEMS = [
  {
    code: '01',
    title: '广告花不出去钱，先查哪一步？',
    desc: '按状态、排期、地区范围与出价逐级排除，区分无展示与有展示无表单。',
    href: '/b2b-meta-ads/troubleshooting/no-delivery/',
    role: '投手',
    tool: '上线 12 项检查表',
  },
  {
    code: '02',
    title: '询盘质量差，怎么筛掉个人买家？',
    desc: '拆清素材承诺、表单拦截分支和销售判定口径，不误杀工业试样。',
    href: '/b2b-meta-ads/troubleshooting/lead-quality/',
    role: '投手 · 业务',
    tool: '表单逻辑自检器',
  },
  {
    code: '03',
    title: '表单成本低，为什么没订单？',
    desc: '用同批询盘对照有效率、报价周期与毛利空间，算清是否真的划算。',
    href: '/b2b-meta-ads/troubleshooting/low-cpl/',
    role: '老板',
    tool: 'CPQL / 漏损自测',
  },
  {
    code: '04',
    title: '表单客户不回复 WhatsApp 怎么办？',
    desc: '区分未发出、号码不可达与发出未回复，按客户需求重写英文首句。',
    href: '/b2b-meta-ads/troubleshooting/no-reply/',
    role: '业务员',
    tool: 'WhatsApp 链接器',
  },
  {
    code: '05',
    title: 'Meta CAPI 回传失败，如何定位断点？',
    desc: '用单条测试线索分段排查表格入库、销售分级、JSON 参数和事件接收。',
    href: '/b2b-meta-ads/troubleshooting/capi-check/',
    role: '技术 · 投手',
    tool: 'CAPI JSON 生成器',
  },
  {
    code: '06',
    title: '加预算后获客成本上升怎么办？',
    desc: '按展示、点击、提交、合格四步拆解变化，识别销售滞后还是真劣化。',
    href: '/b2b-meta-ads/troubleshooting/budget-change/',
    role: '投手 · 老板',
    tool: '销售漏斗计算器',
  },
];

export const PAGE_RELATIONS: Record<string, PageRelation> = {
  // === 7 大核心实战章节 ===
  '/b2b-meta-ads/chapters/01-algorithm-and-mindset/': {
    eyebrow: 'CHAPTER 01 · 底层算账与询盘质量',
    roles: ['老板', '投手'],
    isArticle: true,
    quickLinks: [
      { label: 'CPQL 成本计算器', href: '/b2b-meta-ads/tools/cpql-rule-calculator/', kind: 'tool' },
      { label: '销售漏斗复盘', href: '/b2b-meta-ads/tools/funnel-review/', kind: 'tool' },
      { label: '5 层漏损自测 ↗', href: 'https://audit.owengo.space', external: true, kind: 'audit' },
    ],
    nextSteps: [
      { tag: 'TOOL 01', title: '反推 Target CPQL 与预算上限', desc: '填入自家毛利、成单率与有效率，得出可承受成本与盈亏平衡线。', href: '/b2b-meta-ads/tools/cpql-rule-calculator/' },
      { tag: 'AUDIT ↗', title: '30 秒估算 5 层询盘漏损', desc: '打开独立站 OWENGO. Audit，直观查看预算在哪个环节流失最多。', href: 'https://audit.owengo.space', external: true },
      { tag: 'NEXT', title: '进入第 2 章：国家梯队与冷启动', desc: '确定成本底线后，按 Tier 隔离国家并搭建 ABO 测试沙盒。', href: '/b2b-meta-ads/chapters/02-account-and-sandbox/' },
    ],
  },
  '/b2b-meta-ads/chapters/02-account-and-sandbox/': {
    eyebrow: 'CHAPTER 02 · 国家梯队与冷启动',
    roles: ['投手'],
    isArticle: true,
    quickLinks: [
      { label: '国家梯队生成器', href: '/b2b-meta-ads/tools/country-tier-builder/', kind: 'tool' },
      { label: '广告命名生成器', href: '/b2b-meta-ads/tools/naming-generator/', kind: 'tool' },
      { label: '上线 12 项检查表', href: '/b2b-meta-ads/tools/launch-checklist/', kind: 'tool' },
    ],
    nextSteps: [
      { tag: 'TOOL 02', title: '复制投放与排除国家名单', desc: '按梯队生成 Meta Bulk Add 列表，避开跨梯队混投和地区冲突。', href: '/b2b-meta-ads/tools/country-tier-builder/' },
      { tag: 'TOOL 03', title: '生成命名并一键带入 UTM', desc: '统一 Campaign / Ad Set / Ad 格式，自动衔接网站落地页参数。', href: '/b2b-meta-ads/tools/naming-generator/' },
      { tag: 'TOOL 04', title: '发布前逐项核对 12 个条件', desc: '进度自动暂存在本地浏览器，便于投手与老板交接确认。', href: '/b2b-meta-ads/tools/launch-checklist/' },
    ],
  },
  '/b2b-meta-ads/chapters/03-creative-as-targeting/': {
    eyebrow: 'CHAPTER 03 · 素材即定向',
    roles: ['投手', '内容制作'],
    isArticle: true,
    quickLinks: [
      { label: '广告命名生成器', href: '/b2b-meta-ads/tools/naming-generator/', kind: 'tool' },
      { label: '上线检查表', href: '/b2b-meta-ads/tools/launch-checklist/', kind: 'tool' },
      { label: '脚本库模板 05', href: '/b2b-meta-ads/templates/05-video-script-library/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TEMPLATE 05', title: '套用 4 大切角中英文脚本', desc: '直接按气动升降桌示例替换产品词，产出前 3 秒防 C 端版本。', href: '/b2b-meta-ads/templates/05-video-script-library/' },
      { tag: 'TOOL 03', title: '为测试素材生成标准命名', desc: '按切角、格式与载体编码，方便后期拆分归因与复用 Post ID。', href: '/b2b-meta-ads/tools/naming-generator/' },
      { tag: 'NEXT', title: '进入第 4 章：条件逻辑表单', desc: '素材筛掉点击前散客，表单负责在提交前再拦一道。', href: '/b2b-meta-ads/chapters/04-conditional-lead-form/' },
    ],
  },
  '/b2b-meta-ads/chapters/04-conditional-lead-form/': {
    eyebrow: 'CHAPTER 04 · 条件逻辑表单防火墙',
    roles: ['投手'],
    isArticle: true,
    quickLinks: [
      { label: '表单分支自检器', href: '/b2b-meta-ads/tools/form-logic-checker/', kind: 'tool' },
      { label: 'WhatsApp 链接生成器', href: '/b2b-meta-ads/tools/wa-link-generator/', kind: 'tool' },
      { label: '模板 08', href: '/b2b-meta-ads/templates/08-conditional-form-and-wa-link/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TOOL 06', title: '模拟买家填写表单路径', desc: '分别测试批发、工业与个人自用出口，导出规则自检摘要。', href: '/b2b-meta-ads/tools/form-logic-checker/' },
      { tag: 'TOOL 07', title: '生成 End Card A 跳转链接', desc: '剥离号码特殊字符并编码单行英文话术，同时导出测试二维码。', href: '/b2b-meta-ads/tools/wa-link-generator/' },
      { tag: 'NEXT', title: '进入第 5 章：通知与 CAPI 闭环', desc: '把放行线索在数秒内推送给业务，并将合格信号回传给 Meta。', href: '/b2b-meta-ads/chapters/05-nocode-capi-loop/' },
    ],
  },
  '/b2b-meta-ads/chapters/05-nocode-capi-loop/': {
    eyebrow: 'CHAPTER 05 · 零代码通知与 CAPI',
    roles: ['技术', '投手'],
    isArticle: true,
    quickLinks: [
      { label: 'CAPI JSON 生成器', href: '/b2b-meta-ads/tools/capi-payload-builder/', kind: 'tool' },
      { label: '排查 CAPI 断点', href: '/b2b-meta-ads/troubleshooting/capi-check/', kind: 'doc' },
      { label: '模板 10 蓝图', href: '/b2b-meta-ads/templates/10-make-capi-webhook-blueprint/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TOOL 09', title: '组装合法 CAPI 与群卡片 JSON', desc: '一键生成 Make HTTP 请求体与飞书/企微通知卡片，含本地 SHA-256。', href: '/b2b-meta-ads/tools/capi-payload-builder/' },
      { tag: 'DIAGNOSIS', title: '测试事件收不到？分段排查', desc: '按表格入库、分级条件、请求字段与 Events Manager 接收逐步定位。', href: '/b2b-meta-ads/troubleshooting/capi-check/' },
      { tag: 'NEXT', title: '进入第 6 章：放量与自动化风控', desc: '在信号闭环跑通后，再按规则推进 CBO 常青池放量。', href: '/b2b-meta-ads/chapters/06-scaling-and-risk-rules/' },
    ],
  },
  '/b2b-meta-ads/chapters/06-scaling-and-risk-rules/': {
    eyebrow: 'CHAPTER 06 · 放量与自动化风控',
    roles: ['老板', '投手'],
    isArticle: true,
    quickLinks: [
      { label: 'CPQL 规则阈值计算器', href: '/b2b-meta-ads/tools/cpql-rule-calculator/', kind: 'tool' },
      { label: '销售漏斗复盘', href: '/b2b-meta-ads/tools/funnel-review/', kind: 'tool' },
      { label: '加预算涨价排查', href: '/b2b-meta-ads/troubleshooting/budget-change/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TOOL 01', title: '换算 3 套自动化规则触发线', desc: '按自家 Target CPL 算出规则 1 止损、规则 2 加预算与规则 3 降级值。', href: '/b2b-meta-ads/tools/cpql-rule-calculator/' },
      { tag: 'TOOL 10', title: '用同批数据复盘 ROAS 与毛利', desc: '放量前核对真实成交转化率，避免仅看低价表单放大亏损。', href: '/b2b-meta-ads/tools/funnel-review/' },
      { tag: 'NEXT', title: '进入第 7 章：业务承接与 48h 分级', desc: '前端放量能否回本，最终取决于销售首联速度与核验质量。', href: '/b2b-meta-ads/chapters/07-sales-follow-up-sop/' },
    ],
  },
  '/b2b-meta-ads/chapters/07-sales-follow-up-sop/': {
    eyebrow: 'CHAPTER 07 · 业务承接与 48h 分级',
    roles: ['业务员', '主管'],
    isArticle: true,
    quickLinks: [
      { label: '询盘质量评分器', href: '/b2b-meta-ads/tools/lead-score/', kind: 'tool' },
      { label: 'WhatsApp 破冰生成器', href: '/b2b-meta-ads/tools/wa-link-generator/', kind: 'tool' },
      { label: '模板 12 SLA 标准书', href: '/b2b-meta-ads/templates/12-whatsapp-scripts-and-sla/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TOOL 08', title: '按采购证据快速给询盘分级', desc: '核对用途、规格与授权状态，生成下一步该追问的问题。', href: '/b2b-meta-ads/tools/lead-score/' },
      { tag: 'TOOL 07', title: '快速生成英文破冰 WA 链接', desc: '使用折叠式「主动破冰填空」，一键带出单行首联话术。', href: '/b2b-meta-ads/tools/wa-link-generator/' },
      { tag: 'RESOURCES', title: '下载跟进与成本复盘 CSV', desc: '4 份 UTF-8 空白表，可直接导入 Excel、Google Sheets 或飞书。', href: '/b2b-meta-ads/resources/' },
    ],
  },

  // === 10 款免费在线工具 ===
  '/b2b-meta-ads/tools/cpql-rule-calculator/': {
    eyebrow: 'TOOL 01 · 投放前准备 · 纯本地运行',
    roles: ['老板', '投手'],
    quickLinks: [
      { label: '← 返回全部工具', href: '/b2b-meta-ads/tools/', kind: 'doc' },
      { label: '第 1 章：算账逻辑', href: '/b2b-meta-ads/chapters/01-algorithm-and-mindset/', kind: 'doc' },
      { label: '5 层漏损自测 ↗', href: 'https://audit.owengo.space', external: true, kind: 'audit' },
    ],
    nextSteps: [
      { tag: 'AUDIT ↗', title: '想先看全局漏损？去 Audit 自测', desc: '用 30 秒看清展示、点击、表单、有效与成单 5 层各漏掉多少预算。', href: 'https://audit.owengo.space', external: true },
      { tag: 'TOOL 10', title: '销售漏斗与回报计算器', desc: '跑出批次后，输入实际报价与成交金额对比 ROAS 与净毛利。', href: '/b2b-meta-ads/tools/funnel-review/' },
      { tag: 'CHAPTER 06', title: '应用到自动化风控规则', desc: '了解如何在 CBO 系列正确配置规则 1/2/3 与人工复核。', href: '/b2b-meta-ads/chapters/06-scaling-and-risk-rules/' },
    ],
  },
  '/b2b-meta-ads/tools/country-tier-builder/': {
    eyebrow: 'TOOL 02 · 投放前准备 · 纯本地运行',
    roles: ['投手'],
    quickLinks: [
      { label: '← 返回全部工具', href: '/b2b-meta-ads/tools/', kind: 'doc' },
      { label: '第 2 章：国家隔离', href: '/b2b-meta-ads/chapters/02-account-and-sandbox/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TOOL 03', title: '三层级广告命名生成器', desc: '确定国家梯队后，直接生成对应 Campaign 与 Ad Set 标准名称。', href: '/b2b-meta-ads/tools/naming-generator/' },
      { tag: 'TOOL 04', title: '上线前 12 项检查表', desc: '核对地区排除、版位、语言与预算设定是否完整无遗漏。', href: '/b2b-meta-ads/tools/launch-checklist/' },
    ],
  },
  '/b2b-meta-ads/tools/naming-generator/': {
    eyebrow: 'TOOL 03 · 投放前准备 · 纯本地运行',
    roles: ['投手'],
    quickLinks: [
      { label: '← 返回全部工具', href: '/b2b-meta-ads/tools/', kind: 'doc' },
      { label: '模板 03 字典', href: '/b2b-meta-ads/templates/03-naming-convention-generator/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TOOL 05', title: '一键带入 UTM 链接生成器', desc: '若广告跳转到独立站，直接把广告活动与素材代号写入 URL。', href: '/b2b-meta-ads/tools/utm-builder/' },
      { tag: 'TOOL 04', title: '上线前 12 项检查表', desc: '命名完成后，最后过一遍上线核对清单即可开测。', href: '/b2b-meta-ads/tools/launch-checklist/' },
    ],
  },
  '/b2b-meta-ads/tools/launch-checklist/': {
    eyebrow: 'TOOL 04 · 投放前准备 · 纯本地运行',
    roles: ['老板', '投手'],
    quickLinks: [
      { label: '← 返回全部工具', href: '/b2b-meta-ads/tools/', kind: 'doc' },
      { label: '首次上线 7 天排期', href: '/b2b-meta-ads/roadmap/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TOOL 06', title: '上线前先测一遍表单分支', desc: '确保个人自用确实被拦截，放行路径正常跳转。', href: '/b2b-meta-ads/tools/form-logic-checker/' },
      { tag: 'DIAGNOSIS', title: '上线后不花钱怎么办？', desc: '按投放状态、受众范围与出价上限排查零消耗原因。', href: '/b2b-meta-ads/troubleshooting/no-delivery/' },
    ],
  },
  '/b2b-meta-ads/tools/utm-builder/': {
    eyebrow: 'TOOL 05 · 接单与筛选 · 纯本地运行',
    roles: ['投手', '技术'],
    quickLinks: [
      { label: '← 返回全部工具', href: '/b2b-meta-ads/tools/', kind: 'doc' },
      { label: '广告命名生成器', href: '/b2b-meta-ads/tools/naming-generator/', kind: 'tool' },
    ],
    nextSteps: [
      { tag: 'TOOL 03', title: '先规范广告三层级命名', desc: '保持广告后台与 GA4 / CRM 报表中的活动名和素材名一一对应。', href: '/b2b-meta-ads/tools/naming-generator/' },
      { tag: 'RESOURCES', title: '下载批次复盘 CSV 表', desc: '把来源标记与询盘合格率并排记录，方便月底归因。', href: '/b2b-meta-ads/resources/' },
    ],
  },
  '/b2b-meta-ads/tools/form-logic-checker/': {
    eyebrow: 'TOOL 06 · 接单与筛选 · 纯本地运行',
    roles: ['投手'],
    quickLinks: [
      { label: '← 返回全部工具', href: '/b2b-meta-ads/tools/', kind: 'doc' },
      { label: '第 4 章：表单原理', href: '/b2b-meta-ads/chapters/04-conditional-lead-form/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TOOL 07', title: '生成 End Card A 的 WA 链接', desc: '给合格买家配置单行预填英文话术和跳转二维码。', href: '/b2b-meta-ads/tools/wa-link-generator/' },
      { tag: 'DIAGNOSIS', title: '依然有很多散客？', desc: '排查是素材承诺、表单漏洞还是销售口径导致的误判。', href: '/b2b-meta-ads/troubleshooting/lead-quality/' },
    ],
  },
  '/b2b-meta-ads/tools/wa-link-generator/': {
    eyebrow: 'TOOL 07 · 接单与筛选 · 纯本地运行',
    roles: ['投手', '业务员'],
    quickLinks: [
      { label: '← 返回全部工具', href: '/b2b-meta-ads/tools/', kind: 'doc' },
      { label: '第 7 章：破冰与分级', href: '/b2b-meta-ads/chapters/07-sales-follow-up-sop/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'DIAGNOSIS', title: '客户不回复 WhatsApp 怎么办？', desc: '检查首句长度、触发语境与备用企业邮箱触达路径。', href: '/b2b-meta-ads/troubleshooting/no-reply/' },
      { tag: 'TOOL 08', title: 'B2B 询盘质量评分器', desc: '客户回复后，快速核对是否满足 Qualified 回传条件。', href: '/b2b-meta-ads/tools/lead-score/' },
    ],
  },
  '/b2b-meta-ads/tools/lead-score/': {
    eyebrow: 'TOOL 08 · 承接与复盘 · 纯本地运行',
    roles: ['业务员', '老板'],
    quickLinks: [
      { label: '← 返回全部工具', href: '/b2b-meta-ads/tools/', kind: 'doc' },
      { label: '第 7 章：跟进 SOP', href: '/b2b-meta-ads/chapters/07-sales-follow-up-sop/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TOOL 09', title: '确认合格后再组装 CAPI JSON', desc: '只有人工核验通过的线索才回传 QualifiedLead。', href: '/b2b-meta-ads/tools/capi-payload-builder/' },
      { tag: 'TOOL 10', title: '外贸销售漏斗与回报计算器', desc: '汇总一段时间的有效率与报价进度，评估投放 ROI。', href: '/b2b-meta-ads/tools/funnel-review/' },
    ],
  },
  '/b2b-meta-ads/tools/capi-payload-builder/': {
    eyebrow: 'TOOL 09 · 承接与复盘 · 纯本地运行',
    roles: ['技术', '投手'],
    quickLinks: [
      { label: '← 返回全部工具', href: '/b2b-meta-ads/tools/', kind: 'doc' },
      { label: '第 5 章：Make 双栈流程', href: '/b2b-meta-ads/chapters/05-nocode-capi-loop/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'DIAGNOSIS', title: '回传失败？分段定位断点', desc: '核查事件时间戳、Lead ID 纯文本格式与防重复锁。', href: '/b2b-meta-ads/troubleshooting/capi-check/' },
      { tag: 'TEMPLATE 09', title: '标准表格字段与 CSV 表头', desc: '下载与 JSON 变量一一对应的跟进与回传状态表。', href: '/b2b-meta-ads/templates/09-lead-tracker-capi-sheet/' },
    ],
  },
  '/b2b-meta-ads/tools/funnel-review/': {
    eyebrow: 'TOOL 10 · 承接与复盘 · 纯本地运行',
    roles: ['老板', '投手', '业务员'],
    quickLinks: [
      { label: '← 返回全部工具', href: '/b2b-meta-ads/tools/', kind: 'doc' },
      { label: 'CPQL 成本计算器', href: '/b2b-meta-ads/tools/cpql-rule-calculator/', kind: 'tool' },
      { label: '5 层漏损自测 ↗', href: 'https://audit.owengo.space', external: true, kind: 'audit' },
    ],
    nextSteps: [
      { tag: 'AUDIT ↗', title: '用 OWENGO. Audit 生成老板视角诊断', desc: '对比 5 层环节的漏损金额与优先修复顺序。', href: 'https://audit.owengo.space', external: true },
      { tag: 'DIAGNOSIS', title: '表单很便宜，为什么没订单？', desc: '对照有效率、报价与成交周期找出真正瓶颈。', href: '/b2b-meta-ads/troubleshooting/low-cpl/' },
    ],
  },

  // === 6 篇问题诊断 ===
  '/b2b-meta-ads/troubleshooting/no-delivery/': {
    eyebrow: 'DIAGNOSIS 01 · 投放故障',
    roles: ['投手'],
    isArticle: true,
    quickLinks: [
      { label: '上线 12 项检查表', href: '/b2b-meta-ads/tools/launch-checklist/', kind: 'tool' },
      { label: '国家梯队生成器', href: '/b2b-meta-ads/tools/country-tier-builder/', kind: 'tool' },
    ],
    nextSteps: [
      { tag: 'TOOL 04', title: '重新逐项过一遍上线检查表', desc: '排除排期、预算、地区互斥与审核状态遗漏。', href: '/b2b-meta-ads/tools/launch-checklist/' },
      { tag: 'CHAPTER 02', title: '回到第 2 章核对沙盒结构', desc: '确保受众、版位与优化事件匹配冷启动阶段。', href: '/b2b-meta-ads/chapters/02-account-and-sandbox/' },
    ],
  },
  '/b2b-meta-ads/troubleshooting/lead-quality/': {
    eyebrow: 'DIAGNOSIS 02 · 询盘质量',
    roles: ['投手', '业务员'],
    isArticle: true,
    quickLinks: [
      { label: '表单逻辑自检器', href: '/b2b-meta-ads/tools/form-logic-checker/', kind: 'tool' },
      { label: '询盘质量评分器', href: '/b2b-meta-ads/tools/lead-score/', kind: 'tool' },
    ],
    nextSteps: [
      { tag: 'TOOL 06', title: '检查表单拦截分支是否漏网', desc: '重点核对 Q1/Q2 选项路由、Q4 必填与 End Card B。', href: '/b2b-meta-ads/tools/form-logic-checker/' },
      { tag: 'CHAPTER 03', title: '重检视频前 3 秒门槛表达', desc: '在点击前就让单件个人买家主动划走。', href: '/b2b-meta-ads/chapters/03-creative-as-targeting/' },
    ],
  },
  '/b2b-meta-ads/troubleshooting/low-cpl/': {
    eyebrow: 'DIAGNOSIS 03 · 成本与 ROI',
    roles: ['老板'],
    isArticle: true,
    quickLinks: [
      { label: '5 层漏损自测 ↗', href: 'https://audit.owengo.space', external: true, kind: 'audit' },
      { label: 'CPQL 成本计算器', href: '/b2b-meta-ads/tools/cpql-rule-calculator/', kind: 'tool' },
      { label: '销售漏斗复盘', href: '/b2b-meta-ads/tools/funnel-review/', kind: 'tool' },
    ],
    nextSteps: [
      { tag: 'AUDIT ↗', title: '30 秒算清 5 层漏损账', desc: '进入独立站 OWENGO. Audit 快速识别最大漏损层。', href: 'https://audit.owengo.space', external: true },
      { tag: 'TOOL 10', title: '复盘同批次报价与成交毛利', desc: '区分筛选过松、报价慢还是成交周期未到。', href: '/b2b-meta-ads/tools/funnel-review/' },
    ],
  },
  '/b2b-meta-ads/troubleshooting/no-reply/': {
    eyebrow: 'DIAGNOSIS 04 · 销售破冰',
    roles: ['业务员'],
    isArticle: true,
    quickLinks: [
      { label: 'WhatsApp 链接生成器', href: '/b2b-meta-ads/tools/wa-link-generator/', kind: 'tool' },
      { label: '模板 12 追单节奏', href: '/b2b-meta-ads/templates/12-whatsapp-scripts-and-sla/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TOOL 07', title: '重写精简版单行英文首联', desc: '使用主动破冰快速填空，并检查国际区号清洗格式。', href: '/b2b-meta-ads/tools/wa-link-generator/' },
      { tag: 'CHAPTER 07', title: '核对 5 分钟响应与备用邮件', desc: '多渠道触达并做好未回复 7 天跟进节奏。', href: '/b2b-meta-ads/chapters/07-sales-follow-up-sop/' },
    ],
  },
  '/b2b-meta-ads/troubleshooting/capi-check/': {
    eyebrow: 'DIAGNOSIS 05 · 数据回传',
    roles: ['技术', '投手'],
    isArticle: true,
    quickLinks: [
      { label: 'CAPI JSON 生成器', href: '/b2b-meta-ads/tools/capi-payload-builder/', kind: 'tool' },
      { label: '第 5 章：双栈闭环', href: '/b2b-meta-ads/chapters/05-nocode-capi-loop/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TOOL 09', title: '用合法 JSON 模版逐字段比对', desc: '确认 event_time 为 Unix 秒、Lead ID 为纯文本。', href: '/b2b-meta-ads/tools/capi-payload-builder/' },
      { tag: 'TEMPLATE 10', title: '复核 Make 节点连接与防重锁', desc: '检查 BM Leads Access 授权与 CAPI 回传状态列。', href: '/b2b-meta-ads/templates/10-make-capi-webhook-blueprint/' },
    ],
  },
  '/b2b-meta-ads/troubleshooting/budget-change/': {
    eyebrow: 'DIAGNOSIS 06 · 放量波动',
    roles: ['投手', '老板'],
    isArticle: true,
    quickLinks: [
      { label: '销售漏斗复盘', href: '/b2b-meta-ads/tools/funnel-review/', kind: 'tool' },
      { label: 'CPQL 成本计算器', href: '/b2b-meta-ads/tools/cpql-rule-calculator/', kind: 'tool' },
    ],
    nextSteps: [
      { tag: 'CHAPTER 06', title: '对照 CBO 阶梯规则与降级保护', desc: '确认是否因单次加预算过猛重置学习期。', href: '/b2b-meta-ads/chapters/06-scaling-and-risk-rules/' },
      { tag: 'TOOL 01', title: '重新校准止损与降级阈值', desc: '核对花费上限是否与最新 Target CPL 匹配。', href: '/b2b-meta-ads/tools/cpql-rule-calculator/' },
    ],
  },

  // === 12 份配套 SOP 模板 ===
  '/b2b-meta-ads/templates/01-buyer-persona-matrix/': {
    eyebrow: 'TEMPLATE 01 · 买家画像与卖点映射',
    roles: ['老板', '投手'],
    quickLinks: [
      { label: '← 返回全部模板', href: '/b2b-meta-ads/templates/', kind: 'doc' },
      { label: '第 1 章：询盘质量', href: '/b2b-meta-ads/chapters/01-algorithm-and-mindset/', kind: 'doc' },
      { label: 'CPQL 计算器', href: '/b2b-meta-ads/tools/cpql-rule-calculator/', kind: 'tool' },
    ],
    nextSteps: [
      { tag: 'TEMPLATE 05', title: '把买家痛点写入短视频脚本', desc: '按三类核心人群改写前 3 秒钩子与采购门槛。', href: '/b2b-meta-ads/templates/05-video-script-library/' },
      { tag: 'TOOL 01', title: '核对目标 CPQL 与毛利上限', desc: '确认不同买家客单能否支撑测试与放量成本。', href: '/b2b-meta-ads/tools/cpql-rule-calculator/' },
    ],
  },
  '/b2b-meta-ads/templates/02-country-tiers-blacklist/': {
    eyebrow: 'TEMPLATE 02 · 国家梯队与地区排除',
    roles: ['投手'],
    quickLinks: [
      { label: '← 返回全部模板', href: '/b2b-meta-ads/templates/', kind: 'doc' },
      { label: '国家梯队生成器', href: '/b2b-meta-ads/tools/country-tier-builder/', kind: 'tool' },
      { label: '第 2 章：冷启动', href: '/b2b-meta-ads/chapters/02-account-and-sandbox/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TOOL 02', title: '一键复制 Meta 地区名单', desc: '核对跨梯队混选、排除冲突与 GCC 语言选项。', href: '/b2b-meta-ads/tools/country-tier-builder/' },
      { tag: 'TEMPLATE 03', title: '同步制定三层级广告命名', desc: '把国家梯队写入 Campaign 与 Ad Set 规范名。', href: '/b2b-meta-ads/templates/03-naming-convention-generator/' },
    ],
  },
  '/b2b-meta-ads/templates/03-naming-convention-generator/': {
    eyebrow: 'TEMPLATE 03 · 广告命名规范与字典',
    roles: ['投手'],
    quickLinks: [
      { label: '← 返回全部模板', href: '/b2b-meta-ads/templates/', kind: 'doc' },
      { label: '广告命名生成器', href: '/b2b-meta-ads/tools/naming-generator/', kind: 'tool' },
      { label: 'UTM 生成器', href: '/b2b-meta-ads/tools/utm-builder/', kind: 'tool' },
    ],
    nextSteps: [
      { tag: 'TOOL 03', title: '直接在线拼接三层级名称', desc: '自动转驼峰 Hook 并清洗下划线，可一键带入 UTM。', href: '/b2b-meta-ads/tools/naming-generator/' },
      { tag: 'TOOL 04', title: '上线前过一遍 12 项检查表', desc: '核对命名、国家、预算、表单和回传是否齐全。', href: '/b2b-meta-ads/tools/launch-checklist/' },
    ],
  },
  '/b2b-meta-ads/templates/04-launch-preflight-checklist/': {
    eyebrow: 'TEMPLATE 04 · 冷启动上线 12 项自检',
    roles: ['老板', '投手'],
    quickLinks: [
      { label: '← 返回全部模板', href: '/b2b-meta-ads/templates/', kind: 'doc' },
      { label: '上线 12 项检查表', href: '/b2b-meta-ads/tools/launch-checklist/', kind: 'tool' },
      { label: '表单分支自检器', href: '/b2b-meta-ads/tools/form-logic-checker/', kind: 'tool' },
    ],
    nextSteps: [
      { tag: 'TOOL 04', title: '使用可暂存的交互检查表', desc: '勾选进度自动存在浏览器本地，便于跨角色交接。', href: '/b2b-meta-ads/tools/launch-checklist/' },
      { tag: 'DIAGNOSIS', title: '上线后花不出钱怎么查？', desc: '按状态、排期、地区范围与出价逐级排除。', href: '/b2b-meta-ads/troubleshooting/no-delivery/' },
    ],
  },
  '/b2b-meta-ads/templates/05-video-script-library/': {
    eyebrow: 'TEMPLATE 05 · 4 大切角短视频脚本库',
    roles: ['投手', '内容制作'],
    quickLinks: [
      { label: '← 返回全部模板', href: '/b2b-meta-ads/templates/', kind: 'doc' },
      { label: '第 3 章：素材即定向', href: '/b2b-meta-ads/chapters/03-creative-as-targeting/', kind: 'doc' },
      { label: '广告命名生成器', href: '/b2b-meta-ads/tools/naming-generator/', kind: 'tool' },
    ],
    nextSteps: [
      { tag: 'TEMPLATE 06', title: '对照车间 B-Roll 10 镜清单补拍', desc: '一次采齐真实产线与品控镜头，低成本剪辑对照版本。', href: '/b2b-meta-ads/templates/06-factory-broll-shotlist/' },
      { tag: 'TEMPLATE 07', title: '配套英文正文与标题文案', desc: '直接取用去营销感的 B2B 广告正文结构。', href: '/b2b-meta-ads/templates/07-english-ad-copy-library/' },
    ],
  },
  '/b2b-meta-ads/templates/06-factory-broll-shotlist/': {
    eyebrow: 'TEMPLATE 06 · 工厂 B-Roll 10 镜清单',
    roles: ['投手', '内容制作'],
    quickLinks: [
      { label: '← 返回全部模板', href: '/b2b-meta-ads/templates/', kind: 'doc' },
      { label: '第 3 章：素材即定向', href: '/b2b-meta-ads/chapters/03-creative-as-targeting/', kind: 'doc' },
      { label: '脚本库模板 05', href: '/b2b-meta-ads/templates/05-video-script-library/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TEMPLATE 05', title: '套用中英文分镜脚本剪辑', desc: '按 0–3s / 3–12s / 12–20s 节奏拼装测试视频。', href: '/b2b-meta-ads/templates/05-video-script-library/' },
      { tag: 'TOOL 03', title: '为素材版本统一命名编码', desc: '方便赛马期对比不同镜头和首句钩子表现。', href: '/b2b-meta-ads/tools/naming-generator/' },
    ],
  },
  '/b2b-meta-ads/templates/07-english-ad-copy-library/': {
    eyebrow: 'TEMPLATE 07 · B2B 英文广告文案库',
    roles: ['投手'],
    quickLinks: [
      { label: '← 返回全部模板', href: '/b2b-meta-ads/templates/', kind: 'doc' },
      { label: '第 3 章：素材即定向', href: '/b2b-meta-ads/chapters/03-creative-as-targeting/', kind: 'doc' },
      { label: '广告命名生成器', href: '/b2b-meta-ads/tools/naming-generator/', kind: 'tool' },
    ],
    nextSteps: [
      { tag: 'TEMPLATE 08', title: '对齐条件表单英文题目与分支', desc: '保持广告承诺的 MOQ 与表单筛选门槛一致。', href: '/b2b-meta-ads/templates/08-conditional-form-and-wa-link/' },
      { tag: 'TOOL 06', title: '自检表单逻辑是否漏放散客', desc: '模拟买家作答，确认个人自用被导向 End Card B。', href: '/b2b-meta-ads/tools/form-logic-checker/' },
    ],
  },
  '/b2b-meta-ads/templates/08-conditional-form-and-wa-link/': {
    eyebrow: 'TEMPLATE 08 · 条件表单与 WA 链接模板',
    roles: ['投手'],
    quickLinks: [
      { label: '← 返回全部模板', href: '/b2b-meta-ads/templates/', kind: 'doc' },
      { label: '表单分支自检器', href: '/b2b-meta-ads/tools/form-logic-checker/', kind: 'tool' },
      { label: 'WhatsApp 链接生成器', href: '/b2b-meta-ads/tools/wa-link-generator/', kind: 'tool' },
    ],
    nextSteps: [
      { tag: 'TOOL 06', title: '模拟测试 Q1–Q4 分流出口', desc: '导出规则自检摘要，发布前对照 Meta 后台逐条核验。', href: '/b2b-meta-ads/tools/form-logic-checker/' },
      { tag: 'TOOL 07', title: '编码生成 End Card A 跳转链接', desc: '自动剥离号码符号，同时下载真机测试二维码。', href: '/b2b-meta-ads/tools/wa-link-generator/' },
    ],
  },
  '/b2b-meta-ads/templates/09-lead-tracker-capi-sheet/': {
    eyebrow: 'TEMPLATE 09 · 询盘管理与 CAPI 状态表',
    roles: ['技术', '业务员'],
    quickLinks: [
      { label: '← 返回全部模板', href: '/b2b-meta-ads/templates/', kind: 'doc' },
      { label: '表格下载（4 份 CSV）', href: '/b2b-meta-ads/resources/', kind: 'doc' },
      { label: 'CAPI JSON 生成器', href: '/b2b-meta-ads/tools/capi-payload-builder/', kind: 'tool' },
    ],
    nextSteps: [
      { tag: 'TEMPLATE 10', title: '对接 Make + CAPI 与群机器人', desc: '按节点顺序配置正向 3 秒通知与反向回传锁。', href: '/b2b-meta-ads/templates/10-make-capi-webhook-blueprint/' },
      { tag: 'TOOL 09', title: '生成与表头变量对应的 JSON', desc: '直接复制到 Make HTTP 模块联调测试事件。', href: '/b2b-meta-ads/tools/capi-payload-builder/' },
    ],
  },
  '/b2b-meta-ads/templates/10-make-capi-webhook-blueprint/': {
    eyebrow: 'TEMPLATE 10 · Make + CAPI 与群通知蓝图',
    roles: ['技术', '投手'],
    quickLinks: [
      { label: '← 返回全部模板', href: '/b2b-meta-ads/templates/', kind: 'doc' },
      { label: 'CAPI JSON 生成器', href: '/b2b-meta-ads/tools/capi-payload-builder/', kind: 'tool' },
      { label: '排查 CAPI 断点', href: '/b2b-meta-ads/troubleshooting/capi-check/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TOOL 09', title: '组装合法 CAPI 请求体与卡片', desc: '内置 Unix 秒时间戳、防重字段与本地 SHA-256。', href: '/b2b-meta-ads/tools/capi-payload-builder/' },
      { tag: 'DIAGNOSIS', title: '回传失败？分段定位断点', desc: '从入库、状态过滤到 Events Manager 逐项核对。', href: '/b2b-meta-ads/troubleshooting/capi-check/' },
    ],
  },
  '/b2b-meta-ads/templates/11-automated-rules-and-reporting/': {
    eyebrow: 'TEMPLATE 11 · 自动化规则与审计报表列',
    roles: ['老板', '投手'],
    quickLinks: [
      { label: '← 返回全部模板', href: '/b2b-meta-ads/templates/', kind: 'doc' },
      { label: 'CPQL 规则阈值计算器', href: '/b2b-meta-ads/tools/cpql-rule-calculator/', kind: 'tool' },
      { label: '第 6 章：科学放量', href: '/b2b-meta-ads/chapters/06-scaling-and-risk-rules/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TOOL 01', title: '按自家 Target CPL 换算规则', desc: '得出规则 1 止损、规则 2 加预算与规则 3 降级阈值。', href: '/b2b-meta-ads/tools/cpql-rule-calculator/' },
      { tag: 'TOOL 10', title: '复盘批次转化与扣除广告后毛利', desc: '放量前后配合同口径漏斗复盘，避免误扩亏损。', href: '/b2b-meta-ads/tools/funnel-review/' },
    ],
  },
  '/b2b-meta-ads/templates/12-whatsapp-scripts-and-sla/': {
    eyebrow: 'TEMPLATE 12 · WA 破冰话术与 48h 分级 SLA',
    roles: ['业务员', '主管'],
    quickLinks: [
      { label: '← 返回全部模板', href: '/b2b-meta-ads/templates/', kind: 'doc' },
      { label: 'WhatsApp 链接生成器', href: '/b2b-meta-ads/tools/wa-link-generator/', kind: 'tool' },
      { label: '外贸防丢单 Speak ↗', href: 'https://speak.owengo.space', external: true, kind: 'audit' },
    ],
    nextSteps: [
      { tag: 'TOOL 07', title: '快速拼出单行英文破冰链接', desc: '填入客户称呼、公司、产品与数量即可复制 wa.me。', href: '/b2b-meta-ads/tools/wa-link-generator/' },
      { tag: 'TOOL 08', title: '用询盘质量评分器对齐分级', desc: '核实采购证据后再标记 Qualified 触发回传。', href: '/b2b-meta-ads/tools/lead-score/' },
      { tag: 'SPEAK ↗', title: '练习外贸买手口音与接话', desc: '打开 OWENGO. Speak 演练 10 大报价与防丢单对话场景。', href: 'https://speak.owengo.space', external: true },
    ],
  },

  // === 3 篇常用排期与参考页 ===
  '/b2b-meta-ads/roadmap/': {
    eyebrow: 'ROADMAP · 首次上线 7 天落地排期',
    roles: ['老板', '投手', '业务员', '技术'],
    isArticle: true,
    quickLinks: [
      { label: '上线 12 项检查表', href: '/b2b-meta-ads/tools/launch-checklist/', kind: 'tool' },
      { label: 'CPQL 计算器', href: '/b2b-meta-ads/tools/cpql-rule-calculator/', kind: 'tool' },
      { label: '5 层漏损自测 ↗', href: 'https://audit.owengo.space', external: true, kind: 'audit' },
    ],
    nextSteps: [
      { tag: 'TOOL 01', title: 'Day 1：先算清可承受成本上限', desc: '用毛利与成单假设反推 Target CPQL 与冷启动预算。', href: '/b2b-meta-ads/tools/cpql-rule-calculator/' },
      { tag: 'TOOL 04', title: 'Day 6–7：逐项验收上线检查表', desc: '确认市场、素材、表单、群通知与回传全部联测通过。', href: '/b2b-meta-ads/tools/launch-checklist/' },
      { tag: 'OVERVIEW', title: '复制老板一键团队派发清单', desc: '按投手、业务员、技术三组直接发出必读页面链接。', href: '/b2b-meta-ads/' },
    ],
  },
  '/b2b-meta-ads/glossary/': {
    eyebrow: 'REFERENCE · 广告指标与实操术语速查',
    roles: ['老板', '投手', '业务员'],
    quickLinks: [
      { label: 'CPQL 计算器', href: '/b2b-meta-ads/tools/cpql-rule-calculator/', kind: 'tool' },
      { label: '销售漏斗复盘', href: '/b2b-meta-ads/tools/funnel-review/', kind: 'tool' },
      { label: '第 1 章：询盘质量', href: '/b2b-meta-ads/chapters/01-algorithm-and-mindset/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TOOL 01', title: '把术语代入 CPQL 计算器实算', desc: '用自己的真实毛利和转化率直观对比 CPL / CPQL / Max CAC。', href: '/b2b-meta-ads/tools/cpql-rule-calculator/' },
      { tag: 'DIAGNOSIS', title: '按症状定位指标异常原因', desc: '覆盖零消耗、低质询盘、低价无订单与加预算涨价。', href: '/b2b-meta-ads/troubleshooting/' },
    ],
  },
  '/b2b-meta-ads/resources/': {
    eyebrow: 'DOWNLOADS · 4 份空白复盘与跟进 CSV',
    roles: ['老板', '业务员', '技术'],
    quickLinks: [
      { label: '询盘质量评分器', href: '/b2b-meta-ads/tools/lead-score/', kind: 'tool' },
      { label: '销售漏斗复盘', href: '/b2b-meta-ads/tools/funnel-review/', kind: 'tool' },
      { label: '模板 09 字段说明', href: '/b2b-meta-ads/templates/09-lead-tracker-capi-sheet/', kind: 'doc' },
    ],
    nextSteps: [
      { tag: 'TEMPLATE 09', title: '核对 Lead ID 纯文本防错规范', desc: '导入 Excel、Sheets 或飞书前避免 16 位 ID 末尾变 0。', href: '/b2b-meta-ads/templates/09-lead-tracker-capi-sheet/' },
      { tag: 'TOOL 10', title: '直接在线核算批次转化与毛利', desc: '快速检查同批询盘的 CPL、CPQL、ROAS 与剩余毛利。', href: '/b2b-meta-ads/tools/funnel-review/' },
    ],
  },
};
