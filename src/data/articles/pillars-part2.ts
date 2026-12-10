import type { PillarArticle } from './pillars-part1';

export const PILLAR_PART_2: PillarArticle[] = [
  {
    id: 'ART-071',
    slug: 'openwrt-dual-wan-mwan3-airport-entry',
    title: 'OpenWrt 双 WAN 宽带（电信+移动）搭配 `mwan3`：让机场入口流量走对应最优宽带',
    summary: '解决家庭双线宽带下机场节点入口跨网绕行问题，结合 mwan3 策略路由与 SQM cake 流控实现低抖动全家分流。',
    updatedAt: '2026-12-10',
    readingMinutes: 8,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-12',
    primaryKeyword: 'OpenWrt 双WAN mwan3 代理',
    relatedBrandIds: ['langwang', 'huanqiuti'],
    sections: [
      {
        heading: '双 WAN 叠加为什么不能乱用“负载均衡”跑机场流量',
        paragraphs: [
          '如果对海外或机场入口连接开启随机多线负载均衡，同一会话或短周期内出口公网 IP 会在电信与移动之间跳变，导致节点 TLS 会话断开、游戏掉线或触发 AI 平台风控。正确做法是利用 `mwan3` 按目标入口 IP 或源设备锁定固定 WAN 出口。',
        ],
        bullets: [
          '电信入口节点（如广东电信入口）强制绑定至 WAN1（电信宽带），移动优化节点绑定至 WAN2。',
          '关闭内核硬件 Flow Offloading，保证 `mwan3` 与 OpenClash/HomeProxy 策略标记链正常生效。',
        ],
      },
    ],
    references: [
      { title: 'OpenWrt Official: mwan3 Multi-WAN 策略路由文档', url: 'https://openwrt.org/docs/guide-user/network/wan/multiwan/mwan3' },
    ],
    faqs: [
      { q: 'OpenWrt 24.10+ 用 apk 安装插件需要注意什么？', a: '24.10+ 默认使用 apk 包管理器替代 opkg，需使用 `apk update` 与对应 `kmod-nft-tproxy` 包名，不可直接复制旧版 opkg 命令。' },
    ],
  },
  {
    id: 'ART-072',
    slug: 'pve-lxc-sing-box-lightweight-gateway',
    title: 'Proxmox VE (PVE) 用 Alpine LXC 容器跑 sing-box 透明网关：仅 40MB 内存占用的全屋方案',
    summary: '在 HomeLab 虚拟化宿主机上部署极简 Alpine LXC 旁路网关，实现与硬件主路由解耦的全屋代理与防写穿运维。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-13',
    primaryKeyword: 'PVE LXC sing-box 网关',
    relatedBrandIds: ['shanyue', 'huanqiuti'],
    sections: [
      {
        heading: 'LXC 容器开启 `/dev/net/tun` 设备的标准配置',
        paragraphs: [
          '相比直接部署庞大的虚拟机镜像，Alpine Linux LXC 容器启动只需 1 秒，运行 sing-box 1.11+ 仅消耗约 35–45MB 内存。但无特权 LXC 默认无法访问宿主 TUN 字符设备，必须在 PVE `/etc/pve/lxc/<CTID>.conf` 显式放行设备节点。',
        ],
        codeBlock: {
          lang: 'ini',
          title: 'PVE LXC 配置文件追加 TUN 权限（/etc/pve/lxc/105.conf）',
          code: 'lxc.cgroup2.devices.allow: c 10:200 rwm\nlxc.mount.entry: /dev/net/tun dev/net/tun none bind,create=file',
        },
      },
    ],
    references: [
      { title: 'Proxmox VE Wiki: Linux Container 驱动透传说明', url: 'https://pve.proxmox.com/wiki/Linux_Container' },
    ],
    faqs: [
      { q: 'LXC 容器作为旁路由网关需要打开 IP 转发吗？', a: '必须在容器内 `/etc/sysctl.conf` 设置 `net.ipv4.ip_forward=1` 并配置 SNAT/MASQUERADE 或让主路由知晓回程路由。' },
    ],
  },
  {
    id: 'ART-101',
    slug: 'mihomo-packet-lifecycle-diagram-deep',
    title: '一张图看透 Mihomo 数据包生命周期：DNS 拦截 → 流量嗅探 → 规则树 → 出站拨号',
    summary: '结合 DIAG-15 深入剖析 Mihomo 内核内部处理流水线，讲清为什么规则排序、`no-resolve` 与 `sniffer` 决定分流成败。',
    updatedAt: '2026-12-10',
    readingMinutes: 8,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-15',
    primaryKeyword: 'Mihomo 数据包 流程图',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '五个按序执行的内核关键节点',
        paragraphs: [
          '当本地终端发出一笔 HTTPS 请求时，数据包依次经过：1) 入站监听（Mixed/TUN）接收；2) 若开启 Fake-IP，内核根据 `198.18.x.x` 逆向查表还原真实域名；3) 若是纯 IP 直连请求且开启 `sniffer`，提取 TLS ClientHello 中的 SNI 域名；4) 按配置文件 `rules` 从第一行起自上而下首命中即停；5) 交由对应策略组（如 `select` 或 `fallback`）经底层代理出站。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 最小规则防泄漏排序范例',
          code: 'rules:\n  - PROCESS-NAME,qbittorrent,DIRECT\n  - DOMAIN-SUFFIX,openai.com,AI-Fixed\n  - RULE-SET,cn_domain,DIRECT\n  - GEOIP,CN,DIRECT,no-resolve\n  - MATCH,Proxy',
        },
      },
    ],
    references: [
      { title: 'MetaCubeX / Mihomo 官方内核参考文档', url: 'https://wiki.metacubex.one/' },
    ],
    faqs: [
      { q: '为什么把 `GEOIP,CN,DIRECT` 放在 `DOMAIN-SUFFIX` 上面会出问题？', a: '不加 `no-resolve` 的 `GEOIP` 会强迫内核对尚未解析的域名先发一次 DNS 请求，不仅拖慢速度还容易导致海外域在特殊条件下误触本地 DNS。' },
    ],
  },
  {
    id: 'ART-111',
    slug: 'sing-box-1-12-endpoints-architecture',
    title: 'sing-box 1.11/1.12 全新 `endpoints` 架构解析：WireGuard 与 Tailscale 原生双向集成',
    summary: '详解 sing-box 现代配置范式重构：`route.action` 统一动作链、`endpoints` 模块与 `.srs` 二进制规则集无错迁移实战。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C4',
    hubPath: '/protocols/sing-box/',
    diagramId: 'DIAG-17',
    primaryKeyword: 'sing-box endpoints 写法',
    relatedBrandIds: ['shanyue', 'bianyuan'],
    sections: [
      {
        heading: '告别已弃用旧字段：统一进入 Route Action 流水线',
        paragraphs: [
          'sing-box 1.11+ 彻底淘汰了过去挂在 `inbound` 下的 `sniff` 与 `domain_strategy`，将其统一升级为 `route.rules` 中的可执行动作（`action: sniff` / `action: hijack-dns` / `action: route`）。1.12 起更进一步把 WireGuard 与 Tailscale 抽离为双向通信的 `endpoints`。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box 1.11+ 标准 route 动作开头模板',
          code: '{\n  "route": {\n    "rules": [\n      { "action": "sniff" },\n      { "protocol": "dns", "action": "hijack-dns" },\n      { "ip_is_private": true, "outbound": "direct" }\n    ]\n  }\n}',
        },
      },
    ],
    references: [
      { title: 'SagerNet / sing-box 官方迁移与配置手册', url: 'https://sing-box.sagernet.org/migration/' },
    ],
    faqs: [
      { q: '如何上线前一键排查 sing-box JSON 语法与弃用告警？', a: '在终端执行 `sing-box check -c config.json`，工具会精准定位过时字段名与循环 detour 引用。' },
    ],
  },
  {
    id: 'ART-119',
    slug: 'vless-reality-handshake-wireshark-trace',
    title: '用 Wireshark/tshark 观察 VLESS + Reality 握手：为什么探针包会被原样转发给目标站',
    summary: '从报文交互层面解剖 VLESS + Reality 与 XTLS-Vision 偷借目标站 TLS 1.3 证书的抗主动探测机制。',
    updatedAt: '2026-12-10',
    readingMinutes: 8,
    clusterId: 'C4',
    hubPath: '/protocols/vless-reality/',
    diagramId: 'DIAG-19',
    primaryKeyword: 'VLESS Reality Wireshark 抓包',
    relatedBrandIds: ['huanqiuti', 'dalaoyun', 'guangsuyun'],
    sections: [
      {
        heading: '正常握手与主动探测的毫秒级分叉路',
        paragraphs: [
          'Reality 服务端无需购买自有域名与证书。当客户端发起携带特定 `ShortId` 加密凭证与伪造目标 SNI 的 TLS 1.3 `ClientHello` 时，服务端验签通过即下发由目标站证书链构成的合法握手；若外部扫描器或未知浏览器直接访问该节点端口，服务端则将流量原封不动透传给真实目标站点（例如微软或苹果服务器），返回完全真实的响应报文。',
        ],
        bullets: [
          '搭配 `XTLS-RPRX-Vision` 流控后，内层 HTTPS 握手阶段会自动注入随机 Padding 并在数据就绪后切为裸数据直通，避免内外部双重 TLS 的包长特征识别。',
          '客户端 `uTLS` 指纹建议选用 `chrome` 或 `safari` 等大众真实指纹，避免冷门指纹突兀暴露。',
        ],
      },
    ],
    references: [
      { title: 'XTLS Project: REALITY 协议设计说明', url: 'https://github.com/XTLS/REALITY' },
    ],
    faqs: [
      { q: '为什么核心 20 家机场中绝大多数同时标注 IEPL/IPLC 专线与 VLESS 协议？', a: 'VLESS 剥离了早年 VMess 冗余的加解密头与严格时间漂移痛点，在物理专线环境下握手更快、内存更省，且完美对接现代多核内核。' },
    ],
  },
  {
    id: 'ART-126',
    slug: 'hysteria2-brutal-vs-bbr-packet-loss-curve',
    title: 'Hysteria 2 Brutal 算法 vs BBR 在 5%/15% 随机丢包下的吞吐曲线与重传开销图解',
    summary: '定量理解 QUIC Brutal 发包机制与运营商 UDP QoS 之间的博弈，给出宽带上下行带宽参数的诚实填写原则。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C4',
    hubPath: '/protocols/hysteria2/',
    diagramId: 'DIAG-21',
    primaryKeyword: 'Hysteria2 Brutal BBR 对比',
    relatedBrandIds: ['huanqiuti', 'langwang'],
    sections: [
      {
        heading: '为什么客户端带宽参数“虚标填 1000Mbps”反而导致卡顿？',
        paragraphs: [
          '传统拥塞控制（CUBIC）一遇丢包就大幅缩减发送窗口，导致跨国高丢包链路吞吐暴跌；Hysteria 2 采用 Brutal 算法，依据客户端声明的 `up_mbps`/`down_mbps` 配合实测丢包率主动补足发包速率。然而如果你实际只有 50Mbps 上行却在客户端虚填 500Mbps，超发的数据包会在本地光猫队列被直接丢弃，形成严重的恶性自发拥塞。',
        ],
        bullets: [
          '填写原则：按真实测得宽带上行与下行的 80%–90% 填写（如 300M 下行 / 30M 上行宽带可设 `down: 260, up: 25`）。',
          '若晚高峰遇到运营商针对单一 UDP 五元组的 QoS 限速，应配合端口跳跃（Port Hopping）或切回基于 TCP 443 的专线 VLESS 节点。',
        ],
      },
    ],
    references: [
      { title: 'Hysteria 2 官方文档：核心架构与拥塞参数总览', url: 'https://v2.hysteria.network/' },
      { title: 'Hysteria 2 官方文档：服务端配置与带宽设置', url: 'https://v2.hysteria.network/docs/getting-started/Server/' },
    ],
    faqs: [
      { q: '校园网或企业防火墙完全封死 UDP 出站时还能用 Hysteria 2 吗？', a: '不能，Hysteria 2 强依赖 UDP QUIC 传输；此类受限网络须切换至基于 TCP 443 端口的 VLESS 或 Trojan（如极连云/灵动云/浪网）。' },
    ],
  },
  {
    id: 'ART-146',
    slug: 'kdig-dig-trace-doh-doq-latency-test',
    title: '用 `kdig` 与 `dig +trace` 实测 DoH/DoT/DoQ 延迟与本地递归链路健康度',
    summary: '手把手用命令行诊断 DNS 解析延时、验证 DoQ (RFC 9250) 连通性及排查国内外 CDN 调度是否受到错误 ECS 干扰。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/dns-ipv6/',
    diagramId: 'DIAG-26',
    primaryKeyword: 'kdig 测试 DoQ DoH 延迟',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '使用 Knot DNS `kdig` 快速核验加密 DNS 性能',
        paragraphs: [
          '相比传统 `nslookup`，`kdig` 原生支持 DoT (`+tls`)、DoH (`+https`) 与基于 QUIC 的 DoQ (`+quic`) 协议测试，可以直接输出毫秒级解析总耗时与返回的记录详情。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'kdig 测试 DoH 与 DoQ 解析耗时命令',
          code: '# 测试 DoH (RFC 8484)\nkdig @223.5.5.5 +https=/dns-query www.taobao.com\n\n# 测试 DoQ (RFC 9250) 海外服务器（须经代理或直连通畅网络）\nkdig @dns.adguard-dns.com +quic example.com',
        },
      },
    ],
    references: [
      { title: 'IETF RFC 9250: DNS over Dedicated QUIC Connections', url: 'https://datatracker.ietf.org/doc/html/rfc9250' },
      { title: 'IETF RFC 8484: DNS Queries over HTTPS (DoH)', url: 'https://datatracker.ietf.org/doc/html/rfc8484' },
    ],
    faqs: [
      { q: '为什么国内常用域名不要交给海外 DoH 解析？', a: '海外加密 DNS 缺乏正确的本地运营商 EDNS Client Subnet，容易把国内视频或网盘域名调度到境外 CDN 绕行，导致速度下降。' },
    ],
  },
  {
    id: 'ART-154',
    slug: 'mtr-tcp-443-vs-icmp-false-loss',
    title: '为什么 `mtr` 中间跳显示 50% 丢包终端却正常？区分 ICMP 限速与 `mtr --tcp -P 443`',
    summary: '破除看懂 MTR 路由追踪的最大误区，学会用 TCP SYN 探测识别骨干网中间跳“ICMP 限速假丢包”与真实末端丢包。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/diagnostics/',
    diagramId: 'DIAG-23',
    primaryKeyword: 'mtr 中间跳丢包 假丢包',
    relatedBrandIds: ['huanqiuti', 'feiv', 'langwang'],
    sections: [
      {
        heading: '两条黄金判别法则看清真实线路瓶颈',
        paragraphs: [
          '骨干网大型路由器芯片把 ICMP 超时响应交给 CPU 慢路径处理并设置了严格限速。如果只有第 4 跳显示 60% 丢包，而第 5 跳直到最后一跳目的节点 Loss 均恢复为 0%，说明第 4 跳仅仅是限制了 ICMP 回包，实际数据包转发完好无损。',
          '真正的线路丢包会从某一跳开始持续延续至终点（例如第 6 跳开始 15% 丢包，第 7–10 跳全部 ≥15%）。进一步建议用 TCP 443 探测模式交叉核对。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '使用 TCP 443 模式执行精准路由追踪',
          code: 'mtr --report --report-cycles 30 --tcp --port 443 <目标入口IP>',
        },
      },
    ],
    references: [
      { title: 'IETF RFC 792 / MTR 路由诊断原理参考', url: 'https://www.bitwizard.nl/mtr/' },
    ],
    faqs: [
      { q: '为什么仅看桌面端节点测速延迟 30ms 不代表跨境下载一定不卡？', a: '因为 30ms 往往测的是本地到国内中转入口的 ICMP/TCPing 延迟，或者晚高峰存在末端带宽限速；仍需观察多线程/单线程稳态与路由追踪丢包连续性。' },
    ],
  },
  {
    id: 'ART-176',
    slug: 'antigravity-ide-network-proxy-setup',
    title: 'Google Antigravity IDE 全链路网络代理配置：登录授权、模型请求与内置终端协同',
    summary: '面向 2027 开发者工作流，打通 Antigravity IDE 登录认证、本地终端子进程变量传递以及模型网关固定地区策略组。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C6',
    hubPath: '/ai/workflows/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'Antigravity IDE 代理设置',
    relatedBrandIds: ['shanyue', 'huanqiuti'],
    sections: [
      {
        heading: '环境变量与局部 OAuth 回调豁免标准写法',
        paragraphs: [
          '现代 AI IDE 不仅自身需要稳定连通模型与插件服务，其拉起的子 Agent Shell 与 Node.js MCP Server 也往往需要独立环境变量。同时切记把 `localhost` 与 `127.0.0.1` 放入 `NO_PROXY`，避免拦截 OAuth 登录回调。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows PowerShell 开发者会话代理注入与校验',
          code: '$env:HTTP_PROXY="http://127.0.0.1:7897"\n$env:HTTPS_PROXY="http://127.0.0.1:7897"\n$env:NO_PROXY="localhost,127.0.0.1,::1,192.168.0.0/16"\n$env:NODE_USE_ENV_PROXY="1"\n\n# 验证外网出口地区\ncurl.exe -I https://generativelanguage.googleapis.com',
        },
      },
    ],
    references: [
      { title: 'Node.js 官方文档：NODE_USE_ENV_PROXY 与 fetch 代理支持', url: 'https://nodejs.org/api/cli.html' },
    ],
    faqs: [
      { q: '为什么 IDE 界面能对话，内置终端运行脚本却不走代理？', a: '如果未开启客户端全系统 TUN 虚拟网卡，命令行子进程必须依赖 Shell 会话中显式导出的 `HTTPS_PROXY` 变量。' },
    ],
  },
  {
    id: 'ART-221',
    slug: 'tls-alert-40-42-48-handshake-tree',
    title: '看懂 `TLS Alert 40 / 42 / 48`：从加密套件不匹配、证书不受信任到协议被阻断定位',
    summary: '用 RFC 8446 TLS 警报代码表拆解代理连接与命令行拉取中的握手失败原因，告别盲目重装或关闭证书校验。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-29',
    primaryKeyword: 'TLS Alert 40 42 48 报错',
    relatedBrandIds: ['huanqiuti', 'jilian'],
    sections: [
      {
        heading: '三大常见 TLS Alert 数值与底层成因对照',
        paragraphs: [
          '在客户端日志或 `curl -v` / `openssl s_client` 调试输出中出现 TLS Alert 代码时，可以直接对应握手停滞阶段定位根因：',
        ],
        bullets: [
          'Alert 40 (`handshake_failure`)：客户端与服务端找不到共同支持的密码套件或 TLS 版本（例如极旧客户端不兼容 TLS 1.3 或 uTLS 参数异常）。',
          'Alert 42 (`bad_certificate`) / 48 (`unknown_ca`)：证书链不被本地系统信任（常见于企业安全网关中间人代签、时钟偏差导致证书过期误判、或未安装根证书）。',
          '切忌在生产或长期配置中盲目开启 `skip-cert-verify: true` 掩盖 Alert 48，这会使链路丧失防中间人窃听保护。',
        ],
      },
    ],
    references: [
      { title: 'IETF RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3', url: 'https://datatracker.ietf.org/doc/html/rfc8446#section-6.2' },
    ],
    faqs: [
      { q: '为什么重装系统后所有节点全部报证书或时间校验错误？', a: 'Windows 与 Linux 双系统常导致硬件时钟（UTC vs LocalTime）相差 8 小时，超过协议容许时间窗（例如 90 秒）即触发握手失败。' },
    ],
  },
  {
    id: 'ART-225',
    slug: 'six-layer-troubleshooting-decision-tree',
    title: '全景图解「连不上六层排查决策树」：从本地网卡、DNS、订阅、内核到上游节点的 3 分钟定位',
    summary: '建立工程化六层排障标准 SOP，用最少命令在 3 分钟内精准分辨是本机干扰、DNS 污染、订阅过期还是节点维护。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-30',
    primaryKeyword: '机场连不上 六层排查树',
    relatedBrandIds: ['huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '自近及远六层黄金排查顺序',
        paragraphs: [
          '遇到无法联网时切忌第一时间删订阅或重装系统。按「L1 本地时间与物理网卡 → L2 端口占用与酒店认证门户 → L3 DNS 与浏览器安全 DNS 冲突 → L4 订阅下发状态 → L5 内核协议兼容 → L6 节点单点切换」逐层检查，可在三分钟内锁定问题层。',
        ],
        bullets: [
          'L1：确认系统时间同步且先关闭第二套冲突代理软件（或游戏加速器）。',
          'L2：用浏览器检查是否有 Captive Portal 认证弹窗，排查 7890/7897 端口占用。',
          'L3：关闭 Chrome/Edge “使用安全 DNS”，避免绕过客户端 Fake-IP 拦截。',
          'L4：查看订阅中节点是否只剩“套餐到期/官网地址”提示，必要时登录面板重置并更新订阅。',
          'L5–L6：切换至另一家异构备用机场（例如不限时包）交叉对比确认是否为上游区域性维护。',
        ],
      },
    ],
    references: [
      { title: '机场图报错代码树与排障专题页', url: 'https://jichangtu2027.top/troubleshoot/' },
    ],
    faqs: [
      { q: '手机流量（5G）能连上机场，家里宽带却全部节点超时说明什么？', a: '这直接证明机场账号、订阅与节点本身健康正常，故障精确落在你家里宽带路由器、旁路由 DNS 劫持或光猫防火墙设置上。' },
    ],
  },
];
