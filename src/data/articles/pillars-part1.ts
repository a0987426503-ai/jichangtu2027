export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeBlock?: {
    lang: string;
    title: string;
    code: string;
  };
}

export interface PillarArticle {
  id: string;
  slug: string;
  title: string;
  summary: string;
  updatedAt: string;
  readingMinutes: number;
  clusterId: string;
  hubPath: string;
  diagramId: string;
  primaryKeyword: string;
  relatedBrandIds: string[];
  sections: ArticleSection[];
  references: Array<{ title: string; url: string }>;
  faqs: Array<{ q: string; a: string }>;
  internalLinks?: Array<{ label: string; href: string }>;
}

export const PILLAR_PART_1: PillarArticle[] = [
  {
    id: 'ART-001',
    slug: 'core-20-price-per-gb-quadrant-guide',
    title: '2027 核心 20 家机场「月付门槛×单GB成本」四象限坐标图解读',
    summary: '用机场图首屏二维坐标系拆解 20 家核心机场的月付起价与有效单 GB 价格分布，识别低门槛入门、高性价比主力与周期口径边界。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-01',
    primaryKeyword: '机场价格单GB坐标图',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'guangsuyun', 'jilian'],
    sections: [
      {
        heading: '为什么二维坐标比单纯按“起始月价”排榜更客观',
        paragraphs: [
          '仅看「最低月付几元」容易把低价小包（如 30GB 或 50GB）与 120GB–150GB 主力大包混为一谈。把 20 家核心品牌投影到「横轴：月付入门门槛（¥9.9–¥30）」与「纵轴：主力月付单 GB 成本（¥0.147–¥0.500/GB）」二维坐标后，每个品牌的定价定位一目了然。',
          '在核心序列中，固定首席「环球梯 (#1)」位于 ¥19 / ¥0.158/GB 黄金交汇位，且年付 ¥96（每月重置 60GB）进一步把单 GB 压低至 ¥0.133；第 11 位「闪跃」则以官方截图锁定 1× 倍率与 ¥24/150GB（¥0.160/GB）处于中坚专线高透明区。',
        ],
        bullets: [
          '左下入门区（≤¥18）：极连云 ¥9.9/60GB（¥0.165/GB）、光速云 ¥18/100GB（¥0.180/GB，含新人8折码 AMM 补充记录）、光年梯 ¥18/110GB（¥0.164/GB）。',
          '中间主力区（¥19–¥24）：环球梯 #1（¥19/120GB）、大佬云 #2（¥19.99/100GB）、云界线 #3（¥22/150GB，¥0.147/GB）、闪跃 Flicker（¥24/150GB，1×倍率）。',
          '右上大包/多线区（¥25–¥30+）：飞V 最高 800GB/月、浪网 BGP 多线最高 400GB/月。',
        ],
      },
      {
        heading: '算价前必须核对的三个数据边界',
        paragraphs: [
          '在读取坐标图上的单 GB 数值时，务必同步核对计费重置口径与区间下限规则，切勿把整年一次性总量直接按每月重置除法估算。',
        ],
        codeBlock: {
          lang: 'text',
          title: '单 GB 真实成本通用核算公式',
          code: '月付单 GB 成本 = 月付价格 / (月度流量 GB ÷ 节点倍率)\n年付(月重置)单 GB = 年付价格 / (月流量 GB × 12 ÷ 节点倍率)\n年付(整年总量)单 GB = 年付价格 / (整年总 GB ÷ 节点倍率)  # 例: 灵动云 ¥99 / 70GB = ¥1.414/GB',
        },
      },
    ],
    references: [
      { title: '机场图核心 20 家锁定数据集与算价器口径说明', url: 'https://jichangtu2027.top/methodology/' },
    ],
    faqs: [
      { q: '为什么快狸在坐标图中显示为 ¥0.500/GB？', a: '快狸官方月付小包标称「30~50GB」，本图站算价器严格采取保守下限 30GB（¥15 / 30GB = ¥0.500/GB）核算，确保预算评估不偏乐观。' },
      { q: '除了闪跃标注 1× 倍率外，其他 19 家节点的倍率怎么算？', a: '其余 19 家在结构化套餐库中未逐节点标注倍率，用户可通过本站算价器手动切换 0.5×、1×、1.5×、2× 模拟真实扣费，实际倍率以官网控制台订阅说明为准。' },
    ],
  },
  {
    id: 'ART-002',
    slug: 'huanqiuti-no1-vs-shanyue-11-comparison',
    title: '环球梯（#1）与闪跃（#11）怎么选？IEPL 96元年付与 IPLC 1倍倍率全维度对照',
    summary: '横向对比核心第 1 名环球梯与第 11 名闪跃的公开套餐、专线架构、倍率透明度与适用人群，给出无需盲猜的二选一决策图谱。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-01',
    primaryKeyword: '环球梯 闪跃 对比',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '核心规格与公开套餐并排对照',
        paragraphs: [
          '环球梯（huanqiuti，排名 #1）自 2024 年存档，全线采用 IEPL 与 VLESS 架构，提供「¥19/月 120GB」与「¥96/年（60GB/月重置）」两档经典结构，并收录有历史快照优惠码 HQ66。',
          '闪跃（shanyue，排名 #11）为 2027 年全 IPLC 专线品牌，官方套餐截图锁定 4 款方案：年付 ¥96（60GB/月）、年付高配 ¥180（120GB/月）、闪动 Flicker ¥24/月（150GB）与飞跃 Leap ¥44/月（300GB），明确标注全节点 1× 倍率与晚高峰不限速。',
        ],
        bullets: [
          '若预算聚焦 ¥19 低门槛试水或看重 2024 连续运营档案：首选 #1 环球梯月付 120GB 或 ¥96 年付。',
          '若需要官方明确写明「所有节点 x1 倍率」及「原生 IP 解锁流媒体 + ChatGPT/TikTok」月付 150GB–300GB：可重点核对闪跃 Flicker / Leap 或 ¥180 高配年付。',
          '双线互补思路：用环球梯 ¥96 年付作轻度长持主力，或在需要高倍率隔离与 300GB 月度大流量时按月加购闪跃。',
        ],
      },
    ],
    references: [
      { title: '环球梯核心档案详情页', url: 'https://jichangtu2027.top/atlas/huanqiuti/' },
      { title: '闪跃官方 4 档套餐详情页', url: 'https://jichangtu2027.top/atlas/shanyue/' },
    ],
    faqs: [
      { q: '闪跃有提供优惠码吗？', a: '闪跃在核心库中属于无官方优惠码的公开定价直购品牌（discountCode: null），直接按官网公开标准价通过 /go/shanyue/ 下单即可。' },
      { q: '环球梯与闪跃的 ¥96 年付档流量是一次性还是每月重置？', a: '两者的 ¥96 年付版均为「每月重置 60GB」（monthly_reset），全年累计可用 720GB，单 GB 均为 ¥0.133。' },
    ],
  },
  {
    id: 'ART-007',
    slug: 'guangsuyun-amm-coupon-boundary-calc',
    title: '光速云（#8）优惠码 AMM（新人8折）折算模型与结算页核销验证边界',
    summary: '详尽核算光速云 ¥18/¥28/¥96 三档套餐在新人 8 折下的理论价格变化，并严守证据边界说明为何须在官网结算页实时核销确认。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-04',
    primaryKeyword: '光速云 优惠码 AMM',
    relatedBrandIds: ['guangsuyun'],
    sections: [
      {
        heading: 'AMM 优惠码理论折后成本明细',
        paragraphs: [
          '光速云（guangsuyun，#8）提供 IEPL + VLESS 架构，标准月付为 ¥18/100GB（¥0.180/GB）与 ¥28/200GB（¥0.140/GB），年付特惠为 ¥96（每月重置 60GB，¥0.133/GB）。',
          '根据当前补充活动录入资料，优惠码「AMM」标注为「新人注册8折 · 新人注册首次下单专享」。按 0.8 折扣系数理论换算：¥18 入门月付折后约 ¥14.40（¥0.144/GB），¥28 进阶档折后约 ¥22.40（¥0.112/GB），¥96 年付档折后约 ¥76.80（¥0.107/GB）。',
        ],
      },
      {
        heading: '严守真实证据边界：为什么不宣传“已结算核销成功”',
        paragraphs: [
          '机场图严格区分「已核实实单凭据」与「补充活动录入」。截至 2026-12-10，AMM 尚无官网原始公告截图及实单下单核销凭据，因此全站统一标注为「补充资料已收录 · 需官网结算页核销确认」。',
          '建议新用户在注册光速云账号后，于结账页面输入 AMM 并确认实际抵扣金额显示生效后再完成付款。',
        ],
      },
    ],
    references: [
      { title: '光速云完整档案与 AMM 详情页', url: 'https://jichangtu2027.top/atlas/guangsuyun/' },
      { title: '机场图官方优惠专区台账', url: 'https://jichangtu2027.top/coupons/' },
    ],
    faqs: [
      { q: '光速云老用户续费还能使用 AMM 吗？', a: '补充资料注明 AMM 适用条件为「新人注册首次下单专享」，老账户续费通常不支持首单码，具体以官网结账规则为准。' },
    ],
  },
  {
    id: 'ART-009',
    slug: 'shanyue-four-official-plans-matrix',
    title: '闪跃 4 款官方截图方案矩阵图：¥96/¥180 年付与 Flicker/Leap 月付决策流',
    summary: '依据 2026-12-10 用户提供官方套餐截图，逐档解析闪跃 4 款 IPLC 1× 倍率方案的流量单价、适用人群与原生 IP 解锁特性。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-01',
    primaryKeyword: '闪跃 套餐 价格 1倍倍率',
    relatedBrandIds: ['shanyue'],
    sections: [
      {
        heading: '4 款官方截图核定套餐全表与单 GB 梯度',
        paragraphs: [
          '闪跃（#11）官方套餐说明资料明确载明：全线采用全 IPLC 专线、所有节点 1 倍倍率、晚高峰不限速。其中月付「闪动 (Flicker)」与「飞跃 (Leap)」均标注提供原生 IP 解锁主流流媒体及 ChatGPT、TikTok。',
        ],
        bullets: [
          '闪跃年付版：¥96/年，60GB/月（monthly_reset），折合 ¥8.00/月（¥0.133/GB），定位轻度日常用户。',
          '闪跃年付版（高）：¥180/年，120GB/月（monthly_reset），折合 ¥15.00/月（¥0.125/GB），定位中重度长持用户。',
          '闪动 (Flicker)：¥24/月，150GB/月（monthly_reset），单价 ¥0.160/GB，适合月付流媒体与 AI 解锁主力。',
          '飞跃 (Leap)：¥44/月，300GB/月（monthly_reset），单价 ¥0.147/GB，适合高频 4K 影音与开发拉取大包需求。',
        ],
      },
    ],
    references: [
      { title: '闪跃品牌档案与官方套餐表', url: 'https://jichangtu2027.top/atlas/shanyue/' },
    ],
    faqs: [
      { q: '为什么说 1 倍倍率对预算规划很关键？', a: '当机场全部节点为 1× 倍率时，你下载 100GB 数据就只扣 100GB 额度，无需担心误连 2×/3× 高倍节点导致月初配额提前耗尽。' },
    ],
  },
  {
    id: 'ART-012',
    slug: 'lingdongyun-vs-muguangjiasu-annual-total-alert',
    title: '灵动云与暮光加速年付 70GB/年深度拆解：如何用月度配额图识破整年总量陷阱',
    summary: '用图解对比 monthly_reset 与 annual_total 两条截然不同的消耗曲线，帮助用户在下单灵动云 ¥99 与暮光 ¥109 年付前算清真实额度。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-02',
    primaryKeyword: '整年总量 每月重置 区别',
    relatedBrandIds: ['lingdongyun', 'muguangjiasu', 'tiziyun'],
    sections: [
      {
        heading: '相差 12 倍的真实流量池：monthly_reset vs annual_total',
        paragraphs: [
          '同在百元左右价位，环球梯、梯子云（¥89）等年付套餐写明「60GB/月」，一年 12 个月总可用量为 720GB；而灵动云（#12）的 ¥99/70GB 年付以及暮光加速（#14）的 ¥109/70GB 年付，其口径为「整年总量 70GB（annual_total）」，平均每月仅约 5.83GB。',
          '这并非产品本身有误，而是专为极轻度文本查阅、收发邮件或长期保活备线设计的轻量周期包。若误当作每月 70GB 用来刷 1080P/4K 视频，两周内就可能耗尽整年配额。',
        ],
      },
    ],
    references: [
      { title: '单 GB 与周期算价器（支持切换整年总量模式）', url: 'https://jichangtu2027.top/calculator/' },
    ],
    faqs: [
      { q: '灵动云和暮光加速的月付套餐也是整年总量吗？', a: '不是。灵动云 ¥20/100GB 月付和暮光 ¥20/120GB 月付均为标准「每月重置（monthly_reset）」，仅上述两款轻度年付包属于整年总量。' },
    ],
  },
  {
    id: 'ART-016',
    slug: 'six-onetime-lifetime-quota-curve',
    title: '6 款一次性不限时流量包全图谱（隐形人/飞V/灵动云/梯子云/暮光/浪网）保活精算',
    summary: '对比核心 20 家中全部 6 款不限时流量包的门槛价格、单 GB 成本与在双机场 fallback 架构中的最佳职责定位。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-03',
    primaryKeyword: '一次性不限时流量包 机场',
    relatedBrandIds: ['tiziyun', 'feiv', 'lingdongyun', 'muguangjiasu', 'yinxingren', 'langwang'],
    sections: [
      {
        heading: '核心 20 家 6 款一次性不限时包排序对照',
        paragraphs: [
          '在核心 20 家中，共有 6 家提供不按月清零的一次性流量包（lifetime_quota）：梯子云 ¥169/120GB 起（¥1.408/GB）、飞V ¥189/130GB 起（¥1.454/GB）、灵动云 ¥199/150GB 起（¥1.327/GB）、暮光加速 ¥219/150GB 起（¥1.460/GB）、隐形人 ¥229/160GB 起（¥1.431/GB）及浪网 ¥239/180GB 起（¥1.328/GB）。',
          '从单位流量价格来看，¥1.33–¥1.46/GB 高于普通月重置套餐（¥0.13–¥0.20/GB），因此不限时包最划算的用法是作为「低频出差备份」或「主力突发波动时的异构 Fallback 备线」。',
        ],
      },
    ],
    references: [
      { title: '核心 20 家多品牌矩阵对比', url: 'https://jichangtu2027.top/compare/' },
    ],
    faqs: [
      { q: '不限时流量包需要每年续费保活吗？', a: '按字面规则不限时流量包不按月清零，但官网账号长期完全无登录或域迁移规则仍建议定期检查，并保存好官方发布渠道。' },
    ],
  },
  {
    id: 'ART-029',
    slug: 'win11-24h2-netsh-interface-metric-tun',
    title: 'Win11 24H2/25H2 虚拟网卡跃点 (`InterfaceMetric`) 冲突：用 `netsh` 修复 TUN 抢网与断流',
    summary: '深入 Windows 11 路由表优先级底层，解决同时安装 Hyper-V、Docker、公司 VPN 与代理 TUN 网卡时路由抢占导致的断网难题。',
    updatedAt: '2026-12-10',
    readingMinutes: 8,
    clusterId: 'C2',
    hubPath: '/clients/windows/',
    diagramId: 'DIAG-05',
    primaryKeyword: 'Win11 TUN 跃点冲突 netsh',
    relatedBrandIds: ['huanqiuti', 'dalaoyun'],
    sections: [
      {
        heading: '识别多网卡跃点（InterfaceMetric）冲突的典型症状',
        paragraphs: [
          '当 Win11 24H2 同时启用了 Hyper-V Default Switch、WSL 虚拟交换机以及 Clash Verge Rev / sing-box 的 Wintun 虚拟网卡时，如果物理网卡或虚拟交换机的跃点数值低于 TUN 网卡，系统默认流量会绕过代理核心直接掉入错误网卡。修改前建议先导出记录各网卡原跃点数值；如需回滚只需运行 `Set-NetIPInterface -InterfaceAlias "接口名" -AutomaticMetric enabled` 恢复系统自动管理。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: '查看与调整接口跃点值（管理员 PowerShell）',
          code: '# 1. 列出所有 IPv4 网络接口及跃点顺序\nGet-NetIPInterface -AddressFamily IPv4 | Sort-Object InterfaceMetric | Format-Table ifIndex,InterfaceAlias,InterfaceMetric,ConnectionState\n\n# 2. 查看 Hyper-V 动态保留端口范围（排查 7890/7897 端口冲突）\nnetsh interface ipv4 show excludedportrange protocol=tcp\n\n# 3. 若需要手动调整某物理/虚拟接口跃点（例如将其调高以让路给 TUN）\nSet-NetIPInterface -InterfaceAlias "vEthernet (Default Switch)" -InterfaceMetric 500',
        },
      },
    ],
    references: [
      { title: 'Microsoft Learn: Netsh Interface IP 命令参考', url: 'https://learn.microsoft.com/en-us/windows-server/networking/technologies/netsh/netsh-contexts' },
    ],
    faqs: [
      { q: '为什么调低 TUN 接口跃点后局域网打印机反而不通了？', a: '因为没有在配置中排除局域网私有网段（192.168.0.0/16、10.0.0.0/8）或开启严格路由（strict_route），应保持局域网 CIDR 直连路由优先。' },
    ],
  },
  {
    id: 'ART-038',
    slug: 'macos-pfctl-transparent-proxy-rules',
    title: 'macOS 原生 `pfctl` 防火墙转发规则解析：不依赖闭源 Helper 实现透明分流',
    summary: '讲解 macOS BSD 底层 pf 防火墙状态机与 anchor 转发机制，结合 Sequoia/Tahoe 本地网络权限边界，搭建透明可控的网络实验环境。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C2',
    hubPath: '/clients/macos/',
    diagramId: 'DIAG-07',
    primaryKeyword: 'macOS pfctl 透明代理',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '理解 macOS pfctl 与 utun 接管的边界差异',
        paragraphs: [
          '主流 macOS GUI 客户端通过 Apple Network Extension (`utun`) 接管三层数据包；但在只读审计要求高或纯命令行场景，macOS 自带的 OpenBSD Packet Filter (`pfctl`) 也可以通过规则将特定出站 TCP 请求重定向到本地 Mihomo/sing-box 的 `redir-port`。任何实际修改 `/etc/pf.conf` 或自定义 Anchor 前须先备份原配置，异常断网时执行 `sudo pfctl -d` 或重载默认 `/etc/pf.conf` 即可秒级回滚。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '查看当前 pf 规则状态与锚点命令（只读检查示例）',
          code: '# 检查 pf 防火墙当前运行状态\nsudo pfctl -s info\n\n# 查看系统 DNS 解析器分流顺序（排查残余 VPN DNS）\nscutil --dns | head -n 45',
        },
      },
    ],
    references: [
      { title: 'Apple Developer: Network Extension 框架文档', url: 'https://developer.apple.com/documentation/networkextension' },
    ],
    faqs: [
      { q: 'macOS 升级后客户端局域网共享失效怎么办？', a: '请前往「系统设置 → 隐私与安全性 → 本地网络」，确认已允许当前代理客户端访问本地网络设备。' },
    ],
  },
  {
    id: 'ART-046',
    slug: 'linux-cgroup-v2-nftables-process-proxy',
    title: 'Linux `cgroup v2` + `nftables` (`meta cgroup`) 实现仅指定服务走透明代理',
    summary: '用现代 Linux 内核原生 cgroup v2 与 nftables 策略，避免全局接管 SSH 与宿主机流量，精准指定任意 systemd 服务走代理网关。',
    updatedAt: '2026-12-10',
    readingMinutes: 8,
    clusterId: 'C2',
    hubPath: '/clients/linux/',
    diagramId: 'DIAG-08',
    primaryKeyword: 'Linux cgroup nftables 代理',
    relatedBrandIds: ['huanqiuti', 'feiv'],
    sections: [
      {
        heading: '为什么生产 Linux 服务器忌讳“盲目全局接管”',
        paragraphs: [
          '在远端 VPS 或开发机上启用全机 TUN 接管很容易意外劫持入站 SSH 回程包导致锁死失联。利用 systemd Slice + `cgroup v2` 层级路径匹配，我们可以让只有挂在 `proxy-apps.slice` 下的后台爬虫或 AI Worker 走 `fwmark` 策略路由，而系统 SSH 与面板保持原路直连。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'nftables 按 cgroup v2 路径打标示例（核心思路片段）',
          code: '# 1. 确认系统启用 cgroup v2 统一层级\nstat -fc %T /sys/fs/cgroup/\n# 输出应为 cgroup2fs\n\n# 2. nftables 匹配特定 systemd slice 出站并打上 fwmark 0x1\nnft add rule inet proxy_mangle output socket cgroupv2 level 1 "proxy-apps.slice" meta mark set 0x1',
        },
      },
    ],
    references: [
      { title: 'Linux Netfilter nftables 官方 Wiki', url: 'https://wiki.nftables.org/wiki-nftables/index.php/Matching_packet_metainformation' },
    ],
    faqs: [
      { q: '如何避免代理核心自身发出的海外流量再次被自己捕获形成死循环？', a: '必须让代理核心自身运行在独立的 slice 或使用路由标记 `routing-mark`（如 `0xff`）并在 nftables 首行直接放行该标记。' },
    ],
  },
  {
    id: 'ART-055',
    slug: 'android-private-space-android15-vpn',
    title: 'Android 15/16「私人空间 (Private Space)」与工作资料各自独立 VPN 隧道机制图解',
    summary: '解析安卓多用户空间下的 VpnService 隔离机制，实现国内主空间直连银行/微信、工作/私人空间独立走专线代理的双轨方案。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C2',
    hubPath: '/clients/mobile/',
    diagramId: 'DIAG-09',
    primaryKeyword: 'Android 15 私人空间 VPN',
    relatedBrandIds: ['jilian', 'guangsuyun'],
    sections: [
      {
        heading: '突破 Android 单 VPN 槽位限制的原生空间方案',
        paragraphs: [
          '传统 Android 主用户同一时间只能激活一个系统 VPN 槽位（例如开了公司内网 VPN 就无法同时开代理客户端）。自 Android Work Profile 与 Android 15 私人空间引入独立用户 UID 网络栈后，不同空间可以分别持有各自的活跃 VpnService 隧道，互不干扰。',
        ],
        bullets: [
          '主空间保持国内应用、移动支付与导航纯直连，零额外功耗与风控干扰。',
          '私人空间或工作资料内安装 CMFA / v2rayNG / sing-box (SFA) 与海外研究应用，实现彻底网络与文件沙盒隔离。',
        ],
      },
    ],
    references: [
      { title: 'Android Developers: Private Space 架构说明', url: 'https://developer.android.com/about/versions/15/features#private-space' },
    ],
    faqs: [
      { q: '开启私人空间双隧道会更耗电吗？', a: '私人空间在锁屏或隐藏后可自动暂停后台进程，日常如果不长期驻留私人空间，综合待机功耗反而低于主空间全天挂载全流量代理。' },
    ],
  },
  {
    id: 'ART-061',
    slug: 'ios-shadowrocket-rule-trim-50mb',
    title: 'Shadowrocket 规则集过大导致频繁断流？精简 GEOSITE 列表守住 iOS 50MB 内存红线',
    summary: '揭开苹果 iOS NetworkExtension 50MB Jetsam 内存硬限制真相，给出 Shadowrocket 与 Stash 规则裁剪与内存瘦身清单。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/mobile/',
    diagramId: 'DIAG-10',
    primaryKeyword: 'Shadowrocket 50MB 内存优化',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为什么 iPhone 看 4K 视频或挂后台突然断连？',
        paragraphs: [
          '苹果操作系统对第三方 VPN 扩展进程（NetworkExtension）设置了约 50MB 的严格常驻物理内存上限。一旦你在小火箭中导入包含数万条正则与冗余去广告列表的第三方远程配置，仅加载规则树与 DNS 缓存就可能逼近 45MB，遇到高并发连接立刻触发系统强杀（Jetsam）。',
        ],
        bullets: [
          '优先采用基于 GeoIP CN + 精简海外服务商规则的轻量策略，删除动辄 5 万行的冗余广告屏蔽列表。',
          '若使用 Stash / sing-box (SFI)，尽量启用 `.mrs` / `.srs` 二进制规则集代替纯文本匹配。',
          '关闭不必要的高频调试日志与实时连接图表记录，并将无线局域网助理关闭以减少无效重连抖动。',
        ],
      },
    ],
    references: [
      { title: 'Apple Developer: NEPacketTunnelProvider 内存限制边界', url: 'https://developer.apple.com/documentation/networkextension/nepackettunnelprovider' },
    ],
    faqs: [
      { q: '怎么判断 iOS 断连是不是内存触顶引起的？', a: '如果节点本身在桌面端极其稳定，但 iPhone 一切入高并发页面或锁屏几分钟就图标消失且需手动重连，十有八九属于规则过大引发 NE 扩展崩溃重启。' },
    ],
  },
];
