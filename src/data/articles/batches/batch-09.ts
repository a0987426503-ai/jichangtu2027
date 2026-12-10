import type { PillarArticle } from '../pillars-part1';

export const BATCH_09_ARTICLES: PillarArticle[] = [
  {
    id: 'ART-130',
    slug: 'tuic-v5-bbr-congestion-and-quic-stream',
    title: 'TUIC v5 原生 `native` vs `quic` 两种 UDP 转发模式差异与手游低延迟调优',
    summary: '深入讲解同样以 QUIC 为底座却主打“轻量化零暴力发包、专注低延迟原生转发”的 **TUIC v5** 协议：解析其 `native` 无重传 UDP 与 `quic` 可靠 UDP 流模式的底层取舍、BBR 拥塞算法选择及在手游语音/联机中的调优方法。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/hysteria2/',
    diagramId: 'DIAG-21',
    primaryKeyword: 'TUIC v5 native quic 模式',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '同样基于 QUIC，TUIC v5 与 Hysteria 2 的设计哲学分工',
        paragraphs: [
          '看到协议清单里写着 `QUIC`，很多人会习惯性把 TUIC v5 和 Hysteria 2 混为一谈。事实上，二者虽然同样享有 QUIC 带来的 `0-RTT/1-RTT` 极速恢复与移动切网不断流（CID 迁移）红利，发力方向却截然不同：Hysteria 2 主打自带强力 `Brutal` 固定速率发包对抗极其恶劣的公网跨境丢包与运营商限速；而 **TUIC v5** 定位是一套极度贴近标准互联网传输的轻量全能双工协议——它不内置任何暴力发包机制，而是老老实实运行标准的 **`BBR`**（或 Cubic）主流拥塞控制，以极低的控制开销发挥原汁原味的高效率多路复用与透明 UDP 中继。',
          'TUIC v5 在实际连接层面最为工程师称道的亮点，在于显式开放了客户端与服务器之间针对 **UDP 代理转发（`udp-relay-mode`）的两种根本性传输模型选择**：**`native`** 模式直接封装在 QUIC 不可靠数据报（QUIC Datagram / RFC 9221）中发出——发出去的包即使路途意外丢失**也绝不触发任何多余的重传阻塞等待**；而 **`quic`** 模式则把每个代理出去的 UDP 会话塞进一条独立的有序 QUIC 可靠流里（确保交付必达但若发生丢包会有流内确认重传延时）。',
        ],
        bullets: [
          '`udp-relay-mode: native`（手游 / WebRTC / Discord 实时语音首选！）：如果实时对战游戏里一帧 20ms 前的走位坐标包在半路丢掉了，等待重传 200ms 后再送到反而导致整个画面人物瞬间闪现卡死；`native` 不阻塞不重传的特性完美契合游戏“丢了就丢了，直接发最新一帧”的实时性！',
          '`udp-relay-mode: quic`（文件类/依赖可靠 UDP 的场景及屏蔽 Datagram 防火墙下备选）：在极少数对 `QUIC Datagram` 扩展帧兼容不完整的老旧网络中，`quic` 流模式提供与 TCP 同等级的 100% 包完整交付率，同时保持单流之间互不引发跨流队头阻塞。',
        ],
      },
      {
        heading: 'Mihomo & sing-box 配置 TUIC v5 标准字段与游戏调优参数（YAML）',
        paragraphs: [
          '注意 TUIC v5 彻底弃用了早已过时的老 v4 `token` 密码校验方式，统一改为标准 **`uuid` + `password`** 双因素认证组合，且默认推荐拥塞算法选 `bbr` 兼顾低延迟和吞吐。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中启用 TUIC v5 及 native 低延迟 UDP 转发标准写法（YAML）',
          code: `proxies:
  - name: "TUIC-v5-Gaming-LowLatency"
    type: tuic
    server: jp-tuic.example.invalid
    port: 443
    uuid: "00000000-0000-0000-0000-000000000000"
    password: "replace-with-tuic-password"
    # 选用 bbr 获得较低缓冲队列膨胀且对友邻流友好
    congestion-controller: bbr
    # native 使用 QUIC Datagram 转发，无重传等待（手游/实时语音最稳；兼容问题切 quic）
    udp-relay-mode: native
    # 是否启用 reduce-rtt (0-RTT 握手) 提升初次建连秒开体感
    reduce-rtt: true
    alpn:
      - h3
    skip-cert-verify: false`,
        },
      },
      {
        heading: 'TUIC v5 常见连不上或开启 `reduce-rtt` 报错排障指南',
        paragraphs: [
          '配好节点信息后一旦发现只通网页却打不开游戏，或日志直接跳出握手拒绝，通常围绕下面两处校准。',
        ],
        bullets: [
          '检查 `alpn` 是否严格对齐服务端：常见 TUIC v5 默认要求填写 `alpn: ["h3"]`（部分老示例错留空或写成 `http/1.1` 会导致协商阶段服务端直接拒绝握手）。',
          '排查系统时间误差与老版本 v4 混用：与所有现代 TLS 1.3 协议一致，客户端系统时间必须与标准 UTC 误差控制在 60 秒以内；同时绝不能拿着旧版只跑 TUIC v4 的核心连入新版 v5 节点。',
        ],
      },
    ],
    references: [
      { title: 'IETF RFC 9221: An Unreliable Datagram Extension to QUIC', url: 'https://www.rfc-editor.org/rfc/rfc9221' },
      { title: 'Mihomo TUIC v5 Proxy Protocol Configuration Docs', url: 'https://wiki.metacubex.one/config/proxies/tuic/' },
    ],
    internalLinks: [
      { label: 'Discord 语音频道卡在 RTC Connecting 的 UDP 放行解决', href: '/articles/discord-rtc-connecting-voice-udp/' },
      { label: 'Hysteria 2 QUIC 连接迁移与 0-RTT 重放安全说明', href: '/articles/hysteria2-quic-0rtt-replay-protection/' },
      { label: 'Hysteria 2 与 TUIC 现代 UDP 传输协议专栏', href: '/protocols/hysteria2/' },
    ],
    faqs: [
      { q: '为什么有时候开了 `udp-relay-mode: native` 去连某个测速站点或发大 HTTP/3 请求反而变慢？', a: '因为 QUIC Datagram 模式对单条超过链路 MTU 大小（约 1200–1350 字节）的大 UDP 包本身会拒绝分片发送或者直接静默丢弃！当内层承载的是超大 UDP 载荷而没配合好上层切片、或者本地宽带 MTU 经过多层 PPPoE+隧道缩小导致超限，改为 `quic` 流模式（由 QUIC 流层可靠切片重组）就能立马恢复稳定！' },
      { q: '在网络质量本身很好的专线（比如香港 IEPL）上，TUIC v5 比 VLESS/Trojan 有优势吗？', a: '在本身丢包率近乎为 0、RTT 才 20–40ms 的极优质专线上，传统 VLESS/Trojan 跑 TCP 已经足够快且完全不怕被国内运营商拦截 UDP 端口；TUIC v5 的亮点主要体现在移动设备来回切 Wi-Fi/5G 不掉线以及配合 `native` 模式玩强实时 UDP 语音/轻量游戏交互。' },
    ],
  },
  {
    id: 'ART-131',
    slug: 'shadowsocks-2022-blake3-replay-window',
    title: 'Shadowsocks-2022 为何能防重放攻击？Unix 时间戳窗口与 BLAKE3 密钥派生图解',
    summary: '很多老玩家仍抱着传统 `aes-256-gcm` 的老版 SS 不放，却不知道老版架构早在几年前就遭遇被动/主动重放探测风险。详解 **Shadowsocks-2022** 如何靠 30 秒时间戳滑动窗口、BLAKE3 极速密钥派生和全随机头字节长度彻底完成协议自救。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-23',
    primaryKeyword: 'Shadowsocks 2022 BLAKE3',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '传统 Shadowsocks (AEAD) 的三大历史遗留致命短板',
        paragraphs: [
          '虽然早在 2017 年经典 Shadowsocks 就已经用上了强安全的 `AES-GCM` / `ChaCha20-Poly1305` AEAD 加密，但老规范在协议设计上留下了三个长期被安全学者与主动嗅探系统紧盯的弱点：**第一，老 SS 服务端本身是彻底无状态的，一旦截获并重放合法客户端以前发过的完整 TCP 首包，服务器无法辨别这究竟是新请求还是攻击者的“录音回放”——往往因此根据服务端反应细节（如回返超时特征或主动报错速度）直接被探测识别**；**第二，老 SS 头部固定明文构造后的密文长度极其单一可预测**（首块必定严格由 `2 字节长度标签 + 16 字节 Tag + 几字节地址头` 构成，呈现明显统计学特征）；**第三，纯靠极慢且老旧的 `EVP_BytesToKey` MD5 衍生每条连接会话密钥**。',
          '**Shadowsocks-2022（SIP022 规范）** 是对整个 SS 生态的一次彻底外科手术级重构：它引入极度现代且速度极快的 **BLAKE3 密钥派生函数**（结合每次高熵随机 `Salt` 派生安全会话子密钥）；在每个连接加密载荷的头部强行嵌入了 **精确至秒的 8 字节 Unix 时间戳（`uint64`）与 0–900 字节可变长度随机填充（Padding）**，规定服务端只接纳时间差 **正负 30 秒以内** 且从未见过的盐值 (`Salt`) 包——所有超期录音重放一秒被丢进黑洞或无声断流！',
        ],
        bullets: [
          '重放窗口防护双保险：30 秒滑动时间戳 + 服务端全局布隆过滤器/LRU 缓存拦截近一分钟内重复出现过的 Salt 盐值，做到重放探测成功率彻底归零！',
          '高随机包长打破字节特征：强制加入最高 900 字节可变随机 Padding，彻底粉碎过去老版本“首包永远几十个固定字节”的长度指纹。',
        ],
      },
      {
        heading: 'Shadowsocks-2022 标准密码套件写法与正确 Base64 PSK 长度规范',
        paragraphs: [
          '注意，不同于老版 SS 随便输入一句 `"myPassword123"` 就能用，Shadowsocks-2022 出于安全底层要求，PSK 主密钥 **必须是由严格指定字节数的强随机数据经标准 Base64 编码而成**（`16 字节` 对应 `aes-128-gcm`，`32 字节` 对应 `aes-256-gcm` 及 `chacha20-ietf-poly1305`）！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中标准的 2022-blake3-aes-128-gcm / aes-256-gcm 客户端连接示例（YAML）',
          code: `proxies:
  - name: "SS2022-Node-Sample"
    type: ss
    server: hk-iepl.example.invalid
    port: 443
    # 2022 规范加密算法必须包含 2022-blake3- 前缀
    cipher: 2022-blake3-aes-128-gcm
    # 对应 128 位 (16字节) 密钥必须为严格 24 字符长度标准 Base64 (可使用 openssl rand -base64 16 生成！)
    password: "ReplaceWithBase64Of16Bytes=="
    udp: true`,
        },
      },
      {
        heading: '使用 SS-2022 最常遭遇的两大报错：时钟偏差 >30s 与密钥长度报错',
        paragraphs: [
          '如果你升级到了 SS-2022 节点却死活连不通，九成九不是节点挂了，而是踩中下面这两个严格合规守则。',
        ],
        bullets: [
          '系统时间漂移超过 30 秒直接全灭：相比于 TLS 通常容忍几分钟偏差，SS-2022 规范默认只宽容 **±30 秒** 的服务器-客户端时钟差！双系统装了 Windows+Linux 没校对 UTC 时间、或者软路由断开 NTP 校时电池没电，SS-2022 会一秒不留情全部拒连！',
          'Base64 密码随意瞎写报 Panic / Decode Error：生成密钥务必使用命令 `openssl rand -base64 16`（用于 `aes-128-gcm`）或 `openssl rand -base64 32`（用于 `aes-256-gcm` / `chacha20-poly1305`），绝不可手敲随便 16 个英文字母。',
        ],
      },
    ],
    references: [
      { title: 'SIP022: Shadowsocks 2022 Edition Protocol Specification', url: 'https://github.com/Shadowsocks-NET/shadowsocks-specs/blob/main/2022-1-shadowsocks-2022-edition.md' },
      { title: 'sing-box Shadowsocks 2022 Outbound Documentation', url: 'https://sing-box.sagernet.org/configuration/outbound/shadowsocks/' },
    ],
    internalLinks: [
      { label: '看懂 SS-2022 多用户带冒号格式的密钥 (EIH 扩展头)', href: '/articles/shadowsocks-2022-multiuser-eih-format/' },
      { label: '双系统时间差导致 TLS/SS-2022 节点全红超时修复', href: '/articles/system-clock-skew-90s-tls-vmess-fix/' },
      { label: '协议与加密套件深度专题目录', href: '/protocols/clash-mihomo/' },
    ],
    faqs: [
      { q: '为什么很多专网 IEPL 机场仍然给内部后端转发或小客户端跑 `2022-blake3-aes-128-gcm` 而不是更“高数字”的 `aes-256-gcm`？', a: '在现代对称密码学安全界看来，128 位的密钥安全边际本身在未来数十年人类与常规计算面前已经处于绝对不可暴力穷举的安全状态（且 SS-2022 默认用强有力的 BLAKE3 派生独一无二的连接子秘钥）；而选用 128 位只需 10 轮加密而非 256 位的 14 轮加密，加解密 CPU 计算直接快出近 30%–40%！因此高速专网与低功耗 ARM 网关上 `2022-blake3-aes-128-gcm` 是性价比最高的工业首选！' },
      { q: '老版本的不带 `2022-blake3-` 前缀的 Clash / v2rayNG 客户端，如果把算法写成普通的 `aes-128-gcm` 连得上 SS-2022 节点吗？', a: '绝对连不上！Shadowsocks-2022 的加解密头结构（包括时间戳与 Salt 处理、固定前缀验证和 BLAKE3 算法）和传统老版本彻底互不兼容；必须要求客户端核心（如 Mihomo 或 sing-box/v2rayN 现代版）原生支持 `2022-blake3-*` 算法套件。' },
    ],
  },
  {
    id: 'ART-132',
    slug: 'shadowsocks-2022-multiuser-eih-format',
    title: '看懂 SS-2022 多用户密钥格式（`psk1:psk2` EIH 扩展身份头）与客户端支持现状',
    summary: '很多初次拿到商用多用户面板下发的 Shadowsocks-2022 订阅配置的用户看着密码栏里用冒号 `:` 拼接的两段冗长 Base64 密匙发懵，彻底解释 SIP022 规范的 **EIH (Extensible Identity Headers)** 多用户身份认证机制与旧版客户端报格式错原因。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-23',
    primaryKeyword: 'SS-2022 多用户 psk 格式',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '传统 SS 痛点：为什么一台服务器要给 1000 个机场用户开 1000 个不同端口',
        paragraphs: [
          '如果你以前用过传统单密钥 Shadowsocks 的机场面板就一定注意过：**同一个国家节点的同一个 IP 地址上，每一个付费用户拿到的配置端口号都不一样（例如张三用 `23401` 端口，李四用 `23402` 端口）**！原因很无奈：老 SS 协议自身帧结构里**完全不包含“我是哪个用户”的 ID 字段**！服务器要想准确统计每个购买者消耗了多少流量并在他余额用完时精准封停他而不断别人网，只能极其笨拙地靠“一人一个独立端口号 + 一人一个密码”硬开上千个监听套接字！在公网上同时暴露成千上万个稀奇古怪高端口既浪费系统资源又极容易沦为港口特征扫描靶子。',
          '为让成千上万用户能像标准 VLESS/Trojan 一样**共享同一个稳妥公用端口（如全局只开单一 `443` 端口）**并保留精确计量能力，Shadowsocks-2022 专门推出拓展协议 **SIP022 EIH (Extensible Identity Headers，可扩展身份验证头)**：你的客户端密码字段变成了由冒号拼接成的格式 **`<服务器主密钥 server_psk>:<你的个人专属用户密钥 user_psk>`**！连接建立瞬间，客户端先用服务器共享公开给用户的 `server_psk` 加密一层极小且无法被外人区分的 `16 字节 BLAKE3(user_psk)` 身份密文头发送过去；服务器收包用 `server_psk` 一解立刻识破你是几号付费用户，随即无缝切回使用只有你跟服务器知道的私有 `user_psk` 加解密整场后续对话！',
        ],
        bullets: [
          '机场规模化部署福音：节点单靠 1 个 `443` 或少许常用端口即可承载数万名并发用户各自单独限流与扣费，大幅压低多端口暴露特征。',
          '前向保密强化：就算同服务器某个倒霉用户不小心把自己的个人 `user_psk` 泄露了，其余人只要换个账号完全不受干扰——而且外人单凭公开嗅探包无法解密出别的用户通讯。',
        ],
      },
      {
        heading: '验证含冒号 `:` 多段 PSK 密钥在现代客户端的正确写法',
        paragraphs: [
          '无论是手写 YAML 还是核查转换脚本输出，拿到 `psk1:psk2` 结构时**切勿擅自只截取前半段或删掉冒号**！必须把整串带着冒号的两个 Base64（甚至多层中继可能存在 `psk_server:psk_relay:psk_user` 的多级写法）原封不动填进 `password` 字段（且确认加密套件支持 EIH，主要为 `2022-blake3-aes-128-gcm` 与 `2022-blake3-aes-256-gcm`）。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box 中合法兼容 EIH 冒号串联密钥的 SS-2022 Outbound 配置示例（JSON）',
          code: `{
  "type": "shadowsocks",
  "tag": "ss2022-multiuser-eih",
  "server": "sg-edge.example.invalid",
  "server_port": 443,
  "method": "2022-blake3-aes-256-gcm",
  "password": "ServerMasterPSKBase6432BytesValueHere==:UserPersonalPSKBase6432BytesVal=="
}`,
        },
      },
      {
        heading: '遇 `invalid key length` 或转换脚本劈裂冒号的排雷提示',
        paragraphs: [
          '在日常迁移和脚本处理 SS-2022 节点时，最易莫名翻车的坑恰恰出在“老代码没料到密码里面会有冒号”。',
        ],
        bullets: [
          '警惕简陋的 URI 链接分割 Bug：老旧订阅转换脚本或自己用 Python `split(":")` 解析 `ss://` 节点链接时，常误把 `server_psk:user_psk` 从冒号处暴力劈开截掉后半段，直接造成报错无效密码！务必保证客户端与自托管 Subconverter 升级至完整适配 SIP022 EIH 的最新版。',
          '算法限制注意：根据现行主流实现的规范，**多用户 EIH (`psk1:psk2`) 标准要求配合 `2022-blake3-aes-128-gcm` 或 `2022-blake3-aes-256-gcm` 使用**，早期部分客户端并不支持对 `chacha20-poly1305` 启用 EIH 冒号多段认证（或者须查核客户端对应 release notes），部署或选算法前先核对版本文档。',
        ],
      },
    ],
    references: [
      { title: 'Shadowsocks-2022 EIH (Extensible Identity Headers) Spec', url: 'https://github.com/Shadowsocks-NET/shadowsocks-specs/blob/main/2022-2-shadowsocks-2022-extensible-identity-headers.md' },
      { title: 'sing-box Shadowsocks 2022 EIH Field Format', url: 'https://sing-box.sagernet.org/configuration/outbound/shadowsocks/' },
    ],
    internalLinks: [
      { label: 'SS-2022 防重放攻击核心机制与时间戳限制详解', href: '/articles/shadowsocks-2022-blake3-replay-window/' },
      { label: '本地安全部署新版 Subconverter + Sub-Store 离线转换教程', href: '/articles/subconverter-local-docker-safe-template/' },
      { label: '主流协议与密码套件深度解析合集', href: '/protocols/clash-mihomo/' },
    ],
    faqs: [
      { q: '拿到一串 `2022-blake3-aes-128-gcm` 的多用户密钥，为什么两段 Base64 密钥中间必须刚好是 24 个字符（比如各 16 字节）而不能混用 16 字节和 32 字节？', a: '在规范要求下，EIH 身份头拼接的每一段子 PSK 长度必须严格对齐选定的加密器所要求的合法字节长度：如果是 `aes-128-gcm`，冒号左右两段都需要各自是 16 字节（标准 Base64 编码后 24 个字符）；如果是 `aes-256-gcm`，冒号左右两段都需要各自是 32 字节（44 个字符）！长度一旦配不齐，客户端和服务端启动时就会立即校验拦截报错。' },
      { q: '为什么我在 iOS 手机上用十年前装的老版本 SS 工具扫含冒号密钥的二维码直接崩溃或无法连接？', a: '旧工具不光认不得 `2022-blake3-*` 算法名字，也不知道冒号格式是用于做用户身份分片解包！必须使用如最新版 Shadowrocket、Stash、Karing 或 Mihomo 系客户端才能正确处理多用户 SS-2022。' },
    ],
  },
  {
    id: 'ART-133',
    slug: 'trojan-fallback-mechanism-and-iepl',
    title: 'Trojan 协议 `fallback` 分流原理解析：为什么正常访问 443 端口与普通 Nginx 无异',
    summary: '深入讲解经典高稳定协议 **Trojan**（如核心 #7 极连云、#12 灵动云、#15 浪网所提供支持）在网络工程上为何历久弥新：拆解其“先验证真实合法 TLS 握手 -> 检验首包 SHA-224 密钥 -> 不匹配秒踢回本机 Nginx 正常网站”的无破绽 `fallback` 机理。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-23',
    primaryKeyword: 'Trojan fallback 原理',
    relatedBrandIds: ['jilian', 'lingdongyun', 'langwang'],
    sections: [
      {
        heading: '把代理协议藏在标准 HTTPS 背后：不发明加密，直接站到真 TLS 的肩膀上',
        paragraphs: [
          '在早期代理协议还在绞尽脑汁用自己拼接的混淆字符串去骗过流量分析器时，**Trojan 协议**提出了完全颠覆思维的极简设计哲学：**“伪装成 HTTPS 本身没有用，干脆就直接做一个真真正正、拥有正规机构颁发合法域名证书的 HTTPS 服务器！”**',
          '当一台部署了 Trojan 服务端（或 Xray/sing-box 的 Trojan 入站监听）在 `443` 端口迎接连接时，前几步与世界上一亿台正经 Nginx / Caddy Web 站点一模一样——完整走标准的加密 TLS 握手协商。握手结束、密文通道打开后，服务端才去瞄一眼客户端吐过来的第一份加密请求头前 56 个字节：如果是合法自己人，那里面必定装着事先算好的密码 `SHA-224` 十六进制哈希指纹加回车换行，服务端即刻把后续全部数据当作代理转发处理；**反之，倘若任何一个未知浏览者、浏览器或者主动刺探机拿不出正确加密前导密码，直接发来了普通浏览器常用的 `GET / HTTP/1.1`——Trojan 服务端当场原地将整条连接毫无保留地原样透明 `Fallback` 回落转交给运行在自己背后的真实 Nginx 80 端口网站去处理并返回标准 HTML 首页！**',
        ],
        bullets: [
          '无懈可击的主动探测防御：任何人拿任意浏览器访问域名 443 端口，看到的是百分之百真实运行着的合法网页、真实响应头与有效 CA 证书，绝非伪造拼凑页面。',
          '核心 20 家专线结合优势：在核心 #7 极连云（IPLC/IEPL+Trojan）、#12 灵动云与 #15 浪网中，本就已经过物理低丢包专线的 Trojan 不仅兼容几乎一切新老设备（含部分仅支持老插件的老软路由），而且加密直接复用极其高效的标准 TLS/AEAD 硬件加速，零冗余包头损耗！',
        ],
      },
      {
        heading: 'Trojan 客户端连接安全校验配置规范（严禁关闭证书校验）',
        paragraphs: [
          '正因 Trojan 的全部安全信任底座直接建立在那套标准 TLS 加密外壳之上，客户端在连接 Trojan 节点时必须极其严肃地核实对端证书有效性，以下标准写法可同时保护隐私防劫持。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中安全连接 Trojan 节点的标准参数规范（YAML）',
          code: `proxies:
  - name: "Trojan-Standard-Sample"
    type: trojan
    server: hk-trojan.example.invalid
    port: 443
    password: "replace-with-user-password"
    # sni 须与服务端正规 TLS 证书持有域名严格相符
    sni: hk-trojan.example.invalid
    # 安全红线：正经节点请始终置为 false 校验合法证书链，防中间人降级偷听！
    skip-cert-verify: false
    udp: true
    client-fingerprint: chrome`,
        },
      },
      {
        heading: '为何有时遇到浏览器访问也正常，却偶尔发生特定 TLS 握手冲突',
        paragraphs: [
          '日常连接使用 Trojan 的体验极顺滑，但如果遇到极个别报错多半检查这两项设置即可。',
        ],
        bullets: [
          '避免把 `sni` 留成纯裸 IP 却强开严格校验：一般合法证书只签发在具体域名上，若面板下发的是直连入口 IP 映射到海外域名落地（专线中转典型机制：`server` 是国内 BGP 入口机 IP，`sni` 是远端证书域名），切记不可错删 `sni:` 字段，否则校验时证书域名对不上直接握手失败！',
          '解决嵌套 TLS 特征考量：尽管纯公网裸跑传统 Trojan 可能微存前面提到的“TLS 套 TLS 首包长度特点”，但在专网物理入口内（如 IEPL/IPLC 专线内网穿透），或者将其配置在内建现代随机填充流控支持的新一代环境中，表现依然稳稳当当。',
        ],
      },
    ],
    references: [
      { title: 'Trojan Protocol Official Design & Overview Specification', url: 'https://trojan-gfw.github.io/trojan/protocol' },
      { title: 'Mihomo Trojan Outbound Configuration Documentation', url: 'https://wiki.metacubex.one/config/proxies/trojan/' },
    ],
    internalLinks: [
      { label: '核心 #7 极连云（¥9.9/Trojan）低门槛适用场景全拆解', href: '/articles/jilian-9-9-trojan-entry-scenarios/' },
      { label: '为什么绝对不要盲目开启 skip-cert-verify: true', href: '/articles/tls-mitm-self-signed-cert-red-flags/' },
      { label: '灵动云 (#12) 与浪网 (#15) 双协议架构档案查阅', href: '/atlas/lingdongyun/' },
    ],
    faqs: [
      { q: '看机场订阅里某些 Trojan 节点上同时写着 `server: 112.x.x.x`（国内 IP）却在下面写着 `sni: hk01.xxxx.com` 甚至开启着 `skip-cert-verify: true`，安全吗？', a: '这里面包含两种完全不同的情况！第一，“国内入口中转 IP (`server`) + 远端真正持有合法 TLS 证书域名 (`sni`)”是标准正规的 **专线中转路由转发结构**（把数据包原封不动透传到海外落地验证 `hk01` 真实证书，此时 **`skip-cert-verify: false` 照常完美通过并绝对安全**！）；反之，如果机场主懒得给大量动态中转机申领对应匹配合法域名证书而只配了自签假证书并强塞 `skip-cert-verify: true`，理论上存在中间网络截获篡改假证书降级监听的风险——日常敏感账号交互尽量优选证书配置合规严谨的线路，或依赖端内访问本站全站 HTTPS 自身的双重安全验证。' },
      { q: '为什么我手头十年前的老路由器固件和极老安卓 App 死活导不进 VLESS，但是一换成极连云的 Trojan 立刻秒连？', a: '因为 Trojan 协议从 2018–2019 年起就已经基本定型标准化、几乎不依赖后续复杂扩展结构，全球一切主流与历史遗留客户端库早就内建支持成熟稳定；而 VLESS 特别是 Reality / Vision / XHTTP 仍在高速演变迭代，老工具无法解码自然连不上。' },
    ],
  },
  {
    id: 'ART-134',
    slug: 'naiveproxy-chrome-network-stack-cost',
    title: 'NaiveProxy 基于 Chromium 网络栈的极高抗识别力与它在高并发客户端上的资源代价',
    summary: '深入客观评估以“近乎完美模拟正牌 Google Chrome 浏览器底层 TLS/HTTP2/QUIC 网络栈指纹”闻名遐迩的 **NaiveProxy**：它到底是怎么消灭全部指纹特征的，又为何未成商业大机场主力选择（资源占用与双端部署代价剖析）？',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/vless-reality/',
    diagramId: 'DIAG-19',
    primaryKeyword: 'NaiveProxy 原理 优缺点',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '把真品 Chrome 搬进客户端里：连字节级拥塞与 HTTP/2 设置帧都不留一丝破绽',
        paragraphs: [
          '其他所有代理协议在做防探测伪装时，大抵是在 Go / Rust / C++ 编写的独立网络库之上，借助诸如 `uTLS` 模仿一下真浏览器开场那一帧 `ClientHello` 的顺序排列，然后后续的数据包切分规律、HTTP/2 `SETTINGS` / `WINDOW_UPDATE` 窗口增量节奏以及 TCP BBR / QUIC 发包特征，依然或多或少带着 Go 原生标准库自己的编程“口音”。',
          '**NaiveProxy** 则选择了最硬核也最彻底的解法：**直接原封不动直接裁剪剥离出真正的 Google Chrome 浏览器的 C++ 网络核心栈（Chromium Network Stack `net/`）来收发所有外部代理连接！** 同时在服务器端挂接在高度成熟的 Caddy `forwardproxy` 插件（利用正经支持 HTTP/2 或 HTTP/3 `CONNECT` 标准的标准 Web 服务器接收请求，并对无效访客如常响应完整无破绽静态网站，还用极精细定长 Padding 控制防死流量分析）。当公网分析器检测一条 NaiveProxy 连接时，无论是 TLS 指纹（JA3/JA4）、ALPN、HTTP/2 帧头排序还是底层包重传心跳节奏，它呈现出来的**在物理数学层面真就是一台原厂谷歌浏览器正在浏览普通 HTTPS 网页**！',
        ],
        bullets: [
          '抗极端深度识别王牌：面对把 uTLS 单帧模仿也能靠后端 HTTP/2 行为序列打穿的最严苛主动识别环境，NaiveProxy 在技术纯净度上仍处顶尖阵营。',
          '为什么商用专线机场极少普及它：一方面客户端二进制极其庞大（内嵌 Chromium `net` 编译链本身动辄 15–30MB 起步，远超全套 `sing-box`）；另一方面每开启一个单独会话甚至在嵌入式小内存中远比纯粹 Go 核心耗资源得多，且在依赖物理专线护航的机场场景下根本无需这种沉重装甲！',
        ],
      },
      {
        heading: '在支持 Naive 生态的内核或独立二进制挂载中的标准配置方式',
        paragraphs: [
          '对于普通桌面端如 `v2rayN`、`Nekoray`、`sing-box`（早期带 `with_naive` 编译标签分支或配合外部独立执行体）以及 Clash 生态通过外部插件/直连桥接，NaiveProxy 需要完整对接带 HTTPS 正规域名的认证端口（注意不支持仅靠假自签随意乱配）。',
        ],
        codeBlock: {
          lang: 'json',
          title: '标准 NaiveProxy 客户端独立运行配置文件示例 (naive-config.json)',
          code: `{
  "listen": "socks://127.0.0.1:1080",
  "proxy": "https://user:ReplaceStrongPassword@edge.example.invalid:443",
  "padding": true
}`,
        },
      },
      {
        heading: '高并发开发下的真实内存与连接数限制考量',
        paragraphs: [
          '如果你打算用自建 NaiveProxy 跑大型团队编译构建或者高并发自动化脚本，务必留意下面的物理代价边界。',
        ],
        bullets: [
          '嵌入式低端路由器劝退：千万别试图在只有 `128MB` 或 `256MB` 内存的老路由器刷进完整的 Chromium Naive 二进制去跑全屋并发，拉取十个大连接内存峰值直接爆掉！它在 PC、Mac、强手机或 x86 工控机上跑得非常滋润，但在百元硬路由面前极其笨重。',
          '内核自带支持情况核查：**新版标准 `sing-box` 官方二进制默认精简构筑一般并不把整个庞大的 C++ Chromium 栈硬塞进单个 Go 文件中（仅部分特定版本或通过内置原生外挂调用开启）**，日常最稳做法还是直接使用官方发布的轻量单核心客户端或配合独立 `naive` 作为本地前端/上游出口使用。',
        ],
      },
    ],
    references: [
      { title: 'NaiveProxy Official GitHub Repository & Architecture Notes', url: 'https://github.com/klzgrad/naiveproxy' },
      { title: 'Caddy forwardproxy Plugin NaiveProxy Fork Reference', url: 'https://github.com/klzgrad/forwardproxy' },
    ],
    internalLinks: [
      { label: '深度对照：JA3 与 JA4 TLS 指纹究竟能检测出什么及 uTLS 边界', href: '/articles/ja3-ja4-tls-fingerprint-detection-lab/' },
      { label: '自建场景的另一轻量选择：VLESS + Reality + XHTTP', href: '/articles/vless-xhttp-splithttp-architecture/' },
      { label: '核心 20 家机场 IEPL/IPLC 为什么不用自己折腾重型伪装', href: '/articles/iplc-vs-iepl-price-premium-breakdown/' },
    ],
    faqs: [
      { q: '如果我用的路由器跑 Mihomo 或 sing-box，想体验 NaiveProxy，能直接写进一条配置就跑吗？', a: '通常不行或者限制极大！因为 Go 语言本身极其轻巧纯净，而 NaiveProxy 为了原原本本搬进谷歌真实 C++ 网络栈必须依赖庞大而复杂的 C++/BoringSSL 静态交叉编译链。绝大多数原生跨平台客户端（如桌面版 `v2rayN` / `Nekobox`）都是把原版 `naive.exe` 当作一个**外部独立辅助核心（Core Plugin）**按需拉起来运行本地 1080 口再转发流量的！' },
      { q: 'NaiveProxy 开启 `quic://` 模式和常规 `https://` 模式怎么选？', a: '配置 `"proxy": "quic://..."` 即调用真实 Chrome HTTP/3 QUIC 协议栈通信，速度极敏捷且切网平滑，但在运营商晚高峰狠掐 UDP QoS 的省份可能遭遇阻断限速；保持最稳妥默认的 `"proxy": "https://..."`（走标准 HTTP/2 跑 443 端口 TCP）则是抗跨省封堵和兼顾绝大多数办公网环境最毫无死角的万能稳态选择。' },
    ],
  },
  {
    id: 'ART-135',
    slug: 'mieru-and-juicity-niche-protocols',
    title: '2027 小众补充协议盘点：Mieru（TCP/UDP 流混淆）与 Juicity 在特定受限网的表现',
    summary: '在 VLESS、Trojan、Hysteria 2 霸榜主流的 2027 年，带你认识两款在特定严苛防火墙、校园内网与高混淆需求小众圈层依然活跃的技术探索工具——**Mieru** 与 **Juicity**，理性厘清它们的机制特点、适配客户端及局限性。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C4',
    hubPath: '/protocols/hysteria2/',
    diagramId: 'DIAG-21',
    primaryKeyword: 'Mieru Juicity 协议',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '主流大协议之外的冷门“特种部队”：它们各自针对什么窄场景',
        paragraphs: [
          '当绝大多数商用专线节点稳稳锚定于成熟的 VLESS/Trojan，而自建公网直连阵营拥抱 Reality 与 Hysteria 2 时，开源协议工具箱里仍然诞生并演进着少量聚焦冷僻痛点的新面孔。其中最具代表性、也已被主流核心如 **Mihomo** 陆续集成入原生兼容阵列的两员干将正是 **Mieru** 与 **Juicity**。',
          '**Mieru** 走的是完全不沾任何外部 TLS 证书的“纯粹随机高熵流混淆与自定义重传协议”路线：不仅支持原生 TCP，更允许在自定义加密 UDP 会话之上自己做一套带状态确认与可控多路复用窗口的数据传输，彻底脱敏于任何常规 TLS SNI / HTTP 指纹（适合连一切标准 HTTPS 握手机制均遭白名单干预或没有可用域名的极简环境）。而 **Juicity** 则类似是面向轻量化、严格遵循规范 X25519 / TLS 1.3 与可编程拥塞算法的 QUIC 现代化纯替代衍生（继承了不少早期 TUIC 简洁架构理念并注重稳定精简）。',
        ],
        bullets: [
          'Mieru 最大亮点：免申请任何域名 SSL 证书，同时原生支持通过自定义多端口范围分散传输与 TCP/UDP 双可选承载模式。',
          'Juicity 定位清晰：纯粹基于 QUIC 的高速隧道实验与备用路线（支持 `congestion_control: bbr`），相比 Hysteria 2 偏爱低调的标准拥塞节奏而不强制强推高速发包。',
        ],
      },
      {
        heading: 'Mihomo 中接入 Mieru 现代协议参数的规范参考（YAML）',
        paragraphs: [
          '随着 Mihomo v1.19+ 生态极其慷慨地把 `mieru` 直接作为标准出站类型吸纳进单一二进制内核，你甚至不再需要像过去那样额外挂接笨重外部客户端插件即可一站测试运行！注意配置务必清晰核对账号和密码（及匹配的复用程度）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo (v1.19+) 原生支持 Mieru 协议接入配置示范（YAML）',
          code: `proxies:
  - name: "Mieru-TCP-Sample"
    type: mieru
    server: node.example.invalid
    port-range: "20000-20010"
    transport: TCP
    username: "user01"
    password: "replace-with-strong-password"
    multiplexing: MULTIPLEXING_LOW
    udp: true`,
        },
      },
      {
        heading: '客观看待小众补充协议的运维成本与生态边界',
        paragraphs: [
          '对于 99% 求稳的日常工作和娱乐用户而言，追逐过分偏门的实验协议未必划算，入坑前应看明白以下三点边界。',
        ],
        bullets: [
          '全端支持残缺限制：不像 VLESS 与 Trojan 可以在 iPhone（Shadowrocket/Loon/Stash）、Mac、Windows、Android 以及百元路由器插件之间无缝通行，**Mieru 与 Juicity 在诸如老牌 iOS 客户端及各类嵌入式 OpenWrt 界面中覆盖支持度非常有限**，往往只能充当特定电脑极客环境的补充备胎。',
          '非标准纯混淆协议（无 TLS 外壳）在企业防火墙风险：国内高校深信服等企业审计防火墙针对纯无特征、全随机乱码端口流（即使伪装随机载荷）可能直接因为“既非正规 HTTP 又非有效标准 TLS 握手”而按“未知高熵协议”实施白名单外丢弃策略！因此受限办公区反而更应该选用走合法标准 443 HTTPS 外衣的 Trojan/VLESS/Reality 或正规专线！',
        ],
      },
    ],
    references: [
      { title: 'Mieru Official GitHub Repository & Protocol Design', url: 'https://github.com/enfein/mieru' },
      { title: 'Mihomo Mieru Proxy Protocol Reference Docs', url: 'https://wiki.metacubex.one/config/proxies/mieru/' },
    ],
    internalLinks: [
      { label: '深度对比 TUIC v5 原生模式与基于 QUIC 的其他方案', href: '/articles/tuic-v5-bbr-congestion-and-quic-stream/' },
      { label: 'AnyTLS 协议：如何在不造冷门混淆轮子的情况下消除特征', href: '/articles/anytls-protocol-padding-and-session-reuse/' },
      { label: '核心 20 家机场为什么绝大多数统一采用 VLESS 与 Trojan', href: '/articles/zero-trust-client-compatibility-check/' },
    ],
    faqs: [
      { q: '为什么 Mieru 的配置里出现 `port-range: "20000-20010"` 而不是单一 `port`？', a: 'Mieru 原生内置了类似多端口分流散布机制（即使不使用复杂的防火墙重映射），客户端可以依照服务端开出来的一组小范围连续端口自动轮换建立并维持通信以分散单端口特征压力——但同样要注意云厂商安全组防火墙及对端端口确实监听且放行了对应这一组端口范围！' },
      { q: '如果在主力商业机场之间选，我需要专门寻找提供 Mieru 或 Juicity 的小众机场吗？', a: '完全不必！商用专线机场核心壁垒在物理跨境专线质量（如 #1 环球梯 IEPL 与 #11 闪跃 IPLC）以及三线 BGP 入口连通率，而 VLESS 与 Trojan 是经受过上亿终端验证、跨全平台全硬件无死角兼容的高效承载协议。小众协议仅推荐给喜爱研究探索、自行搭建折腾备用 VPS 的极客学者做实验储备。' },
    ],
  },
  {
    id: 'ART-136',
    slug: 'ja3-ja4-tls-fingerprint-detection-lab',
    title: '什么是 JA3 与 JA4 TLS 指纹？用抓包对比 curl、Go 原生栈与 uTLS Chrome 差异',
    summary: '深入网络风控与对抗最前线！用可视化视角和实测抓包机制彻底讲清 Cloudflare 盾牌、大型站点 WAF 及协议审计到底怎样凭第一个未加密的 `ClientHello` 计算出你的 **JA3 / JA4 指纹**，以及为什么客户端设上 `client-fingerprint: chrome` (uTLS) 依然存在认知边界。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C4',
    hubPath: '/protocols/vless-reality/',
    diagramId: 'DIAG-33',
    primaryKeyword: 'JA3 JA4 TLS 指纹 区别',
    relatedBrandIds: ['shanyue', 'huanqiuti'],
    sections: [
      {
        heading: '加密不等于隐身：握手开场白 `ClientHello` 全程明文裸奔暴露你的软件真实身份',
        paragraphs: [
          '哪怕你正在发起最安全的 HTTPS TLS 1.3 请求，在双方真正协商出对称密钥之前，客户端发出的第一声问候报文 **`ClientHello`** 几乎是完全以明文二进制排列发上网络的！里面完整罗列了你这支程序所支持的 **TLS 版本、加密套件顺序表（Cipher Suites）、扩展列表（Extensions）、椭圆曲线列表（Supported Groups）以及签名算法偏好**。',
          '由于不同编程语言网络库编译时的默认顺序各具性格（Go 语言标准 `crypto/tls` 写死一套、Python urllib3 另一套、`curl` OpenSSL 又是一套、正版 Google Chrome 则是带有随机 `GREASE` 扰乱码的另一套），早期安全研究员提出 **JA3** 算法：**将这一串明文顺序拼成逗号字符串后直接求 MD5 哈希（如 `cd08e31494f9531f560d64c695473da9`）**。只要后台拉黑某自动化 Go 脚本的 JA3 MD5 值，那段程序哪怕换一万个机场 IP 照样被秒杀拦截！紧接着当现代 Chrome 故意每隔一版就把扩展列表顺序（Extension Permutation）随机打乱令 MD5 失效后，业界正式推出了极具鲁棒性的现代接班人——**JA4+**！',
        ],
        bullets: [
          'JA3 致命脆弱性：只要 Chrome 自动把第 4 个和第 7 个 TLS 扩展互换下位置，MD5 雪崩效应瞬间吐出截然不同的两串盲人乱码。',
          'JA4 分段可读与抗乱序魔法（如上图 `DIAG-33` 所示）：形如 `t13d1516h2_8daaf6152771_e5627efa2ab1`，它把协议头语义 (`t13` = TLS 1.3 Over TCP、`d` = 携带 SNI、套件数量 `15`、扩展数量 `16`、ALPN `h2`) 与 **经过字典排序脱敏 GREASE 之后的扩展摘要哈希**拼在一起！哪怕 Chrome 随机洗牌打乱扩展顺序，计算出的 JA4 核心字段依然稳定匹配出“这是一份真 Chromium 指纹 vs 这是原生 Go 机器脚本指纹”！',
        ],
      },
      {
        heading: '使用 `curl` / 本地检测接口核验当前指纹与 Mihomo `client-fingerprint` 配置',
        paragraphs: [
          '想知道你自己电脑跑的代理核心连向外部服务器时别人眼中看到的是什么指纹，或者在连接核心机场 VLESS/Trojan/Reality 节点时该如何正确设置 `uTLS` 仿真参数，可参照下面规范配置和自检手段。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '在 Mihomo / sing-box 客户端出站严格启用 uTLS Chrome 指纹仿真（YAML）',
          code: `proxies:
  - name: "Node-With-uTLS"
    type: vless
    server: edge.example.invalid
    port: 443
    uuid: "00000000-0000-0000-0000-000000000000"
    tls: true
    servername: edge.example.invalid
    # 调用 uTLS 将原生 Go crypto/tls 刚性的握手特征替换为现代 Google Chrome 客户端特征！
    # 可选常用高仿真取值: chrome / firefox / safari / randomized
    client-fingerprint: chrome`,
        },
      },
      {
        heading: '弄清一个巨型误解：`uTLS` 救不了网页浏览器本身的脚本风控！',
        paragraphs: [
          '读者经常混为一谈的盲区必须在此划清界限，免得配好 `client-fingerprint: chrome` 后发现 ChatGPT 依然弹人机盾还不知为什么。',
        ],
        bullets: [
          '**`uTLS` (`client-fingerprint`) 管的是「代理软件连接到机场服务器」这一段外层握手**！当你用自己桌面真的 Chrome 打开 ChatGPT 经过机场隧道去访问 OpenAI 时，OpenAI 收到的是**你本机真 Chrome 穿过内层隧道透传过去的那份原汁原味真浏览器 JA4 指纹**，跟机场节点外层用的什么 `uTLS` 毫无关系！',
          '真正用得着 `uTLS` 两个场景：一是你的客户端去连机场本身（包括 Reality 节点硬性要求配 `chrome` 等合理 `uTLS` 让节点入口和外部真浏览器长相无二避免协议识别）；二是用命令行 Python/Go 爬虫不想直接穿 Go 原生低仿指纹去撞 Cloudflare（那时候则是在爬虫程序本身里面套如 `curl_cffi` 或独立带伪装栈，而不是靠改外层机场配置文件里的 `client-fingerprint`！）。',
        ],
      },
    ],
    references: [
      { title: 'FoxIO Official JA4+ Network Fingerprinting Specification', url: 'https://github.com/FoxIO-LLC/ja4' },
      { title: 'uTLS Library: Fork of Go crypto/tls for ClientHello Mimicry', url: 'https://github.com/refraction-networking/utls' },
    ],
    internalLinks: [
      { label: '比单仿握手指纹更彻彻底底：NaiveProxy 真 Chrome 网络栈分析', href: '/articles/naiveproxy-chrome-network-stack-cost/' },
      { label: '为什么浏览器开着代理还是过不了 Cloudflare 盾：1020/429 排障', href: '/articles/chatgpt-1020-429-cloudflare-loop/' },
      { label: 'VLESS + Reality 协议工作原理与 Wireshark 实操追踪', href: '/articles/vless-reality-handshake-wireshark-trace/' },
    ],
    faqs: [
      { q: '为什么很多教程说把 `client-fingerprint` 设为 `randomized` 会比写死 `chrome` 更安全？', a: '恰恰相反！在某些情况下瞎设 `randomized` 反而不如稳稳写 `chrome`！因为随机拼凑出来的扩展组合在现实世界上没有任何一种真实浏览器会长成那样（属于“世界上不存在的怪胎指纹”），这反而极其容易引起高精度风控规则警觉；而 `chrome` 严格模拟市场占比高达六成以上的主流真实浏览器特征，才叫真正的“大隐隐于市”！只有在遇到极其特殊的场景测试时才会考虑 `firefox` 或 `safari`。' },
      { q: '为什么我在 Wireshark 里用自己代理客户端连接开启 `uTLS chrome` 的节点，明明用了 Chrome 仿真怎么服务器侧还是觉得握手有点慢？', a: '请排查是不是开着 `tls_fragment` 分片或者物理节点本身路由 RTT 高导致的。标准 `uTLS` 只修改首次发出 `ClientHello` 二进制包里的结构字节排序而不增加额外一次往返次数，耗时相比 Go 原生零增加！' },
    ],
  },
  {
    id: 'ART-137',
    slug: 'subconverter-local-docker-safe-template',
    title: '本地 Docker 部署 Subconverter + Sub-Store：离线完成 Clash/sing-box 订阅转换图解',
    summary: '安全红线警醒！彻底戒掉把包含个人明文消费 Token 的机场订阅链接贴进陌生野鸡网页在线“订阅转换网站”的危险习惯，教你 3 分钟用 Docker Compose 在本地仅限 `127.0.0.1` 搭建 **Subconverter + Sub-Store** 离线自转化流水线。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-34',
    primaryKeyword: 'Subconverter 本地部署 Docker',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'yinxingren', 'feiv'],
    sections: [
      {
        heading: '把核心机场订阅送给第三方公开网页转换站等于交出账号保险箱钥匙',
        paragraphs: [
          '当需要将 v2ray Base64、多份机场订阅（比如将主力 #11 闪跃订阅与备线 #9 隐形人不限时包合并成同一个文件）按自定分流模版转换为 Clash YAML 或 sing-box JSON 时，大量用户随手百度搜一个公用网页“免费订阅转换”，毫无防备地把包含 **`token=abcdef123456...`** 的高危隐私订阅地址复制粘贴进框里点击提交！',
          '一旦你点下转化按钮，你这一整条明文订阅地址与密码凭据就会完整穿入对方未知第三方的后台访问日志甚至持久化缓存数据库之中！轻则别人顺带用你的机场额度白嫖大下载流量、或者因为陌生人在另一端疯狂拉取你的节点引起多 IP 同时在线账号封控；重则敏感配置彻底暴露。如上方图 **`DIAG-34` 零泄露本地隔离链路** 所示，利用 Docker 在自己本机电脑或者家庭 NAS 部署仅监听本机回环的 `Subconverter` 与现代订阅编排神器 `Sub-Store`，全程零外部外泄地完成多机场融合、节点重命名与 `.mrs`/`.srs` 模版注入！',
        ],
        bullets: [
          '完全离线闭环安全：所有包含真实订阅链接 Token 的请求只在你电脑/内网 `127.0.0.1` 流转向机场官网拉节点清单，零第三方经手！',
          'Sub-Store 进阶加成：不仅负责调用本地 Subconverter 转格式，更带有极优雅的可视化节点按地区分组重命名、去重合并多个机场、自定义过滤 `exclude` 垃圾公告节点以及定时安全托管。',
        ],
      },
      {
        heading: '仅绑定本机回环防外泄的 Docker Compose 部署文件（YAML）',
        paragraphs: [
          '特别注意端口绑定写法的细节——使用 `127.0.0.1:25500:25500` 而非直接裸写 `25500:25500`，防止 Docker 默认直接绕过主机 UFW 防火墙把内网服务误暴露到整个局域网或公网网卡上！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'docker-compose.yml — 安全锁定 127.0.0.1 的本地 Subconverter + Sub-Store 编排（YAML）',
          code: `services:
  subconverter:
    image: tindy2013/subconverter:latest
    container_name: local-subconverter
    restart: unless-stopped
    # 严密锁定只绑本地回环口！禁止外部机器直接调取本转换引擎
    ports:
      - "127.0.0.1:25500:25500"

  sub-store:
    image: xream/sub-store:latest
    container_name: local-sub-store
    restart: unless-stopped
    environment:
      - SUB_STORE_FRONTEND_BACKEND_PATH=/replace-random-secret-api-path
    ports:
      - "127.0.0.1:3001:3001"
    volumes:
      - ./sub-store-data:/opt/app/data`,
        },
      },
      {
        heading: '部署启用与拉取原生 SS-2022/VLESS-Reality 等新特性防报错提示',
        paragraphs: [
          '启动容器后，验证与使用过程有两处常见问题决定转换出来的配置文件能不能流畅喂给最新的 Mihomo 和 sing-box。',
        ],
        bullets: [
          '及时选用跟进最新内核规范的分支：老版 `subconverter` 停止更新已久可能不支持某些极新特征（如 `SS-2022` 密钥、部分新参数或 `sing-box` 1.12 新动作格式）；在社区中如 **`Sub-Store` 内置强大的原生 JavaScript 节点解析与产出生成器（无需依赖老旧后端就能直接导出原生兼容度极高的 Mihomo / sing-box / Loon / Surge 结构！）**，是目前比老式后端更推荐使用的一站式现代本地核心！',
          '为本地容器配好出站代理（若你的机场官网订阅域直连访问缓慢需要经代理拉节点列表，可以在 compose 给容器加 `HTTP_PROXY=http://host.docker.internal:7897` 注意避开闭环，或宿主机直连）。',
        ],
      },
    ],
    references: [
      { title: 'Sub-Store Official Project & Self-Hosting Documentation', url: 'https://github.com/sub-store-org/Sub-Store' },
      { title: 'Docker Docs: Container Networking & Port Binding Security', url: 'https://docs.docker.com/engine/network/' },
    ],
    internalLinks: [
      { label: '万一以前在野鸡网站贴过订阅链接该怎么办：应急重置止损步骤', href: '/articles/subscription-url-exposure-blast-radius/' },
      { label: '利用浏览器多开与无 Root 容器隔离减少并发泄密面', href: '/articles/linux-podman-rootless-host-proxy/' },
      { label: '无需转换站：现代内核客户端原生合并多个机场订阅写法', href: '/articles/android-cmfa-override-meta-module/' },
    ],
    faqs: [
      { q: '如果电脑平时用 Clash Verge Rev / Mihomo Party 这类现代桌面端，我还有必要专门开 Docker 部署 Subconverter 吗？', a: '假如你的机场后台直接提供标准的 Clash YAML 订阅（绝大多数核心 20 家机场直接面向主流客户端输出适配完好的订阅格式），或者只需要合并一两家机场，在 Clash Verge / Mihomo 里利用原生的 `proxy-providers` 就可以零外部工具全本地加载过滤节点，压根不需要走一次转换器！只有当你想把多种极度零碎不同协议来源整合生成一份定制配置分发给全屋手机+电视+多软件时，本地部署 `Sub-Store` 才大显神通。' },
      { q: '为什么我在公网云服务器（VPS）自己搭的 Sub-Store，如果不设 `SUB_STORE_FRONTEND_BACKEND_PATH` 就会极度危险？', a: '因为默认的 API 路径是公开已知的（例如 `/api/...`），如果你放在有公网 IP 的 VPS 上而不设一串别人根本猜不出的随机秘密后端路径（例：`/x9k2mP8qL`），任何在互联网扫 3001 端口的爬虫一敲接口就能把你存放在云端里面的 20 家订阅链接全数导出盗走！放在家里局域网同样应当绑定 `127.0.0.1` 或设置高强度随机 Backend Path。' },
    ],
  },
  {
    id: 'ART-138',
    slug: 'subscription-userinfo-header-decoding',
    title: '解码 HTTP 响应头 `Subscription-Userinfo`：`upload`、`download`、`total` 与 `expire` 计算',
    summary: '好奇为什么 Clash、Shadowrocket 与 FlClash 刚一粘贴机场订阅链接，面板左下角瞬间就能精准算出并显示出“已用 14.2GB / 共 150GB · 到期 2027-01-10”？带你用一条终端 `curl` 亲手抓取并拆解这个极其巧妙的标准 HTTP 响应头字段！',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-15',
    primaryKeyword: 'Subscription-Userinfo 解析',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '订阅链接返回的并不止有节点列表：隐藏在 HTTP Header 里的配额账本',
        paragraphs: [
          '当你在任何客户端点击「更新订阅」时，软件背后实际上就是发起了一次平平无奇的 HTTP `GET` 请求去拉取那份配置文件文本。如果你用普通浏览器把机场订阅网址打开（假设以文本下载回来），在返回的那一堆节点列表正文中根本找不到任何关于“你还剩多少流量”或“套餐哪天过期”的字段。',
          '秘密就藏在服务端连同响应体一并发送出来的 **HTTP Response Header** 里——一个由社区广泛约定俗成的自定义响应头：**`Subscription-Userinfo`**！它的值是一行简洁紧凑、以分号 `;` 分隔的四个键值对：`upload=<字节数>; download=<字节数>; total=<总字节数>; expire=<Unix秒级时间戳>`。每次客户端更新成功解析这一行头文件，经过标准 `1024^3`（或面板设定的 1000/1024）二进制单位换算，立刻就画出那条醒目的流量剩余进度条！',
        ],
        bullets: [
          '四大字段物理意义：`upload`（本次周期累计消耗上行字节）、`download`（累计下行字节）、`total`（账户当期总配额字节数，一般以 GiB 对应 `GB × 1024³` 下发）、`expire`（套餐到期时间戳，注意若如 #9 隐形人、#10 飞V 等不限时流量包品牌，不限时包服务端往往把 `expire` 置空、`0` 或一个极其遥远的未来时间戳来表示永不过期！）。',
          '透明防伪排查技巧：当某天你发现页面只显示了“剩余流量”而突然连不出网页、或者怀疑客户端 UI 算出来的剩余 GB 与面板网站有微小偏差时，自己从终端抓一遍原文一算就全明白！',
        ],
      },
      {
        heading: '使用命令行一键抓取与人类可读换算解析 `Subscription-Userinfo`',
        paragraphs: [
          '注意安全前提：**切勿把真实 Token 发给别人帮忙看**，自己在本地安全的终端里模拟带常见客户端 `User-Agent` 的 `-sI`（HEAD 或带过滤仅读头）请求就能立马看个一清二楚。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '本地终端用 curl + awk / python3 解码机场订阅响应头里的真实余额（Bash）',
          code: `# 1. 仅打印 HTTP 响应头抓取 subscription-userinfo 行（模拟合规客户端 UA）
curl -sD - -o /dev/null -A "clash-verge/v2.0.0" "https://panel.example.invalid/subscribe?token=YOUR_TOKEN" \\
  | grep -i "subscription-userinfo"

# 2. 示例解码计算：若得到 upload=1073741824; download=9663676416; total=161061273600; expire=1798675200
python3 - <<'EOF'
u, d, t, exp = 1073741824, 9663676416, 161061273600, 1798675200
gib = 1024 ** 3
import datetime
print(f"已用: {(u+d)/gib:.2f} GiB / 总计: {t/gib:.2f} GiB | 到期: {datetime.datetime.fromtimestamp(exp, datetime.timezone.utc)}")
EOF`,
        },
      },
      {
        heading: '排查客户端“突然不显示剩余流量进度条”的三种常见原因',
        paragraphs: [
          '有时节点明明能正常连上用，面板上的流量条和日期却变成空白或 `-/-`，通常源自以下三类配置或服务端现象。',
        ],
        bullets: [
          '经过了不支持透传 Header 的简陋转换工具：如果中间套了某个没配置好透传响应头参数的二次订阅转发服务（或者把本地保存成离线纯 `.yaml` 文件导入），原订阅附带的 HTTP Response Header 丢失，UI 自然就没东西显示了。',
          'User-Agent 不触发响应头吐出：某些机场面板只有在检测请求头包含 `clash`、`Shadowrocket` 等常见客户端关键词时才连带在 Response Head 里附上 `subscription-userinfo`（比如直接拿标准 `Mozilla/5.0` 浏览器去访问订阅页时部分面板刻意隐藏了 Header 或重定向）。',
          '面板已切换或临时 CDN 剥离自定义头：极端罕见下前置反向代理屏蔽了非标头部导致头丢失，可回官网控制台核实实时真实额度。',
        ],
      },
    ],
    references: [
      { title: 'Clash / Mihomo Subscription-Userinfo Header Specification', url: 'https://wiki.metacubex.one/config/proxy-providers/#http' },
      { title: 'RFC 9110 HTTP Message Headers Semantics', url: 'https://www.rfc-editor.org/rfc/rfc9110#section-5' },
    ],
    internalLinks: [
      { label: '同样藏在响应头里的秘密：profile-update-interval 更新周期与说明页跳转', href: '/articles/subscription-profile-update-interval/' },
      { label: '如果订阅更新直接报 403 被 Cloudflare 拦截怎么破', href: '/articles/subscription-403-cloudflare-ua-mismatch/' },
      { label: '单 GB 与节点倍率真实账单计算公式', href: '/articles/high-multiplier-download-bill-reverse-math/' },
    ],
    faqs: [
      { q: '为什么我在客户端面板里看到的已用流量跟官网网页后台显示的大了一点点（比如客户端显示已用 100GB，官网说 107GB）？', a: '主要是 **进制单位换算约定差异**（`1 GiB = 1024³ = 1,073,741,824 bytes` vs 十进制 `1 GB = 1000³`）或者 **页面更新缓存时间滞后**！大多机场后端按 1024 进制算 `total` 给出去，而少数前端渲染器以 1000 除以字节或取整就会造成大约 7% 的字面视差，看底层纯字节数字永远最准。' },
      { q: '为什么抓包看到明明还有流量，但 `expire` 字段换算出来显示是一个 `1970-01-01` 或 `null`？', a: '这通常代表你买入的是如核心名录 #9 隐形人、#10 飞V 或 #12 灵动云提供的 **“不限时流量包（lifetime_quota）”**，服务端出于规范用 `expire=0` 或省略 `expire` 字段来指示主流客户端展示“长期有效 / 永不过期”！' },
    ],
  },
  {
    id: 'ART-139',
    slug: 'subscription-profile-update-interval',
    title: '`profile-update-interval` 与 `profile-web-page-url` 响应头在客户端的解析逻辑',
    summary: '除流量头之外，带你看懂机场订阅后端发送给客户端的另外两个控制指令头：`profile-update-interval`（远程建议客户端每隔几小时自动刷新）与 `profile-web-page-url`（点击面板一键直达官方官网链接），详解覆盖冲突与防劫持提示。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-15',
    primaryKeyword: 'profile-update-interval 头',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '订阅文件下载背后暗藏的“遥控指令”响应头',
        paragraphs: [
          '当你的机场因机房升级或国内入口微调更换了一组落地 IP，为什么你的桌面软件过了一整天自己悄悄就拿到了最新可用的节点清单，不需要你每隔三小时手工点一次更新按钮？秘密正是由订阅面板随同节点包一起下发的两条配套 HTTP 标准响应头控制的：**`profile-update-interval`**（单位是**小时**，比如返回 `12` 或 `24`）以及 **`profile-web-page-url`**（一个合法 URL，告诉客户端该机场的官方导航/客服控制台网址是什么）。',
          '客户端（Clash Verge Rev / Stash / Shadowrocket 等）收到这两组 HTTP 头之后，如果用户在订阅详情界面没有手工写死锁定覆盖参数，软件会自动按 `profile-update-interval` 规定的间隔排入后台周期定时任务拉取最新节点，并且把软件里的「访问官网 / 查看详情」小图标跳转链接绑定为 `profile-web-page-url` 的地址（方便在官网发布页换域后平滑跟随更新）！',
        ],
        bullets: [
          '`profile-update-interval`: 例如 `24`（每 24 小时自动刷新一次）；如果机场将之设为极端短的 `1` 小时，手机端可能会平白耗费多余后台唤醒，而设成 `720` 则会导致半个月节点变动了都刷不出来。',
          '`content-disposition`: 另一个常配套出现的关键响应头，形如 `attachment; filename*=UTF-8\'\'%E7%8E%AF%E7%90%83%E6%A2%AF.yaml`，决定刚刚粘入链接后软件默认替你的配置命名的中文名称！',
        ],
      },
      {
        heading: '查看完整订阅响应控制头并核对安全跳转白名单',
        paragraphs: [
          '在自己的安全终端验证机场返回的所有 Meta 头部信息非常直观；对于自维护或通过 Sub-Store 编排配置的人而言，也可以在本地明确自定义覆盖自己想要的时间周期。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '抓取并审查机场订阅全部 Meta 控制响应头（Bash）',
          code: `# 抓取并筛选 Clash 系订阅全部标准控制响应头（安全自检，不打印敏感节点明文私钥）
curl -sI -A "ClashVerge/2.0.0" "https://panel.example.invalid/subscribe?token=YOUR_TOKEN" \\
  | grep -iE "subscription-userinfo|profile-update-interval|profile-web-page-url|content-disposition"

# 预期正常输出示例形态：
# content-disposition: attachment; filename*=UTF-8''AirportName.yaml
# profile-update-interval: 24
# profile-web-page-url: https://official-portal.example.invalid`,
        },
      },
      {
        heading: '防止“过度自动更新耗电”与“被第三方污染篡改官方跳转页”的提醒',
        paragraphs: [
          '虽然全自动跟随机场头部配置十分省心，仍须保有以下两条安全核实意识。',
        ],
        bullets: [
          '桌面与移动端的各自覆盖优先级：绝大多数现代客户端允许在具体的订阅属性编辑窗勾选“覆盖服务端更新间隔”——尤其对备用的不限时流量包或者稳稳当当老主力，把自动更新周期固定设置在 `24` 至 `72` 小时甚至设为手按更新最为省电安全。',
          '核对 `profile-web-page-url` 谨防仿冒链接：只有当你明确从本网站锁定导航或已知可信官方源拿到的初始正规订阅，其内部附带的官网回链才值得参考；绝不要点击未知网上偷来共享文件里吐出的陌生链接，以防钓鱼欺诈！',
        ],
      },
    ],
    references: [
      { title: 'Clash / Verge Profile Headers Specification (profile-update-interval)', url: 'https://wiki.metacubex.one/config/proxy-providers/' },
      { title: 'MDN Web Docs: HTTP Content-Disposition Header', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Disposition' },
    ],
    internalLinks: [
      { label: '同样从 HTTP 头看剩余额度与到期时间戳：Subscription-Userinfo', href: '/articles/subscription-userinfo-header-decoding/' },
      { label: '警惕搜索引擎搜出的仿冒假 Clash 与假机场导航站', href: '/articles/anti-hijack-fake-clash-seo-sites/' },
      { label: '机场官方面板打不开时怎样稳妥判断与核验', href: '/articles/sudden-portal-unreachable-diagnosis/' },
    ],
    faqs: [
      { q: '为什么我在手机 Shadowrocket 上更新同一个订阅链接，有时名称自动变成中文机场名，有时又是一长串乱码文件名？', a: '决定它是不是变成中文机场名字的就是 `content-disposition` 响应头里的 `filename*=UTF-8\'\'...` 编码！如果因为中间层代理服务器修改、或者未按 RFC 5987 正确作百分号编码处理中文名字，部分客户端解析失败就会降级直接把 URL 路径或随机字母串拿来命名了，你在手机上直接手动点编辑重命名即可，毫无影响。' },
      { q: '把 `profile-update-interval` 改短成每 1 小时刷新一次订阅，会不会引起机场封禁我？', a: '部分小型机场为了防止恶意高频爬虫刷爆订阅服务器数据库，对单用户每小时拉取订阅次数设置了速率限制（Rate Limit / HTTP 429）。一般设为每 `12` 或 `24` 小时更新一次最为健康稳妥，绝对没必要每小时反复轰炸刷新订阅接口！' },
    ],
  },
  {
    id: 'ART-140',
    slug: 'mihomo-dialer-proxy-airport-to-vps',
    title: '进阶链式拓扑：用 A 组 IEPL 专线机场作为前置跳板 (`dialer-proxy`) 加速自建落地机',
    summary: '很多有干净业务刚需的用户手里既有高稳低延迟的 Core 20 专线机场（如 #1 环球梯、#11 闪跃），又自己花几美元租了一台拥有干净独立静态 IP 的冷门公网落地小 VPS（直连却晚高峰卡成幻灯片）。手把手教你在 Mihomo 配置 `dialer-proxy` 实现“专线机场抬着你独享干净 VPS 飞”的双跳链式架构！',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-18',
    primaryKeyword: 'dialer-proxy 专线中转 VPS',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'langwang'],
    sections: [
      {
        heading: '强强联合：机场卖给你「绝佳跨海专线质量」，独享 VPS 提供「绝对纯净单人静态 IP」',
        paragraphs: [
          '单买一般低价小众海外直连 VPS（比如冷门地区家宽或仅 $3/月的普通美东机房 IP），IP 虽然极其干净绝不撞千万陌生人的“共享万人骑”，但从国内宽带公网直接连接过去一到晚上九点就丢包 15% 彻底瘫痪；而反过来光用共享大机场，专线确实快到起飞，偏偏某些极其严苛的银行系统、海外工作室或特定 AI 帐号最忌讳几百上千个陌生账号共用同一个高频出口地址。',
          '在 Mihomo 内部，一个短短的字段 **`dialer-proxy`** 能瞬间完美打通这两端的全部优势：**你的本地数据先加密发往第一跳——核心专线机场（利用其极稳零丢包的 IEPL/IPLC 与 BGP 入口把跨国大动脉丝滑跑完）；紧接着在落地端不再直接出去访问网站，而是从机场节点出口处就近极速连向你那台便宜但极其纯净的独享小 VPS（第二跳）最后出站！** 在外部目标网站眼中，访问它的是你那颗独享纯净、从无他人沾染的固定静态 IP；而在你本地眼中，网络质量与晚高峰抖动则完全由核心专线保驾护航！',
        ],
        bullets: [
          '地理邻近原则（极其重要！）：假如你自建的独享落地机位于美国加州（美西）或日本东京，**前置 `dialer-proxy` 选用的机场节点一定要同步选在同一地区或紧邻极近跳点（例：日本专线机场中转日本小鸡、美西/香港专线机场中转美西/新加坡小鸡）**！千万别拿英国前置节点去连美国小鸡导致地球绕飞一圈多加两百毫秒延迟！',
          '动态绑定代理组优势：可以直接把 `dialer-proxy` 填成某一组 **`select` / `fallback` 策略组名字**，而不是写死单个节点名字！这样万一机场哪天单一入口临时维护，你在前面选换另一个机场香港节点，整条双跳自建链路瞬间无缝顺滑切换！',
        ],
      },
      {
        heading: 'Mihomo 中用 `dialer-proxy` 将专线机场策略组作为前置加速自建节点（YAML）',
        paragraphs: [
          '以下规范配置同时支持单机与软路由运行：前提是记得确保在你的机场前置组里有足够可用的节点，并且自建小 VPS 本身开启了正常的轻量兼容协议端口（例如 SS-2022 或标准 VLESS/SOCKS5 over TLS）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 使用 dialer-proxy 串联核心机场策略组中转独享纯净落地（YAML）',
          code: `proxies:
  # 第一跳：代表核心机场 (例如来自 #1 环球梯 / #11 闪跃 订阅中的高稳日本或美西专线节点)
  - name: "Airport-Front-US-01"
    type: vless
    server: us-entry.example.invalid
    port: 443
    uuid: "00000000-0000-0000-0000-000000000000"
    tls: true

  # 第二跳：你自己的纯净独享落地 VPS (公网直连很慢，但通过 dialer-proxy 借道专线瞬间飞起！)
  - name: "My-Pure-Static-VPS"
    type: ss
    server: 198.51.100.88
    port: 443
    cipher: 2022-blake3-aes-128-gcm
    password: "ReplaceWithBase64Of16Bytes=="
    # 关键字段！指定第二跳连向 198.51.100.88 时，不要自己硬撞国内公网，而是从下面前置策略组走过去！
    dialer-proxy: "Front-Tunnel-Group"
    udp: true

proxy-groups:
  - name: "Front-Tunnel-Group"
    type: select
    proxies:
      - "Airport-Front-US-01"

  - name: "AI-Static-Exit"
    type: select
    proxies:
      - "My-Pure-Static-VPS"`,
        },
      },
      {
        heading: '配置链式跳板后必须避开的三类真实坑点',
        paragraphs: [
          '虽然原理极优美，实际搭建双跳串联时有三个经常让人摸不着头脑的小雷区必须提前规避。',
        ],
        bullets: [
          '双层嵌套加密算力与包长提醒：流经这个链路的数据经历了两层加密转发，虽然现代 CPU 轻松承受，但如果你的自建落地开在很严格 MTU 的环境下又走两层复杂嵌套封装，适当注意测试下载大文件会不会卡住并保证禁用多余的无意义多层内层 Mux。',
          '流量单双倍消耗常识：由于第二跳所有的真实数据全是通过你第一跳专线机场转过去的，机场面板会如实计算第一跳消耗的所有流量；另外若第二跳用了带限制发包的特殊协议，部分前置机场的出口防火墙可能会过滤特定冷门端口或非标准协议（建议第二跳优先跑稳稳的标准 **TCP `443` 端口或 TLS/SS-2022**，避免机场出口挡掉怪异端口导致中转无响应！）。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo Dialer-Proxy Chained Outbounds Documentation', url: 'https://wiki.metacubex.one/config/proxies/#dialer-proxy' },
      { title: 'sing-box Equivalent Outbound Detour Configuration', url: 'https://sing-box.sagernet.org/configuration/shared/dial/' },
    ],
    internalLinks: [
      { label: 'sing-box 用户同类需求写法：detour 串联住宅静态 IP', href: '/articles/sing-box-chain-landing-ai-static-ip/' },
      { label: '如何挑选与验证真正静态独享住宅 IP 与 ASN 权重', href: '/articles/residential-isp-asn-vs-hosting-asn-score/' },
      { label: '降低 Claude 严格风控：单一稳固出口操作守则', href: '/articles/claude-strict-risk-single-exit-discipline/' },
    ],
    faqs: [
      { q: '为什么我照上面写完 `dialer-proxy` 后，机场前置单独连是通的、自己小 VPS 在国外测试也是通的，但串联起来却连不上？', a: '最常见原因有二：第一，你在自建第二跳 VPS 上的端口设成了诸如 `34567` 这类奇怪的高端口，而部分商用机场落地机出于安全防御屏蔽了从机场机向外连非常用高端口！把自建 VPS 端口老老实实改用标准 `443` 或常见白名单端口往往立即就通；第二，检查你的第一跳和第二跳之间是不是用错了不支持 `dialer-proxy` 的客户端内核（请用完整正版 Mihomo 核心而不要用老旧原版 Clash）。' },
      { q: '在 Mihomo `proxy-providers` 远程自动更新机场订阅里，怎样给自建节点配上 `dialer-proxy` 不被每次刷新抹掉？', a: '把你自己的自建 `My-Pure-Static-VPS` 节点写在主本地配置/局部覆盖 `proxies` 里，同时把 `Front-Tunnel-Group` 策略组的节点列表通过 `use: [MyAirportProvider]`（配合正则筛选如 `filter: "(?i)美国|US"`）动态拉取自远端订阅即可！以后就算机场订阅更新一百次，你的前置中转链照样零改动全自动跟进。' },
    ],
  },
  {
    id: 'ART-141',
    slug: 'sing-box-chain-landing-ai-static-ip',
    title: '用 sing-box `detour` 为高风控 AI 账号串联静态住宅落地 IP 的配置模板与 MTU 调优',
    summary: '针对需要在长期稳定环境中守护极高价值工作账号（如跨区金融合规测试、高严苛 Anthropic Claude 团队或海外电商控制台）的开发者，手把手给出基于 **sing-box `detour` + 静态家宽落地** 的完整合法合规 JSON 模板与双层 MTU 调优指南。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/sing-box/',
    diagramId: 'DIAG-18',
    primaryKeyword: 'sing-box detour 住宅IP',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '当普通机房 IP 频繁遇盾，如何用 `detour` 架起“专线稳定性 + 住宅静态纯净性”',
        paragraphs: [
          '面对 Scamalytics / IPQS 这类现代风控数据库的严密筛查，商业机场哪怕专线跑得再快，由于其落地机往往位于常规数据中心 ASN (`hosting`) 且同时被众多不同用户共享使用，访问敏感的 AI 站点或海外高合规平台时仍偶尔免不了弹人机验证甚至锁区封号。反过来，如果你自己购置了一台位于海外当地运营商下的真实合规双 ISP/静态家宽节点（通常支持标准 SOCKS5 over TLS 或独立 Shadowsocks/VLESS），它虽然拥有极低风控分数，但直接从国内宽带裸连去往美国/欧洲普通宽带不仅丢包极重、晚高峰更是根本打不开网页。',
          '在 sing-box 中通过其原生的 **`detour` 出站拨号参数**（对应 Mihomo 中的 `dialer-proxy`），只需在第二跳家宽出站节点对象内精准写上一行 `"detour": "<前置专线出站Tag>"`，就能让数据包顺着例如 #11 闪跃或 #1 环球梯的高稳美国/香港 IEPL/IPLC 管道跨过复杂公网直抵境外，再由极近距离转交你的高纯净度独享静态家宽 IP 出海！同时配合 **`route_exclude` / `domain_resolver` 防环**与合理的隧道 MTU 压低调整，防止双层封包卡在网页白屏！',
        ],
        bullets: [
          '清晰职责边界：前置专线负责解决**跨境物理链路丢包与低抖动**；第二跳静态落地仅承担**最后几十公里纯净出口 IP 身份呈现**。',
          '严禁混流误耗：务必要把日常大流量的 YouTube 4K、Docker 拉取和系统升级全部剥离走直接主专线组（否则全屋大下载把珍贵的窄带宽/按流量计费家宽出口瞬间打爆甚至污染它的行为画像！）。只有高价值 AI / 特定业务域名走进该 `detour` 出站。',
        ],
      },
      {
        heading: '完整的 sing-box `detour` 双跳串联与路由分流防误消耗配置（JSON）',
        paragraphs: [
          '下面配置直接兼容最新 sing-box 1.11 / 1.12 架构且完整包含防止分片黑洞的 `mtu: 1380` 调优提示，确保每一段语法严丝合缝。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box 使用 detour 借由专线前跳直达纯净静态落地并精准分流（JSON）',
          code: `{
  "inbounds": [
    {
      "type": "tun",
      "tag": "tun-in",
      "address": ["172.19.0.1/30"],
      "mtu": 1380,
      "auto_route": true
    }
  ],
  "outbounds": [
    {
      "type": "vless",
      "tag": "front-airport-us",
      "server": "us-iepl.example.invalid",
      "server_port": 443,
      "uuid": "00000000-0000-0000-0000-000000000000",
      "tls": { "enabled": true, "server_name": "us-iepl.example.invalid" }
    },
    {
      "type": "socks",
      "tag": "pure-residential-us",
      "server": "203.0.113.55",
      "server_port": 1080,
      "username": "res_user",
      "password": "ReplaceStrongPassword",
      "detour": "front-airport-us"
    },
    {
      "type": "direct",
      "tag": "direct"
    }
  ],
  "route": {
    "rules": [
      { "domain_suffix": ["anthropic.com", "claude.ai"], "outbound": "pure-residential-us" }
    ],
    "final": "front-airport-us"
  }
}`,
        },
      },
      {
        heading: '双跳串联下的 MTU 调优（1380 vs 1500）与常见安全警示',
        paragraphs: [
          '在上面配置里的 `tun` 网卡我们特地给出了 `"mtu": 1380` 而非常见的 `9000` 或 `1500`，这是跨双重加密包装不卡半截大网页的实战经验总结。',
        ],
        bullets: [
          '为什么双跳适合适度降低 TUN MTU 至 `1360–1400`：数据经双层代理头叠封及外加物理宽带本身 PPPoE `1492` 限制后，单帧有效载荷空间缩水。如果本机按 `1500`（或巨型帧 9000）硬发大包，沿途遭遇不响应 ICMP Frag Needed 的 PMTU 黑洞路由器时就会出现能连上却打不开网页的现象！适当压小前端本地发送上限能让大包在家里本地干净切块，一马平川穿过两重加密隧道。',
          '切勿传输明文裸 SOCKS5 不经过任何安全封装走公网中转：虽说先走了你的专线机场出口，但从机场到你那台家宽代理机器之间的一小段仍是互联网公网。如果你极重视防中途窃听，第二跳建议至少采用支持完整强加密的 **TLS/Shadowsocks/VLESS** 协议对接你的住宅落地机器，而绝不只是裸奔明文无加密 SOCKS5！',
        ],
      },
    ],
    references: [
      { title: 'sing-box Tun Inbound Configuration (mtu & gso)', url: 'https://sing-box.sagernet.org/configuration/inbound/tun/' },
      { title: 'sing-box Dial Fields detour Documentation', url: 'https://sing-box.sagernet.org/configuration/shared/dial/' },
    ],
    internalLinks: [
      { label: '对等 Mihomo 写法：dialer-proxy 加速自建节点实战', href: '/articles/mihomo-dialer-proxy-airport-to-vps/' },
      { label: '科学辨别 IP 纯净度：ISP 住宅 ASN vs Hosting 权重', href: '/articles/residential-isp-asn-vs-hosting-asn-score/' },
      { label: '彻底弄懂 PPPoE 1492、隧道叠加与 PMTU 黑洞网页转圈', href: '/articles/mtu-1500-pppoe-1492-tunnel-fragment/' },
    ],
    faqs: [
      { q: '为什么我在 sing-box 试着把第二跳 `pure-residential-us` 设为支持 `udp_over_tcp` 或普通 UDP 的节点时，通过 `detour` 连过去经常没有 UDP 响应？', a: '因为想要让整个双跳隧道完整具备 UDP 转发能力，**你串联的那一跳（即前置机场节点 `front-airport-us`）本身首先必须在服务器侧正常开放了 UDP 转发支持**！假如前置机场的该节点压根禁用了 UDP 转发，或者家宽第二跳本身受限只收 TCP，UDP 打洞流就会半路丢失。使用只管常规网页和 HTTPS API 请求的 `Claude/GPT` 时普通 TCP 已经完美胜任；若需要全协议透明稳定且前置必须配通 UDP。' },
      { q: '如果第二跳的家宽服务器域名不是直接填纯 IP `203.0.113.55`，而是填了一个动态 DDNS 域名，该注意什么避免绕死？', a: '在包含 `detour` 的出站字段里如果填了域名（`server: "myhome.ddns.example"`），记得给它配合明晰的 `domain_resolver`（如指向不经过 `detour` 循环的干净远端或直连 DNS 服务器），绝不要让解析第二跳域名的 DNS 请求自身路由又掉进第二跳出站里造成先有鸡还是先有蛋的死锁！' },
    ],
  },
  {
    id: 'ART-142',
    slug: 'tcp-fast-open-tfo-client-support',
    title: 'TCP Fast Open (TFO) 在跨平台代理客户端中的支持现状与引发中间盒丢包的风险',
    summary: '很多老教程和一键脚本喜欢把 `fast-open: true` 写进每一份配置模板追求“0-RTT 提速”，客观剖析现代公网运营商与家庭路由器中间盒对 TFO (`TCP Fast Open`) 选项的惨烈丢包现状及跨平台真实支持边界。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-21',
    primaryKeyword: '代理 TCP Fast Open 开不开',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '理论很丰满、公网很骨感：为什么 Chrome 和各大云厂商早已默认弃用公网 TFO',
        paragraphs: [
          'TCP Fast Open (TFO，RFC 7413) 设计的初衷极度诱人：传统 TCP 建立连接必须先花 1 个往返走完 `SYN -> SYN-ACK -> ACK` 才准送第一句真正业务数据；而 TFO 允许客户端在第一条敲门砖 **`SYN` 包中就携带上一个暗号 Cookie 并直接塞进应用层负载**，理论上能让每次新连接硬生生省掉整整 1 个跨洋 RTT 时间！',
          '然而现实网络世界经过十余年验证给出了残酷答案：**公网沿途存在海量古老的运营商防火墙、光猫 NAT 网关与深度包检测中间盒（Middlebox），它们严格死板地假定“正常 TCP `SYN` 握手包绝对不许携带任何有效数据载荷 (Payload)”！** 一旦它们看见一条既挂着奇怪 TFO 扩展选项又在 `SYN` 里塞满二进制乱码的新包，往往毫不留情地将该 `SYN` 包直接吞进黑洞静默丢弃——客户端苦等重传超时数秒后被迫回退到普通不带数据的慢速 TCP 重新连接，本来想省 30ms 结果倒贴卡顿 3000ms！也正因如此，包括 Google Chrome、Mozilla Firefox、Linux 默认桌面向外策略在内几乎早已普遍停用公网客户端 TFO。',
        ],
        bullets: [
          '默认建议：**在日常面向公网入口与复杂宽带的客户端配置中，将 `fast-open` / `tcp_fast_open` 保持关闭（`false`）是最稳妥零卡顿的选择！**',
          '全平台差异：即便开启，Windows 桌面非系统特权环境、macOS 上部分沙盒 API、以及移动端 iOS NetworkExtension 往往受到系统内核本身策略锁定，根本无法直接透传或未实际启用底层 TFO，强开配置有时还触发警告甚至降级卡顿。',
        ],
      },
      {
        heading: '验证当前系统内核 TFO 状态及在客户端明确保持禁用的标准写法',
        paragraphs: [
          '即使机场服务器订阅里出于老习惯偷偷给下发了 `fast-open: true`，如果你在使用过程中经常遇到“网页第一秒极其卡顿等待重传，过几秒忽然秒开”，立即在桌面端利用覆写或者明确写死关掉它做一次对照检验。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '在 Mihomo 节点与覆写配置中保持安全稳健关闭 TCP Fast Open 示范（YAML）',
          code: `proxies:
  - name: "Stable-TCP-Node"
    type: vless
    server: hk-node.example.invalid
    port: 443
    uuid: "00000000-0000-0000-0000-000000000000"
    tls: true
    # 除非经过本地宽带实测确认整条沿途运营商网关与节点双端均顺滑支持 TFO 且无黑洞，
    # 生产环境一律明确设 false 消除中间盒静默丢 SYN 造成的 3 秒重传白屏卡顿！
    fast-open: false`,
        },
      },
      {
        heading: '真正安全的现代极速连接替代品有哪些',
        paragraphs: [
          '既然传统 TCP Fast Open 在公网死在兼容路途上，现代网络工程早已用更安全稳妥的两大方案实现同样“无感低首包”体验。',
        ],
        bullets: [
          '方案一（热连接复用与池化）：诸如 `VLESS` / `AnyTLS` 配合长连接或者上层浏览器维持长久存活的 HTTP/2 / TLS 1.3 会话缓存（Session Ticket），不需要每点一个按钮就从头建一次全新物理 TCP！',
          '方案二（拥抱加密传输层 QUIC / Hysteria 2 / TUIC）：如果真的极度在乎“连接瞬时建连延迟”，原生内置 1-RTT 集成认证及连接复用且绕开老死板 TCP 状态中间盒审视的 **QUIC 家族协议**才是经过实战检验的正统演进之路。',
        ],
      },
    ],
    references: [
      { title: 'IETF RFC 7413: TCP Fast Open Specification', url: 'https://www.rfc-editor.org/rfc/rfc7413' },
      { title: 'Chromium Issue & Telemetry Discussion on Removing TCP Fast Open', url: 'https://www.chromestatus.com/' },
    ],
    internalLinks: [
      { label: '如果抓包看见 SYN 超时重传与 TCP RST 秒断怎么快速定位', href: '/articles/tcp-rst-vs-timeout-block-pattern/' },
      { label: 'AnyTLS 怎么借长连接热池复用消除反复握手延迟', href: '/articles/anytls-protocol-padding-and-session-reuse/' },
      { label: '协议架构与常见优化参数避坑汇总', href: '/protocols/clash-mihomo/' },
    ],
    faqs: [
      { q: '为什么我的 Linux 软路由后台执行 `sysctl net.ipv4.tcp_fastopen` 显示是 `3`（系统已开启），可一到公司 Wi-Fi 用代理还是卡？', a: '因为 TFO 能否成功不取决于你本地软件“支不支持发”，而取决于数据包从你电脑出发、穿过公司网关、经过沿途几家省市运营商路由器直到服务器之间的**每一个中间盒网关都不阻断含载荷的 SYN 包**！哪怕公司那台十年前的老旧企业防火墙一看到带有数据的 SYN 包直接扔掉不回消息，你开了就得卡死几秒等系统降级回退重试。关掉它不仅少卡顿，排查问题也省心太多。' },
      { q: '关闭了 `tcp_fast_open` 会让我看 4K 视频时的最高下载带宽掉速吗？', a: '完全零影响！TFO 只作用于建立那一条全新 TCP 连接最开头 1 个毫秒内的第一个握手包是否顺便捎带请求头；一旦连接建立成功进入后续长达几分钟、传输几百兆数据的平稳窗口期，吞吐速度百分之百由链路带宽、延迟积（BDP）与拥塞算法决定，与是否开启 TFO 毫无关系！' },
    ],
  },
  {
    id: 'ART-143',
    slug: 'mux-cool-vs-sing-box-h2mux-smux',
    title: '多路复用内核对比：`mux.cool`、`smux`、`yamux` 与 `h2mux` 对延迟与内存的真实影响',
    summary: '很多小白从旧帖照抄配置给所有机场节点强行开上 `mux: true` / `smux` 多路复用想提高多网页并发速度，实则不仅拖慢速度、拉高单流阻塞风险，甚至在部分节点直接连接报错！全面拆解四大常见 Mux 引擎差异并明确划清绝对禁止开启边界。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/sing-box/',
    diagramId: 'DIAG-17',
    primaryKeyword: 'smux h2mux yamux 区别',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '理解客户端内层多路复用（Multiplex）：为什么不是“开了就会变快”',
        paragraphs: [
          '多路复用（Mux）的核心思想很朴素：把本来需要在本地对远端代理节点同时拨出 20 条独立底层 TCP 管道的并发浏览器网页请求，全部压扁合并塞进 **少许 1 到 4 条长久维持的物理主连接** 里面分流传输，从而避免每次点击新网页都在服务器门口苦等 TCP 握手加外层 TLS 认证。',
          '在现代生态演进中主要活跃着四套具体实现：**`mux.cool`**（Xray-core 早年与传统兼容方案的内部私有封装格式）、**`smux`**（基于高性能稳定 KCP 圈演化而来的轻量级开源 Go 多路流封装）、**`yamux`**（由 HashiCorp 设计、结构严谨带严格流控窗口的经典复用器）以及 **sing-box 极力主推、与 Mihomo 互认兼容的新锐默认协议 `h2mux`**（以紧凑精炼的 HTTP/2 帧思维进行高效多流复用并原生支持高阶控制特性与 Padding 填充增强！）。然而无论哪种 Mux，一旦强加在本来已内置独立流管理、或者跑在丢包严重的单 TCP 链路上，反而会把所有并发网页绑在同一条死结上！',
        ],
        bullets: [
          '性能与安全性对比：`h2mux` 具备极现代化的并发平衡、支持 `padding` 抹特征以及极佳的内存控制（当前 Mihomo 与 sing-box 双双力推如果非要开 Mux 就统一默认选 `h2mux`）；`smux` 历史兼容较广；`mux.cool` 多局限在 Xray 老生态体系内部；`yamux` 较少在前沿梯子中使用且较早期。',
          '绝对禁用红线：**严禁给 `VLESS XTLS-Vision`、`Hysteria 2`、`TUIC` 或 `VLESS gRPC` 等自带底层原生多流或直通流控架构强行叠加开启客户端 `multiplex`！** 不仅画蛇添足制造二次队头阻塞，对于 `Vision` 或 `Hysteria 2` 更是直接破坏协议帧规则导致立刻连不上！',
        ],
      },
      {
        heading: '何时才适合打开 `h2mux`？规范化 sing-box / Mihomo 客户端配置参考',
        paragraphs: [
          '注意同样是双端配合协议：**开启 Mux 必须确保你连接的机场服务器核心版本本身支持（且未关闭禁用）对应的复用子协议（比如服务端明确开启支持 `sing-box` / `mihomo` `multiplex h2mux`），不可单厢情愿单边开启**！下面展示仅对明确支持复用且高并发短链接场景的典型安全写法。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box 中配置现代 h2mux 多路复用并包含防探测 Padding 及 Brutal 边界参考（JSON）',
          code: `{
  "outbounds": [
    {
      "type": "vless",
      "tag": "vless-tls-with-h2mux",
      "server": "edge-mux.example.invalid",
      "server_port": 443,
      "uuid": "00000000-0000-0000-0000-000000000000",
      "tls": { "enabled": true, "server_name": "edge-mux.example.invalid" },
      "multiplex": {
        "enabled": true,
        "protocol": "h2mux",
        "max_connections": 4,
        "min_streams": 4,
        "padding": true
      }
    }
  ]
}`,
        },
      },
      {
        heading: '商用核心 20 家机场用户的实务准则：默认关闭更稳更快',
        paragraphs: [
          '看清底层之后，绝大多数普通买机场用的用户能立即省下 90% 盲目优化的时间。',
        ],
        bullets: [
          '大多数商用机场（含核心 20 家绝大多数节点面板）早已按标准无 Mux 或明确配好了对应连接：自行强制加 `multiplex.enabled: true` 有极高几率直接被机场服务端拒收报错（尤其是服务端用老后端只认原生单流时）！',
          '大文件下载与高带宽速度反而被单条连接拖垮：开启 Mux 把 16 条多线程下载任务全部塞进 `max_connections: 4` 条甚至 1 条底层物理连接里，在受限 BDP 跨国高延环境下，总极限下载带宽经常反倒不如原本独立并行多条连接跑得满！因此 **日常无特定短连接高频握手优化需求时，保持关闭 `multiplex`（或仅留给专业自建 `h2mux` + `padding` 无 Vision 环境）才是黄金法则**！',
        ],
      },
    ],
    references: [
      { title: 'sing-box Multiplex (smux / yamux / h2mux) Protocol Specification', url: 'https://sing-box.sagernet.org/configuration/shared/multiplex/' },
      { title: 'Mihomo Multiplex & Padding Configuration Docs', url: 'https://wiki.metacubex.one/config/proxies/#smux' },
    ],
    internalLinks: [
      { label: '同样因为单连接捆绑引发的弱网卡顿：VLESS gRPC 队头阻塞原理解析', href: '/articles/vless-grpc-multistream-head-of-line/' },
      { label: '为什么多条平行并发才能拉满 BDP 带宽延迟积', href: '/articles/tcp-bdp-bandwidth-delay-product-calc/' },
      { label: 'sing-box 与前沿协议生态专区', href: '/protocols/sing-box/' },
    ],
    faqs: [
      { q: '为什么我在网上看到说打开 `multiplex` 里面的 `padding: true` 可以顺带替代 `xtls-rprx-vision` 实现抗指纹探测，真的吗？', a: '两者完全处在不同的适用层级，不能硬替！如果你自己搭建的普通后端协议是 SS/Trojan 或基础 VLESS-WS 而没用 Vision（且服务器同步升级了支持 sing-box/Mihomo 多路协议框架），打开带 `padding: true` 的 `h2mux` 确实能够借助内部包分块和随机长度混淆一定程度上打乱内层特征；但只要用了标准原生的 `VLESS + Reality + xtls-rprx-vision`，Vision 本身就在零拷贝与首包随机化做得更彻底轻量，**官方明确规定跑 Vision 时必须坚决关闭一切额外客户端 Mux**！' },
      { q: '客户端已经关闭了 Mux，我玩游戏或者开十几个网页并发建连不会把服务器挤爆或者被限吗？', a: '不会的！现代内核即便关闭内层手动 Mux，本身浏览器自带的 HTTP/2 与 HTTP/3 就已经天然支持将同一个网站上的上百个 JS、图片与接口复用到单条浏览器连接上再穿透过去；再加上核心专线本身并发能力充裕，普通人全天候使用压根不需要手动去强加二次客户端复用。' },
    ],
  },
];
