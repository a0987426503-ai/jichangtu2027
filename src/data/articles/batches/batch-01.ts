import type { PillarArticle } from '../pillars-part1';

export const BATCH_01_ARTICLES: PillarArticle[] = [
  {
    id: 'ART-003',
    slug: 'huanqiuti-hq66-vs-dalaoyun-dly88',
    title: '20 元档 IEPL 双雄对比：环球梯 HQ66 与大佬云 dly88 套餐结构拆解',
    summary: '细算核心榜第 1 名环球梯（¥19/120GB）与第 2 名大佬云（¥19.99/100GB、¥25/150GB）的月付、¥96 年付口径与历史优惠码边界，给出 20 元预算二选一结论。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-01',
    primaryKeyword: '环球梯 大佬云 哪个划算',
    relatedBrandIds: ['huanqiuti', 'dalaoyun'],
    sections: [
      {
        heading: '底层路线同源，但起配流量与梯度定价不同',
        paragraphs: [
          '在核心 20 家名录中，排名前两位的环球梯（#1）与大佬云（#2）均采用 IEPL 专线与 VLESS 协议架构，且起步月付同处 ¥19–¥20 区间。真正的分化在于月度基础包流量给付以及中档阶梯的衔接方式。',
          '环球梯入门月付定为 ¥19/120GB，折合单 GB 成本约 ¥0.158；大佬云入门月付 ¥19.99 对应 100GB（单 GB 约 ¥0.200），另设一档 ¥25/150GB（单 GB 约 ¥0.167）供中等用量用户上探。两家均提供「¥96/年、每月重置 60GB」的保活年付档，折合年化单 GB 同样为 ¥0.133。',
        ],
        bullets: [
          '适用月用量 80–120GB 的单人开发与日常浏览：环球梯 #1 起步价更低 0.99 元却多给 20GB，单 GB 优势约 21%。',
          '适用月用量稳定 130–150GB 且偏好细粒度阶梯：大佬云可直接选择 ¥25/150GB 档，单 GB 缩窄至 ¥0.167。',
          '历史资料快照中两家分别收录代码 HQ66 与 dly88，本次未在线试单复核，具体折抵比例需以结算页实时显示为准。',
        ],
      },
      {
        heading: '不同月度消耗场景的算账对照',
        paragraphs: [
          '评估 ¥19 与 ¥19.99 两款入门档时，除了对比标面流量数字，还需把节点倍率假设纳入月度余量测算。以下脚本演示如何在本地用 Node.js 复核不同倍率下的实耗月成本。',
        ],
        codeBlock: {
          lang: 'json',
          title: '核心 #1 与 #2 入门月付参数对照结构（JSON）',
          code: `{
  "tier": "19-20 CNY IEPL Entry",
  "candidates": [
    {
      "brandId": "huanqiuti",
      "rank": 1,
      "monthlyPriceCny": 19,
      "quotaGb": 120,
      "unitPrice1x": 0.158,
      "annualPlan": { "priceCny": 96, "monthlyResetGb": 60 },
      "snapshotCode": "HQ66"
    },
    {
      "brandId": "dalaoyun",
      "rank": 2,
      "monthlyPriceCny": 19.99,
      "quotaGb": 100,
      "unitPrice1x": 0.2,
      "midTier": { "priceCny": 25, "quotaGb": 150, "unitPrice1x": 0.167 },
      "annualPlan": { "priceCny": 96, "monthlyResetGb": 60 },
      "snapshotCode": "dly88"
    }
  ]
}`,
        },
      },
      {
        heading: '常见选型误区与核对步骤',
        paragraphs: [
          '不少用户在比较两家时会误以为 ¥96 年付也是「每年给 60GB 总量」，或将历史代码当成必然满减。下单前按以下三步复核可避免预算偏差。',
        ],
        bullets: [
          'Misconception 修复：两家 ¥96 年付均标注 monthly_reset，即 12 个月总计 720GB，而非全年总共 60GB。',
          '若出现首月流量超 100GB 告警：不要硬续 ¥19.99/100GB，直接在续费时切入环球梯 ¥19/120GB 或大佬云 ¥25/150GB。',
          '结账优惠核对：填入 HQ66 或 dly88 后务必刷新实付金额行，无抵扣回显则按标准价评估性价比。',
        ],
      },
    ],
    references: [
      { title: 'RFC 9110 HTTP Semantics（结算参数与状态语义）', url: 'https://www.rfc-editor.org/rfc/rfc9110' },
      { title: 'Xray-core VLESS 协议官方文档', url: 'https://xtls.github.io/config/outbounds/vless.html' },
    ],
    internalLinks: [
      { label: '环球梯 (#1) 完整档案页', href: '/atlas/huanqiuti/' },
      { label: '大佬云 (#2) 完整档案页', href: '/atlas/dalaoyun/' },
      { label: '使用算价器自定义倍率测算', href: '/calculator/' },
    ],
    faqs: [
      { q: '预算只有 ¥20 以内，第一单应该先开环球梯还是大佬云？', a: '优先选固定第 1 名的环球梯 ¥19/120GB 档。多出的 20GB 缓冲余量对日常更新 Docker 镜像或高清视频更从容，实付门槛反而更低。' },
      { q: '两家的 ¥96 年付都是每月重置 60GB，适合做双线备用吗？', a: '如果每月备用消耗能控制在 60GB 内且能保证连续使用一年，¥96/年的月均成本仅 ¥8，但若只是低频应急、担心跨月清零浪费，建议改选不限时流量包品牌。' },
    ],
  },
  {
    id: 'ART-004',
    slug: 'yunjixiexian-yjx888-vs-shandianshu-sds88',
    title: '¥22 月付挡位精算：云界线 150GB（yjx888）对比闪电鼠 120GB（sds88）',
    summary: '同为 ¥22 月付起步、同属 IEPL 与 VLESS 技术栈、且均有 ¥96 年付保底方案，对比云界线与闪电鼠在 150GB 与 120GB 配额下的成本斜率与适用边界。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-01',
    primaryKeyword: '云界线 闪电鼠 对比',
    relatedBrandIds: ['yunjixiexian', 'shandianshu'],
    sections: [
      {
        heading: '同价位 ¥22 档的流量斜率差异',
        paragraphs: [
          '核心榜第 3 名云界线与第 6 名闪电鼠都把主力月付门槛定在 ¥22，并且两家的年付保活档同为「¥96/年、每月重置 60GB」，底层技术栈亦同样标明为 IEPL 专线搭配 VLESS 协议。',
          '两者拉开差距的地方在主力月付的可支配配额：云界线给到 150GB/月，在 Core 20 主推入门档中属于名列前茅的高单价效率区（¥22 ÷ 150GB = ¥0.147/GB）；闪电鼠对应 120GB/月（¥22 ÷ 120GB = ¥0.183/GB），多出的 30GB 差额相当于 25% 的流量冗余。',
        ],
        bullets: [
          '高流量视频/开发依赖拉取：云界线 ¥0.147/GB 在 25 元以下阵营中具备显著量价优势。',
          '年付试算对齐：云界线历史资料快照记录代码 yjx888（快照备注曾含券后约 ¥5.6/月记录，实际需以当下结算页核销为准）；闪电鼠对应代码为 sds88。',
        ],
      },
      {
        heading: '月耗临界点判断与 Mihomo 配额监控',
        paragraphs: [
          '当你纠结 120GB 与 150GB 是否够用时，可以通过客户端的流量通知和机场订阅响应头做一次 7 天采样，按日均消耗乘以 30 即可得出准确阈值。以下为查看订阅剩余额度的标准命令行步骤。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 curl 解析订阅响应头中的 Subscription-Userinfo 剩余额度',
          code: `curl -sI -A "clash-verge/v2.0" "https://example-panel.invalid/api/v1/client/subscribe?token=YOUR_TOKEN" \\
  | grep -i "subscription-userinfo"`,
        },
      },
      {
        heading: '常见选择错误与避坑建议',
        paragraphs: [
          '部分读者仅看到某张历史对比表提及某个折扣估算就一次性直接买年付，却忽略了核对结账页实付价与当期有效范围。正确顺序应遵循先短后长。',
        ],
        bullets: [
          '错误做法：未先试用月付直接凭历史快照码 yjx888 下单年付且不截图保存结账金额。',
          '推荐做法：第 1 个月购买 ¥22 月付观察日常峰谷与节点列表倍率，确认月耗接近 130GB 再升级或留存。',
          '备用留存方案：若未来工作习惯改变、月耗骤降至 50GB 以下，可改切 ¥96/60GB 年付保活，或在 #9–#15 中另配不限时流量包。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo (Clash.Meta) 客户端订阅规范文档', url: 'https://wiki.metacubex.one/config/proxy-providers/' },
      { title: 'HTTP Header Field Registrations (IANA)', url: 'https://www.iana.org/assignments/http-fields/http-fields.xhtml' },
    ],
    internalLinks: [
      { label: '云界线 (#3) 档案与套餐明细', href: '/atlas/yunjixiexian/' },
      { label: '闪电鼠 (#6) 档案与套餐明细', href: '/atlas/shandianshu/' },
      { label: '品牌横向对比工作台', href: '/compare/' },
    ],
    faqs: [
      { q: '云界线 ¥22/150GB 和闪电鼠 ¥22/120GB 年付档位有区别吗？', a: '两家的年付保活方案在核心库中同为 ¥96/年、每月重置 60GB（monthly_reset），区别仅在主力月付档的月包配额和历史快照优惠码。' },
      { q: '为什么不能直接保证 yjx888 一定还能打折到 ¥5.6/月？', a: 'yjx888 与 sds88 属于历史公开资料快照收录，本次审计未进行实时线上结账测试，本着证据边界原则，请在官网结账输入框填入后以实付页回显为准。' },
    ],
  },
  {
    id: 'ART-005',
    slug: 'shenxingjiasu-vs-liulianyuan-23-24-tier',
    title: '23–24 元档 IEPL 路线对比：神行加速 sx0077 与榴莲云 ll88 用量适配边界',
    summary: '深入对比核心 #4 神行加速（¥23/120GB）与 #5 榴莲云（¥24/140GB）在单 GB 成本、年付一致性以及同预算备选方案（如 #11 闪跃 ¥24/150GB）之间的选型边界。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-01',
    primaryKeyword: '神行加速 榴莲云 对比',
    relatedBrandIds: ['shenxingjiasu', 'liulianyuan', 'shanyue'],
    sections: [
      {
        heading: '23–24 元价格带的三维标尺定位',
        paragraphs: [
          '神行加速（#4）提供 ¥23/120GB 主力月付（单 GB 约 ¥0.192），榴莲云（#5）提供 ¥24/140GB 主力月付（单 GB 约 ¥0.171），两家均为 IEPL + VLESS 组合，同时都在年付体系下保留了「¥96/年、每月重置 60GB」的标准档。',
          '当用户把预算提高到 ¥24 整数关口时，除了神行加速和榴莲云之外，还应横向把核心 #11 闪跃 Flicker（¥24/150GB、全 IPLC、1× 倍率明确标注）和 #9 隐形人（¥24/144GB）一并拉进同一张参考坐标系进行比较。',
        ],
        bullets: [
          '神行加速 #4：适合需要 ¥23 卡位且 120GB 已覆盖全部日常流量的人群，历史代码 sx0077。',
          '榴莲云 #5：多花 1 元可换取额外 20GB（达 140GB/月），单 GB 下降约 10.9%，历史代码 ll88。',
          '同档参考 #11 闪跃：同样 ¥24 月付却提供 150GB 且官方截图明确写明 1× 倍率、IPLC 专线。',
        ],
      },
      {
        heading: '基于策略组的低成本灰度验证方法',
        paragraphs: [
          '对于已经持有主力的读者，若准备在神行加速或榴莲云之间选定第二条常用线，可先用单个策略组将浏览器默认规则流量分流 1 个月，观察日均剩余量变化斜率。以下 YAML 演示如何在 Mihomo 内对特定测试域做分流观察。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中为备用测试线路单独绑定实验组（YAML）',
          code: `proxy-groups:
  - name: TrialLine
    type: select
    proxies:
      - Direct
      - HK-Node-01
      - JP-Node-01
rules:
  - DOMAIN-SUFFIX,github.com,TrialLine
  - MATCH,DIRECT`,
        },
      },
      {
        heading: '何时应从 ¥23–¥24 档降级或升级',
        paragraphs: [
          '在 ¥23–¥24 区间长期续费前，连续两个月核对结算前的流量余量能直接决定你是否买贵或买小。',
        ],
        bullets: [
          '月底长期剩余 70GB 以上：次月可直接转入 ¥96 年付（60GB/月重置），每年立省约 ¥180–¥192。',
          '月底频繁提前 5 天耗尽 140GB：不要强行加购流量复位包，应向上切换 #10 飞V ¥50/380GB 或 #14 暮光加速 ¥40/300GB。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo Rule Providers 与策略组官方规范', url: 'https://wiki.metacubex.one/config/proxy-groups/' },
      { title: 'YAML 1.2 Specification', url: 'https://yaml.org/spec/1.2.2/' },
    ],
    internalLinks: [
      { label: '神行加速 (#4) 详情与代码记录', href: '/atlas/shenxingjiasu/' },
      { label: '榴莲云 (#5) 详情与代码记录', href: '/atlas/liulianyuan/' },
      { label: '闪跃 (#11) 官网四档全 1× 套餐', href: '/atlas/shanyue/' },
    ],
    faqs: [
      { q: '神行加速 ¥23 和榴莲云 ¥24 只差 1 元，为什么不能只看总价？', a: '1 元人民币差价对应了 20GB 月度配额差（120GB vs 140GB），按额外流量边际成本计算相当于 ¥0.05/GB，重度使用显然买大不买小。' },
      { q: 'sx0077 和 ll88 可以在闪跃或者隐形人结算时通用吗？', a: '绝对不能混用。sx0077 仅对应神行加速，ll88 仅对应榴莲云；而隐形人、闪跃在核心库中属于无码公开定价直购品牌（coupon 字段为 null）。' },
    ],
  },
  {
    id: 'ART-006',
    slug: 'jilian-9-9-trojan-entry-scenarios',
    title: '极连云（#7）¥9.9 轻量 Trojan 档适合哪些真实场景？与 ¥18 标准档成本拐点',
    summary: '全盘剖析核心 20 家中唯一提供个位数 ¥9.9 月付门槛的极连云（IPLC/IEPL + Trojan），测算 ¥9.9/60GB 与 ¥18/100GB、¥30.5/200GB 三档的成本拐点与 Trojan 客户端兼容性。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-01',
    primaryKeyword: '极连云 9.9 怎么样',
    relatedBrandIds: ['jilian'],
    sections: [
      {
        heading: '全站最低月付门票：¥9.9/60GB 与 Trojan 协议栈特征',
        paragraphs: [
          '极连云（#7）在核心 20 家中以「极低月付入门门槛」与「Trojan 协议」形成差异化。其 ¥9.9 月付包含 60GB（单 GB 约 ¥0.165），往上衔接 ¥18/100GB（¥0.180/GB）以及 ¥30.5/200GB（¥0.153/GB）两档。',
          '值得注意的是，极连云入门档 ¥9.9 的单 GB 成本（¥0.165）居然低于自家中档 ¥18/100GB（¥0.180），这意味着只要月耗不超过 60GB，¥9.9 档反而是品牌内部单位流量最便宜的选择。此外，Trojan 基于标准 TLS 伪装与短小帧头，几乎所有经典或老设备上的 Clash/Shadowrocket/v2rayN 都能开箱即连。',
        ],
        bullets: [
          '高频文字科研与日常同步：Google 搜索、GitHub 拉取少量仓库、AI 文字对话与邮件收发，月耗常在 15–45GB 之间，¥9.9 档几乎零浪费。',
          '老旧硬件及嵌入式客户端：仅支持传统 Trojan 而尚未升级 VLESS Reality/XHTTP 的旧版客户端也可直接导入订阅。',
          '短期一个月出差或备用测试：试错成本低于一杯快餐饮品，且无需背负年付沉没资金。',
        ],
      },
      {
        heading: 'Trojan 客户端底层基础连接参数参考',
        paragraphs: [
          '如果你手动在支持 sing-box 或 Mihomo 的工具里测试极连云单节点参数，标准 Trojan 出站需确保开启 TLS 并验证远端证书（严禁长期留空或跳过证书校验）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 标准 Trojan 节点定义字段示意（YAML）',
          code: `proxies:
  - name: "Jilian-Trojan-Sample"
    type: trojan
    server: jp.example.invalid
    port: 443
    password: "replace-with-subscription-token"
    sni: jp.example.invalid
    skip-cert-verify: false
    udp: true`,
        },
      },
      {
        heading: '突破 60GB 之后的档位拐点与常见问题',
        paragraphs: [
          '当月度流量一旦稳定超过 60GB 时，继续停留在极连云 ¥18/100GB 并不是唯一解法，还需评估并发或超额方案。',
        ],
        bullets: [
          '若只需 80–100GB：极连云 ¥18/100GB 单价与光速云 ¥18/100GB 持平，或稍加 1 元即可看 #1 环球梯 120GB。',
          '若出现 150GB 以上需求：与其选择极连云 ¥30.5/200GB（单 GB ¥0.153），若只需 150GB 可对比 ¥22 云界线或 ¥24 闪跃。',
          '优惠码提示：极连云历史资料记录码为 JLY888，请在官网下单界面实测确认当期是否生效。',
        ],
      },
    ],
    references: [
      { title: 'Trojan Protocol Specification Overview', url: 'https://trojan-gfw.github.io/trojan/protocol' },
      { title: 'Mihomo Trojan Outbound Reference', url: 'https://wiki.metacubex.one/config/proxies/trojan/' },
    ],
    internalLinks: [
      { label: '极连云 (#7) 完整套餐与参数', href: '/atlas/jilian/' },
      { label: '15 元入门三强对比（可信云/速界/边缘节点）', href: '/articles/kexin-sujie-bianyuan-15-cny-triad/' },
      { label: '核心 20 家实时算价器', href: '/calculator/' },
    ],
    faqs: [
      { q: '为什么极连云 ¥9.9/60GB 的每 GB 单价比 ¥18/100GB 更便宜？', a: '60GB ÷ ¥9.9 ≈ 6.06GB/元（¥0.165/GB），100GB ÷ ¥18 ≈ 5.56GB/元（¥0.180/GB）。这是典型的超低价引流入门档设定，不超过 60GB 时不必多花钱升中档。' },
      { q: 'Trojan 协议在 2027 年还稳吗？需要担心客户端不支持吗？', a: '核心 20 家多数品牌本身主打 IEPL/IPLC 物理跨境专线，传输稳定性主要取决于专线本身和入口抗丢包率；Trojan 反而是所有主流平台（包括旧版固件）兼容性最广的协议之一。' },
    ],
  },
  {
    id: 'ART-008',
    slug: 'guangsuyun-vs-guangnianti-18-tier',
    title: '18 元 IEPL 档双品牌拆解：光速云 100GB（AMM）vs 光年梯 110GB（GNT80）',
    summary: '细拆同为 ¥18 月付起步、IEPL+VLESS 架构的核心 #8 光速云与 #16 光年梯：从 100GB vs 110GB 标称配额、年付差异到光速云 AMM 补充优惠码的证据边界说明。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-01',
    primaryKeyword: '光速云 光年梯 对比',
    relatedBrandIds: ['guangsuyun', 'guangnianti'],
    sections: [
      {
        heading: '¥18 IEPL 起步双品牌的套餐结构对比',
        paragraphs: [
          '如果预算卡在 18 元整数档且倾向使用 IEPL + VLESS 组合，核心名录中有两家完全同起价的品牌：排名第 8 的光速云（¥18/100GB，单 GB ¥0.180）与排名第 16 的光年梯（¥18/110GB，单 GB ¥0.164）。',
          '在向上高配档与年付档上，两家则有细微分工：光速云高配给到 ¥28/200GB（¥0.140/GB），保活年付为 ¥96/年（60GB/月重置）；光年梯高配是 ¥34/220GB（¥0.155/GB），年付定价更低为 ¥89/年，对应每月重置 50GB。',
        ],
        bullets: [
          '只比原价百 GB 入门包：光年梯多 10GB 月流量（110GB vs 100GB），标准价单 GB 略低。',
          '需要 200GB 月度主力：光速云 ¥28/200GB 的单价降至 ¥0.140/GB，比光年梯 ¥34/220GB 更具大包性价比。',
          '年付门禁差异：光速云 ¥96/60GB 合 ¥0.133/GB；光年梯 ¥89/50GB 合 ¥0.148/GB，按单位流量看前者略胜。',
        ],
      },
      {
        heading: '光速云优惠码 AMM 与光年梯 GNT80 的证据边界声明',
        paragraphs: [
          '谈及两家的折扣码，本站严格遵循核查边界与事实分级，避免将未经实单回执证明的信息宣传为确定可抵扣状态。以下对比结构可直接用于个人比价表记录。',
        ],
        codeBlock: {
          lang: 'json',
          title: '18 元档两家优惠码分级状态对照（JSON）',
          code: `{
  "comparisons": [
    {
      "brandId": "guangsuyun",
      "discountCode": "AMM",
      "statedBenefit": "新人注册8折",
      "verificationStatus": "recorded_pending_checkout",
      "disclosureNote": "补充资料已收录，暂无官方公告或结账核销回执，需以官方结算页实付回显为准"
    },
    {
      "brandId": "guangnianti",
      "discountCode": "GNT80",
      "statedBenefit": "未单列固定折扣率",
      "verificationStatus": "snapshot_recorded",
      "disclosureNote": "历史资料快照收录，请于结账页确认当前是否生效"
    }
  ]
}`,
        },
      },
      {
        heading: '不同账户条件下如何做下单决策',
        paragraphs: [
          '遇到需要注册新账号填码的场景时，务必确保测试动作可逆、成本可控。',
        ],
        bullets: [
          '新户测试光速云 AMM：注册后先选择 ¥18/100GB 月付或 ¥28/200GB 进入结算确认页，查看折扣一行确实变为 8 折实付金额（例如 ¥14.4）再扫码付款；若提示失效则按原价与光年梯重新对比。',
          '老用户无新户资格：老账号大概率无法触发新人专享条件，此时直接按标准价对比：百 GB 选光年梯 110GB，两百 GB 选光速云 ¥28/200GB。',
        ],
      },
    ],
    references: [
      { title: 'Xray-core VLESS 传输协议参数与性能指南', url: 'https://xtls.github.io/config/transports/' },
      { title: '机场图公开数据保护与优惠码分级方法论', url: 'https://jichangtu2027.top/methodology/' },
    ],
    internalLinks: [
      { label: '光速云 (#8) 完整档案与 AMM 提示', href: '/atlas/guangsuyun/' },
      { label: '光年梯 (#16) 完整档案与套餐明细', href: '/atlas/guangnianti/' },
      { label: '全站优惠码三态披露专区', href: '/coupons/' },
    ],
    faqs: [
      { q: '光速云的 AMM 优惠码是不是保证一定打 8 折？', a: '并非保证已结算生效。AMM 为补充录入的「新人注册8折」信息，暂无官网公开公告与实单结账回执证明；下单时请在结算界面输入 AMM 确认实付金额确实立减后再支付。' },
      { q: '如果不算优惠码，18 元入门档选光速云还是光年梯？', a: '原价同样 ¥18 时，光年梯提供 110GB 略高于光速云的 100GB；但如果你月用量在 200GB 附近，光速云的 ¥28/200GB 性价比显著优于光年梯的 ¥34/220GB。' },
    ],
  },
  {
    id: 'ART-010',
    slug: 'shanyue-flicker-vs-yinxingren-24-tier',
    title: '同为 ¥24 月付：闪跃 Flicker 150GB（IPLC 1×）对比隐形人 144GB（IEPL）',
    summary: '聚焦 ¥24 中端主力段：对比明确标注官方 4 档 1× 倍率全 IPLC 专线的闪跃（#11）与提供不限时流量包备选的隐形人（#9），帮助中高频用户精准落子。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-01',
    primaryKeyword: '闪跃 隐形人 对比',
    relatedBrandIds: ['shanyue', 'yinxingren'],
    sections: [
      {
        heading: '¥24 月付档的透明口径与扩展体系差异',
        paragraphs: [
          '同在核心名录中游且主力月付恰好同为 ¥24 的是第 9 名隐形人与第 11 名闪跃。两家均公开直购、不设优惠码（coupon 字段均为 null），单 GB 价格极为接近：闪跃 Flicker 为 ¥24/150GB（¥0.160/GB），隐形人为 ¥24/144GB（¥0.167/GB）。',
          '真正的决策差异落在「底层专线、倍率公开度与长期周期产品线」三个维度：闪跃提供全套 4 款公开透明套餐（年付 ¥96/60GB、年付高配 ¥180/120GB、Flicker ¥24/150GB、Leap ¥44/300GB），官图明确锁定全节点 1× 倍率、IPLC 专线及晚高峰不限速；隐形人则在 IEPL 架构下额外提供「¥229/160GB 不限时流量包（lifetime_quota）」与「¥48/360GB」大流量月档。',
        ],
        bullets: [
          '对扣费确定性敏感（AI 下载/4K 重度流）：首选闪跃 Flicker 150GB 或 Leap 300GB，因全节点明确 1× 倍率不会遇暗高倍消耗。',
          '同时需要轻量长期保底：隐形人的 ¥229/160GB 不限时包（合 ¥1.43/GB 无月清零）适合低频留作备用逃生线。',
          '大流量月度阶梯：300GB 档闪跃 Leap 为 ¥44（¥0.147/GB），360GB 档隐形人为 ¥48（¥0.133/GB）。',
        ],
      },
      {
        heading: '利用算价逻辑模拟 1× 与潜在倍率消耗差',
        paragraphs: [
          '即使表面上 150GB 与 144GB 只差 6GB，一旦遇到部分未明标倍率的节点出现 1.5× 或 2× 计费，实得可用流量可能瞬间减半。下面的 JSON 配置展示如何在双机场策略中设置优先级权重。',
        ],
        codeBlock: {
          lang: 'json',
          title: '主力 1× 专线 + 不限时备线分流策略权重示意（JSON）',
          code: `{
  "outbounds": [
    {
      "tag": "primary-shanyue-1x",
      "role": "daily-heavy-traffic",
      "plan": "Flicker 150GB/mo (¥24)",
      "multiplier": 1.0,
      "resetRule": "monthly_reset"
    },
    {
      "tag": "backup-yinxingren-lifetime",
      "role": "failover-only",
      "plan": "Lifetime 160GB (¥229)",
      "resetRule": "lifetime_quota"
    }
  ]
}`,
        },
      },
      {
        heading: '闪跃高配年付与隐形人选型建议',
        paragraphs: [
          '若计划在 2027 年把单月流量控制在 120GB 左右且确定长期持有，闪跃另有一款 ¥180/年（120GB/月重置）在所有 20 家年付体系中颇具特色。',
        ],
        bullets: [
          '对比常见 ¥96 年付（60GB/月）：闪跃 ¥180 年付相当于每加 84 元就把全年每月可用额度直接翻倍到 120GB/月（全年 1440GB，仅 ¥0.125/GB）。',
          '而若你的月用量完全固定且每月不固定波动大，建议先以 ¥24 月付起手至少 1–2 个月，确认节点地域满足 AI 与开发需求再考虑年付。',
        ],
      },
    ],
    references: [
      { title: 'IPLC 与跨国私有电路基础术语定义（ITU-T）', url: 'https://www.itu.int/rec/T-REC-G.709/en' },
      { title: 'sing-box Outbound Selector 官方配置手册', url: 'https://sing-box.sagernet.org/configuration/outbound/selector/' },
    ],
    internalLinks: [
      { label: '闪跃 (#11) 官方四档方案详情', href: '/atlas/shanyue/' },
      { label: '隐形人 (#9) 套餐与不限时包说明', href: '/atlas/yinxingren/' },
      { label: '年付期望值模型：何时买年付不亏', href: '/articles/annual-ev-survival-expected-value-model/' },
    ],
    faqs: [
      { q: '闪跃官方说“全节点 1× 倍率”有什么实际价值？', a: '1× 倍率意味着下载 10GB 学术数据集或拉取 10GB Docker 镜像，面板只扣除 10GB，无需随时担心某些热门冷门地区突然按 2×、3× 扣费导致提前断流。' },
      { q: '隐形人和闪跃都有优惠码吗？', a: '没有。两家在核心数据表中均属于公开标准定价直购品牌（无官方优惠码字段），按标面价格对比即可，切忌轻信外部站点虚构折扣码。' },
    ],
  },
  {
    id: 'ART-011',
    slug: 'feiv-2022-veteran-vs-langwang-30-tier',
    title: '老牌飞V（2022年，380/800GB）与浪网（¥30起）高配大流量周期成本模型',
    summary: '针对重度 4K 流媒体、大模型权重同步及家庭多端共享用户，拆解核心 #10 飞V（¥50/380GB、¥110/800GB）与 #15 浪网（¥30/150GB、¥70/400GB）的超大包单位算价与线路差异。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-01',
    primaryKeyword: '飞V 浪网 大流量机场',
    relatedBrandIds: ['feiv', 'langwang'],
    sections: [
      {
        heading: '大流量区间（300GB–800GB/月）的核心候选格局',
        paragraphs: [
          '绝大多数机场把主力盘放在 100GB–150GB，一旦遇到全屋软路由共享、高频拉取 HuggingFace 权重或每日 4K 原画播放，普通入门包不到两周就会耗尽。此时核心榜内具备大配额梯度的品牌主要集中在 #10 飞V（存档年份 2022 年）与 #15 浪网。',
          '从单位流量看，飞V ¥25/150GB 起步（¥0.167/GB），升档至 ¥50/380GB 降至 ¥0.132/GB，顶配 ¥110/800GB 更把单 GB 拉低到 ¥0.138/GB；浪网则以 BGP 多线/专线出口切入，¥30/150GB（¥0.200/GB）起，高配给到 ¥70/400GB（¥0.175/GB）。',
        ],
        bullets: [
          '架构区分：飞V 为 IEPL/BGP 专线混合且支持 VLESS；浪网突出 BGP 多线/专线出口并同时支持 VLESS 与 Trojan 双栈兼容。',
          '大包效率优胜：对比 380–400GB 区间，飞V ¥50/380GB 比浪网 ¥70/400GB 便宜 20 元人民币，而仅少 20GB 流量。',
          '不限时流量储备：两家分别提供 ¥189/130GB（飞V，¥1.45/GB）与 ¥239/180GB（浪网，¥1.33/GB）的 lifetime_quota 备用包。',
        ],
      },
      {
        heading: '为什么不该为超大流量开启无关系统更新分流',
        paragraphs: [
          '即便购买了 400GB 或 800GB 大包，也应通过规则剥离 Steam 游戏本体下载、国内云盘同步与 Apple iCloud 备份。以下 YAML 片段展示高耗时大容量域名的标准直连豁免。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '大流量场景下防止更新流量偷跑的直连分流规避规则（YAML）',
          code: `rules:
  - PROCESS-NAME,steam.exe,DIRECT
  - DOMAIN-SUFFIX,steamcontent.com,DIRECT
  - DOMAIN-SUFFIX,dl.delivery.mp.microsoft.com,DIRECT
  - DOMAIN-SUFFIX,swcdn.apple.com,DIRECT
  - MATCH,PROXY`,
        },
      },
      {
        heading: '并发设备上限与多终端合用注意事项',
        paragraphs: [
          '大流量套餐常常伴随着软路由带多部设备同时并发的需求，操作时需留意机场对同时在线 IP 的约束，并在内网做好流量统计。',
        ],
        bullets: [
          '单出口 NAT 汇聚：家庭多台设备建议统一下挂 OpenWrt 软路由后单出口上行，避免每台手机直连计为不同公网 IP 触发风控。',
          '避免把 800GB 月包当成下载站刷流量工具：所有按月配额仍受公平使用原则约束，夜间批量拉大文件建议启用独立限时限速策略。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo PROCESS-NAME 规则匹配文档', url: 'https://wiki.metacubex.one/config/rules/' },
      { title: 'BGP Multi-Homing Fundamentals (APNIC)', url: 'https://blog.apnic.net/tag/bgp/' },
    ],
    internalLinks: [
      { label: '飞V (#10) 档案与 800GB 方案明细', href: '/atlas/feiv/' },
      { label: '浪网 (#15) 档案与 BGP 方案明细', href: '/atlas/langwang/' },
      { label: '软路由全家共用 vs 每人小包对比', href: '/articles/family-shared-router-vs-individual-plans/' },
    ],
    faqs: [
      { q: '飞V 从 2022 年存档到现在，在客户端兼容上有什么讲究？', a: '核心库标注其使用 VLESS 协议，推荐使用 2025–2027 年维护的 Mihomo (Clash Verge Rev / FlClash) 或 sing-box/v2rayN 内核，能获得最佳握手速度。' },
      { q: '浪网 ¥70/400GB 比飞V ¥50/380GB 贵了 20 元，它适合谁？', a: '适合依赖 BGP 多线均衡或个别老设备需要 Trojan 原生接入的人群；如只需要常规 VLESS 大流量，飞V 的 380GB 档单位成本更有优势。' },
    ],
  },
  {
    id: 'ART-013',
    slug: 'tiziyun-89-annual-vs-sujie-90-annual',
    title: '百元内月重置保活年包核算：梯子云 ¥89/60GB 与速界 ¥90/70GB 单 GB 排序',
    summary: '精细对比百元以内最值得关注的三大轻量年付（月重置口径）：速界 ¥90/70GB、梯子云 ¥89/60GB 以及光年梯 ¥89/50GB，揭示谁才是真正的年度单 GB 冠军。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-02',
    primaryKeyword: '便宜年付机场 89元 90元',
    relatedBrandIds: ['tiziyun', 'sujie', 'guangnianti'],
    sections: [
      {
        heading: '把年付按 monthly_reset 摊平后的真实单价排序',
        paragraphs: [
          '在核心 20 家机场的年付阵列中，除了极普遍的「¥96/年、每月重置 60GB」标准线外，有两家把入门年付压到 90 元及以下且维持每月重置（monthly_reset）机制，非常适合轻度长期保活与应急备用。',
          '具体计算全年总量：第 18 名速界「¥90/年、每月 70GB」合计全年可用 840GB，实付单 GB 仅 ¥0.107（合每月 ¥7.5）；第 13 名梯子云「¥89/年、每月 60GB」合计全年 720GB，单 GB 约 ¥0.124（合每月 ¥7.42）。两者均低于常见 ¥96/60GB（¥0.133/GB）与第 16 名光年梯 ¥89/50GB（¥0.148/GB）。',
        ],
        bullets: [
          '年度单 GB 极致省钱：速界 ¥90/70GB（¥0.107/GB）是百元内月重置口径里给量最大、均价最低的一款。',
          '绝对支出最低与不限时配合：梯子云 ¥89 档门槛少 1 元，且同品牌还另有 ¥169/120GB 不限时包备选。',
          '切勿混淆口径：同样叫百元左右年付，灵动云 ¥99 与暮光加速 ¥109 是整年一次性 70GB（annual_total），每月均值不足 6GB，与上述每月 60–70GB 不可同日而语。',
        ],
      },
      {
        heading: '年度月重置账本自动核对算式',
        paragraphs: [
          '选购低价年付前，务必验证官网购买页写的究竟是“每月重置 60GB/70GB”还是“一次性 70GB 年包”。用下面 5 行清单结构即可固化自检。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '百元内年付套餐口径核对清单（YAML）',
          code: `annual_budget_audit:
  - brand: sujie
    price_cny: 90
    period_type: monthly_reset
    monthly_gb: 70
    annual_effective_gb: 840
    cny_per_gb: 0.107
  - brand: tiziyun
    price_cny: 89
    period_type: monthly_reset
    monthly_gb: 60
    annual_effective_gb: 720
    cny_per_gb: 0.124
  - brand: guangnianti
    price_cny: 89
    period_type: monthly_reset
    monthly_gb: 50
    annual_effective_gb: 600
    cny_per_gb: 0.148`,
        },
      },
      {
        heading: '买年付前的三点风险控制建议',
        paragraphs: [
          '低价年付虽然月摊才 ¥7.5 左右，但一次性锁定了 12 个月预期，因此在支付前建议完成以下保护动作。',
        ],
        bullets: [
          '第 1 个月绝不直接买年付：先以最小单月周期（或对比同门方案）试用 1 周验证当地电信/联通/移动晚高峰路由适配性。',
          '历史码核实：速界历史资料记录为 sujie888，梯子云无码直购，下单时在结账框观察是否有变动。',
          '截图保留购买时的流量重置日与条款：部分面板按自然月 1 日重置，部分按购买日滚动满 30 天重置，记清重置周期可防止月底断流。',
        ],
      },
    ],
    references: [
      { title: '机场图年付口径对照模型 DIAG-02', url: 'https://jichangtu2027.top/diagrams/' },
      { title: 'Time and Billing Cycle Representation (ISO 8601)', url: 'https://www.iso.org/iso-8601-date-and-time-format.html' },
    ],
    internalLinks: [
      { label: '速界 (#18) 完整套餐与代码档案', href: '/atlas/sujie/' },
      { label: '梯子云 (#13) 档案与不限时包说明', href: '/atlas/tiziyun/' },
      { label: '灵动云与暮光加速 annual_total 口径解析', href: '/articles/lingdongyun-vs-muguangjiasu-annual-total-alert/' },
    ],
    faqs: [
      { q: '梯子云 ¥89/年 和 速界 ¥90/年 的流量都能累积到下个月吗？', a: '不能累积。monthly_reset（每月重置）代表当月未用完的 60GB 或 70GB 到重置日直接清零并补满新一轮额度。如需长期保留剩余流量，请看各家的 lifetime_quota 不限时包。' },
      { q: '为什么梯子云主力月付 ¥25/125GB 比年付 ¥89/60GB 贵那么多？', a: '梯子云年付属于面向轻度/备线人群的半价折扣锁定期策略（月均 60GB，均价 ¥7.42/月）；月付 ¥25 则是无长期绑定、翻倍到 125GB 的短期灵活选项。' },
    ],
  },
  {
    id: 'ART-014',
    slug: 'kexin-sujie-bianyuan-15-cny-triad',
    title: '15 元入门三强图谱：可信云（kxy80）、速界（sujie888）与边缘节点（xk808）对比',
    summary: '横向拆解同样提供 ¥15 入门月付的三家核心品牌：#17 可信云（60GB）、#18 速界（50GB）与 #19 边缘节点（50GB），涵盖二档升舱定价、协议线路与年付对比。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-01',
    primaryKeyword: '15元月付机场 对比',
    relatedBrandIds: ['kexin', 'sujie', 'bianyuan'],
    sections: [
      {
        heading: '15 元卡位战：入门 60GB vs 50GB 与中档反超结构',
        paragraphs: [
          '在 ¥15 入门区间（不含 ¥9.9 极连云与下限 30GB 的 ¥15 快狸），核心榜 #17 可信云、#18 速界与 #19 边缘节点构成典型的“三强三角阵”。三家均使用 VLESS 协议，起步门槛整齐划一在 ¥15。',
          '拆解月付首档配额：可信云直接给出 60GB（¥0.250/GB，IPLC/IEPL），高于速界的 50GB（¥0.300/GB，IEPL）与边缘节点的 50GB（¥0.300/GB，IPLC）。然而进入第二档升舱时排序发生有趣变化：边缘节点次档仅为 ¥22/120GB（¥0.183/GB），投入比可信云和速界的 ¥25/150GB（¥0.167/GB）少 3 元，但多 30GB 的情况下后两者单 GB 反而更低。',
        ],
        bullets: [
          '只买 ¥15 首档：可信云多给 10GB，IPLC/IEPL 路线覆盖，历史快照优惠码为 kxy80。',
          '准备转 ¥90 档年付：速界 ¥90/70GB/月（全年 840GB）明显压倒可信云 ¥96/60GB 与边缘节点 ¥98/45GB。',
          '看重中档 ¥22 120GB 甜点：边缘节点（xk808）将中档门槛控制得比另两家更低。',
        ],
      },
      {
        heading: '三家各周期数据矩阵与历史代码摘要',
        paragraphs: [
          '借助下方结构化对照脚本，可以直观看到三者在小包月付、中档月付和年付三个层级上的交叉优胜点。',
        ],
        codeBlock: {
          lang: 'json',
          title: '15 元档三品牌跨周期定价对照表（JSON）',
          code: `{
  "priceTier": "15_CNY_Entry",
  "brands": [
    {
      "id": "kexin",
      "rank": 17,
      "line": "IPLC/IEPL",
      "entryPlan": "15 CNY / 60GB",
      "midPlan": "25 CNY / 150GB",
      "annualPlan": "96 CNY / 60GB_monthly_reset",
      "snapshotCode": "kxy80"
    },
    {
      "id": "sujie",
      "rank": 18,
      "line": "IEPL",
      "entryPlan": "15 CNY / 50GB",
      "midPlan": "25 CNY / 150GB",
      "annualPlan": "90 CNY / 70GB_monthly_reset",
      "snapshotCode": "sujie888"
    },
    {
      "id": "bianyuan",
      "rank": 19,
      "line": "IPLC",
      "entryPlan": "15 CNY / 50GB",
      "midPlan": "22 CNY / 120GB",
      "annualPlan": "98 CNY / 45GB_monthly_reset",
      "snapshotCode": "xk808"
    }
  ]
}`,
        },
      },
      {
        heading: '与 #7 极连云（¥9.9/60GB）横向对比该如何抉择',
        paragraphs: [
          '当你在考虑 ¥15 月付 50–60GB 时，还应把排名第 7 的极连云 ¥9.9/60GB 纳入视野对比：如果手头设备兼容 Trojan 协议且不需要更多额外线路冗余，极连云同样 60GB 却便宜了 5.1 元；如果你更偏向新式 VLESS 链路结构或打算后续切换速界 ¥90/70GB 年付，三强则更具针对性。',
        ],
        bullets: [
          '优先 VLESS 与稳定升舱 150GB：选可信云（#17）或速界（#18）。',
          '打算一个月内对比不同线路手感：三家月付试错总额仅 ¥15，且均可在核心目录核对 AFF 入口直达。',
        ],
      },
    ],
    references: [
      { title: 'IETF RFC 8446 TLS 1.3 Protocol Specification', url: 'https://www.rfc-editor.org/rfc/rfc8446' },
      { title: '机场图 20 家核心品牌比价矩阵', url: 'https://jichangtu2027.top/compare/' },
    ],
    internalLinks: [
      { label: '可信云 (#17) 档案页', href: '/atlas/kexin/' },
      { label: '速界 (#18) 档案页', href: '/atlas/sujie/' },
      { label: '边缘节点 (#19) 档案页', href: '/atlas/bianyuan/' },
    ],
    faqs: [
      { q: '为什么边缘节点 ¥98 年付每月只有 45GB，而速界 ¥90 年付有 70GB？', a: '不同品牌对“轻量年付保活包”的成本分配策略不同。边缘节点主体采用 IPLC 通道且把年付门槛设在 45GB/月，在百元级月重置年包中按总流量算确实不占优势。' },
      { q: 'kxy80、sujie888、xk808 这些代码直接填进支付框就能打八折吗？', a: '核心数据库仅标注它们来源于历史公开资料快照，未单列固定折扣率，请务必在结账界面实地输入框验证后再做最终支付。' },
    ],
  },
  {
    id: 'ART-015',
    slug: 'kuaili-30-50gb-range-conservative-model',
    title: '快狸（#20）30~50GB 区间配额保守算价模型：按 30GB 下限评估备用价值',
    summary: '解释为什么对标称“30~50GB”波动区间的快狸月付（¥15）与年付（¥120）必须采用保守 30GB 下限建模，避免预算乐观偏差并找准它的实际备用角色。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-02',
    primaryKeyword: '快狸 30-50GB 怎么算',
    relatedBrandIds: ['kuaili'],
    sections: [
      {
        heading: '为什么区间流量标称必须采用下限原则',
        paragraphs: [
          '在核心 20 家名录中，第 20 名快狸的公开套餐与其他 19 家整档定量给法不同：月付 ¥15 与年付 ¥120 均在原始资料中对应「30~50GB」区间写法。当运营方未固定单一常量（或受活动浮动、分级限制影响）时，任何按上限 50GB 甚至中值 40GB 所作的推荐排行榜都会制造隐藏预期落差。',
          '因此机场图全站（包含首页交互坐标与算价器）一律严格按保守下限 30GB 入库核算：月付 ¥15 ÷ 30GB = ¥0.500/GB，年付 ¥120 ÷ (30GB × 12) = ¥0.333/GB。哪怕实际某个月到手达到 50GB（折算 ¥0.300/GB），这样的差值在用户体验上是“正向惊喜”，绝不构成虚高误导。',
        ],
        bullets: [
          '保守建模公式：Conservative_Unit_Cost = Plan_Price / Lower_Bound_GB。',
          '正向边界提醒：月付仅做轻量纯备用或只查文档时，30GB 下限可覆盖约 600 小时日常纯文本研发与搜索。',
          '历史快照优惠码为 kl888，结算时请结合页面具体额度说明核实再付。',
        ],
      },
      {
        heading: '保守核算模型与常规定量品牌对照示例',
        paragraphs: [
          '在算价脚本中对「区间流量」做保底分支处理，是避免自动化推荐脚本把不明确档位排在固定大包前面的关键设计原则。',
        ],
        codeBlock: {
          lang: 'json',
          title: '区间流量保守下限算价约束逻辑（JSON Schema 风格示意）',
          code: `{
  "brandId": "kuaili",
  "rankReference": 20,
  "rawLabel": "30~50GB",
  "conservativeDataGb": 30,
  "monthlyPrice": 15,
  "worstCasePerGb": 0.5,
  "bestCasePerGbIf50Gb": 0.3,
  "annualPrice": 120,
  "worstCaseAnnualPerGb": 0.333
}`,
        },
      },
      {
        heading: '如何正确评估第 20 名快狸的使用场景',
        paragraphs: [
          '清晰认识到按最差情况计价（¥0.500/GB）之后，依然可以从技术需求角度看它能服务哪些特定人群。',
        ],
        bullets: [
          '异构补位需求：若主力品牌使用的是常规 IEPL，而快狸基于 IPLC/专线与 VLESS 提供独立入口，在主力维护时顶替纯命令行和收发文字消息完全绰绰有余。',
          '不宜作为 4K/大模型下载主力：即使上限 50GB 在高速并发下也仅够两三次大镜像拉取，大流量应优先交给 #1 环球梯、#3 云界线或 #11 闪跃。',
        ],
      },
    ],
    references: [
      { title: '机场图 20 家核心品牌算价器保守下限规范', url: 'https://jichangtu2027.top/methodology/' },
      { title: 'JSON Schema Core Specification', url: 'https://json-schema.org/specification' },
    ],
    internalLinks: [
      { label: '快狸 (#20) 完整档案页', href: '/atlas/kuaili/' },
      { label: '单 GB 与倍率交互算价器', href: '/calculator/' },
      { label: '可信云与速界等 15 元定量档对比', href: '/articles/kexin-sujie-bianyuan-15-cny-triad/' },
    ],
    faqs: [
      { q: '为什么我在别的地方看到快狸算价是 ¥0.30/GB，这里却是 ¥0.50/GB？', a: '因为对方直接拿区间的天花板 50GB（¥15÷50）来美化单价；而机场图坚持使用保守下限 30GB（¥15÷30=¥0.500/GB），不把浮动上限当确定额度宣传。' },
      { q: '如果我每月只需不到 30GB，快狸和极连云 ¥9.9 怎么比？', a: '同等预算下，极连云 ¥9.9 固定给到 60GB，门槛少 5.1 元且确定容量翻倍；快狸仅适合当你明确需要它的 IPLC/VLESS 异构节点作补充时再备选。' },
    ],
  },
  {
    id: 'ART-017',
    slug: 'annual-ev-survival-expected-value-model',
    title: '年付折价率 vs 期望持有月数：用数学期望（EV）计算什么时候买年付不亏',
    summary: '抛开感性促销冲动，引入数学期望 EV 与盈亏平衡点模型（Break-even Months），精算诸如 ¥19/月 vs ¥96/年、¥24/月 vs ¥180/年究竟需要稳定用几个月才能回本。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-02',
    primaryKeyword: '机场 年付 什么时候买划算',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'sujie'],
    sections: [
      {
        heading: '盈亏平衡月数公式：什么时候年付才比月付更省钱',
        paragraphs: [
          '判断一张年付订单值不值得购买，核心不在于「年付比 12 个月付总价打了几折」，而在于计算「回本临界月数（Break-even Point）」。因为机场属于跨境连续服务，用户自身网络变更（搬家换运营商）、工作变动或节点波动都会导致实际使用时长少于 12 个月。',
          '以核心第 1 名环球梯为例：月付 ¥19（120GB）与年付 ¥96（60GB/月重置）相比，只要满足 60GB 月耗需求，¥96 ÷ ¥19 ≈ 5.05 个月。这意味着即便你在第 6 个月彻底不再需要任何跨境服务，从总支出上看也已经打平了 5 个月的零买花费。而对于闪跃「¥180/年（120GB/月）vs Flicker ¥24/月（150GB/月）」，¥180 ÷ ¥24 = 7.5 个月，需要稳定使用至少 8 个月才开始产生净收益。',
        ],
        bullets: [
          '高折价快速回本型（≤5.5 个月回本）：如环球梯/大佬云/云界线 ¥96 年付 vs ¥19–¥22 月付（前提是 60GB 够用）。',
          '中周期稳定持有型（7–8 个月回本）：如闪跃 ¥180/120GB 年付 vs ¥24 Flicker，适合确定全年固定电脑端开发人群。',
          '短周期谨慎区（>8 个月或年重置包）：灵动云 ¥99/70GB 年总量（仅折合月付用满 5 个月价值，但总量极少）更应按需求密度而非月份推算。',
        ],
      },
      {
        heading: '带停用风险折现的 EV 期望模型配置表',
        paragraphs: [
          '如果你还想计入不确定因素（比如半年后工作调动不再需要翻墙的概率 $p$），可以用简单的期望成本对比得出最优付费周期。',
        ],
        codeBlock: {
          lang: 'json',
          title: '核心典型年付方案回本周期测算矩阵（JSON）',
          code: `{
  "breakEvenModels": [
    {
      "brand": "huanqiuti (#1)",
      "monthlyPrice": 19,
      "annualPrice": 96,
      "breakEvenMonths": 5.05,
      "note": "月流量从120GB缩至60GB，适合稳定<=60GB/月场景"
    },
    {
      "brand": "sujie (#18)",
      "monthlyPrice": 15,
      "annualPrice": 90,
      "breakEvenMonths": 6.0,
      "note": "年付月重置70GB反超入门月付50GB，使用超6个月绝对回本"
    },
    {
      "brand": "shanyue (#11) High-Annual",
      "monthlyPrice": 24,
      "annualPrice": 180,
      "breakEvenMonths": 7.5,
      "note": "120GB/月1x IPLC，稳定使用8个月以上净省显著"
    }
  ]
}`,
        },
      },
      {
        heading: '为什么第 1 个月永远不应盲目锁死年付',
        paragraphs: [
          '即使某款年付在算术上只需 5 个月就能回本，一旦本地运营商路由与节点入口八字不合，首周弃用就会造成全额沉没成本。',
        ],
        bullets: [
          '先单月试跑 20 天：覆盖工作日白天、晚 20:00–23:00 高峰以及周末场景，确认可用率后再考虑年付锁价。',
          '不要为了凑年付而忽略真实流量需求：假如月均需要 130GB 却硬买 60GB/月的 ¥96 年付，半月耗尽被迫买叠加包反而花更多。',
        ],
      },
    ],
    references: [
      { title: 'Expected Value & Decision Analysis Basics (NIST)', url: 'https://www.itl.nist.gov/div898/handbook/' },
      { title: '机场图核心 20 家套餐周期对比与算价器', url: 'https://jichangtu2027.top/calculator/' },
    ],
    internalLinks: [
      { label: '核心 20 家全盘年付陷阱排查', href: '/articles/lingdongyun-vs-muguangjiasu-annual-total-alert/' },
      { label: '百元内月重置保活年包对比（速界/梯子云）', href: '/articles/tiziyun-89-annual-vs-sujie-90-annual/' },
      { label: '首月验证 Checklist 与第 2 月留存决策', href: '/articles/quarterly-vs-monthly-renewal-sunk-cost/' },
    ],
    faqs: [
      { q: '买年付后遇到突发需求、偶尔某个月需要 150GB 怎么办？', a: '千万不要把原来的年付作废升级，正确做法是另外买一张如 #9 隐形人、#10 飞V 或 #12 灵动云的不限时流量包放在备用组里，平时只消耗年付 60GB，爆量那个月临时切备线顶上。' },
      { q: '为什么有些品牌年付月流量反而比月付高（比如速界 ¥15/50GB vs ¥90/70GB）？', a: '速界在入门月付仅设 50GB，而把年付做成 70GB/月重置（¥7.5/月），这是非常标准的鼓励长周期留存定价结构，只要先试用确认网络匹配，半年即可回本。' },
    ],
  },
  {
    id: 'ART-018',
    slug: 'coupon-verification-three-tier-disclosure',
    title: '优惠码三态披露规范：补充待核销（AMM）、历史快照收录与无码直购怎么区分',
    summary: '全透明剖析机场图优惠码台账的三种严谨状态标识：为什么光速云 AMM 必须保留核销前提、12 枚历史快照码怎样合理利用，以及为何有 7 家故意置空 null。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-04',
    primaryKeyword: '机场优惠码 核销 规则',
    relatedBrandIds: ['guangsuyun', 'huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '拒绝“全站假折扣码”：三态分级的真实原因',
        paragraphs: [
          '市面上充斥大量将过时、失效甚至纯属虚构的优惠码一律标为「全场8折有效」的导购站点，结果用户注册进结账页后发现输入无效，既浪费时间又损耗信任。机场图在架构建立第一天即制定了严格的「优惠码三态证据分级模型」，直接映射到 `/coupons/` 数据库中。',
          '第一态为 `recorded_pending_checkout`（代表品牌：第 8 名光速云，码为 `AMM`）：其来源为补充录入的新人注册 8 折信息，但在数据入库时并未附带官网原始公告或实单结账回执，因此前台统一保留明确前提——以官网结算页真实核销回显为准，决不误导宣传成“已确认 100% 核销成功”。',
        ],
        bullets: [
          '补充待核销态（1 家）：光速云 AMM（新人注册 8 折，需官网结账框实付校验）。',
          '历史快照收录态（12 家）：#1 环球梯 HQ66、#2 大佬云 dly88、#3 云界线 yjx888 等共计 12 枚代码来源于核心资料历史快照，未进行在线试单复核，同样注明结账前自测实付价。',
          '公开直购无码态（7 家）：#9 隐形人至 #15 浪网（含 #11 闪跃），官网公开标准价直购，严格将 discountCode 置为 null，不编造“限时神秘内部码”。',
        ],
      },
      {
        heading: '优惠码数据库枚举与合规展示数据结构',
        paragraphs: [
          '通过明确定义三种枚举状态，前端渲染组件 `CouponBadge.astro` 能够杜绝使用伤害信任的模糊措辞，用客观、可复核的事实向读者呈现。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'coupons.json 中的三态结构模型规范（JSON）',
          code: `{
  "statusEnum": {
    "recorded_pending_checkout": {
      "label": "补充资料已收录 · 需官网结算页核销确认",
      "brands": ["guangsuyun (AMM)"]
    },
    "snapshot_recorded": {
      "label": "历史资料已收录 · 结算页确认实时有效性",
      "brandsCount": 12
    },
    "no_coupon": {
      "label": "无官方优惠码 · 公开定价直购",
      "brandsCount": 7
    }
  }
}`,
        },
      },
      {
        heading: '在官网结账页验证任意优惠码的正确做法',
        paragraphs: [
          '无论拿到哪一家的折扣字符，都应把最终实付页面的数字作为唯一凭据。',
        ],
        bullets: [
          '切忌支付后再补填：绝大多数机场面板（如 Xboard / V2Board）仅在生成未支付账单前计算优惠扣款，一旦跳入支付宝/USDT 二维码界面就无法再改优惠码。',
          '区分折扣适用周期：不少新人券仅限制首次下单且仅限月付或季付/年付之一，输入后注意页面显示的原价删除线和减免明细。',
        ],
      },
    ],
    references: [
      { title: '机场图公开优惠台账与三态边界公示', url: 'https://jichangtu2027.top/coupons/' },
      { title: '联盟合作披露原则（FTC Endorsement Guides）', url: 'https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking' },
    ],
    internalLinks: [
      { label: '查看全站 20 家优惠码实时状态台账', href: '/coupons/' },
      { label: '优惠码结账页无法抵扣五大原因排查', href: '/articles/checkout-promo-code-failure-checklist/' },
      { label: '光速云 vs 光年梯 18 元档对比', href: '/articles/guangsuyun-vs-guangnianti-18-tier/' },
    ],
    faqs: [
      { q: '为什么网站不直接把“12 枚历史快照码”删掉，只留确认打折的？', a: '保留真实历史资料快照（如 HQ66、dly88、yjx888）能给老用户和研究比价者提供完整历史输入线索，同时如实标注未在线试单复核边界，远胜过一刀切删光或虚假吹嘘有效。' },
      { q: '为什么 #9 隐形人到 #15 浪网这 7 家一家优惠码都没有？', a: '这些品牌在官方核实资料库中本就采取透明标准直购定价模式（比如闪跃 4 档 1× 倍率直购），严格将代码置 null 是为了杜绝为了引流而硬编假码的行为。' },
    ],
  },
  {
    id: 'ART-019',
    slug: 'dual-airport-heterogeneous-failover-budget',
    title: '异构双机场「主力月付 + 不限时备线」成本最优组合图（50 元月均预算实战）',
    summary: '讲解为什么单一机场哪怕再贵也会遭遇突发维护窗口，如何用核心 20 家中的「主力月重置品牌 + 不限时流量包品牌」搭建 50 元以内月均高可用双线架构并配好 Mihomo fallback 策略组。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-03',
    primaryKeyword: '双机场 主备 预算配置',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'yinxingren', 'feiv', 'lingdongyun'],
    sections: [
      {
        heading: '异构双线原则：为什么不能拿两家同一入口主备',
        paragraphs: [
          '工程上的高可用（High Availability）核心在于消除单点故障。如果主力和备线买在同质化极强、同一上游线路、甚至同一个廉价中转 IP 出口上，当发生光缆波动或入口抖动时两条线会同时断连。',
          '在核心 20 家体系中，最佳“异构组合”结构是：主力线选择每月固定扣费重置的高性价比专线（如 #1 环球梯 ¥19/120GB 或 #11 闪跃 ¥24/150GB IPLC 1×），备线则配置一份完全不按月清零的不限时流量包（如 #10 飞V ¥189/130GB、#12 灵动云 ¥199/150GB 或 #13 梯子云 ¥169/120GB）。',
        ],
        bullets: [
          '主力负责日常 95% 流量：月费控制在 ¥19–¥24，折合年化消费约 ¥228–¥288。',
          '不限时包担任 5% 紧急逃生：假设一年仅消耗 30GB 突发/备援流量，120GB–150GB 足够摊用 3–4 年，折算月均成本仅 ¥4–¥6，远低于同时包两张月付！',
          '技术协议互补：主力用 IEPL + VLESS，备线可选不同底层架构（例如 IEPL/BGP 或带 Trojan 的 #12 灵动云 / #15 浪网），避免单一协议特征干扰。',
        ],
      },
      {
        heading: 'Mihomo 中主备自动切换与防误扣流量配置',
        paragraphs: [
          '配置双机场时最怕备线的健康检查探针（url-test）每 3 分钟测一次就把不限时包的流量悄悄漏光，或主力稍抖动就永久停在备线忘了切回。下面给出经过工程验证的 `fallback` 配置思路。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 主备自动切换防漏流 fallback 策略组（YAML）',
          code: `proxy-groups:
  - name: "HA-Core-Exit"
    type: fallback
    url: https://cp.cloudflare.com/generate_204
    interval: 600
    lazy: true
    proxies:
      - "Primary-Huanqiuti-HK"
      - "Primary-Shanyue-SG"
      - "Backup-FeiV-Lifetime"
rules:
  - MATCH,HA-Core-Exit`,
        },
      },
      {
        heading: '关键参数调优与成本核算误区',
        paragraphs: [
          '请注意上方代码中 `interval: 600` 与 `lazy: true` 两个字段：当设备锁屏或当前没有活跃流量经过 `HA-Core-Exit` 策略组时，`lazy: true` 会暂停探活请求，避免不限时备线无谓损耗哪怕 1MB 流量。',
        ],
        bullets: [
          '切忌把 `interval` 设成 15 秒：高频测速探针不仅耗电，而且每小时连续建连会增加节点侧并发数压力。',
          '切忌用 `url-test` 自动择优混放主备：若不小心把备线放进低延迟自动竞速里，一旦某天备线延迟比主力低 3ms，全量 4K 流量就会全走昂贵的不限时包，几天烧光百元流量！务必用有序 `fallback` 列表确保主力优先恢复。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo Fallback Proxy Group Specification', url: 'https://wiki.metacubex.one/config/proxy-groups/fallback/' },
      { title: 'High Availability Engineering Design Patterns (Cloudflare)', url: 'https://www.cloudflare.com/learning/performance/what-is-high-availability/' },
    ],
    internalLinks: [
      { label: '不限时流量包深度横评（6 家品牌）', href: '/articles/six-onetime-lifetime-quota-curve/' },
      { label: '飞V (#10) 130GB 不限时方案', href: '/atlas/feiv/' },
      { label: '环球梯 (#1) 主力专线档案', href: '/atlas/huanqiuti/' },
    ],
    faqs: [
      { q: '为什么不能用两张 ¥15 左右的月付做双机热备？', a: '两张月付每月固定支出 ¥30 以上，绝大多数月份里第二张的 50GB 会一字节不用就到期归零；换成一张主力月付加一张不限时流量包，长周期月均省钱 50% 以上且不会月底过期。' },
      { q: '备线选择 ¥169 梯子云还是 ¥189 飞V 更合适？', a: '二者单 GB 非常接近（梯子云 ¥1.408/GB、飞V ¥1.454/GB）；如果手头主力已经完全是单线 IEPL，优先选标注了 IEPL/BGP 双线的飞V（或含 Trojan 兼容的灵动云）能进一步增强线路异构性。' },
    ],
  },
  {
    id: 'ART-020',
    slug: 'high-multiplier-download-bill-reverse-math',
    title: '为什么下载 30GB 文件套餐却少了 90GB？倍率系数×双向计费账单反算图',
    summary: '很多用户疑惑“明明只下了 30GB 权重文件，面板可用流量为何直接蒸发 90GB甚至 120GB”，本篇深度公式化拆解节点倍率系数、上下行双向叠加计费、失败重传以及算价器验证办法。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-02',
    primaryKeyword: '机场流量倍率 双向计费',
    relatedBrandIds: ['shanyue', 'huanqiuti'],
    sections: [
      {
        heading: '流量面板扣除的三重放大因子：倍率 × 上下行之和 × 重传',
        paragraphs: [
          '代理机场与本地宽带运营商最大的计费差别在于两点：首先，绝大多数主流面板（Xboard / V2Board 等）记录的是「上行字节 + 下行字节（Upload + Download）」总和；其次，部分昂贵落地节点会配置 `Rate > 1` 的计费倍率（如 1.5×、2× 或 3×）。',
          '这意味着，如果用户选择了某条 `3×` 计费倍率的节点去拉取一个 `30GB` 的文件，即便不计算传输过程中的 ACK 确认、TLS 头部开销以及卡顿重传，账面扣除额就会直接变成 `30GB × 3 = 90GB`。如果过程中刚好遇到并发上传同步，实扣轻松突破 `95–100GB`。这也是核心 #11 闪跃在官方 4 档套餐里特地强调全节点明确标注 `1×` 倍率的真正含金量所在。',
        ],
        bullets: [
          '1× 倍率透明模型：下载 30GB 文件，净计费负载 ≈ 30.8GB（含少量 TCP/TLS 封装及上行 ACK）。',
          '隐藏 2×/3× 倍率节点模型：下载 30GB 文件，净扣除跃升为 61GB 至 93GB。',
          '断线重连无断点续传：未支持 Range 断点续传的脚本反复重试三次失败，每次下到 9GB 断开同样算 27GB 原流量。',
        ],
      },
      {
        heading: '拉取大文件前的流量与倍率反算公式',
        paragraphs: [
          '在跑大数据集拉取前，建议在桌面客户端日志或面板节点名称上先确认当下选中节点的倍率，并按下列算式计算真实余量是否充足。',
        ],
        codeBlock: {
          lang: 'text',
          title: '面板实际扣除额度与真实单 GB 折合算式',
          code: `实扣面板流量 = (上行请求与确认字节 + 下行有效载荷字节) × (1 + 隧道头部冗余约 3%~8%) × 节点倍率(Multiplier)
真实可用容积 = 套餐标称 GB ÷ 当前常用节点倍率
举例：若套餐为 150GB 且节点倍率为 1.0× -> 实际最高拉取载荷约 142GB；
      若节点倍率为 2.5× -> 实际仅可拉取载荷约 57GB！`,
        },
      },
      {
        heading: '防止流量一夜暴走的三项日常工程习惯',
        paragraphs: [
          '养成以下习惯能让你手头的 100GB–150GB 套餐用得比别人 300GB 还稳。',
        ],
        bullets: [
          '大下载任务明确切至 0.5× 或 1× 节点：使用 Mihomo 规则把 `huggingface.co` 或 `releases.githubusercontent.com` 单独指向专用的 1× 节点策略组。',
          '开启客户端日志检查“后台静默下载”：Windows Update、Steam 更新、Docker Desktop 自动拉镜像与手机端 iCloud 自动同步必须在规则层面全部导向 `DIRECT`。',
          '用机场图算价器预判：买套餐前先在 `/calculator/` 中把常用倍率滑块拉到 `1.5×` 或 `2×` 查看真实单 GB 价格再做决定。',
        ],
      },
    ],
    references: [
      { title: 'RFC 9110 HTTP Range Requests（断点续传机制）', url: 'https://www.rfc-editor.org/rfc/rfc9110#name-range-requests' },
      { title: '机场图单 GB 与倍率交互算价器', url: 'https://jichangtu2027.top/calculator/' },
    ],
    internalLinks: [
      { label: '交互式单 GB 与倍率算价器', href: '/calculator/' },
      { label: '四类典型人群月流量定量估算表', href: '/articles/monthly-traffic-demand-4-personas-calc/' },
      { label: '闪跃 (#11) 全 1× 倍率官方套餐', href: '/atlas/shanyue/' },
    ],
    faqs: [
      { q: '为什么我在机场图除了闪跃标了 1×，其他 19 家算价默认是 1×？', a: '因为其余 19 家在核准源数据里未固定统一倍率字段，全站为了保持数据严谨不替厂商瞎填倍率，同时在算价器专门提供了 0.5× / 1× / 1.5× / 2× 手动切换开关让你自主评估。' },
      { q: 'TCP/TLS 隧道封装自己会多占很多流量吗？', a: '正常 VLESS/Trojan 的加密和包头冗余大约只有总流量的 2% 到 5% 左右，远不是核心痛点；导致流量瞬间翻两三倍的元凶几乎都是节点自身的高倍率设定或未支持断点续传的下载重跑。' },
    ],
  },
];
