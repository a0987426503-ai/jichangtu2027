import type { PillarArticle } from '../pillars-part1';

export const BATCH_02_ARTICLES: PillarArticle[] = [
  {
    id: 'ART-021',
    slug: 'monthly-traffic-demand-4-personas-calc',
    title: '四类用户月流量消耗图谱：文字办公、4K影音、AI编程与模型权重拉取定量测算',
    summary: '用可复现的数据模型按小时和请求频次量化四类真实使用习惯的每月 GB 消耗区间，直接对应核心 20 家机场 60GB、120GB、150GB 与 300GB+ 档位选型。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-02',
    primaryKeyword: '科学上网 一个月需要多少流量',
    relatedBrandIds: ['jilian', 'huanqiuti', 'shanyue', 'feiv'],
    sections: [
      {
        heading: '按媒体类型测算的单位小时带宽基线',
        paragraphs: [
          '很多人买套餐前仅凭直觉估数字，结果要么 60GB 一周见底，要么买 380GB 到月底还有 320GB 原地清零。按照真实数据包载荷测算，不同任务类型在相同使用时长下的消耗数量级相差可达百倍。',
          '纯文字浏览、技术文档检索与终端 SSH/API 调用每小时通常仅产生 8MB–25MB 数据；在线会议与语音通话约 400MB–900MB/小时；而 1080P 60fps 与 4K VP9/AV1 串流分别达到 2.2GB/小时与 7GB–12GB/小时。研发场景中最易被低估的是 Docker 镜像层与 HuggingFace Safetensors 模型权重，单次拉取动辄消耗 15GB–80GB。',
        ],
        bullets: [
          '轻量文本科研型（月耗 15–45GB）：适配极连云 ¥9.9/60GB 或各品牌 ¥89–¥96/60GB 保活年付。',
          'AI 编程与文档全天型（月耗 70–115GB）：适配 #1 环球梯 ¥19/120GB 或 #16 光年梯 ¥18/110GB。',
          '4K 影音与容器开发双修型（月耗 130–240GB）：适配 #3 云界线 ¥22/150GB、#11 闪跃 Flicker ¥24/150GB（1×）或 Leap ¥44/300GB。',
          '重度多端模型拉取型（月耗 300–700GB）：适配 #10 飞V ¥50/380GB、¥110/800GB 或 #15 浪网 ¥70/400GB。',
        ],
      },
      {
        heading: '基于历史日志统计本周真实代理耗流量的 JSON 模型',
        paragraphs: [
          '与其盲买大套餐，不如先通过代理核心日志或客户端连接面板统计前 7 天总吞吐，乘以 4.3 即可得出稳健的月消耗基线，并预留 20% 峰值余量。',
        ],
        codeBlock: {
          lang: 'json',
          title: '四类画像月流量预算与匹配核心档位模型（JSON）',
          code: `{
  "personas": [
    { "type": "Text_Research_CLI", "dailyGb": 1.1, "monthlyWith20PctBufferGb": 40, "fitTier": "60GB (¥9.9-¥15)" },
    { "type": "AI_Dev_FullDay", "dailyGb": 2.9, "monthlyWith20PctBufferGb": 105, "fitTier": "110-120GB (¥18-¥19)" },
    { "type": "Streaming_4K_Mixed", "dailyGb": 4.5, "monthlyWith20PctBufferGb": 162, "fitTier": "150-200GB (¥22-¥28)" },
    { "type": "Model_Weights_Team", "dailyGb": 11.2, "monthlyWith20PctBufferGb": 403, "fitTier": "380-800GB (¥50-¥110)" }
  ]
}`,
        },
      },
      {
        heading: '三类非代理必要消耗的剔除清单',
        paragraphs: [
          '在核算“我到底需要多少 GB”之前，应先把本可直连的大型任务剥离出代理网关，否则即使买到 400GB 也会被错配流量吃空。',
        ],
        bullets: [
          '国内网盘与国内软件更新（Steam 国区 CDN、微信/飞书文件下载）保持 DIRECT。',
          'PyPI / npm / Docker Hub 在仅拉取通用开源镜像时优先按规则分流至国内高速镜像源，仅将海外私有库保留代理。',
          'NAS 上的 PT/BT 下载端口完全隔离在软路由代理规则之外。',
        ],
      },
    ],
    references: [
      { title: 'YouTube Help: Live Stream Bitrate & Resolution Recommendations', url: 'https://support.google.com/youtube/answer/2853702' },
      { title: 'Docker Hub Pull Rate & Layer Caching Docs', url: 'https://docs.docker.com/docker-hub/usage/' },
    ],
    internalLinks: [
      { label: '核心 20 家单 GB 算价器', href: '/calculator/' },
      { label: '高倍率×双向计费账单反算', href: '/articles/high-multiplier-download-bill-reverse-math/' },
      { label: 'HuggingFace 断点续传省流指南', href: '/articles/huggingface-git-lfs-resume-low-mult/' },
    ],
    faqs: [
      { q: '每天高强度使用 Claude / Cursor / ChatGPT 编写代码，一个月需要买多大流量？', a: '纯代码对话和工具调用本身文本体积很小，通常一天仅消耗 200MB–600MB；但配合文档阅读、GitHub 依赖拉取及语音功能后，月耗多落在 60GB–100GB，选 100GB–120GB 档最稳妥。' },
      { q: '看 4K 视频如果只买 60GB/月够用吗？', a: '不够。按 4K 流媒体平均 25Mbps 码率估算，每小时约消耗 11GB 左右，60GB 仅能支撑约 5.5 小时的 4K 观看，必须上探至 150GB–380GB 档位。' },
    ],
  },
  {
    id: 'ART-022',
    slug: 'iplc-vs-iepl-price-premium-breakdown',
    title: '20 家机场中 IPLC 与 IEPL 套餐价差结构图：跨境物理通道成本占了多少',
    summary: '从物理传输层剖析核心 20 家全部标注专线属性（IEPL / IPLC / BGP 多线）的定价构成，看清 ¥9.9–¥30 起步价里端内入口、跨境专线带宽与落地 IP 的成本比重。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-23',
    primaryKeyword: 'IPLC IEPL 为什么贵',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'langwang', 'bianyuan'],
    sections: [
      {
        heading: '一条跨境专线套餐拆成四块真实成本',
        paragraphs: [
          '理解为什么核心 20 家大多把起步月付定在 ¥15–¥25（即单 GB 约 ¥0.13–¥0.20）而不像极低价公网直连机场那样卖到 ¥3/月，需要先拆解合规跨境数据中心链路里的真实成本结构。',
          '标准专线转发路径分为四段：用户当地运营商到国内三线 BGP 入口网关的带宽费、跨境物理专线（IPLC 国际专线点对点以太网或 IEPL 内网虚拟以太专线）按 Mbps 计价的峰值月租、海外中转汇聚服务器带宽，以及各个目的地地区的优质落地机房或原生 IP 租金。',
        ],
        bullets: [
          '公网直连/普通中转：省去了跨海物理专线，成本集中在一张普通 VPS 月租，晚高峰易在公网国际出口遇 QOS 与高丢包。',
          'IEPL（International Ethernet Private Line）：支持弹性调速与广域端内转发，目前为核心 20 家多数品牌（#1 环球梯、#2 大佬云等）主力方案。',
          'IPLC（International Private Leased Circuit）：传统点对点硬件私有电路切片，典型如 #11 闪跃、#19 边缘节点，晚高峰受公网波动极小。',
          'BGP 多线均衡入口（如 #10 飞V、#15 浪网、#14 暮光加速）：增加电信/联通/移动三网互备接入费，确保跨省跨网进入内网前零丢包。',
        ],
      },
      {
        heading: '不同线材属性在核心 20 家价格带里的映射',
        paragraphs: [
          '通过核对核心品牌库结构化标签，可以看到不同专线体系在定价上的清晰分布。',
        ],
        codeBlock: {
          lang: 'json',
          title: '核心 20 家跨境物理链路技术标签分布示例（JSON）',
          code: `{
  "architectures": {
    "IEPL_Mainstream": {
      "typicalBrands": ["huanqiuti (#1)", "dalaoyun (#2)", "yunjixiexian (#3)", "guangsuyun (#8)"],
      "monthlyEntryRangeCny": "15 - 25",
      "advantages": "成熟扩容弹性、兼顾成本与晚高峰稳定"
    },
    "IPLC_Dedicated": {
      "typicalBrands": ["shanyue (#11)", "bianyuan (#19)"],
      "monthlyEntryRangeCny": "15 - 24",
      "advantages": "硬私有通道特征、闪跃4档清晰标注1x不限速"
    },
    "BGP_MultiHome_Mixed": {
      "typicalBrands": ["feiv (#10)", "muguangjiasu (#14)", "langwang (#15)"],
      "monthlyEntryRangeCny": "20 - 30",
      "advantages": "提升跨运营商三网入站质量与多地落地冗余"
    }
  }
}`,
        },
      },
      {
        heading: '避免陷入“只唯名词论”的采购陷阱',
        paragraphs: [
          '部分营销文案喜欢堆砌术语夸大线路稀有度，而真正决定实际使用体感的是以下三个可观察事实。',
        ],
        bullets: [
          '别忽略本地宽带入站段：如果家用移动宽带连北方单线电信入口，哪怕后面接再贵的跨境专线也会卡在第一跳；跨省跨网优选含 BGP 多线入口的节点组。',
          '看清倍率抵消效应：再便宜的 IPLC 若暗配 3× 倍率，实得成本就会超过标清 1× 的标准 IEPL。',
        ],
      },
    ],
    references: [
      { title: 'MEF / Mplify Technical Standards & Ethernet Private Line Specs', url: 'https://www.mplify.net/learn/technical-standards-sdks/' },
      { title: 'RFC 4271 Border Gateway Protocol 4 (BGP-4)', url: 'https://www.rfc-editor.org/rfc/rfc4271' },
    ],
    internalLinks: [
      { label: 'BGP 与专线路由原理专题', href: '/network/bgp-lines/' },
      { label: 'IEPL 二层以太网 vs MPLS 隧道图解', href: '/articles/iepl-layer2-ethernet-vs-mpls-tunnel/' },
      { label: '20 家机场核心排行榜', href: '/rankings/' },
    ],
    faqs: [
      { q: 'IPLC 一定就比 IEPL 更稳定吗？', a: '在日常高并发代理调度下，两者同属不过公网跨境墙网关的私有专网传输；IEPL 在骨干冗余切换和多入口扩容上更灵活，IPLC 点对点确定性高，真正差距多来自入口 BGP 质量与节点超售控制，而非两个缩写的字面等级。' },
      { q: '为什么会有单线入口和 BGP 三线入口的明显体验差？', a: '用户终端到机场国内入口机器这一段走的仍是普通国内运营商网络，跨运营商互联容易出现晚高峰丢包；BGP 多线入口让电信走电信 IP、联通走联通 IP，从第一跳就开始提速。' },
    ],
  },
  {
    id: 'ART-023',
    slug: 'concurrent-device-vs-online-ip-audit',
    title: '多设备家庭共享与办公室多IP触发风控边界：官网并发规则核查五步法',
    summary: '讲透大多数用户封号或断流的常见误解：机场限制的究竟是“装了软件的设备数”还是“同一时刻向节点建连的公网源 IP 数”，附家庭多端、办公室与手机蜂窝防风控操作规范。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-03',
    primaryKeyword: '机场 设备数 在线IP限制',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'feiv'],
    sections: [
      {
        heading: '设备数量 vs 在线公网 IP 数量：机场后端如何计数',
        paragraphs: [
          '代理节点服务器本身并不认识你的某台设备叫“iPhone 17”还是“ThinkPad”，除了极少数定制闭源端会上传硬件指纹外，所有遵循开源协议（VLESS / Trojan / SS）的标准后端识别并发的真实依据只有「特定时间窗口内活跃建连的源公网 IP 数量」。',
          '因此，在同一个家庭路由器 Wi-Fi 下，客厅电视、两台电脑和三部手机经过家庭宽带 NAT 出口后，在机场国内入口服务器上全部显示为同一个家庭宽带公网 IP（若开纯 IPv4 出口，计数值为 `1`）。相反，如果你只用 1 部手机+1 台电脑，但手机用 5G 流量、电脑连公司 Wi-Fi、家里还开着 NAS 同步，在同一分钟内就出现了 `3` 个不同公网源 IP！',
        ],
        bullets: [
          '同 Wi-Fi NAT 下多设备合并计数：通常在服务器侧算作 1 个活跃 IP，最安全且不易误触上限。',
          'IPv4/IPv6 双栈宽带隐性倍增：部分开启原生 IPv6 访问国内入口机器的宽带，若设备同时以 v4 与 v6 轮询不同节点，可能瞬间占用 2 个 IP 配额。',
          '软路由集中汇聚优势：全屋接入同一台 OpenWrt / PVE LXC 旁路由后，无论家里 20 个智能设备如何请求，上行永远只有 1 个网关源 IP。',
        ],
      },
      {
        heading: '订阅更新与节点连接防撞 IP 核查配置',
        paragraphs: [
          '若机场明确规定单账号仅限 `2–3` 个同时在线 IP，以下五步工程核查能防止日常莫名触发审计锁定。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '降低多端同时占 IP 风险的客户端保活节流设置（YAML）',
          code: `proxy-groups:
  - name: "SingleEntry"
    type: select
    proxies:
      - "HK-Main"
      - "JP-Main"
# 提示: 若存在多设备各自独立直连机场，务必将闲置备用组 url-test interval 设为 600+ 且开启 lazy: true
# 避免息屏设备的后台健康检查长期占用在线 IP 名额`,
        },
      },
      {
        heading: '五步核查清单与常见误触处理',
        paragraphs: [
          '在合用或更换办公网络前，花两分钟对照如下清单即可消除 90% 的非恶意并发冲突。',
        ],
        bullets: [
          '第一步：登录机场官网控制台查看“限制在线设备数/IP数”是 `不限` 还是具体数值（如 3 个）。',
          '第二步：检查是否同时在本地电脑、闲置旧手机和云服务器上跑了同一份订阅的定时测速。',
          '第三步：使用双机场策略中的闲置备线（如不限时包），务必打开 `lazy: true` 防止静默心跳长期占坑。',
          '第四步：关闭手机与电脑端多开不同节点同时拉大文件（同一台手机内同时挂两个核心进程也会各自算在线链路）。',
          '第五步：家里人多统一在软路由做入口网关分发，彻底把并发压成 1。',
        ],
      },
    ],
    references: [
      { title: 'RFC 3022 Traditional IP Network Address Translator (NAT)', url: 'https://www.rfc-editor.org/rfc/rfc3022' },
      { title: 'Mihomo Lazy Health-Check Behavior', url: 'https://wiki.metacubex.one/config/proxy-groups/' },
    ],
    internalLinks: [
      { label: '软路由全家共用 1 份大包 vs 每人小包', href: '/articles/family-shared-router-vs-individual-plans/' },
      { label: '单臂旁路由零环路接入拓扑', href: '/articles/openwrt-bypass-gateway-dhcp-option-3-6/' },
      { label: '双机场主备防误扣流量设置', href: '/articles/dual-airport-heterogeneous-failover-budget/' },
    ],
    faqs: [
      { q: '为什么我只有一台电脑一台手机，但面板提示在线设备已满？', a: '常见原因有三：手机从 Wi-Fi 切换 5G 时旧的 TCP 长连接还未超时释放，短时呈现两个公网 IP；或你之前把订阅也配在老平板/Docker 容器里忘关自动测速探针；或者公司双出口负载均衡让你每一次新建连接都随机换了源公网 IP。' },
      { q: '买机场大包给全宿舍或全家共用，怎么避开 IP 数红线？', a: '千万不要每个人手机里单独直接填机场订阅连接——4 个人各自切换手机流量就会出现 4–8 个活跃 IP。正确方式是买一台小软路由（如百元 R2S/R5S），全屋连同一路由器由软路由统一出站，只记 1 个来源 IP；不过请同时留意账号使用协议是否允许共享。' },
    ],
  },
  {
    id: 'ART-024',
    slug: 'quarterly-vs-monthly-renewal-sunk-cost',
    title: '从单月试错到长期留存：首月验证 Checklist 与第 2 个月续费/换线决策表',
    summary: '给出新购任何核心品牌第一月的 30 天标准化工程验收流程，教用户如何在前 30 天里收集丢包、DNS 兼容性、晚高峰峰值和实际流量账单，在第 2 个月做出果断留存或平滑迁移。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-02',
    primaryKeyword: '新手买机场 第一个月 测试',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'jilian', 'guangsuyun'],
    sections: [
      {
        heading: '第一周到第四周：用可观测指标代替“体感好坏”',
        paragraphs: [
          '首次接入一条新专线机场时，很多新人只在前三天看一眼速度仪表盘跑得高就以为万事大吉，或者遇到一次本地 DNS 异常没排查就以为机场不行。建立一套跨越 30 天的分段观察清单，可以用 ¥15–¥24 的极低沉没成本换取一整年的安稳。',
          '验证期应当覆盖四个时间切片：工作日下午（14:00–17:00 低负载基线）、晚高峰（20:30–23:00 跨境拥塞高峰窗口）、双端切换场景（Wi-Fi 与 5G 切换重连耗时）以及持续长连接场景（例如终端 SSH / AI 流式代码输出半小时不中断）。',
        ],
        bullets: [
          'Day 1–3：确认订阅正常解析更新、节点地区清单完整、主流客户端（Mihomo/sing-box/Shadowrocket）正常握手。',
          'Day 4–10：在晚 21:00 连续 3 天记录香港/日本/新加坡常用节点打开 GitHub 与 YouTube 4K 的 TTFB 与卡顿次数。',
          'Day 11–20：核查一次面板流量计费比例——对比本地客户端统计消耗量与官网已用流量差额，反推核心节点真实倍率。',
          'Day 21–28：测试多应用适配——是否支持 UDP 转发（Discord 语音/QUIC）、AI 平台是否弹 1020/429 风控。',
        ],
      },
      {
        heading: '首月验收通过率评价模板与留存决策脚本',
        paragraphs: [
          '第 28 天统计上述观察结果后，即可按下面结构决定第 2 个月究竟是同档续费、切入保活年付，还是横向换线试水。',
        ],
        codeBlock: {
          lang: 'json',
          title: '30 天验证结束后次月决策矩阵（JSON）',
          code: `{
  "day28ReviewRules": [
    {
      "condition": "availability >= 98% && usedGb <= 55 && stableNetwork",
      "action": "switch_to_annual_monthly_reset",
      "example": "¥96/60GB (#1 环球梯 / #2 大佬云) 或 ¥90/70GB (#18 速界)"
    },
    {
      "condition": "availability >= 98% && usedGb between 100 and 145",
      "action": "renew_monthly_or_upgrade_shanyue_180_annual",
      "example": "#11 闪跃 ¥180/120GB 年付 或 Flicker ¥24/150GB 月付"
    },
    {
      "condition": "peak_hour_jitter_high OR operator_mismatch",
      "action": "do_not_renew_try_bgp_or_heterogeneous_brand",
      "example": "转试 #10 飞V BGP专线 或 #1 环球梯"
    }
  ]
}`,
        },
      },
      {
        heading: '千万别踩的两类续费坑',
        paragraphs: [
          '即便决定换线，平滑过渡也只需要 5 分钟；但若急躁操作，很容易同时买重或丢失原规则。',
        ],
        bullets: [
          '切勿在旧月付彻底到期前一秒才注册买下一家：提前 3 天购入第二家并把新旧节点并列写进客户端策略组测试，保留旧订阅直到最后一天无缝退出。',
          '切勿因为懒得改客户端设置而勉强续费不匹配线路：现代 Mihomo/Verge 只需要新粘贴一条订阅链接并沿用原有全局覆写规则脚本即可一秒迁移。',
        ],
      },
    ],
    references: [
      { title: 'Site Reliability Engineering: SLIs, SLOs, and SLAs', url: 'https://sre.google/sre-book/service-level-objectives/' },
      { title: '机场图 20 家核心品牌对比页', url: 'https://jichangtu2027.top/compare/' },
    ],
    internalLinks: [
      { label: '期望值算术：什么时候买年付不亏', href: '/articles/annual-ev-survival-expected-value-model/' },
      { label: '20 家核心品牌排行榜与档案总览', href: '/rankings/' },
      { label: '如何识破假测速跑分图（理性观测定律）', href: '/articles/wiki-fake-speedtest-image-forensics/' },
    ],
    faqs: [
      { q: '为什么不能看三天测速很高就直接买一年？', a: '因为单周内很难覆盖到周末晚高峰、跨网路由临时波动，以及面板节点倍率或常见 AI 平台在固定地区段的长期稳定性；20 天以上的完整周期验证才能消除偶发样本偏差。' },
      { q: '如果月底发现流量用剩超过 70%，第二个月该怎么办？', a: '说明你买高了一挡，次月可以降级到 #7 极连云 ¥9.9/60GB、#17 可信云 ¥15/60GB，或者在已充分验证稳定的前提下改选 ¥89–¥96 年付保活月重置套餐。' },
    ],
  },
  {
    id: 'ART-025',
    slug: 'zero-trust-client-compatibility-check',
    title: '20 家核心品牌客户端兼容性盘点：VLESS 与 Trojan 在开源端导入前置条件',
    summary: '梳理核心 20 家全部标注的协议分布（VLESS 主流、#7 极连云 Trojan、#12/#15 双协议以及 #11 闪跃同步端），逐一给出 Windows/macOS/iOS/Android/OpenWrt 上最稳妥的开源客户端内核对应表。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-15',
    primaryKeyword: 'VLESS Trojan 客户端兼容',
    relatedBrandIds: ['huanqiuti', 'jilian', 'lingdongyun', 'langwang', 'shanyue'],
    sections: [
      {
        heading: '先看协议再选客户端，杜绝“买完发现老软件导不进去”',
        paragraphs: [
          '核对核心 20 家技术标签可以看到一个非常鲜明的代际升级趋势：有多达 16 家核心品牌主力采用 `VLESS` 协议；第 7 名极连云采用纯 `Trojan`；第 12 名灵动云与第 15 名浪网提供 `VLESS/Trojan` 双支持；而第 11 名闪跃则注明支持全系主流兼容协议（由官网实时下发配置同步）。',
          '老一代已停止维护的原版 Clash（内核 2023 年停更）并不原生支持 VLESS，特别是带 XTLS-Vision 或 Reality 参数的现代下发条目。如果新手仍在网上翻出一个 2022 年老版 Clash for Windows 安装包去导入 #1 环球梯或 #8 光速云订阅，极易遇到节点列表为空或报错解析失败。',
        ],
        bullets: [
          'VLESS 核心适配要求：桌面端须选用基于 Mihomo (Clash.Meta) 或 sing-box 内核的现代开源 UI（如 Clash Verge Rev、FlClash、Mihomo Party/Sparkle、Karing、v2rayN）。',
          'Trojan 最大兼容优势：若手里留有一台十年前的老旧安卓手机或仅跑传统插件的老路由器，#7 极连云、#12 灵动云与 #15 浪网的 Trojan 链路几乎零门槛通用。',
          'iOS 端适配清单：Shadowrocket（小火箭）、Stash、Loon 与 Karing 均对 VLESS 与 Trojan 提供完整现代版本支持。',
        ],
      },
      {
        heading: '内核版本检查与最小兼容清单（JSON）',
        paragraphs: [
          '导入核心品牌订阅前，请先确认本地代理程序内核达到下方最低基线，确保握手扩展字段无残缺。',
        ],
        codeBlock: {
          lang: 'json',
          title: '各平台开源客户端与 VLESS/Trojan 支持矩阵（JSON）',
          code: `{
  "compatibilityMatrix": {
    "windows_mac_linux": [
      { "client": "Clash Verge Rev", "core": "Mihomo >= 1.18", "vless": true, "trojan": true },
      { "client": "FlClash / Sparkle", "core": "Mihomo >= 1.19", "vless": true, "trojan": true },
      { "client": "Karing / Nekobox", "core": "sing-box >= 1.10", "vless": true, "trojan": true },
      { "client": "Clash for Windows (Legacy)", "core": "Clash Premium (EOL)", "vless": false, "trojan": true }
    ],
    "openwrt": [
      { "plugin": "OpenClash / Nikki", "core": "Mihomo Meta", "vless": true },
      { "plugin": "HomeProxy / PassWall2", "core": "sing-box / Xray", "vless": true }
    ]
  }
}`,
        },
      },
      {
        heading: '遭遇“订阅导入后节点全空”的两大常见原因',
        paragraphs: [
          '当确认客户端已是 2026–2027 最新版却依然导不出节点时，按以下两步立即查清。',
        ],
        bullets: [
          '订阅格式参数与 UA 错配：某些面板通过浏览器 URL 返回通用 Base64（适合 v2rayN/Shadowrocket），通过 Mihomo 客户端的 User-Agent 拉取时才会吐出标准 YAML；若手动 `curl` 下载，需核对转换规则或直接让客户端内置更新。',
          '切勿从搜索引擎广告下载不明“中文破解版/魔改版”：所有现代桌面客户端应仅在官方 GitHub Release 页面拉取并核对 SHA-256 哈希。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo (Clash.Meta) Official Documentation', url: 'https://wiki.metacubex.one/' },
      { title: 'sing-box Supported Outbound Protocols', url: 'https://sing-box.sagernet.org/configuration/outbound/' },
    ],
    internalLinks: [
      { label: '2027 新生代 Win 客户端：FlClash vs Sparkle vs Karing', href: '/articles/windows-flclash-vs-sparkle-vs-karing/' },
      { label: '如何验证下载的开源客户端 SHA-256 完整性', href: '/articles/cosign-sigstore-client-supply-chain/' },
      { label: '极连云 (#7) Trojan 场景详解', href: '/articles/jilian-9-9-trojan-entry-scenarios/' },
    ],
    faqs: [
      { q: '老牌 Clash for Windows 到底还能不能用来连核心 20 家？', a: '除了极连云（Trojan）等纯 Trojan 节点还能兼容外，核心名录绝大多数品牌使用 VLESS，已停更的 Clash for Windows 原版内核根本无法解析 VLESS，且长期停更存在 Electron 历史漏洞，应全面迁移至 Clash Verge Rev、FlClash 或 Karing。' },
      { q: '同一份机场订阅链接在 v2rayN 和 Clash Verge Rev 里都需要单独转换吗？', a: '绝大多数核心机场面板已能自动识别客户端发起的 HTTP User-Agent 头（如 `clash-verge` 或 `v2rayN`），直接粘贴同一条原始订阅链接到新客户端即可各自自动适配，无需交给风险未知的在线转换站！' },
    ],
  },
  {
    id: 'ART-026',
    slug: 'checkout-promo-code-failure-checklist',
    title: '结算页填入优惠码无效或折扣未生效？五大常见限制（新户/周期/大小写）排查',
    summary: '系统拆解用户在官网输入诸如 AMM、HQ66、GNT80 等优惠码却发现账单原封不动或提示错误的五类真实原因，帮助读者在支付前快速判别并合理止损。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-04',
    primaryKeyword: '机场优惠码 无效 原因',
    relatedBrandIds: ['guangsuyun', 'huanqiuti', 'guangnianti'],
    sections: [
      {
        heading: '结账页券码不生效的五大典型约束维度',
        paragraphs: [
          '在机场面板（尤其是常见的 V2Board / Xboard / SSPanel 等计费后端）中，优惠码的校验逻辑通常比普通电商更加严格且提示文案简略，往往只返回一句笼统的“优惠券无效或不可用”。',
          '结合核心 20 家优惠台账的两类收录码——例如光速云补充待核销码 `AMM`（标明新人注册 8 折）以及环球梯 `HQ66`、光年梯 `GNT80` 等 12 枚历史快照码——填入结算页出现未抵扣，绝大多数可归因于下面五大限制中的一项或多项。',
        ],
        bullets: [
          '限制一（新用户首次下单限定）：如光速云 AMM 明确标注“新人注册首次下单专享”，一旦账号历史上已有已取消或未支付旧订单占用过“首单资格”，面板即可能判定非首单拒绝抵扣。',
          '限制二（周期定向绑定）：部分优惠券仅针对季度付、半年付或年付开放，选“月付”时输入会提示不适用当前商品或周期。',
          '限制三（大小写与前后隐性空格）：从网页复制优惠码时若末尾多粘了换行符或空格，某些未做 trim 处理的旧版 PHP 后端会直接匹配失败；`AMM` 与 `HQ66` 需保持精确大写，`dly88` 保持精确小写。',
          '限制四（历史快照活动周期结束）：核心库中 12 枚历史快照码本身不排除厂商后期调整过活动档期，官网结束该批次活动后代码即失效。',
          '限制五（单账号限用次数用尽或账单已生成）：在未支付订单列表中挂着旧账单不关闭，直接在旧账单页面无法二次套码。',
        ],
      },
      {
        heading: '支付前 60 秒排查操作步骤',
        paragraphs: [
          '在点开支付二维码之前完成下列检查，能避免付错原价的懊恼。',
        ],
        codeBlock: {
          lang: 'text',
          title: '官网结账页面输入优惠码五步核对顺序',
          code: `1. 手动键入优惠码（勿直接连带前后空格复制粘贴），严格核对大小写：如 AMM / HQ66 / yjx888 / kxy80
2. 先点击输入框右侧「验证 / 应用」按钮，观察总价计算行是否真实出现「折扣减免金额」
3. 若提示不可用，尝试切换同套餐的月付 / 年付周期测试是否为周期限定券
4. 进入个人中心「我的订单」，作废此前未支付的挂起草稿账单后重新下单验证
5. 若验证仍无效，说明该快照代码当前已下线或账户不符条件，立即以标准原价重新和其他核心品牌对比再付款`,
        },
      },
      {
        heading: '保持清醒的核销底线认知',
        paragraphs: [
          '永远只以你眼前结算屏幕显示的最终实付数字为准。不要先按原价扫完款，再去工单要求管理员人工退回八折差额——绝大多数自助自动化计费系统不支持人工拆单退差价。',
        ],
        bullets: [
          '遇「新人券」却已在某站注册过测试空号：先核查订单记录是否清零，切勿盲目用同邮箱反复申诉。',
          '无官方码品牌（#9–#15 共 7 家，如闪跃、隐形人、飞V）本来就没有隐藏券，千万不要去搜索所谓“闪跃内部 5 折码”以免被虚假返利钓鱼站误导。',
        ],
      },
    ],
    references: [
      { title: '机场图全站优惠码三态真实性说明', url: 'https://jichangtu2027.top/coupons/' },
      { title: 'OWASP Input Validation Cheat Sheet（表单字符校验原则）', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html' },
    ],
    internalLinks: [
      { label: '查看全站 20 家优惠码与代码大小写清单', href: '/coupons/' },
      { label: '三态披露规范：AMM 与历史快照码解析', href: '/articles/coupon-verification-three-tier-disclosure/' },
      { label: '光速云 AMM 折后假设与原价边界算价', href: '/articles/guangsuyun-amm-coupon-boundary-calc/' },
    ],
    faqs: [
      { q: '为什么明明输入了优惠码没报错，但下面付款金额一点没变？', a: '常见原因有二：一是你忘记点击输入框旁边的“验证”按钮就急着提交订单；二是该优惠码只针对特定周期（例如仅限年付），当前选择的月付不满足条件，系统静默按原价出单。' },
      { q: '如果不小心已经按原价创建了未支付订单，还能加上优惠码吗？', a: '通常需要进入面板的“订单记录”把这笔待支付订单手动取消（Cancel），然后回到购买页面重新选择套餐、填码验证，最后再生成新账单支付。' },
    ],
  },
  {
    id: 'ART-027',
    slug: 'hidden-fee-and-renewal-price-lock',
    title: '首单特惠与续费原价差异核对清单：下单前截屏留档的 4 个关键字段',
    summary: '防范“首月看似极低、次月续费突然翻倍或流量缩水”的计费落差，详细说明下单前必须逐字核对与本地截屏留存的四个账单字段以及付款手续费细节。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-04',
    primaryKeyword: '机场 续费 价格 变化',
    relatedBrandIds: ['guangsuyun', 'huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '理解“首单一次性抵扣”与“循环续费折扣”的账务差别',
        paragraphs: [
          '在各类网络服务订阅账务里，“优惠 20%”存在两种完全不同的计费含义：一种是仅作用于首张账单（One-time Discount），次月自动恢复原价续费；另一种是绑定到该订单生命周期的循环折扣（Recurring Discount）。比如新人注册专享码（如核心库记录的光速云补充信息 AMM“新人注册8折”），顾名思义天然属于典型的首单激励逻辑。',
          '如果在第 1 个月用折扣价算了一笔极具诱惑力的单 GB 成本，却忽略了次月起按原价计费的事实，很容易导致长期年度总预算失准。除了折扣持续性外，实际付款时支付网关可能收取的 `1%–3%` 通道手续费，以及「流量复位日机制」，也都需要在一开始写入个人账本。',
        ],
        bullets: [
          '标准定价透明度对比：核心 20 家中如 #11 闪跃 4 档（¥96/¥180/¥24/¥44）均为标准直购口径，不依赖首单套路，次月次年心中有数。',
          '支付通道附加费核对：部分支付商对支付宝/微信渠道加收 2%–5% 通道服务费，输入 ¥19 订单跳出实付 ¥19.57 属于网关费率而非隐藏涨价，但也应计入对比。',
        ],
      },
      {
        heading: '个人采购审计档案 JSON 记录模板（防续费口水争议）',
        paragraphs: [
          '每次启用新主力机场或购买长周期套餐时，花 1 分钟按以下结构截图并归档 4 个字段，日后核对续费和重置流量一目了然。',
        ],
        codeBlock: {
          lang: 'json',
          title: '个人机场采购防差错 4 字段留档清单（JSON）',
          code: `{
  "auditSnapshot": {
    "1_planExactTitleAndQuota": "含具体月配额与周期类型（如每月重置 vs 一次性不限时）",
    "2_baseRenewalPriceVsFirstOrder": "记录首单实付金额与说明页标注的常规续费原价",
    "3_trafficResetRule": "每月1日重置 / 按下单日滚动30天重置 / 一次性不限时",
    "4_paymentChannelFeeAndOrderNo": "网关实付截屏与面板订单流水号（不含个人敏感隐私信息）"
  }
}`,
        },
      },
      {
        heading: '如果次月突然发现续费上涨或套餐调整该怎么应对',
        paragraphs: [
          '由于跨境线路运营商上游成本波动，任何机场都不排除对“未购买的新订单”调价。保持自身随时可迁移的能力才是最可靠的保护。',
        ],
        bullets: [
          '平时不绑死在单一品牌唯一闭源客户端：使用标准 Mihomo / sing-box 配置文件，把分流规则留在自己手里的覆写脚本中，切换品牌只需换一条订阅网址。',
          '利用本站算价器按无码标准原价评估长线留存价值：仅把优惠券看作首月试错减免，而不指望靠首单券吃一辈子。',
        ],
      },
    ],
    references: [
      { title: 'Subscription Billing Lifecycle Concepts (Stripe Billing Reference)', url: 'https://docs.stripe.com/billing/subscriptions/overview' },
      { title: '机场图核心 20 家原始核对与透明度规范', url: 'https://jichangtu2027.top/methodology/' },
    ],
    internalLinks: [
      { label: '优惠码结账无效常见原因排查', href: '/articles/checkout-promo-code-failure-checklist/' },
      { label: '注册机场时的隐私与账号安全边界', href: '/articles/privacy-email-alias-payment-hygiene/' },
      { label: '核心 20 家价格与周期算价器', href: '/calculator/' },
    ],
    faqs: [
      { q: '买了一款每月重置的年付，如果不小心提前把当月 60GB 用光了，重置流量包值得买吗？', a: '通常面板提供的“一次性重置当月流量包”往往按该月套餐半价到全价计费，单 GB 极其不划算。除非当月只剩两天且有紧急任务，否则不如切换你备好的不限时流量包节点撑过月底。' },
      { q: '为什么有些机场续费界面找不到原来买的旧档位了？', a: '部分老版本套餐下架后在面板里被设为“禁止新购仅限老订单自动续费”，需从「我的订阅 -> 续费当前服务」入口进入，而不要去「购买订阅」商城重新拍新单。' },
    ],
  },
  {
    id: 'ART-028',
    slug: 'family-shared-router-vs-individual-plans',
    title: '软路由全家共用 1 份大包 vs 每人独立小包：并发连接数与流量折算对比图',
    summary: '帮家庭与小团队算清一笔现实账：在全屋部署 OpenWrt 软路由合买 1 份 300–400GB 大流量包，究竟比每人各买一份 ¥15–¥19 独立月付省了多少钱？同时拆解带宽争抢、游戏 NAT 与隐私边界。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C1',
    hubPath: '/pricing-analysis/',
    diagramId: 'DIAG-11',
    primaryKeyword: '家庭共用一个机场 划算吗',
    relatedBrandIds: ['shanyue', 'feiv', 'langwang', 'huanqiuti', 'jilian'],
    sections: [
      {
        heading: '3 口之家经济账：大包汇聚 vs 三份独立小包',
        paragraphs: [
          '以一个典型的三口人或三人小工作室为例：如果三人各自独立采购核心入门档（如每人 ¥19/120GB 环球梯），月总支出为 `¥57`（名义合计 360GB，但彼此流量无法互相借调，常常甲剩 80GB 清零、乙却在月底前不够用）。',
          '若在家庭主网内部署旁路由，转为合购 1 份大配额套餐——例如核心 #11 闪跃 Leap 档 `¥44/月 300GB（全节点 1×）` 或 #10 飞V `¥50/月 380GB`——月固定成本立刻降到 `¥44–¥50`，不仅省下 `12%–23%` 费用，还通过「共享流量池」消除了个人余量闲置浪费，且对外仅显 1 个家庭宽带出口 IP，大幅降低并发超限风险。',
        ],
        bullets: [
          '共享模式胜出点：总月费降低、成员间高低峰消费自然错峰互补、客厅电视/Apple TV 与平板免装客户端直接透明上网。',
          '独立模式胜出点：成员频繁离开家庭 Wi-Fi 外出出差办公（软路由无法带出家门，除非另搭 Tailscale 回连），或者家庭成员间存在“有人深夜挂机下载拖慢全家”且懒得配流控的问题。',
        ],
      },
      {
        heading: '全屋共享架构防抢带宽与防冲突策略配置',
        paragraphs: [
          '全家共用同一份 300GB 大包时，必须在软路由出口加入两条底层保护：一是按人/设备分配直连排除（防止家人连电视看国内爱奇艺或手机更新游戏偷跑机场流量），二是配合 SQM / 限速机制保障视频会议低抖动。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'OpenWrt 家庭共享闸口下防大流量设备误消耗配置（YAML）',
          code: `rules:
  # 客厅小米/智能家居/摄像头与下载 NAS 全直连隔离
  - SRC-IP-CIDR,192.168.50.200/32,DIRECT
  - SRC-IP-CIDR,192.168.50.201/32,DIRECT
  # 苹果系统更新与主流国内应用商店直连保额
  - DOMAIN-SUFFIX,updates.cdn-apple.com,DIRECT
  - GEOSITE,cn,DIRECT
  - MATCH,Family-Main-300GB`,
        },
      },
      {
        heading: '混合方案：一套 300GB 走家里 + 一份不限时包随身带',
        paragraphs: [
          '真正兼顾居家体验与移动出行的终极折中方案，其实并没有增加太多花销。',
        ],
        bullets: [
          '居家全屋走主路由共享套餐：推荐闪跃 Leap ¥44/300GB 或飞V ¥50/380GB（先排查单出口设备规则与并发条款）。',
          '出门随身应急补齐：笔记本/手机常外出成员在设备内保留一条仅 100GB–150GB 的不限时包（或极连云 ¥9.9 轻量月付）或者在家庭软路由部署 Tailscale Subnet Router，既省钱又能随时随地安全联网。',
        ],
      },
    ],
    references: [
      { title: 'OpenWrt Traffic Control & SQM Docs', url: 'https://openwrt.org/docs/guide-user/network/traffic-shaping/sqm' },
      { title: 'Tailscale Subnet Routers Architecture', url: 'https://tailscale.com/kb/1019/subnets' },
    ],
    internalLinks: [
      { label: '多设备在线 IP 限制五步核查', href: '/articles/concurrent-device-vs-online-ip-audit/' },
      { label: '家庭内网 Tailscale Subnet Router 外出接入', href: '/articles/homelab-tailscale-subnet-router-exit/' },
      { label: 'OpenWrt SQM cake 减少全家延迟暴增', href: '/articles/openwrt-lan-bandwidth-qos-sqm-cake/' },
    ],
    faqs: [
      { q: '家人用同一个机场账号在软路由后上网，机场能看到每个人具体浏览了什么吗？', a: '对于访问全站 HTTPS 的网页，机场节点仅能感知加密后的 TLS 目的域名 SNI 与字节流量大小，无法解密账号密码与聊天内容；但在家庭内网中软路由管理界面可以看到各内网 IP 的连接目标域名，注意家庭成员隐私边界即可。' },
      { q: '家里平时看海外流媒体和日常办公一共只有 200GB 需求，选闪跃 ¥44/300GB 还是各买一个 ¥18 月付？', a: '如果成员均主要在家用电脑和电视看剧，合买一份 300GB 更省钱（省约 ¥10/月且多了统一分流管理、客厅 Apple TV 免折腾）；如果两人常在各自公司长期出差，则独立小包或一人主月付+另一人不限时包更互不牵制。' },
    ],
  },
  {
    id: 'ART-030',
    slug: 'win11-hyperv-default-switch-tun-capture',
    title: 'Hyper-V Default Switch 与 Mihomo TUN 路由冲突抓包分析与静态路由修复',
    summary: '解决 Windows 11 启用 WSL2、Docker Desktop 或 Hyper-V 后，一旦打开代理软件 TUN 模式就出现虚拟机/WSL 容器断网、局域网互访卡死的底层路由权重冲突问题。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C2',
    hubPath: '/clients/windows/',
    diagramId: 'DIAG-05',
    primaryKeyword: 'Hyper-V Clash TUN 冲突',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '路由冲突真相：0.0.0.0/1 劫持遇上 vEthernet Default Switch',
        paragraphs: [
          'Windows 11 一旦开启 Hyper-V（含 WSL2 及 Docker Desktop 后端）就会自动创建虚拟交换机 `vEthernet (Default Switch)`，通常占用 `172.16.0.0/12` 或随机 `/20` 私有地址段。而当你开启代理客户端的 TUN 模式时，Wintun 驱动会在系统路由表下注入最高优先级的两条默认分半路由 `0.0.0.0/1` 与 `128.0.0.0/1`，并接管所有非显式排除网段的流量。',
          '冲突爆发在两个瞬间：第一，如果 Mihomo `tun.route-exclude-address` 没有排除 Hyper-V 动态生成的新内网子网，宿主机回往虚拟机或 Docker 容器网桥的响应包会被强行吸进 Wintun，经过代理内核再丢弃；第二，如果启用了严格路由（`strict-route: true`），还会篡改或阻断虚拟网桥自身的 DHCP/DNS 内部转发包。',
        ],
        bullets: [
          '典型故障症状：宿主机浏览器能访问外网，但 `wsl` 内部 curl 全挂，或者 Hyper-V 里的 Linux 开发机瞬间连不上宿主机 SSH 端口。',
          '根本原因确认：在 PowerShell 执行 `route print -4` 常能看到 `0.0.0.0/1` 指向了 Wintun 接口，且 Hyper-V 网段的跃点数（Metric）高于虚拟网卡接口。',
        ],
      },
      {
        heading: 'Mihomo TUN 排除列表 + PowerShell 路由修复步骤',
        paragraphs: [
          '正确的现代工程解法是在 Mihomo 配置层明确将所有 RFC 1918 私网、WSL/Hyper-V 常用的 `172.16.0.0/12` 以及 `198.18.0.0/16` 之外的虚拟交换机地址列入排除列表，并给 WSL2 配合镜像模式或接口跃点调优。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo TUN 避开 Hyper-V / Docker 虚拟网桥标准排除规则（YAML）',
          code: `tun:
  enable: true
  stack: mixed
  dns-hijack:
    - "any:53"
  auto-route: true
  auto-detect-interface: true
  strict-route: false
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
    - 169.254.0.0/16`,
        },
      },
      {
        heading: 'PowerShell 诊断命令与常见残留排查',
        paragraphs: [
          '修改完 YAML 重启内核后，在管理员 PowerShell 中快速核对虚拟网桥与 Wintun 接口路由优先级，保证局域与虚拟桥接流量走各自直连接口。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: '查看当前 Hyper-V 与 Wintun 路由跃点及接口索引',
          code: `Get-NetIPInterface -AddressFamily IPv4 |
  Sort-Object InterfaceMetric |
  Format-Table ifIndex, InterfaceAlias, InterfaceMetric, ConnectionState -AutoSize`,
        },
      },
    ],
    references: [
      { title: 'Mihomo TUN Configuration Documentation', url: 'https://wiki.metacubex.one/config/inbound/tun/' },
      { title: 'Microsoft WSL2 Networking Considerations', url: 'https://learn.microsoft.com/en-us/windows/wsl/networking' },
    ],
    internalLinks: [
      { label: 'Win11 24H2 InterfaceMetric 与 TUN 深度指南', href: '/articles/win11-24h2-netsh-interface-metric-tun/' },
      { label: '彻底清除 Wintun 幽灵残留驱动', href: '/articles/windows-wintun-driver-ghost-cleanup/' },
      { label: '7890/7897 端口被 Hyper-V 动态端口保留占用修复', href: '/articles/port-7890-7897-bind-failed-hyperv/' },
    ],
    faqs: [
      { q: '关闭 strict-route: true 会不会导致 DNS 泄漏？', a: '不会只要配置了正确的 dns-hijack 与系统网卡接管。开启 strict-route 仅在企业防漏严苛环境必要，普通 Windows 11 开着 Hyper-V / WSL2 时开 strict-route 反而是引起虚拟交换机死锁的最大元凶。' },
      { q: '为什么每次重启电脑后 Hyper-V Default Switch 的 IP 段都会变？', a: 'Default Switch 在未配静态地址时每次重启随机取用一段子网，但都在标准私网范围（通常 `172.16.0.0/12`）之内，因此只要把整个 `172.16.0.0/12` 加入 `route-exclude-address` 即可一劳永逸。' },
    ],
  },
  {
    id: 'ART-031',
    slug: 'windows-flclash-vs-sparkle-vs-karing',
    title: '2027 新生代 Windows 客户端对比：FlClash、Mihomo Party (Sparkle) 与 Karing 内核实测',
    summary: '深入分析 2027 年 Windows 桌面代理生态的三款主流现代开源客户端：FlClash（Flutter 跨平台）、Mihomo Party/Sparkle（Electron/Node）与 Karing（sing-box），对比内核协议支持、内存开销与配置文件流转成本。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C2',
    hubPath: '/clients/windows/',
    diagramId: 'DIAG-05',
    primaryKeyword: 'FlClash Mihomo Party 对比',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'langwang'],
    sections: [
      {
        heading: '三款现代客户端的底座架构与技术路线分化',
        paragraphs: [
          '随着原版 Clash for Windows 早已归档，Windows 用户转向主要由三套活跃维护的开源生态组成。前两者 FlClash 与 Mihomo Party（部分新版分支以 Sparkle 延续）围绕同一套强大的 `Mihomo (Clash.Meta)` Go 内核构建；而 Karing 则另辟蹊径以 `sing-box` 作为单一内核。',
          'FlClash 基于 Flutter UI 框架开发，安装包体积紧凑、在低配笔电及 Windows/Android 多端一致界面上表现极佳；Mihomo Party / Sparkle 主打贴近极客桌面直觉的脚本覆写（Override）、内置 Zashboard/Metacubexd 面板整合以及完整 TUN/系统服务支持；Karing 则凭借自动转化 Clash/v2ray/sing-box 多种订阅格式并在 Windows、macOS、iOS、Android 间统一备份的能力深受小白与多端人群喜爱。',
        ],
        bullets: [
          '如果你惯用标准 Clash YAML 订阅并需要复杂 JS/YAML 脚本覆写（如自动改写特定品牌策略组）：首选 Mihomo Party (Sparkle) 或 Clash Verge Rev。',
          '如果你在 8GB 内存轻薄本追求流畅渲染响应与 Android 同界面习惯：FlClash 具备更轻量优雅的跨端体验。',
          '如果你需要一站式用一份配置管理 iOS + Android + Win11，并经常用各种机场混杂的原始订阅链接：Karing 内置 sing-box 多协议自动适配省心程度高。',
        ],
      },
      {
        heading: '多客户端通用的覆写清理脚本思路（以 Mihomo 系为例）',
        paragraphs: [
          '无论选择 FlClash 还是 Mihomo Party，保持核心配置文件干净、通过局部脚本剔除无用信息节点并锁定规则，才是跨软件丝滑切换的关键。以下 JavaScript 覆写示例可兼容主流支持 JS Override 的桌面端。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '通用 Mihomo 客户端 JS 覆写脚本：剔除公告提示节点并强制开启 DNS 防护',
          code: `function main(config) {
  if (Array.isArray(config.proxies)) {
    config.proxies = config.proxies.filter(
      (p) => !/剩余流量|套餐到期|官网|充值/.test(p.name || '')
    );
  }
  config.dns = {
    enable: true,
    'enhanced-mode': 'fake-ip',
    'respect-rules': true,
    nameserver: ['https://223.5.5.5/dns-query']
  };
  return config;
}`,
        },
      },
      {
        heading: '迁移与升级过程中的典型排查项',
        paragraphs: [
          '同时在电脑上装过多个不同前端时，最常引发混乱的不是代码问题，而是后台残留和服务端口抢占。',
        ],
        bullets: [
          '切勿同时让两个代理软件同时开启“系统服务模式 (Service Mode)”：它们都会抢占 Wintun 网卡创建以及默认 `7890` / `7897` HTTP 入站端口。',
          '切换客户端前先在旧客户端里显式取消勾选「系统代理」和「开机自启」，确认 Windows 设置里代理开关归回“关闭”再启用新软件。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo (MetaCubeX) Core Repository', url: 'https://github.com/MetaCubeX/mihomo' },
      { title: 'sing-box Official Documentation', url: 'https://sing-box.sagernet.org/' },
    ],
    internalLinks: [
      { label: 'Desktop 客户端内存与 GPU 渲染优化技巧', href: '/articles/desktop-client-tray-gpu-memory-tuning/' },
      { label: '客户端升级翻车快速回退备份目录规范', href: '/articles/client-rollback-and-changelog-check/' },
      { label: 'Karing 全五端 WebDAV 配置同步实操', href: '/articles/cross-platform-karing-backup-sync/' },
    ],
    faqs: [
      { q: 'Mihomo Party / Sparkle 和 Clash Verge Rev 到底哪个好？', a: '两者核心底层都是相同的 Mihomo 内核，节点转发速度与分流精度完全一致。主要区别在于 GUI 交互风格：Clash Verge Rev 基于 Rust+Tauri 体积小内存省；Mihomo Party / Sparkle 开箱覆写界面与系统托盘细节丰富。选一个顺手即可。' },
      { q: '使用 Karing 的 sing-box 内核和 Mihomo 内核相比，连机场节点的速度会有差异吗？', a: '在同等专线质量（如 #1 环球梯 IEPL 或 #11 闪跃 IPLC）下，两者单条加密转发吞吐差异可以忽略不计；差别主要在各自高级规则引擎写法（.mrs vs .srs）和内存曲线。' },
    ],
  },
  {
    id: 'ART-032',
    slug: 'windows-wintun-driver-ghost-cleanup',
    title: '卸载重装后 Wintun 虚拟网卡残留导致报错？设备管理器隐藏网卡彻底清理命令',
    summary: '很多用户在卸载重装代理端之后遇到“Create TUN adapter failed”或电脑里冒出“Meta #2”“Clash #3”幽灵适配器，给出安全的设备管理器显隐卸载及 pnputil 清理命令。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C2',
    hubPath: '/clients/windows/',
    diagramId: 'DIAG-05',
    primaryKeyword: 'Wintun 网卡残留 清理',
    relatedBrandIds: ['huanqiuti', 'dalaoyun'],
    sections: [
      {
        heading: '为什么软件删干净了，Windows 里还躺着一个半死网卡',
        paragraphs: [
          '主流开源代理内核大多调用 WireGuard 团队开发的轻量三层驱动 `wintun.dll` 创建虚拟网卡。如果在代理服务尚未正常关闭（甚至系统异常断电或直接用暴力清理工具删除安装文件夹）的情况下卸载客户端，Windows 注册表里绑定的 NDIS 网络适配器实例并不会被自动摘除。',
          '当新安装程序或新版本客户端再次尝试拉起 TUN 时，要么系统因为检测到冲突索引报错 `The network adapter already exists` / `Access is denied`，要么不断叠加生成 `Mihomo #2`、`Mihomo #3`，导致旧残留上的残缺 DNS 配置持续干扰本机上网。',
        ],
        bullets: [
          '故障典型提示：`Start TUN failed: Cannot create a file when that file already exists` 或面板提示 Service Mode 运行正常但无法收发任何数据包。',
          '必须避免乱删注册表全分支：优先使用微软原生的 `devcon` / `pnputil` 及设备管理器隐藏显示功能安全卸载。',
        ],
      },
      {
        heading: '命令行精确排查并清理幽灵虚拟网卡驱动步骤',
        paragraphs: [
          '打开管理员身份的 PowerShell 执行以下查询命令，先识别出带 `Wintun` 或代理名后缀的残留网络设备，再定向移除驱动实例。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: '定位与安全清理残留 Wintun / TUN 虚拟适配器（管理员 PowerShell）',
          code: `# 1. 列出系统内所有（包含未连接断开状态）网络适配器
Get-PnpDevice -Class Net |
  Where-Object { $_.FriendlyName -match 'Wintun|Meta|Mihomo|Clash|sing-box|TAP' } |
  Format-Table Status, InstanceId, FriendlyName -AutoSize

# 2. 导出所有含 wintun 的第三方驱动包名称 (oemXX.inf) 以便确认后再卸载
pnputil /enum-drivers | Select-String -Context 2,3 "wintun"

# 3. 针对确认的离线幽灵设备执行摘除（将 <InstanceId> 替换为第1步查到的实际值）
# pnputil /remove-device "<InstanceId>"`,
        },
      },
      {
        heading: '图形界面备选步骤与重装前重置顺序',
        paragraphs: [
          '不熟悉命令行 `pnputil` 的用户，也可以直接通过 Windows 原生设备管理器完成相同操作。',
        ],
        bullets: [
          '按 `Win + X` 打开「设备管理器」 -> 展开「网络适配器」 -> 顶部菜单点击「查看」 -> 勾选「显示隐藏的设备」。',
          '将所有呈半透明灰色的 Wintun / Mihomo / sing-box 残余适配器全部右键选择「卸载设备」（无需额外手动抹掉系统盘其它正常网卡驱动）。',
          '清完后执行一次网络层服务重启（或直接重启系统），再以管理员权限安装新版客户端并启动一次服务模式即可干净复原。',
        ],
      },
    ],
    references: [
      { title: 'Microsoft Docs: PnPUtil Command-Line Reference', url: 'https://learn.microsoft.com/en-us/windows-hardware/drivers/devtest/pnputil-command-syntax' },
      { title: 'Wintun Layer 3 TUN Driver Official Site', url: 'https://www.wintun.net/' },
    ],
    internalLinks: [
      { label: '关闭代理后彻底断网？Winsock 与系统代理复原命令', href: '/articles/exit-proxy-lost-internet-winsock-reset/' },
      { label: 'Win11 Hyper-V 与 TUN 冲突路由修复', href: '/articles/win11-hyperv-default-switch-tun-capture/' },
      { label: 'Windows 客户端生态总览枢纽', href: '/clients/windows/' },
    ],
    faqs: [
      { q: '直接用设备管理器卸载掉灰色的 Wintun 网卡，会影响以后重装代理软件吗？', a: '完全不会造成损坏。现代代理软件每次开启 TUN 模式时若发现驱动不存在，都会按需重新自动释放并加载干净的单例驱动。' },
      { q: '电脑里只有 WireGuard 的 TUN 网卡和 Mihomo 共存会有冲突吗？', a: '正常情况下两者会在内核创建不同名称和 InstanceId 的 Wintun 适配器，可并存安装；但切忌同一秒同时开启两个都在抢占 `0.0.0.0/1` 全局路由的 VPN 客户端。' },
    ],
  },
  {
    id: 'ART-033',
    slug: 'windows-doh-system-native-vs-proxy-tun',
    title: 'Windows 11 系统设置原生 DoH 与客户端 Fake-IP 冲突分析与正确关闭位置',
    summary: '解释为什么在 Win11 设置里开启了系统级加密 DNS (DoH) 或浏览器安全 DNS 之后，代理软件的域名分流规则大面积失灵、国内慢海外漏，给出准确还原步骤。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/windows/',
    diagramId: 'DIAG-25',
    primaryKeyword: 'Win11 原生 DoH Clash 冲突',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '加密在客户端外层：DoH 为什么让传统 UDP 53 劫持看不见域名',
        paragraphs: [
          '无论是在 Windows 11 的“网络和 Internet”里把网卡 DNS 设为 `仅加密的 (DNS over HTTPS)`，还是在 Chrome/Edge 隐私设置里勾选了“使用安全 DNS”并指向阿里/腾讯或 Cloudflare DoH，系统都会把本应明文发向本机 53 端口的 DNS 查询包裹成加密的 `HTTPS 443` 流量。',
          '问题的核心就在这里：代理软件的 Fake-IP 模块（典型通过 `dns-hijack: any:53`）拦截的是标准明文 UDP/TCP 53 查询包。当浏览器和操作系统改走 443 加密端口直连第三方 DoH 服务器后，本地代理引擎完全拿不到「正在访问 google.com」的请求先验，无法派发 `198.18.0.x` 虚拟假 IP，直接导致拿不到正确路由或触发本机加密 DNS 超时死锁。',
        ],
        bullets: [
          '表象一：所有网站全部变成“先等待 DNS 超时 5 秒然后才加载，甚至直接 ERR_NAME_NOT_RESOLVED”。',
          '表象二：打开了全局/规则却仍有部分网页按真实污染 IP 去连接，或者公司内网域名完全瘫痪。',
          '正确定位逻辑：把加密 DoH 的职责交给**代理客户端内核本身**（由内核内部 `nameserver` 发 DoH 查询），操作系统物理网卡与浏览器应设为标准明文自动获取或 `127.0.0.1` 交接给客户端托管。',
        ],
      },
      {
        heading: '检查并恢复 Windows 11 网卡原生 DNS 设置',
        paragraphs: [
          '通过下方 PowerShell 可直接检查当前活动网卡是否依然绑定着系统强制 DoH 模板或残留静态外部 DNS。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: '查看并清理 Win11 物理网卡上的自定义 DoH 与静态 DNS 绑定',
          code: `# 1. 核对当前物理连接网卡的 DNS 客户端配置
Get-DnsClientServerAddress -AddressFamily IPv4 | Where-Object { $_.ServerAddresses }

# 2. 如需将特定物理网卡（例如以太网 / WLAN）重置为 DHCP 自动获取以配合 TUN Fake-IP
# Set-DnsClientServerAddress -InterfaceAlias "WLAN" -ResetServerAddresses

# 3. 核查 Windows 注册表是否强制保留了 DoH 自动配置模板
Get-DnsClientDohServerAddress | Format-Table ServerAddress, AllowFallbackToUdp, AutoUpgrade -AutoSize`,
        },
      },
      {
        heading: 'Chrome / Edge 与 Firefox 浏览器安全 DNS 归位路径',
        paragraphs: [
          '光改系统网卡还不够，现代 Chromium 内核浏览器拥有自己独立的异步 DNS 栈，必须同步对齐。',
        ],
        bullets: [
          'Edge / Chrome：进入 `edge://settings/privacy` 或 `chrome://settings/security`，将「使用安全 DNS」关闭，让浏览器把域名解析交还给系统进而由 Fake-IP 接管。',
          '若极度坚持在代理外保留加密 DNS：只能在代理内核规则层通过 `sniff` 强嗅探 HTTPS TLS SNI，但这无法对启用 ECH 的网站还原内层域名，远不如直接交给 Mihomo 内置 DoH 可靠。',
        ],
      },
    ],
    references: [
      { title: 'Microsoft Docs: Configure DNS over HTTPS in Windows', url: 'https://learn.microsoft.com/en-us/windows-server/networking/dns/doh-client-support' },
      { title: 'RFC 8484 DNS Queries over HTTPS (DoH)', url: 'https://www.rfc-editor.org/rfc/rfc8484' },
    ],
    internalLinks: [
      { label: 'Fake-IP (198.18.x) vs Redir-Host 时序全解', href: '/articles/fake-ip-198-18-range-and-ping-illusion/' },
      { label: 'Chrome 开启 ECH 后为何更依赖代理接管 DNS', href: '/articles/chrome-ech-encrypted-client-hello-proxy/' },
      { label: '安卓浏览器异步安全 DNS 冲突排查', href: '/articles/android-chrome-async-dns-doh-bypass/' },
    ],
    faqs: [
      { q: '关闭了 Win11 和浏览器的 DoH，我的 DNS 请求是不是就在公网裸奔了？', a: '不会裸奔。你在 Mihomo 或 sing-box 配置文件里的 `dns.nameserver` 与 `proxy-server-nameserver` 中本来就配置了加密的 `https://...` (DoH) 或 `quic://...` (DoQ)。关闭外层系统 DoH 只是为了避免双重加密阻塞，让代理内核作为本地总管家去向外发加密 DNS。' },
      { q: '为什么不开代理的时候我开 Win11 原生 DoH 挺好用，一开 TUN 就卡死？', a: '因为开 TUN 时本机 DNS 往往指向网关或被劫持，而系统原生 DoH 尝试把加密数据包走 443 直连特定 DNS IP，极易和 TUN 默认路由与代理内核分流表发生鸡生蛋回环等待。' },
    ],
  },
  {
    id: 'ART-034',
    slug: 'windows-xbox-app-teredo-ipv6-tunnel',
    title: 'Windows Xbox 联机游戏 NAT 严格？代理环境下 Teredo 隧道与 UDP 放行技巧',
    summary: '专门解决 Windows 11 Xbox App 联机报“Teredo 无法限定”“服务器连接已阻止”或 NAT 类型变成严格（Strict）的难题，给出 Xbox/MS 账号分流与 UDP 放行组合方案。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/windows/',
    diagramId: 'DIAG-05',
    primaryKeyword: 'Windows Xbox 代理 Teredo',
    relatedBrandIds: ['feiv', 'langwang', 'huanqiuti'],
    sections: [
      {
        heading: 'Xbox 联机为何比普通网页游戏更容易在代理下卡 NAT 严格',
        paragraphs: [
          '微软 Xbox 联机框架在 Windows 11 上至今仍依赖两大特殊机制：一是通过内置在 IPv4 网络上的 `Teredo`（UDP 3544 端口及随机高端口）建立虚拟 IPv6 过渡通道打洞互联；二是依赖严格的 Full-Cone（全锥形）或至少 Port-Restricted NAT UDP 映射以实现 P2P 联机。',
          '当你开启系统代理而非 TUN 时，Xbox Desktop App 与后端 `XboxLiveAuthManager` 根本不读取 WinINet 代理；而一旦你匆忙打开全量 TUN，如果所连机场节点关闭了 UDP 转发（`udp: false`），或者该落地 IP 属于限制级 Symmetric NAT，Teredo 握手立刻超时导致联机变“已阻止”。',
        ],
        bullets: [
          '核查前提一：确保所用机场节点与客户端配置中均显式启用了 `udp: true`。',
          '核查前提二：不要把大文件 Game Pass 游戏的微软 CDN（`*.assets1.xboxlive.com`）强行塞进有限流量套餐，应当直连。',
          '典型分治策略：微软账号授权登录、Xbox 商店页走代理，具体局域大流量游戏本体下载和 Teredo P2P 联机端口按需放行或走专用 Full-Cone UDP 游戏出口。',
        ],
      },
      {
        heading: '检查 Teredo 状态与 Mihomo 游戏/下载分流示例',
        paragraphs: [
          '先用 Windows 自带指令查清是系统禁用了 IP Helper 服务、还是代理网关拦死了 Teredo。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows 11 Xbox Teredo 状态检查命令（PowerShell）',
          code: `# 查看 Teredo 当前映射类型、NAT 属性与服务器连通性
netsh interface teredo show state

# 常见正常参数应返回 State: qualified 与 Client Port，若提示 disabled 可重置：
# netsh interface teredo set state type=enterpriseclient`,
        },
      },
      {
        heading: '区分游戏本体下载与 Xbox 登录验证的 YAML 规则片段',
        paragraphs: [
          '使用下面规则可以保护机场包不被动辄 120GB 的 PC Game Pass 微软商店安装包一天清零。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中微软商店游戏下载直连与账号认证分流配置（YAML）',
          code: `rules:
  # Xbox Game Pass 大容量内容 CDN 直连，不消耗机场套餐
  - DOMAIN-SUFFIX,assets1.xboxlive.com,DIRECT
  - DOMAIN-SUFFIX,assets2.xboxlive.com,DIRECT
  - DOMAIN-SUFFIX,dlassets-ssl.xboxlive.com,DIRECT
  # Xbox 账号认证与商店界面走可控专线组
  - DOMAIN-SUFFIX,xboxlive.com,Gaming-Proxy
  - DOMAIN-SUFFIX,login.live.com,Gaming-Proxy`,
        },
      },
    ],
    references: [
      { title: 'Microsoft Support: Troubleshoot Teredo and Xbox Networking', url: 'https://support.xbox.com/en-US/help/hardware-network/connect-network/troubleshoot-party-chat' },
      { title: 'RFC 4380 Teredo Tunneling Specification', url: 'https://www.rfc-editor.org/rfc/rfc4380' },
    ],
    internalLinks: [
      { label: 'Full-Cone 与 Symmetric NAT 四型打洞机制图解', href: '/articles/wiki-nat-four-types-stun-punching/' },
      { label: 'OpenWrt 环境下主机 UPnP 与 STUN 边界', href: '/articles/openwrt-upnp-stun-gaming-console-border/' },
      { label: '飞V (#10) 高配大流量与 UDP 兼容性档案', href: '/atlas/feiv/' },
    ],
    faqs: [
      { q: '为什么用机场开 TUN 玩《地平线》或 Xbox 联机依然显示 NAT 严格？', a: '绝大多数传统跨境代理隧道基于标准中转服务器构建，多属于端口受限或对称 NAT 特性，不像商用专用游戏加速器针对每个玩家映射独立 Full-Cone UDP 端口。遇到特定强 P2P 游戏建议保留本地国内直连打洞，只对认证与账号服务走代理，或用专用低延迟单线。' },
      { q: '怎么防止开着全局时 PC Game Pass 下载游戏瞬间耗光 120GB 机场流量？', a: '一定要加入 `dlassets-ssl.xboxlive.com`、`xvcf1.xboxlive.com` 及 `delivery.mp.microsoft.com` 到 `DIRECT` 列表，并习惯在下载百 GB 游戏前观察客户端连接监控面板。' },
    ],
  },
  {
    id: 'ART-035',
    slug: 'windows-winget-scoop-choco-proxy-setup',
    title: 'Windows 包管理器 `winget`、`scoop` 与 `chocolatey` 走代理下载提速完整配置',
    summary: '分别拆解 Windows 三大现代包管理器 `winget`、`scoop` 和 `chocolatey` 在不开启全局 TUN 时各自的代理读写机制，提供可一键复现的精准命令配置。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C2',
    hubPath: '/clients/windows/',
    diagramId: 'DIAG-05',
    primaryKeyword: 'winget scoop 设置代理',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '三大包管理器底层网络栈行为完全不同',
        paragraphs: [
          '不少开发者反馈：明明桌面已经开了系统代理，可一敲 `winget install` 拉微软商店包或 GitHub Release 就极慢超时，或者 `scoop update` 卡死在 GitHub 上。本质原因是三个工具调用的传输组件各不相同。',
          '`scoop` 基于 PowerShell 与原生 `aria2`/curl 工具链，原生即可读取自身的 `scoop config proxy` 设置或标准环境代理；`chocolatey` 作为老牌 `.NET` 管理器拥有独立的配置文件项且有时受提升权限管理员环境变量影响；而微软官方的 `winget` 在 v1.4+ 版本之后才加入了可配置实验特性与 WinHTTP/显式 `--proxy` 支持。',
        ],
        bullets: [
          'Scoop：支持最直观的持久写入 `proxy` 参数，并可配合 `aria2` 多线程加速（建议拉取海外单文件开启断点续传）。',
          'Winget：支持单次命令行 `--proxy http://127.0.0.1:7890` 以及在 `settings.json` 打开持久化代理或依赖系统 WinHTTP。',
          'Chocolatey：通过 `choco config set proxy` 写入全局安装配置（适合以管理员终端运行），不依赖用户桌面环境变量。',
        ],
      },
      {
        heading: '三大包管理器持久代理设置命令集',
        paragraphs: [
          '请先确认你桌面端实际监听端口（Clash Verge Rev / FlClash / Mihomo Party 常用 `7890` 或 `7897`），再运行对应条目。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'winget / scoop / choco 本地代理设置实战命令（PowerShell）',
          code: `# 1. Scoop 设置持久代理（无需每次敲环境变量，留空即可取消）
scoop config proxy 127.0.0.1:7897
# 若要取消 Scoop 代理：scoop config rm proxy

# 2. Winget 显式单次指定本地代理（Winget 1.4+）
winget install --id Git.Git --proxy http://127.0.0.1:7897

# 3. Chocolatey 持久写入系统级代理配置（管理员权限执行）
choco config set proxy http://127.0.0.1:7897
# 如需禁用：choco config unset proxy`,
        },
      },
      {
        heading: '配合 `winget settings` 与常见拉取报错处理',
        paragraphs: [
          '若希望 `winget` 永久默认启用或禁用实验性代理参数，可执行 `winget settings` 打开 JSON 并检查 `network` 段。遇到哈希校验冲突或下载截断时可按下面要点排查。',
        ],
        bullets: [
          '遇到 `Download request failed` 且不走代理：如果公司或本机关闭了 TUN，记得在命令行中检查 `netsh winhttp show proxy`，因为 `winget` 默认底层部分源依赖 WinINet/WinHTTP 状态。',
          'Scoop 建议避坑：如果你同时配置了 `scoop config aria2-enabled true`，确保 Scoop 的 `proxy` 参数与 aria2 参数一致，否则 `aria2c` 子进程可能无视当前壳层环境变量直连 GitHub 超时。',
        ],
      },
    ],
    references: [
      { title: 'Microsoft Docs: winget Settings & Proxy Configuration', url: 'https://learn.microsoft.com/en-us/windows/package-manager/winget/settings' },
      { title: 'Scoop Wiki: Using Scoop Behind a Proxy', url: 'https://github.com/ScoopInstaller/Scoop/wiki/Using-Scoop-behind-a-proxy' },
    ],
    internalLinks: [
      { label: 'WinHTTP 与系统服务代理设置及清空指南', href: '/articles/windows-winhttp-netsh-reset-service/' },
      { label: 'Node.js / uv / Cargo 现代语言包管理器代理配置', href: '/articles/python-uv-poetry-pip-venv-proxy/' },
      { label: 'Windows 网络工程专题枢纽', href: '/clients/windows/' },
    ],
    faqs: [
      { q: '我平时已经开了代理客户端的 TUN 模式，还需要给 scoop 或 winget 单独写 proxy 吗？', a: '如果你全天常驻稳定 TUN，三层的流量都会透明接管，通常无需再手动写一遍 proxy；但如果为了性能或避免与 Hyper-V 冲突平时只开“系统代理”，显式配好 `scoop config proxy` 就是最干净不改全局的解法。' },
      { q: '为什么我在 `scoop config proxy` 写了端口之后，`scoop update` 还是拉不动国内软件？', a: '因为你给 Scoop 设置的 proxy 会让它所有请求都经过代理。若你想把官方主仓库桶切换为 GitHub 加速同时内网直连，建议直接依靠规则集内的 `DIRECT` 国内规则分流，由客户端内核去自动判定哪些域名直连。' },
    ],
  },
];
