// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const siteUrl = 'https://playbook.owengo.space';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'Owen Systems',
      url: 'https://owengo.space',
      sameAs: [
        'https://owengo.space',
        'https://github.com/Owen-Systems/owengo-playbook',
      ],
    },
    {
      '@type': 'WebSite',
      name: 'OWENGO. Playbook',
      url: siteUrl,
      inLanguage: 'zh-CN',
      publisher: {
        '@type': 'Organization',
        name: 'Owen Systems',
      },
    },
  ],
};

// https://astro.build/config
export default defineConfig({
  site: siteUrl,

  integrations: [
    starlight({
      title: 'OWENGO. Playbook',
      description:
        'Owen 的出海实战活文档（Living Playbook）：当前第一册聚焦《外贸 B2B Meta 广告实战指南》，提供素材即定向 + 条件逻辑表单 + CAPI 转化回传全链路 SOP 与可复制模板。',
      locales: {
        root: {
          label: '简体中文',
          lang: 'zh-CN',
        },
      },
      customCss: ['./src/styles/custom.css'],
      lastUpdated: true,
      editLink: { baseUrl: 'https://github.com/Owen-Systems/owengo-playbook/edit/main/' },
      components: {
        Head: './src/components/Head.astro',
        SiteTitle: './src/components/SiteTitle.astro',
        Header: './src/components/Header.astro',
        PageTitle: './src/components/PageTitle.astro',
        Footer: './src/components/Footer.astro',
      },
      favicon: '/favicon.svg',
      head: [
        { tag:'link', attrs:{ rel:'alternate', type:'application/rss+xml', title:'版本订阅', href:'/rss.xml' } },
        {
          tag: 'link',
          attrs: {
            rel: 'alternate',
            type: 'text/plain',
            href: '/llms.txt',
            title: 'LLMs.txt',
          },
        },

        {
          tag: 'meta',
          attrs: {
            property: 'og:image:width',
            content: '1200',
          },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:height',
            content: '630',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:card',
            content: 'summary_large_image',
          },
        },

        {
          tag: 'script',
          attrs: {
            type: 'application/ld+json',
          },
          content: JSON.stringify(jsonLd),
        },
      ],
      social: [
        {
          icon: 'rocket',
          label: '5 层询盘漏损自测器（audit.owengo.space）',
          href: 'https://audit.owengo.space',
        },
        {
          icon: 'external',
          label: '外贸防丢单实战室（speak.owengo.space）',
          href: 'https://speak.owengo.space',
        },
        {
          icon: 'external',
          label: 'OWENGO 主站 / 项目总览',
          href: 'https://owengo.space',
        },
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/Owen-Systems/owengo-playbook',
        },
      ],
      sidebar: [
        {
          label: '第一册：外贸 B2B Meta 广告实战指南',
          items: [
            { label: '手册总览与阅读路径', slug: 'b2b-meta-ads' },
            { label: '首次上线 7 天落地排期', slug: 'b2b-meta-ads/roadmap' },
            {
              label: '版本更新日志（Changelog）',
              slug: 'b2b-meta-ads/changelog',
              badge: { text: 'V0.4.1', variant: 'note' },
            },
            {
              label: '问题诊断中心（6 篇）',
              items: [
                { label: '问题诊断中心', slug: 'b2b-meta-ads/troubleshooting' },
                {
                  label: '广告花不出去钱，先查哪一步？',
                  slug: 'b2b-meta-ads/troubleshooting/no-delivery',
                },
                {
                  label: '询盘质量差，怎么筛掉个人买家？',
                  slug: 'b2b-meta-ads/troubleshooting/lead-quality',
                },
                {
                  label: '表单成本低，为什么没订单？',
                  slug: 'b2b-meta-ads/troubleshooting/low-cpl',
                },
                {
                  label: '表单客户不回复 WhatsApp 怎么办？',
                  slug: 'b2b-meta-ads/troubleshooting/no-reply',
                },
                {
                  label: 'Meta CAPI 回传失败，如何定位断点？',
                  slug: 'b2b-meta-ads/troubleshooting/capi-check',
                },
                {
                  label: '加预算后获客成本上升怎么办？',
                  slug: 'b2b-meta-ads/troubleshooting/budget-change',
                },
              ],
            },
            {
              label: '核心实战（7 章）',
              items: [
                {
                  label: '01 询盘质量与获客成本',
                  slug: 'b2b-meta-ads/chapters/01-algorithm-and-mindset',
                },
                {
                  label: '02 投放国家与冷启动',
                  slug: 'b2b-meta-ads/chapters/02-account-and-sandbox',
                },
                {
                  label: '03 素材即定向：前 3 秒防 C 端',
                  slug: 'b2b-meta-ads/chapters/03-creative-as-targeting',
                },
                {
                  label: '04 询盘防火墙：条件逻辑表单',
                  slug: 'b2b-meta-ads/chapters/04-conditional-lead-form',
                },
                {
                  label: '05 飞书通知与 CAPI 回传',
                  slug: 'b2b-meta-ads/chapters/05-nocode-capi-loop',
                },
                {
                  label: '06 科学放量与夜间自动化风控',
                  slug: 'b2b-meta-ads/chapters/06-scaling-and-risk-rules',
                },
                {
                  label: '07 业务承接、背调与 48h 分级',
                  slug: 'b2b-meta-ads/chapters/07-sales-follow-up-sop',
                },
              ],
            },
            {
              label: '配套模板库（12 份）',
              collapsed: true,
              items: [
                { label: '模板总览与索引', slug: 'b2b-meta-ads/templates' },
                {
                  label: '01 B2B 三类买家画像映射表',
                  slug: 'b2b-meta-ads/templates/01-buyer-persona-matrix',
                },
                {
                  label: '02 国家梯队与地区排除清单',
                  slug: 'b2b-meta-ads/templates/02-country-tiers-blacklist',
                },
                {
                  label: '03 三层级广告命名规范与字典',
                  slug: 'b2b-meta-ads/templates/03-naming-convention-generator',
                },
                {
                  label: '04 冷启动上线 12 项自检表',
                  slug: 'b2b-meta-ads/templates/04-launch-preflight-checklist',
                },
                {
                  label: '05 4 大切角短视频中英文脚本库',
                  slug: 'b2b-meta-ads/templates/05-video-script-library',
                },
                {
                  label: '06 工厂车间 B-Roll 10 镜清单',
                  slug: 'b2b-meta-ads/templates/06-factory-broll-shotlist',
                },
                {
                  label: '07 B2B 英文广告文案库',
                  slug: 'b2b-meta-ads/templates/07-english-ad-copy-library',
                },
                {
                  label: '08 条件逻辑表单与 WA 链接模板',
                  slug: 'b2b-meta-ads/templates/08-conditional-form-and-wa-link',
                },
                {
                  label: '09 询盘管理与 CAPI 状态表',
                  slug: 'b2b-meta-ads/templates/09-lead-tracker-capi-sheet',
                },
                {
                  label: '10 Make + CAPI 与群机器人蓝图',
                  slug: 'b2b-meta-ads/templates/10-make-capi-webhook-blueprint',
                },
                {
                  label: '11 3 套自动化规则与报表列',
                  slug: 'b2b-meta-ads/templates/11-automated-rules-and-reporting',
                },
                {
                  label: '12 WA 破冰追单话术与 48h 分级',
                  slug: 'b2b-meta-ads/templates/12-whatsapp-scripts-and-sla',
                },
              ],
            },
            {
              label: '在线实战工具（10 款）',
              items: [
                { label: '工具总览与隐私说明', slug: 'b2b-meta-ads/tools' },
                { label: 'CPQL 与自动化规则计算器', slug: 'b2b-meta-ads/tools/cpql-rule-calculator' },
                { label: '国家梯队与地区排除生成器', slug: 'b2b-meta-ads/tools/country-tier-builder' },
                { label: '三层级广告命名生成器', slug: 'b2b-meta-ads/tools/naming-generator' },
                { label: 'Facebook 广告上线检查表', slug: 'b2b-meta-ads/tools/launch-checklist' },
                { label: 'UTM 链接生成器', slug: 'b2b-meta-ads/tools/utm-builder' },
                { label: '条件表单分支逻辑自检器', slug: 'b2b-meta-ads/tools/form-logic-checker' },
                { label: 'WhatsApp 预填链接与二维码', slug: 'b2b-meta-ads/tools/wa-link-generator' },
                { label: '询盘质量评分器', slug: 'b2b-meta-ads/tools/lead-score' },
                { label: 'CAPI 与群卡片 JSON 生成器', slug: 'b2b-meta-ads/tools/capi-payload-builder' },
                { label: '外贸销售漏斗与回报计算器', slug: 'b2b-meta-ads/tools/funnel-review' },
              ],
            },
            {
              label: '参考与资料',
              collapsed: true,
              items: [
                { label: '表格下载（4 份 CSV）', slug: 'b2b-meta-ads/resources' },
                { label: '广告指标速查', slug: 'b2b-meta-ads/glossary' },
                { label: '平台变化核对', slug: 'b2b-meta-ads/updates' },
                { label: '关于 Owen 与核验方法', slug: 'about' },
              ],
            },
            {
              label: '脱敏实战实验区',
              items: [
                { label: '实验区总览与记录规范', slug: 'b2b-meta-ads/experiments' },
                {
                  label: '标准实验记录模板（EXP）',
                  slug: 'b2b-meta-ads/experiments/exp-template',
                },
              ],
            },
          ],
        },
      ],
    }),
  ],
});
