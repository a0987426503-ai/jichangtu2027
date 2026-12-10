import type { PillarArticle } from '../pillars-part1';

export const BATCH_14_ARTICLES: PillarArticle[] = [
  {
    id: 'ART-204',
    slug: 'mihomo-secret-api-localhost-binding',
    title: '为什么 `external-controller` 必须绑定 `127.0.0.1` 并设强 `secret`？内网未授权接管演示',
    summary: '安全警报实录：不少从网盘抄来懒人配置或为了图在手机上方便远程开电脑面板的人，直接写着 `external-controller: 0.0.0.0:9090` 甚至完全把 `secret:` 留空！还原同局域网乃至公网未经授权者如何一秒读光你所有浏览记录、掏空节点 UUID 与篡改出站规则。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/security/',
    diagramId: 'DIAG-15',
    primaryKeyword: 'external-controller secret 安全',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '把 `0.0.0.0:9090` 无密码裸露出去：等于给全咖啡厅开放你电脑的网络最高遥控权',
        paragraphs: [
          '无论是 Mihomo 还是 sing-box `clash_api`，提供的 RESTful API 控制端（通常运行在默认端口 `9090` 或 `9097`）并不是一个只展示漂亮网速图标的只读网页，它实际上拥有**修改你整套代理核心运行态的全部写权限**！',
          '当你为省事写了 `external-controller: 0.0.0.0:9090` 并且没设 `secret` 时，如果把笔记本带入咖啡馆 Wi-Fi、学校宿舍内网或者没配隔离的公司局域网（甚至在云端服务器公网直接起进程忘记防火墙拦截 9090），同一局域网下的任意一位技术爱好者或恶意扫描工具只需向 `http://<你的IP>:9090/connections`、`proxies` 与 `configs` 发几个普通 HTTP 请求——不仅能**实时直播窃听你正连接访问着哪一个银行与聊天站点域名**、**直接在 `GET /proxies` 读出甚至从配置导出你各个节点的原始信息与代理口密码**，甚至只需发送一条 `PUT /configs` 指令即可一秒把你电脑全部网络流量劫持导流进攻击者的恶意监控主机或者故意调成断网！',
        ],
        bullets: [
          '高危暴露面 1（实时连接窥视 `GET /connections` & `/traffic`）：同内网陌生设备直接看穿当前全部流量动向与进程名。',
          '高危暴露面 2（任意热修改配置与出站篡改 `PATCH/PUT /configs` & `PUT /proxies/{group}`）：无需管理员权限即可把你原本安全走专线的银行/开发请求悄悄指去恶意黑节点。',
        ],
      },
      {
        heading: '验证当前监听绑定是否越权并执行本地强化锁定配置（YAML & CLI）',
        paragraphs: [
          '花五秒钟在桌面电脑本机终端敲一下端口检测，如果看见 `0.0.0.0:9090` 或 `:::9090` 而非 `127.0.0.1:9090`，立刻动手修改并添加长随机密码！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '桌面个人机标准绝对零暴露 external-controller 安全设置示范（YAML）',
          code: `# 1. 桌面工作站（Windows/macOS/Linux 笔记本当）严格只准绑定回环 127.0.0.1，决不可设为 0.0.0.0！
external-controller: 127.0.0.1:9090
# 2. 即使仅绑定本机 127.0.0.1，依然强烈建议设定强密码 secret 防止浏览器跨站恶意扫描劫持 (DNS Rebinding / CSRF)！
secret: "Replace-With-32-Char-Random-Token-2027"

# --- 验证方法（运行于本机终端）---
# Linux / macOS: ss -lnt | grep 9090   （健康安全只显示 127.0.0.1:9090，绝非 0.0.0.0:9090）
# Windows PowerShell: Get-NetTCPConnection -LocalPort 9090 | Select LocalAddress,State`,
        },
      },
      {
        heading: '家庭软路由需要从局域网台式机管理界面访问面板时的折中安全规范',
        paragraphs: [
          '当然在 OpenWrt 软路由旁路由网关场景中，你无法在本机桌面上只用路由器自己的 `127.0.0.1`，确实需要跨局域网管理，这时请做好以下三层隔离锁。',
        ],
        bullets: [
          '绝不在无认证条件下公网开端口映射：千万别去主路由设置端口转发把软路由的 `9090` 直接暴露到外网公网 DDNS 供自己在公司控制！真想远程管理家里软路由，安全方案是通过加密的 **Tailscale / WireGuard 内网隧道** 回连回家再用内网地址打开面板。',
          '必须配强长度 `secret` 并精确限定绑在信任的 `LAN` 内网网卡地址：禁止把 `external-controller` 绑定到直接裸对公网拨号的 `WAN` 口，并在防火墙严禁外部 Zone 访问 `9090`。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo External Controller & RESTful Security Docs', url: 'https://wiki.metacubex.one/api/' },
      { title: 'OWASP API Security Top 10: Broken Authentication & SSRF / DNS Rebinding', url: 'https://owasp.org/API-Security/' },
    ],
    internalLinks: [
      { label: '配合 Zashboard / Metacubexd 使用外部面板离线与加密安全操作', href: '/articles/mihomo-external-ui-zashboard-hotkeys/' },
      { label: 'sing-box Clash API 本地绑定与 clash_mode 配置要点', href: '/articles/sing-box-clash-mode-compatibility/' },
      { label: '浏览器、本地网络与客户端运维安全专题', href: '/security/' },
    ],
    faqs: [
      { q: '我在电脑上把 `external-controller` 已经死死绑定在了 `127.0.0.1:9090` 只有自己这台机子能连，为什么还说必须设置强 `secret` 密码？', a: '因为除了同一台机器内可能存在别的低权限普通后台脚本以外，你平时用浏览器逛的未知恶意网站有可能藏着前端 JS 攻击代码（利用 **DNS Rebinding 重绑定或跨站请求试探** 尝试向访客自己电脑本地 `http://127.0.0.1:9090/...` 发请求探测端口！）。一旦设置了高随机强 `secret`（且核心校验 `Authorization: Bearer <secret>` 头），任意不认识密码的陌生网页脚本连门槛都跨不进去一步！' },
      { q: '为什么我在 Windows 使用图形客户端（如 Clash Verge Rev）查看默认配置发现它开了一个叫“命名管道 (Named Pipe)”或者 `Unix Socket` 而不是 TCP 9090 口？', a: '这是现代桌面安全演进的高招！像 Clash Verge Rev 新版在本地通信时早已优先支持通过操作系统内核级别的 **Named Pipe / Unix Domain Socket** 沟通 GUI 与 Mihomo Core，压根不用在网络层开任何可能被其它软件或恶意浏览器脚本扫描到的本地 TCP 端口——安全性相比老版本进一步拉满！' },
    ],
  },
  {
    id: 'ART-205',
    slug: 'webrtc-mdns-ice-candidate-leak-check',
    title: '即使打开代理，WebRTC ICE 候选地址仍可能泄露局域网或真实公网 IP 的浏览器修复',
    summary: '很多用户在开启普通 HTTP/SOCKS 浏览器扩展或仅走规则代理打开检测网页后惊讶发现：“明明网页显示出口 IP 在东京，下面 `WebRTC Leak` 一栏怎么赫然挂着我家的真实中国宽带公网 IP？！”全面解剖 WebRTC STUN ICE 穿洞泄露机理以及 Chrome/Edge/Firefox 的现代安全开关设定。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/security/',
    diagramId: 'DIAG-27',
    primaryKeyword: 'WebRTC IP泄漏 怎么关',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '绕开传统网页代理通道：WebRTC 为什么会跳过系统代理直接去问 STUN 服务器',
        paragraphs: [
          '当你在浏览器打开一个集成有实时语音视频或隐私探测工具的网页时，前端 JS 会利用标准 HTML5 **WebRTC (`RTCPeerConnection`)** 技术尝试收集所有能与外界建立点对点快速通话的网络候选路径——称为 **ICE Candidate Gathering（交互式连接建立候选收集）**。',
          '致命漏洞就潜伏在这套机制与传统代理的分叉中：为了追求极致零延迟语音打洞，浏览器默认把 WebRTC 底层建立在独立的 **原生 UDP 套接字** 之上，它会**完全无视你在系统里打开的“常规 HTTP/HTTPS 系统代理”或 Chrome 扩展代理规则，直接拿着你物理电脑的宽带接口发出一包 UDP STUN 请求去问远端公共 STUN 服务器（如 `stun.l.google.com:19302`）！** 当你家的普通宽带路由器替你回复出这个直连请求，远端 STUN 立马把你的 **真实国内家庭公网 IP** 乖乖告诉了那段网页 JavaScript 脚本——即便你此时正挂着美国代理节点，后台已经瞬间把你的真身定位查清！',
        ],
        bullets: [
          'mDNS 匿名保护与边界：好在现代 Google Chrome / Edge 从较新版本起，对于“本地局域网私有 IP（如 `192.168.x.x`）”不再裸吐数字，而是隐蔽替代成一个随机一次性局部域名 `<uuid>.local`（通过 mDNS 掩护）。**然而，一旦你的计算机直连拥有公网 IP 或绕过代理发出了公网 STUN 探针，你外层的真实公网宽带 IP 依然会被 STUN 原形暴露！**',
          '三防合围策略：1. 在不支持全 UDP 接管的纯代理扩展下，务必修改浏览器 WebRTC 策略；2. 对依赖实时通信或极重视匿名场景，开启支持 `udp: true` 的全身三层 **TUN 模式** 接管所有 UDP 包；3. 或把已知公网泄露性 STUN 域在代理拦截并引导进规范 TUN！',
        ],
      },
      {
        heading: 'Chrome / Edge / Firefox 核心浏览器 WebRTC 泄漏加固精确配置指引',
        paragraphs: [
          '如果你并不是非要用裸体纯浏览器跑 P2P 视频通话，或者希望在没开 TUN 只挂常规代理插件的窗口里做到 **绝对不从真实物理网卡直出 UDP 泄露公网 IP**，Firefox 可以直接内建配置一键拧紧，Chromium 系则可配合开源无害策略配置或启动参数控制。',
        ],
        codeBlock: {
          lang: 'json',
          title: '各主流桌面浏览器阻止 WebRTC 绕过代理泄露真实公网 IP 的核心配置参数（JSON）',
          code: `{
  "firefox_about_config": {
    "setting": "media.peerconnection.ice.proxy_only_if_behind_proxy",
    "recommendedValue": true,
    "effect": "当配置了代理时，强制禁止 WebRTC 绕开代理通道使用直连网卡收集外网候选 IP！"
  },
  "chromium_enterprise_policy_or_flag": {
    "policyName": "WebRtcIPHandling",
    "recommendedValues": [
      "disable_non_proxied_udp",
      "default_public_interface_only"
    ],
    "note": "设为 disable_non_proxied_udp 时，WebRTC 仅允许走代理隧道转发或降级 TCP，彻底根绝直连物理网卡 UDP 偷泄真实公网 IP！"
  }
}`,
        },
      },
      {
        heading: '如果开了全能 TUN 虚拟网卡模式，为什么有时候测试页居然仍报 WebRTC 隐患？',
        paragraphs: [
          '即便启用了桌面端三层 `TUN 模式`，也千万别以为高枕无忧。下面两个细节照样可能透漏出一丝线索。',
        ],
        bullets: [
          '核实节点的 UDP 转发能力与 `stun` 域名分流：如果某些 `stun` 测试服务器地址刚好被写死在了老旧模板的 `fake-ip-filter` + 意外直连规则里（为了照顾国内游戏打洞误放开了全部 `stun.*` 直连 `DIRECT`！），那么浏览器发给国外 STUN 站的包又会溜回你本地宽带直出，瞬间把真 IP 吐出来！**请确认不要把 `stun.l.google.com` 或全通配 `*stun*` 盲目设为全网 `DIRECT`！**（国内游戏只放具体的游戏厂域名即可）。',
          '测试复核站点：改完配置或开齐 TUN 后再访 `https://browserleaks.com/webrtc` 或 `https://ipleak.net`，观察 `Public IP Address` 一栏只显示与当前出口完全一致的唯一机场落地 IP、且无国内运营商 IP 混出即告大功告成！',
        ],
      },
    ],
    references: [
      { title: 'Chromium Enterprise Policy Documentation: WebRtcIPHandling', url: 'https://chromeenterprise.google/policies/#WebRtcIPHandling' },
      { title: 'Mozilla Support & Docs: Firefox media.peerconnection WebRTC Privacy', url: 'https://wiki.mozilla.org/Media/WebRTC/Privacy' },
    ],
    internalLinks: [
      { label: '配合学会看懂 ipleak.net 与 dnsleaktest 完整报告区分假警报', href: '/articles/browser-leak-test-interpret-correctly/' },
      { label: '需要用 ChatGPT 实时语音 WebRTC 时怎样在防漏与通畅间协调', href: '/articles/openai-sora-realtime-voice-udp-ports/' },
      { label: '安全审计、客户端防护与网络隐私专题', href: '/security/' },
    ],
    faqs: [
      { q: '为什么我在浏览器用免费插件一键“彻底禁用 WebRTC (`Disable WebRTC`)”之后，进 Discord 网页语音通话或者在线视频会议就完全黑屏没声音了？', a: '因为禁用全部 WebRTC 就像为了防小偷直接把家门口水泥封死一样，所有依赖现代 WebRTC 音视频引擎的网页端实时通话（如 Google Meet、Web Discord、Zoom Web、ChatGPT 语音模式）都会当场罢工！正确精细的现代安全解法应当是保留 WebRTC 功能本身，在战略层将处理策略调为 **`Disable non-proxied UDP`**（只禁止未走代理的直出 UDP），**并同时开启稳定的支持 `udp: true` 隧道节点的本地 `TUN 模式`**——如此既不泄露半分本地宽带真实 IP，又能畅快打通全系高清网页通话！' },
      { q: '在检测页面里看到 WebRTC 吐出一串类似 `e8f1c9a2-3b4d-45c1-9a88-1234567890ab.local` 的字符，这是泄露了我的信息吗？', a: '完全不是泄露！这正是 IETF 与 W3C 推出的 **WebRTC mDNS 地址混淆保护标准**在完美工作。浏览器已经成功隐藏了你真实的局域网私有 IP（`192.168.1.x`），只生成了一个没有任何跟踪价值的临时随机 UUID `.local` 字符串供同局域网设备协商使用，安全无虞。' },
    ],
  },
  {
    id: 'ART-206',
    slug: 'tls-mitm-self-signed-cert-red-flags',
    title: '永远不要盲目勾选 `skip-cert-verify: true`：图解中间人降级攻击与证书异常定位',
    summary: '很多小白遇节点一报错握手失败、或嫌自建配置写错证书麻烦，就被网上水贴教导一句“无脑全部改成 `skip-cert-verify: true` 万事大吉”！从密码学根本原理拆解这样做的灾难性中间人窃听后果，并教你准确区分“真正该改 SNI 配置”与“遇上中间人劫持危险警报”。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/security/',
    diagramId: 'DIAG-29',
    primaryKeyword: 'skip-cert-verify 安全风险',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '关掉 `TLS` 证书校验等于给防盗门卸下锁芯：中间人只需一张自画假证即可看穿全部隧道',
        paragraphs: [
          '不论你在用 Trojan、VLESS + TLS 还是 Hysteria 2，整条隧道从你家电脑飞向机场服务器这段传输安全性的真正守护神，并不仅仅是 AES 加密算法，而是建立在现代公钥基础设施（PKI）之上的 **服务器身份证书校验机制**：客户端在发走哪怕 1 个字节登录凭据（UUID/Password）之前，必须先验明正身——确认对面那台服务器吐出来的 SSL 证书确切是由全球信任的 CA 机构（如 Let\'s Encrypt / DigiCert）正规签发给指定主机名（`sni`）的，绝不是路边哪个劫持网关假冒顶替的！',
          '一旦你在配置模板或订阅批量覆写中手滑写上了 **`skip-cert-verify: true`**（即等价于告诉代理程序：“管它是谁，只要能加密哪怕对面拿出一张黑客刚刚一秒钟前在本地机器自己画出来的假证书也照样吞下去把密码与账号往里送！”），**中间人攻击（MITM）的大门瞬间敞开**：任何处于公共 Wi-Fi、公司审计网关或者不怀好意的上层 ISP 节点都可以堂而皇之截停你的连线，拿自签名假证冒充你的节点把解密出的你的明文连接意图、甚至未经二度安全保护的内部载荷全部一览无余收进眼底！',
        ],
        bullets: [
          '更严重的可怕关联链：哪怕你连着机场节点后上的是普通 HTTPS 网页（外站由你本机浏览器再次校验内层网站证书），可只要外层隧道关了校验被劫持，**你的机场密码本身、目标访问域名与时间指纹序列全部暴露，甚至部分未走严格 HTTPS 的老系统/接口明文请求直接遭修改注入**！',
          '排查时的铁律心态：**当某条配置突然报 `x509: certificate signed by unknown authority` 或 `certificate is valid for A, not B` 时，它其实是保护你的安全卫士正在尖叫报警！** 绝对不要靠闭上眼睛关闭警报器（设 `true`）来掩耳盗铃，而要立刻查出报警原因。',
        ],
      },
      {
        heading: '出现 TLS 证书报错时的四大常见正当排障原因与修复示范（YAML）',
        paragraphs: [
          '遇到正常节点突然报错证书不可信，绝大部分并非黑客攻击，而是下列四个极常见的工程参数错位或本地时间误差，对照修对即立刻安全绿通：',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '正确保持 skip-cert-verify: false 并校准 SNI 与系统时间的正规排版规范（YAML）',
          code: `proxies:
  - name: "Verified-Secure-Node"
    type: trojan
    # 典型专线架构：server 填写国内入口中转机 IP (如 114.x.x.x)，
    # 而 sni 必须精确写为海外落地节点持有的合法真实域名，绝不留空或写错成入口 IP！
    server: 114.55.10.20
    port: 443
    password: "replace-with-user-secret"
    sni: hk-edge01.example.invalid
    # 安全铁律：始终设为 false；如果证书仍不匹配先核对上面 sni 拼写及本地电脑系统 UTC 时间！
    skip-cert-verify: false`,
        },
      },
      {
        heading: '四大无辜触发证书失败现场速查表',
        paragraphs: [
          '排障时顺手过一遍这四条，99% 的非攻击类证书报警都能稳妥解决而不牺牲安全性。',
        ],
        bullets: [
          '原因一（本地系统时间错乱 >90 秒）：TLS 证书拥有严格生效有效期起止时间（NotBefore/NotAfter），尤其新装电脑双系统时钟少 8 小时或错掉好几年时必定报错证书未生效/过期，校对系统 NTP 时钟立马全好！',
          '原因二（`server` 与 `sni` 错置或机场中转节点缺少 `sni`）：如果连接写的是入口 IP 而忘记写匹配目标证书的 `sni:` 域名，核心拿域名证书去跟一串 IP 地址比对自然报 `x509: cannot validate certificate for 114.x.x.x`，把正确域名填入 `sni` 即可验证通过！',
          '原因三（老旧设备根证书库 `ca-certificates` 太陈旧未更新）：十年前的路由器固件、未更新过的嵌入式 Linux 系统甚至丢失了较新的 Let\'s Encrypt `ISRG Root X1` 根证书，更新系统 `ca-bundle` 软件包即可修复。',
          '原因四（极少部分用自签名私钥的私人自建测试机）：如果是自己搭建且明确不想买域名，现代正统替代做法应该迁移去用 **VLESS + Reality（借用大厂正规证书）** 或在自己客户端仅针对单枚自签证书使用 **证书公钥指纹固定（Fingerprint Pinning）** 而绝不留空全身跳过验证！',
        ],
      },
    ],
    references: [
      { title: 'OWASP Transport Layer Security Cheat Sheet (Never Disable Certificate Validation)', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html' },
      { title: 'Mihomo Security Options: skip-cert-verify & fingerprint pinning', url: 'https://wiki.metacubex.one/config/proxies/' },
    ],
    internalLinks: [
      { label: '深入理解 TLS Alert 40/42/48 证书握手中断错误树', href: '/articles/tls-alert-40-42-48-handshake-tree/' },
      { label: '解决双系统时差与电池掉电造成的 TLS 时间偏差报错', href: '/articles/system-clock-skew-90s-tls-vmess-fix/' },
      { label: '小火箭第三方模块 MITM 信任自签证书的安全防线提示', href: '/articles/ios-shadowrocket-module-script-safety/' },
    ],
    faqs: [
      { q: '为什么有些机场下发给我的节点 YAML 订阅里面，机场官网自己就在每个节点下面带了一行 `skip-cert-verify: true`？这正常吗，能连吗？', a: '这确实是一些图省事、直接用内网动态自建中转或懒于大规模部署合规 ACME 域名证书的中小型面板常见的做法！如果你在订阅源核对确定来源于正经官方面板、且上层访问目标网站依然全程处于浏览器严格的端到端 HTTPS 加密保护下（即你打开的银行、Google、GitHub 站点自身由你本机浏览器再验一遍正牌全球 CA 证书），你的网页登录密码与真实交互内容本身并不因此轻易泄露——但外层隧道确实在理论上丧失了抗机场中间入口段 MITM 劫持能力。更稳健的高透明度节点（比如合规标准证书配妥与 VLESS Reality / IEPL 私线严谨签名机制）能彻底免除此类折中隐患，尽量不在不明公共野鸡 Wi-Fi 下信任来历不明且带有跳过校验的未知网络线路。' },
      { q: '如果我自己在家里纯测试自签了一个 `Hysteria 2` 服务端，不想给所有人开 `skip-cert-verify: true` 又没买域名该怎么安全连？', a: '最简洁安全的自建解法就是采用 **证书 SHA-256 指纹锁死 (`fingerprint: "<你的证书SHA256>"`)**（Mihomo 与 sing-box / Hysteria 2 客户端均原生提供支持）！虽然服务器没挂公网域名 CA 证书，但你只在自己客户端配置里精确钉死那枚唯一私钥的 SHA-256 哈希，既不必关掉校验也不需要额外买域名，而且哪怕黑客拿着别的任意假证来拦截同样一秒被客户端当场拒杀！' },
    ],
  },
  {
    id: 'ART-207',
    slug: 'browser-multi-profile-proxy-isolation',
    title: '多账号工作区彻底隔离：Chrome/Firefox 独立 Profile 配合独立代理监听端口方案',
    summary: '很多自由职业者、独立开发者与运营人员需要同时管理多个独立海外账号（如个人研发号、公司客户号、主备用大模型工作台），绝不能全都混在同一个浏览器窗口切换账号！教你用原生 **Chrome `--user-data-dir` / Firefox `-P`** 结合 **Mihomo 多端口隔离** 做到 Cookie、LocalStorage 与出口 IP 彻底物理三隔离。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/security/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'Chrome 多开 独立代理端口',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '为什么开“无痕隐私窗口”或者装切换代理插件远达不到真正的工作区隔离',
        paragraphs: [
          '当同一台电脑里既挂着你的个人主力 Google/GitHub/Claude 账号，又想稳定管理另一位客户的独立运营号或海外独立站点后台时，很多人习惯性地只用一个浏览器配个“隐私无痕标签”来回切——或者在同一个浏览器装个代理插件点一点把整套浏览器的全窗口全换掉出口地区。',
          '这类偷懒方法存在两大致命缺陷：**第一，同浏览器内存隔离不彻底且插件共用泄露痕迹**——普通“Chrome 同库切多用户卡片 (Profile 1 / 2)”虽然勉强分开了 Cookie 文件，但只要它们共用同一个浏览器全局系统代理设置，点开卡片 B 的那一刻卡片 A 还在后台挂着的所有 WebSocket 与静默心跳标签瞬间全部一起换了出口 IP 引发跨区并发冲突！**第二，频繁来回在主界面点插件换线路，极易出现忘记切回去造成两个账号撞在同一时刻同一秒同 IP 登录、或者误拿错的地区打开了严苛账号！** 最干净彻底零依赖的工程级解决方式，是将 **操作系统级独立用户数据目录（独立二进制进程沙盒）** 与 **Mihomo `listeners` 独立固定端口** 一一刚性绑定写死在快捷方式之中！',
        ],
        bullets: [
          '绝对零串台隔离度：Work-US 快捷方式永远固定只读 `D:\\BrowserSandboxes\\Work-US` 数据盘并永远死锁在 `127.0.0.1:7891`（美区专属出口）；Work-JP 快捷方式永远固定只读 `D:\\BrowserSandboxes\\Work-JP` 并死锁 `127.0.0.1:7892`（日本专属出口）——哪怕两个窗口并排放在桌面上同时干活，两个浏览器进程连半字节缓存、本地存储和出口 IP 都毫无交集！',
          '免装第三方可疑代理扩展插件：直接调用浏览器原生命令行参数生效，绝不给任何高权限浏览器拓展接触网页内容和表单数据的机会！',
        ],
      },
      {
        heading: 'Windows 与 macOS 一键生成永久隔离独立出口工作区快捷方式配置',
        paragraphs: [
          '配合我们前面在 `ART-109` (`Mihomo listeners`) 搭建好的本地隔离多端口体系，在桌面创建下面两行脚本或快捷方式，点哪扇窗就进哪座安全屋！',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows 创建彻底隔离用户目录与专属代理端口的独立 Chrome 实例（PowerShell）',
          code: `# 1. 实例化【Work-US 独立工作区】：数据彻底隔离且网络出口强锁美国端口 7891
#    注意 <-loopback> 保持本地 localhost 回调畅通不被劫持！
Start-Process "chrome.exe" -ArgumentList \`
  '--user-data-dir="D:\\Workspaces\\Chrome-US"', \`
  '--proxy-server="http://127.0.0.1:7891"', \`
  '--proxy-bypass-list="<-loopback>"', \`
  '--no-first-run'

# 2. 实例化【Work-JP 独立工作区】：并排同时打开互不打扰，网络出口强锁日本端口 7892
Start-Process "chrome.exe" -ArgumentList \`
  '--user-data-dir="D:\\Workspaces\\Chrome-JP"', \`
  '--proxy-server="http://127.0.0.1:7892"', \`
  '--proxy-bypass-list="<-loopback>"', \`
  '--no-first-run'`,
        },
      },
      {
        heading: '如果桌面端开着全局 `TUN 模式`，命令行 `--proxy-server` 会不会和外层 TUN 撞车失效',
        paragraphs: [
          '这是一个极高频的好问题：答案是**不仅不会冲突，反而相得益彰协同得天衣无缝**！',
        ],
        bullets: [
          '环回优先生效机理：哪怕你电脑开着全系统 `TUN` 接管其余所有软件，一旦专属浏览器带着 `--proxy-server="http://127.0.0.1:7891"` 启动，它会主动直接通过系统本机环回接口（`127.0.0.1` 不走三层 TUN 默认路由！）把全部网络流量交给你的 `7891` Listener 口！从而确保这个窗口无视你主配置其他规则变化，稳死在专属出口；而你电脑上的其他日常工具照常走你的 `TUN` 透明规则！',
          'Firefox 等价隔离操作建议：在 Firefox 执行 `firefox -no-remote -ProfileManager` 先创建各自独立的 Profile 文件夹，并在每个独立 Profile 内部自带的「设置 -> 网络设置」手动填入对应 `127.0.0.1:7891` HTTP/SOCKS 端口并勾选「使用 SOCKS v5 时通过代理进行 DNS 查询」即可实现同样彻底的互不干扰独立进程！',
        ],
      },
    ],
    references: [
      { title: 'Chromium Project: User Data Directory & Multi-Profile Isolation', url: 'https://chromium.googlesource.com/chromium/src/+/main/docs/user_data_dir.md' },
      { title: 'Mozilla Support: Profile Manager & Separate Proxy Configurations', url: 'https://support.mozilla.org/en-US/kb/profile-manager-create-remove-switch-firefox-profiles' },
    ],
    internalLinks: [
      { label: '后台支撑配置核心：Mihomo listeners 开设 7891/7892 端口', href: '/articles/mihomo-listener-multi-inbound-isolation/' },
      { label: '配合了解为什么跨境电商多店铺依然不能仅仅依赖普通机场共享出口', href: '/articles/crossborder-erp-amazon-shopify-isolation/' },
      { label: '高风控 AI 账号固定出口纪律最佳实践', href: '/articles/claude-strict-risk-single-exit-discipline/' },
    ],
    faqs: [
      { q: '如果我直接点击 Chrome 里面自带的头像按钮切换不同的谷歌账号（Profile），为什么上面说这不如新建 `--user-data-dir` 目录安全隔离？', a: '因为直接在同一个默认 `User Data` 目录里面用头像切换分身虽然能建出 `Profile 1` 和 `Profile 2` 把各自书签扩展分开了，但它们属于**同一个共享母浏览器主进程池与共享网络配置底座**——你在 Chrome 里只要通过全局设置或普通 `--proxy-server` 启动窗口，如果母进程已经开着 `Default` 窗口在运行，后续从系统默认打开新 Profile 依然会并入老主进程直接无视你的新代理端口参数！只有赋予完全独立的 `--user-data-dir` 物理路径，操作系统才会真正为它开辟一个独立全新的进程隔离沙盒实例并严格听从各自独立的 `--proxy-server` 参数！' },
      { q: '为什么我在桌面把图标换成了独立工作区，但是有时候点击微信/邮件里的链接自动呼起那个工作区打开了陌生网页，把我的纯净环境弄乱了？', a: '非常细心的观察！Windows 默认会把系统默认浏览器绑定到一个没有带 `--user-data-dir` 的主常规注册入口；请务必把你自己的“主力日常大杂烩浏览器”留在系统默认关联，而专用的 `--user-data-dir` + 固定代理端口工作区快捷方式**不要去点“设为系统默认浏览器”**，这样点任意外链绝不会意外跳进你的高纯净独立工作区窗口中造成交叉污染！' },
    ],
  },
  {
    id: 'ART-208',
    slug: 'privacy-email-alias-payment-hygiene',
    title: '注册机场面板的隐私卫生清单：专用别名邮箱、独立强密码与付款凭证保留边界',
    summary: '很多用户对所有网站都用着同一组实名大号邮箱甚至同一套核心银行密码，万一某一个小站点或旧服务发生撞库脱库瞬间危及全部数字身家！梳理科学合规的数字账户隐私卫生规范：从别名邮箱分发、高随机密码管理器隔离到留存清晰核查订单凭证的安全底线。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C6',
    hubPath: '/security/',
    diagramId: 'DIAG-04',
    primaryKeyword: '注册机场 邮箱 隐私安全',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'guangsuyun'],
    sections: [
      {
        heading: '最小关联原则：把“日常主力社交与银行身份”与“第三方工具订阅”彻底切开',
        paragraphs: [
          '在日常网络工具与各类边缘 SaaS 订阅使用过程中，安全事故往往并非发生在连接传输层，而是出自最容易忽视的 **“身份撞库与实名关联泄露”**：例如把日常绑着全部国内金融资产、工作简历与实名手机号的常用邮箱拿去注册各类外部技术站点，并且为了好记顺手填了一模一样的通用密码！',
          '一旦任何一家普通第三方网站后台存在陈旧漏洞发生数据泄露，黑产拿走这组 `邮箱 + 明文/弱加密密码` 去自动化测试撞库，你全网的重要服务都有沦陷风险。建立一套现代基础隐私卫生（Privacy Hygiene）只需要极低的零成本投入——核心只需坚持三条简单习惯：**1. 邮箱地址按用途别名隔离；2. 绝对杜绝任何网站共用同密码（全部交给本地加密密码管理器生成 20 位以上无规律密码）；3. 在官网保留合规消费记录与本地订单凭证时不暴露额外隐私字段！**',
        ],
        bullets: [
          '专用邮箱别名技巧：利用主流邮箱自带的合法隔离特性（如苹果 iCloud+「隐藏邮件地址」、Mozilla Firefox Relay、SimpleLogin 或独立注册一枚专门只收技术账单通知、与你微信/日常社交绝不混用的副邮箱账号）进行区分。',
          '警惕某些支持随意填写虚构假邮箱却忘记验证码保护导致后期没法改密的弊端：如果你注册某家靠谱长期主机/机场服务并考虑未来可能转年付（比如如 #1 环球梯或 #11 闪跃），千万别随便瞎敲一个根本不存在的随机假邮箱 `123@aaa.com`，否则以后面板找回密码、接收系统变更或停机重置邮件时完全收不到任何信件！用一个**你自己真正掌控能收信、但与核心工作生活身份完全独立分割出来的专用副邮箱/别名**才是正解！',
        ],
      },
      {
        heading: '账号隔离安全自检四维表单（JSON Schema 参考模型）',
        paragraphs: [
          '将下面这套账户安全习惯录入你的密码库（Bitwarden / 1Password / KeePassXC）记录规范里，长期使用心无波澜。',
        ],
        codeBlock: {
          lang: 'json',
          title: '数字账号注册与账单凭证管理安全卫生准则（JSON）',
          code: `{
  "accountHygieneChecklist": {
    "1_isolatedEmailAlias": "使用专属可收信别名/独立工作副邮箱（切勿用绑死国内实名或常用公司办公邮箱）",
    "2_uniqueRandomPassword": "密码管理器自动生成 >= 18 位高熵随机独立密码，禁止跨站复用",
    "3_twoFactorAuth": "若面板支持标准 TOTP 2FA 验证，优先启用以防止单密码泄露被重置订阅",
    "4_paymentReceiptBoundary": "仅从本站锁定官方链接或正规入口下单并留存平台订单号截屏；绝不向外透露含支付身份的截图"
  }
}`,
        },
      },
      {
        heading: '支付渠道与留存订单截图的隐私与防诈细节',
        paragraphs: [
          '核对付款页面以及平时向网站客服或社群求助时，注意下面两处极易泄露信息的坑。',
        ],
        bullets: [
          '警惕防篡改假支付网关与域名跳转：进入结账页面填写诸如光速云 `AMM` 优惠码等操作前，先目视检查地址栏域名确认正是你从正规目录核实进入的官方站本身且有有效 HTTPS 小锁，不给不明弹窗弹出的野鸡二维码随意扫码付款！',
          '向工单/群友截图求助时的必须涂抹区域：除绝对不能露出完整订阅 URL token 外，截订单详情时顺手涂抹掉真实姓名与具体支付流水条形码末尾敏感个人账号信息，仅留出平台内部对应的「订单编号」供官方客服查询即可。',
        ],
      },
    ],
    references: [
      { title: 'NIST SP 800-63B Digital Identity Guidelines (Password Hygiene)', url: 'https://pages.nist.gov/800-63-3/sp800-63b.html' },
      { title: 'Electronic Frontier Foundation (EFF): Surveillance Self-Defense Basics', url: 'https://ssd.eff.org/' },
    ],
    internalLinks: [
      { label: '万一订阅 URL Token 不慎泄露后的应急重铸止损步骤', href: '/articles/subscription-url-exposure-blast-radius/' },
      { label: '下单结账前必须留档截图的 4 个账务关键核对字段', href: '/articles/hidden-fee-and-renewal-price-lock/' },
      { label: '安全、风控隔离与账户保护专栏', href: '/security/' },
    ],
    faqs: [
      { q: '使用 iCloud「隐藏邮件地址」或 Firefox Relay 生成的随机别名邮箱去注册面板后，以后我换新机场或者邮箱服务停用怎么收账单重置密码？', a: '正规可靠主流别名平台（苹果原生 iCloud+ 隐藏邮件、SimpleLogin/Proton Pass、Fastmail Masked Email）只要你的主账号还在，别名是**永久转发直达你真实主邮箱且可随时在管理台暂停/重启的**，哪怕对方官网发重设密码信也稳稳收得到！千万不要用那些公网共享免密码临时十分钟收件箱（`10minutemail`）去注册长期付费账号——任何人过了十分钟打开同一个临时名字就能顺手点忘记密码劫走你的全部服务余额！' },
      { q: '为什么强调不要使用“公司内部邮箱 (`name@company.com`)”注册外部第三方账号？', a: '因为除了明确将你的真实职业单位信息直接绑定在第三方日志库之外，一旦离职公司 IT 收回企业邮箱，你就永久丧失了账号找回和变更凭据的能力；且部分企业邮箱网关会定期审计与拦截外部网络服务发的通知邮件。把私人研发与订阅通通隔离在独立非实名可控私人邮箱体系内，是极其基础的数字健康底线。' },
    ],
  },
  {
    id: 'ART-209',
    slug: 'corporate-edr-endpoint-dlp-boundary',
    title: '公司配发电脑装有 EDR/DLP 监控软件时切勿混用个人代理：合规边界与物理隔离',
    summary: '很多上班族习惯带自己笔记本之外、或直接就在公司配发的企业办公电脑上偷偷安装个人机场客户端顺便看资料/用个人 AI。从现代企业安全基础设施 **EDR（终端检测与响应）** 与 **DLP（数据防泄漏）** 底层工作原理给你划清不可逾越的职业与合规边界：彻底看懂物理隔离为什么远胜过侥幸心。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/security/',
    diagramId: 'DIAG-05',
    primaryKeyword: '公司电脑 可以用个人机场吗',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '装在公司电脑系统内核里的眼睛：EDR 与企业 DLP 真正看得见什么',
        paragraphs: [
          '在稍微注重信息安全的中大型企业（尤其是科技、金融、研发与跨国机构），公司统一发放的 Windows/Mac 办公电脑在出厂交到你手里之前，几乎全部强制预装了 **MDM 设备管理配置文件、企业根证书（TLS 审计代理）、DLP（数据防泄漏驱动）以及 EDR（终端威胁检测引擎，如 CrowdStrike / SentinelOne / 各类国内企业安全终端）**。',
          '很多员工天真地以为：“我挂了一个外部暗号机场或开个无界面便携版就能瞒过公司路由器看外网资料了吧？”这是极其危险且天真的幻想！**现代 EDR / DLP 直接运行在公司电脑本地的操作系统的最底层 Kernel Ring 0 驱动之上**：不管你用了什么最新加密协议、不管你开了便携 U 盘版还是 TUN 模式——**只要是在公司电脑系统上运行了未知二进制程序（`mihomo.exe` / `v2ray`）、在本地网卡创建了未备案 `Wintun` 虚拟网卡、向未知外部节点 IP 建立了长期持续大流量加密通道，甚至哪怕只是你电脑里复制进去了个人敏感配置文本——本地终端安全传感器会在毫秒级直接上送进程全路径、命令行参数、连接目标 IP 与域名记录给公司 SOC 安全审计台触发红灯告警！** 更甚者，如果在公司电脑同时登上了个人私有账号与个人订阅，还可能因为内网数据合规或个人隐私在公司受管机器上遭到审计留痕造成双向严重损伤！',
        ],
        bullets: [
          '企业电脑三大合规铁律：1. **绝不在公司配发的受管物理终端安装个人未授权任何网络代理客户端或私改虚拟网卡驱动**；2. **绝不把个人私人订阅、私人主力账户密码登录在公司配发计算机浏览器中**（企业管理员策略有权随时远程镜像或审计其资产内缓存与 TLS 解密浏览记录）；3. 如有合法涉外业务或海外技术查证刚需，走企业 IT 审批通过合规企业办公网关出口！',
          '真正的物理空气隔离（Air-Gap）：**工作归公司电脑（严格纯洁遵循公司合规内网与办公工具），个人学习、个人 AI 辅助研究与私人娱乐完全留在自己的手机或私人家用电脑之上！**',
        ],
      },
      {
        heading: '职场人安全合规“物理双机工作法”职责划界模型',
        paragraphs: [
          '哪怕因为开发方便偶尔需要在两台物理机器旁边互相切屏，也绝不要为了省几百克背包重量而踩破安全边界。下方明确划分两个完全隔离的物理域。',
        ],
        codeBlock: {
          lang: 'json',
          title: '职场双设备物理隔离安全边界模型清单（JSON）',
          code: `{
  "workspaceSegregationPolicy": {
    "corporateManagedLaptop": {
      "allowed": ["公司批准办公软件", "企业 VPN/MDM 内置网络", "官方合规白名单研发库"],
      "strictlyForbidden": ["第三方便携/安装代理客户端", "私下注入个人订阅 token", "强绕公司安全 DNS/TLS 审计"]
    },
    "personalBringYourOwnDevice": {
      "network": "个人自用手机/笔记本连接个人热点或居家私有网关",
      "usage": "个人开源项目学习、个人付费订阅及 AI 对话工具（与公司商业机密代码严禁混传！）"
    }
  }
}`,
        },
      },
      {
        heading: '如果你曾经不小心在公司电脑测试安装过个人客户端的妥善收尾',
        paragraphs: [
          '对于已经了解潜在合规隐患、准备立即将公司办公设备清洗归位的同学，按规范流程干干净净撤离即可。',
        ],
        bullets: [
          '完全卸载所有个人非办公工具并清理本地残留虚拟网卡驱动（参考前文 `pnputil` 清洁命令确保无灰名残余），同时登录外部个人邮箱/机场面板重置个人口令及订阅 URL Token。',
          '注意同样不要反向拿公司内部专有商业源代码随便往个人设备上的公网免费 AI 平台（或未签合规保密协议的外网工具）里整段复制粘贴上传，恪守职业安全底线才能长久安心成长！',
        ],
      },
    ],
    references: [
      { title: 'NIST SP 800-46: Guide to Enterprise Telework, Remote Access, and BYOD Security', url: 'https://csrc.nist.gov/pubs/sp/800/46/r2/final' },
      { title: 'OWASP Endpoint & Corporate Boundary Security Best Practices', url: 'https://owasp.org/' },
    ],
    internalLinks: [
      { label: '在纯私人可信便携环境使用 U 盘无痕配置（仅限本人授权非监控临时用机场景）', href: '/articles/windows-portable-usb-proxy-sandbox/' },
      { label: '如何利用公司设备外自己的 Linux 笔记本通过 NetworkManager 无感切环境', href: '/articles/linux-networkmanager-dispatcher-auto-switch/' },
      { label: '浏览器、账号与运维合规边界安全专区', href: '/security/' },
    ],
    faqs: [
      { q: '我是用自己买来的私人笔记本电脑连公司开放的访客 Wi-Fi，这也会触发公司安全部门报警吗？', a: '这要严格看你所在单位对自带设备（BYOD）的网络使用政策以及你接的是哪一套 Wi-Fi！如果连的是公司明确向员工开放手机和个人电脑用的 Guest/BYOD 外网线，你的电脑里没装过公司监控软件且不越权嗅探扫描公司内网，一般仅仅是一个普通外网连接流量（当然依然须遵守公司员工手册和网络安全规定，绝不可把公司生产网接入口乱接私搭外网通道形成内网桥接旁路泄露！）；绝大多数组织严禁的是**私自接入公司内部办公生产网口且未报备私连外部未知代理通道导致内网与外网直通搭桥**。' },
      { q: '为什么公司电脑明明只是我下班带回自己家里连自家 Wi-Fi，IT 后台还是有可能发现我开了个人客户端？', a: '因为现代公司电脑安装的 **EDR/MDM 终端防护软件只要一连上互联网（哪怕是你家里自家路由器 Wi-Fi！）**，它的遥测代理守护进程就自动走 HTTPS 往公司云端控制台不断汇报终端运行进程哈希、新建驱动加载、高危网络安全事件和异常隧道连接记录！因此“带回家连自家网就不算在公司里”是完全错误的旧认知，受管设备无论在哪里运行都处于设备资产监管边界之内，最稳妥永远是公私硬件彻彻底底分开。' },
    ],
  },
  {
    id: 'ART-210',
    slug: 'public-wifi-captive-portal-proxy-safety',
    title: '咖啡厅/机场/酒店公共 Wi-Fi 先过认证门户再开代理的正确顺序与 ARP 防护提示',
    summary: '出差旅行连上机场、高铁站或连锁酒店公共免费 Wi-Fi 之后，明明系统已显示连上无线信号，可开着代理软件的手机电脑弹不出手机号验证网页、又谁都连不上直接全死！详述 **Captive Portal（强制认证门户）先通后开代理机制** 及公共开放 Wi-Fi 的 ARP 防嗅探加固步骤。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C6',
    hubPath: '/security/',
    diagramId: 'DIAG-30',
    primaryKeyword: '公共WiFi 认证 代理顺序',
    relatedBrandIds: ['jilian', 'huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为什么开着 TUN 或 Fake-IP 连酒店 Wi-Fi 会彻底锁死认证跳转门户',
        paragraphs: [
          '所有酒店、咖啡馆、商场与机场航站楼公共 Wi-Fi 在你第一次接入尚未输入手机验证码或房间号点击“上网”之前，路由器网关处在严格的 **Captive Portal（强制门户隔离状态）**：它会丢弃你向互联网发起的一切真实外部数据包，仅仅允许本机局域网内明文请求特定的认证网关 IP（或挟持你发往 `captive.apple.com` / `msftconnecttest.com` 的明文 HTTP 80 探测包并强行 `302 重定向` 跳转到一个本地内网登陆页如 `http://10.20.0.1/login` 或 `portal.hotel.local`）。',
          '此时倘若你电脑/手机早已把 **代理客户端的 `TUN` 与 `Fake-IP` 全天候常开挂着**：一连上酒店 Wi-Fi，系统刚去探测 `captive.apple.com` 或 `connectivitycheck.gstatic.com`，就被你自己本机客户端的 Fake-IP 一秒抢答截走给了虚拟地址 `198.18.0.x` 并一股脑企图推往那根本还没通外网的远端机场节点！酒店认证网关收不到你的明文探测，也弹不出认证页面；就算你强行在浏览器输 `1.1.1.1` 想撞出来，也因为本地 DNS 被挂空而超时卡死！',
        ],
        bullets: [
          '黄金连接三步序：**1. 连公共 Wi-Fi 前先彻底暂停（Disconnect/关闭）代理客户端开关与 TUN；2. 等手机/电脑顺利弹出酒店/咖啡馆认证登录门户并点完确定验证能够正常打开百度/微信之后；3. 再次点击打开代理客户端连入可靠机场专线加密保护你的全部后续公网浏览流量！**',
          '为什么在公共 Wi-Fi **极其有必要** 在认证后立即全程开加密代理：公共开放热点往往未加密或同网段全员互通，使用严格验证证书 (`skip-cert-verify: false`) 的正规专线代理（加上自身网页 HTTPS）能完美为你包裹起全部通信，抵御同咖啡馆里隔壁桌恶意的 ARP 欺骗投毒与嗅探！',
        ],
      },
      {
        heading: '把苹果/微软/安卓网络状态探测域加入 `fake-ip-filter` 提升认证弹出率',
        paragraphs: [
          '如果你不想每次出差换个地方都要手忙脚乱关掉再重开代理，或者偶尔遇到在开着代理连新热点忘记先关时依然希望能尽快唤起系统认证门户弹框，至少要把各大操作系统原生的 Captive Portal 连通检测域名列入 `fake-ip-filter` 放行真实直连！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '保留操作系统 Captive Portal 门户检测域名不进 Fake-IP 便于弹出酒店 Wi-Fi 认证页（YAML）',
          code: `dns:
  fake-ip-filter:
    # Apple iOS/macOS 强制门户检查域
    - "captive.apple.com"
    # Microsoft Windows 10/11 NCSI 连接感知域名
    - "www.msftconnecttest.com"
    - "dns.msftncsi.com"
    - "www.msftncsi.com"
    # Android / Chrome 系统连网认证检测域
    - "connectivitycheck.gstatic.com"
    - "connectivitycheck.platform.hicloud.com"
    - "+.lan"
    - "+.local"`,
        },
      },
      {
        heading: '公共热点使用期间的三项额外安全防护守则',
        paragraphs: [
          '顺利通过认证挂上加密机场之后，面对复杂的公共无线网环境多留一分安全意识就能远离意外损失。',
        ],
        bullets: [
          '切记立即核实桌面客户端的「允许局域网共享 (Allow LAN)」与 `external-controller` 处于全关闭 / 只绑 `127.0.0.1` 状态——在开放 Wi-Fi 里留着 `0.0.0.0:7890` 等于请整层楼旅客帮你跑代理流量！',
          '将 Windows 网络配置文件确认保留在 **「公用网络（Public Network）」**（启用完整防火墙阻断局域网入站文件共享、SMB 445 端口等扫描探测），千万别点成“专用网络”。',
          '始终保持代理配置里 **`skip-cert-verify: false`** 并确保系统时间准确：公共 Wi-Fi 正是中间人劫持高发区，严密证书校验绝不可放水！',
        ],
      },
    ],
    references: [
      { title: 'RFC 8910: Captive-Portal Identification in DHCP and Router Advertisements', url: 'https://www.rfc-editor.org/rfc/rfc8910' },
      { title: 'Microsoft Learn: Network Connectivity Status Indicator (NCSI) & Captive Portals', url: 'https://learn.microsoft.com/en-us/windows-server/networking/ncsi/ncsi-overview' },
    ],
    internalLinks: [
      { label: '出差住酒店开 TUN 弹不出 Wi-Fi 认证页一步到位故障实操流程', href: '/articles/captive-portal-hotel-wifi-login-trap/' },
      { label: '公共无线下封堵 0.0.0.0:9090 未授权接口泄露的必要性', href: '/articles/mihomo-secret-api-localhost-binding/' },
      { label: '六层逐级定位排查决策树详解', href: '/articles/six-layer-troubleshooting-decision-tree/' },
    ],
    faqs: [
      { q: '为什么我在上面把 `captive.apple.com` 和 `msftconnecttest.com` 放进 `fake-ip-filter` 甚至规则 `DIRECT` 之后，连着酒店 Wi-Fi 开代理有时还是弹不出登录页？', a: '因为某些老酒店/高铁 Wi-Fi 的 Captive Portal 路由器不仅仅是 hijack 这两个检测网址——它会直接用极其粗暴的策略在你未认证前直接劫持全部的 UDP 53 DNS（返回它自家门户的内网 IP，例如 `10.10.0.1`）并且丢弃一切 `DoH / DoT` 加密解析请求！而此时你的代理客户端还一直死倔着去向 `https://223.5.5.5/dns-query` 发加密解析自然卡死！**因此最彻底无脑的动作永远是：连接陌生公共 Wi-Fi 先花 5 秒彻底断开代理客户端 -> 用直连一秒弹出认证登录 -> 点开认证能上百度 -> 立刻开代理恢复加密上网！**' },
      { q: '如果连了酒店公共 Wi-Fi 后，我在手机/电脑上开着安全的正规代理，本地黑客能偷看到我发给海外代理的数据吗？', a: '在本地 Wi-Fi 到机场服务器这最危险的一段开放无线网链路里，只要你连的机场本身使用正规强加密现代协议（VLESS/TLS/Trojan 等且没有关掉证书校验），数据包从你电脑网卡出去的一瞬间就已经加了高强度加密，同 Wi-Fi 下恶意嗅探和 ARP 偷听的人拿到手只是一堆完全无法破解的加密密文。只是如前所述一定记得关掉 `Allow LAN` 并保持系统“公用网络”防本地端口扫描攻击！' },
    ],
  },
  {
    id: 'ART-211',
    slug: 'free-shared-nodes-honeypot-risk-analysis',
    title: '为什么网上免费共享节点与合租拼车账号极易触发连坐封号与流量嗅探？风险解剖',
    summary: '互联网总有人追求“一分钱不花薅免费节点分享池”或者去某鱼买 2 块钱 10 人大杂烩拼车！从技术底层解剖未知免费公开共享节点作为 **恶意流量蜜罐（Honeypot）** 的明文监听/劫持原理，以及合租拼车引发的连坐封控、账号关联盗密危机，对比合规超低门槛自主订阅安全账。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/security/',
    diagramId: 'DIAG-04',
    primaryKeyword: '免费节点 机场拼车 风险',
    relatedBrandIds: ['jilian', 'huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '免费节点往往是最昂贵的陷阱：出口管理员在服务器端看得见什么',
        paragraphs: [
          '当你在某贴吧、Telegram 频道或者网页爬取仓库白嫖来一条号称“永久高速免费分享节点”的 VLESS/SS 链接粘进客户端连上去时，请花三秒钟想一个极其严肃的网络物理现实：**代理协议（VLESS/Trojan/SS）只负责加密“从你电脑到达那台代理节点服务器之间”的数据管道；一旦到达代理服务器本身解密后去访问真正目标互联网时，那位免费提供节点给你用的匿名陌生老板完全就是你全部网络访问的终极出口网关与系统级网关！**',
          '虽然全站现代 HTTPS 站点本身具有端到端 TLS 加密，但陌生免费节点与恶意运营的蜜罐（Honeypot）依然可以零成本大面积实施三类恶行：**1. 完整收集你通过它访问的每一个明文 DNS 请求和 HTTPS 目标站点 SNI 时序、用户浏览器习惯甚至顺手劫持非加密 HTTP 接口下载（替换你下载安装包或注入挖矿/恶意外链 JS）！2. 结合某些极危险引导下载的恶意配套客户端直接偷取你的浏览器 Cookie！3. 在合租拼车大锅饭里：同车陌生人用同一个节点做垃圾发帖、恶意爬取、撞库或违法操作，整个出口 IP 和同源账单在几小时内连坐拉黑，甚至你的 Google/AI 账号和刚登录上的各种开发者账号全部被那颗烂透的 IP 标记连坐封杀！**',
        ],
        bullets: [
          '蜜罐经典手法：免费放出极快延迟的所谓“纯公益节点”，吸引大量人群挂上去登录账号与拉开发依赖或甚至借机观察流向与修改非 HTTPS 明文请求内容，随时存在“下毒投包 + 收集全网习惯”隐患。',
          '拼车合租的隐形崩溃：几块钱和一群素不相识陌生人拼同一张订阅账号，不仅随时有人凌晨猛开 PT / 多线程爬虫一晚干光全组 100GB 让所有人整月断网，一旦触发并发 IP 超限整车当场直接被机场后台风控注销清退！',
        ],
      },
      {
        heading: '用极低门槛独立自主账号对比“白嫖与拼车”的真实安全收益算账',
        paragraphs: [
          '看清核心 20 家品牌的入门台阶后你就会发现：**为了省那区区几块钱去承受蜜罐监听与连坐封号，是全世界性价比最低的风险交易！**',
        ],
        codeBlock: {
          lang: 'json',
          title: '核心低门槛独立正经专线 vs 网上野鸡免费共享/合租拼车风险与投入对照（JSON）',
          code: `{
  "comparison": {
    "wildFreeNodesAndSharedCarpool": {
      "cost": "¥0 ~ ¥3 / month",
      "reliability": "随时跑路、限流或同车人 1 小时用爆全部配额",
      "ipRisk": "极高风控，AI/Google 极其易遭连坐秒封或蜜罐审计降级修改明文",
      "accountIsolation": "零隔离，订阅随时互踢甚至遭遇恶意共享"
    },
    "legitimateCoreEntryAccount": {
      "examples": ["#7 极连云 ¥9.9/60GB", "#17 可信云 ¥15/60GB", "#1 环球梯 ¥19/120GB"],
      "cost": "¥9.9 ~ ¥19 / month（低至每天 0.3 元）",
      "reliability": "私有专属订阅凭证 Token，IEPL/IPLC 独立配额保障随时可控",
      "accountIsolation": "独享账单统计、自主随时可重置 UUID 防泄"
    }
  }
}`,
        },
      },
      {
        heading: '如果过去用过野鸡免费节点，应采取的清理与止损检查动作',
        paragraphs: [
          '哪怕只是出于好奇连过一两次未知公开免费节点池，花两分钟清理一下残留配置也是对自己数字资产的负责。',
        ],
        bullets: [
          '彻底删除全部来源不明的免费公共聚合订阅节点与第三方不明客户端分流规则脚本（防止里面藏着悄悄篡改规则把网银或特殊网址导去未知 IP 的后门规则条！）。',
          '确保你从头到尾使用的唯一软件来自 GitHub 原生开源仓核验过 SHA-256 的正规客户端，并且核心通信目标站始终严守强制纯 HTTPS 与有效 CA 验证。',
        ],
      },
    ],
    references: [
      { title: 'EFF: Choosing a Secure Network Proxy / VPN Threat Model Guidelines', url: 'https://ssd.eff.org/module/choosing-vpn-thats-right-you' },
      { title: 'Cloudflare Learning: HTTPS & MitM Risks on Unverified Gateways', url: 'https://www.cloudflare.com/learning/ssl/why-use-https/' },
    ],
    internalLinks: [
      { label: '全站最低独立正经专线入门门槛：极连云 ¥9.9 深度剖析', href: '/articles/jilian-9-9-trojan-entry-scenarios/' },
      { label: '比合租更划算合法：家庭内部单屋自用合买一份大包方案', href: '/articles/family-shared-router-vs-individual-plans/' },
      { label: '警惕搜索广告下载站木马与客户端 SHA-256 核对指南', href: '/articles/cosign-sigstore-client-supply-chain/' },
    ],
    faqs: [
      { q: '为什么有些开源 GitHub 上号称“每天全自动爬虫抓取免费公开节点”的高星仓库看起来挺正规，难道也不建议连吗？', a: '高星仓库的爬虫作者本身一般只是写一段脚本在网络各处自动抓别人遗弃或公开出来的免费测试节点做个聚合展示，作者本人未必对所有抓来的节点知根知底！那里面成百上千台野鸡机器里完全可能混杂着**有人故意放在公网钓鱼抓取未加密报文与账号习惯的恶意节点（蜜罐）、或是已被无数脚本黑产刷烂的全红风控服务器**——平时绝不要用来登录你的任何个人账号、Gmail、GitHub 或付款业务，最多彻底当作毫无保障的研究样本看一眼即删。' },
      { q: '那跟同宿舍关系极好的室友一起合买一份核心 20 家的大流量包，也属于危险“拼车”吗？', a: '关系极铁的同宿舍/同住家庭成员其实不算陌生野鸡拼车——不过请记住前面 **“多设备并发 IP 规则”** 的提醒：**如果你们一人买在手机直接各自拿订阅连移动 5G 出门，两个人四台设备马上就是 4 个独立公网源 IP 并发，既可能触碰官网并发数红线、万一某天有人借给朋友又容易失控。** 最推荐的做法还是每人各自花十来块开一个独享账单（例如极连云 ¥9.9 或环球梯 ¥19），或者仅在同一个宿舍局域网内部同挂在一台宿舍共享软路由出口之下聚合出站！' },
    ],
  },
  {
    id: 'ART-212',
    slug: 'overseas-streaming-4k-household-rules',
    title: 'Netflix/Disney+/Max 同户验证与流媒体解锁分流：防家庭成员异地误触锁区',
    summary: '很多使用流媒体合租或自有美区家庭账户的家庭最头疼 **Netflix“您似乎不在同户设备范围内 / 电视同户验证”** 与 **Disney+ / Max 突然跳出锁区不可用**！深度拆解流媒体版权检测对 **固定落地出口 IP 一致性** 与 **原生 IP 归属** 的双重要求，手把手教你在客户端固定单一区域流媒体分流策略组。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/security/',
    diagramId: 'DIAG-24',
    primaryKeyword: 'Netflix 同户限制 代理分流',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '为什么开着 `auto-url-test` 看剧看着看着就弹出了“不在同户住宅内”封控提示',
        paragraphs: [
          '流媒体巨头（以 **Netflix** 为首，包括 **Disney+**、**Max** 与 **Hulu**）近年在打击异地跨区共享账户与加强地区版权隔离上部署了极其严格的双重校验体系：第一道关口是 **IP 属地与代理库特征判定**（区分该 IP 到底是本地许可地区原生/商业解锁 IP，还是被识别成受阻的机房中转地址，决定能不能看到非自制版权大剧或会不会直接报错锁区）；',
          '第二道关口则是让无数正常使用同一家家庭合租账户甚至自己同时在客厅电视和书房 iPad 看剧的用户瞬间崩溃的 **“同户设备（Netflix Household）IP 锚定机制”**：Netflix 后台长期统计你平时主要固定在电视大屏连上的那个出口公网 IP 以及设备硬件指纹！一旦家里电视今天在本地客厅路由走的是新加坡一号节点，明天机场 `url-test` 飘去香港二号节点，后天你出差手机又拿日本节点打开同一个片源——Netflix 算法瞬间判断你们处于跨越三个国家的异常异地共享状态，立刻弹窗要求向主邮箱发验证码重设同户甚至强制锁死特定非自制剧！',
        ],
        bullets: [
          '流媒体第一黄金准则：**用专门独立的 `select` 固定手选策略组托管全系流媒体（绝不放进自动测速漂移池！）**，并确保客厅电视（Apple TV / Android TV）与手机、电脑看片全部锁死同一固定落地节点！',
          '分清常见高兼容性解锁区域：常规香港/台湾/新加坡节点（尤其明确注明支持流媒体原生解锁的线路如核心 #11 闪跃对应优质区域点）是观看华语中字繁中区剧集最顺手稳固的大本营；而美剧与 HBO Max 独占片库则专门另建一个 `Streaming-US` 组或手切美区专线。',
        ],
      },
      {
        heading: '覆盖 Netflix / Disney+ / Max 兼顾全 CDN 流量直连/专走的精炼分流配置（YAML）',
        paragraphs: [
          '很多教程只写了个 `netflix.com` 就以为万事大吉，偏偏忘了真正扛着几十 GB 4K 码率飞奔的媒体视频片流域名叫做 **`nflxvideo.net`**！如果网站主页走了新加坡解锁节点，结果真正放电影的 `nflxvideo.net` 掉进了默认香港线或者直连，播放器立刻报代理检测错误 `E100 / M7111-5059`！下面完整涵盖各核心片流子域全部绑同组。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 流媒体全套域名绑定固定单一节点防锁区及防同户波动规则模板（YAML）',
          code: `proxy-groups:
  # 严格手选锁定一个支持良好且固定不变的地区解锁专线 (例：新加坡01或台湾/香港解锁专属号)
  - name: "Streaming-Fixed-Lock"
    type: select
    proxies:
      - "SG-Streaming-01"
      - "TW-Streaming-01"

rules:
  # Netflix 官网认证域 + 实际扛大流量 4K 视频流 CDN (nflxvideo) 必须全部同步锁定同组！
  - DOMAIN-SUFFIX,netflix.com,Streaming-Fixed-Lock
  - DOMAIN-SUFFIX,netflix.net,Streaming-Fixed-Lock
  - DOMAIN-SUFFIX,nflximg.com,Streaming-Fixed-Lock
  - DOMAIN-SUFFIX,nflximg.net,Streaming-Fixed-Lock
  - DOMAIN-SUFFIX,nflxvideo.net,Streaming-Fixed-Lock
  - DOMAIN-SUFFIX,nflxext.com,Streaming-Fixed-Lock
  # Disney+ 与 Max 关联域同步保持出口高度一致
  - DOMAIN-SUFFIX,disneyplus.com,Streaming-Fixed-Lock
  - DOMAIN-SUFFIX,dssott.com,Streaming-Fixed-Lock
  - DOMAIN-SUFFIX,bamgrid.com,Streaming-Fixed-Lock
  - DOMAIN-SUFFIX,max.com,Streaming-Fixed-Lock`,
        },
      },
      {
        heading: '流媒体突遇“只剩自制剧（缺失热门版权剧）”或报错代码 M7111 的排查',
        paragraphs: [
          '某天看片发现搜不到原本追着看的热门电影了（只剩下 Netflix Original 自制标识剧），往往代表当前选的那个落地 IP 段近日刚被版权库拉入机房特征屏蔽名单。',
        ],
        bullets: [
          '第一时间切换手选组内的另一枚同地区备用原生节点（或测试同订阅里标明“解锁 / 流媒体优化 / 台湾 / 新加坡”的稳妥区域节点），接着务必把播放器**彻底退出后台重开或清掉网页站点 Cookie** 刷新地区授权状态！',
          '控制高码率套餐账单防意外：4K HDR Dolby Vision 原画一小时轻易耗掉 `7GB–12GB`！追剧重度家庭用户强烈建议优选 **300GB–800GB 月度大配额且明确 1× 透明计费的品牌**（例如 #11 闪跃 Leap ¥44/300GB 1×、#10 飞V ¥50/380GB 或 #15 浪网 ¥70/400GB），避免看一部美剧直接把入门小包看光。',
        ],
      },
    ],
    references: [
      { title: 'Netflix Help Center: Updating & Confirming Your Netflix Household', url: 'https://help.netflix.com/en/node/128339' },
      { title: 'Mihomo Ruleset Examples: Streaming Media Services Separation', url: 'https://wiki.metacubex.one/config/rules/' },
    ],
    internalLinks: [
      { label: '解释为什么原生 RIR WHOIS 与商业地理库不同步会造成锁区错判', href: '/articles/native-ip-who-is-rir-vs-geoip-db/' },
      { label: 'BBR Pacing 与带宽设置如何提升 4K 流媒体拖拽秒开响应', href: '/articles/tcp-window-scaling-and-bbr-pacing/' },
      { label: 'Apple TV 接入家里软路由流媒体兼保留 AirPlay 隔空投送教程', href: '/articles/apple-tv-homepod-thread-mdns-bypass/' },
    ],
    faqs: [
      { q: '我看大家都在找所谓“原生 IP”解锁，如果某机场的新加坡节点查出来不是新加坡本地原生而是广播或 DNS 解锁（DNS Unlock）方案，看 Netflix 会有影响吗？', a: '很多商业机场为了让用户无论连什么低延迟节点都能流畅看流媒体，会采用底层“智能 DNS 落地分流解锁（把特定流媒体域名悄悄路由转发给机房自己另外采购的原生落地出口机）”。只要服务商维护得当且**同一个会话期内所有 `netflix.com` 与 `nflxvideo.net` 的出口一致性稳固不断流**，从观看体验上看一样顺畅高清无阻（有时甚至能顺手免除自己切来切去的烦恼）！不过在极度看重同户固定单一地址和跨区权限严谨时，尽量选择并锁定机场公告里稳定写明解锁对应区的那几组核心线路不要乱跳依然最稳当。' },
      { q: '为什么我在 iPhone 或电脑浏览器点开一个 Netflix 视频之前还要等五秒才刷出界面，是不是我的机场不给力？', a: '除了前面分析过的 BBR 与带宽原因外，流媒体在首屏加载瞬间其实同时并发拉取十多个域名（图片海报 `nflximg.net`、字幕字体、DRM 版权校验接口以及选片片花预加载）。请确认没有把其中的 `nflximg.net` 或 `nflxext.com` 漏掉出上述规则外跑去了另一组较慢线路，同时避免在客户端开了激进的 `Fake-IP` 冲突浏览器原生安全 DNS 导致解析绕远卡顿。' },
    ],
  },
  {
    id: 'ART-213',
    slug: 'tiktok-app-sim-locale-network-isolation',
    title: '手机端 TikTok 0 播放与黑屏排查：SIM 卡归属、系统时区与代理 UDP 泄漏检查',
    summary: '在手机装上正规 TikTok 国际版之后却总是界面黑屏转圈“无网络连接”，或者好不容易发一条视频出去永远卡在 0 播放？系统拆解手机端 TikTok 超越普通网页代理之外的四重严苛环境校验（SIM MCC/MNC 运营商识别、系统定位时区语言、Fake-IP/UDP 泄漏与节点共享纯净度）！',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/clients/mobile/',
    diagramId: 'DIAG-09',
    primaryKeyword: 'TikTok 黑屏 0播放 网络排查',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '网络通了依然黑屏：TikTok 手机 App 是怎样识破物理真实归属地的',
        paragraphs: [
          '与普通用浏览器访问网页不一样，原生安装到你手机上的海外 **TikTok App** 拥有读取移动端基础设备态接口的丰富权限，它长期运行一套结合了至少四个维度的交叉风控隔离检验：**第一，物理 SIM 卡 / eSIM 的归属国家代码（MCC 移动国家代码，如中国大陆卡固定带着 `460`，香港/境外卡各有对应）**！只要检测到手机里插着未屏蔽区域的特定本地 SIM 卡，App 客户端直接自我断开甚至禁止加载视频流直接黑屏报错！**第二，手机操作系统的本地位置定位权限、系统区域设置与时区（如果设备号称在美国纽约连网，手机时区却开着 `Asia/Shanghai UTC+8` 加简体中文并开了精准定位权限）！**',
          '**第三，网络层本身的 IPv6 泄漏、本地 DNS 泄露与 UDP 丢包特征**：TikTok 短视频海量采用基于 **QUIC UDP 协议** 的边缘 CDN 加速加载并内嵌多层防篡改探测；如果你的手机虽然开着代理软件，却偷偷把系统 IPv6 真实国内地址或部分 DNS/UDP 查询从本地蜂窝接口泄了出去，瞬间被服务器识破双出口矛盾，直接限流归零播放！**第四，极高并发滥用污染的共享公网出口节点**（数千个起号脚本同用一台普通低价共享节点发视频被封杀降权）。',
        ],
        bullets: [
          '明确运营底线认知：**如果你是做严肃商业直播或海外跨境账号冷启动运营**，绝不要抱着用一张大伙共用的几块钱机场主号直接在插着国内卡的日用主手机上就能稳定推流起号的幻想——一台专门拔掉国内卡/配妥独立海外卡的纯净备机搭配合法合规独享静态家宽/商宽落地 IP 才是专业工作台标配！',
          '普通纯刷视频娱乐/本地学习查看用户排雷：只需要使用无 SIM 卡备用机（或配合现代合法规范的海外 eSIM 环境）、统一校对时区语言及干净的地区代理出口（注意绝不要用香港节点，TikTok 早已彻底退出香港区业务，连香港节点百分百直接黑屏无法加载！）。',
        ],
      },
      {
        heading: '手机端防止 TikTok 通过 DNS / IPv6 / QUIC 绕过代理泄漏的关键规则（YAML）',
        paragraphs: [
          '针对普通科研、跨境观察需求在手机专用备机（已物理隔离掉冲突 SIM 卡与校准海外时区后）配置客户端时，下面这套规则能完整锁住 TikTok 的 TCP + QUIC UDP 全部核心域名与字节 CDN，并坚决避开香港！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '确保手机端 TikTok 全协议（含字节海外 CDN 与 QUIC）锁定非香港纯净出口规则（YAML）',
          code: `proxy-groups:
  # 严格手选锁定日本 / 新加坡 / 美国等合法支持地区且 udp: true 开启的纯净线路（绝不可包含香港！）
  - name: "TikTok-Region-Lock"
    type: select
    proxies:
      - "JP-Shanyue-01"
      - "SG-Shanyue-01"
      - "US-Landing-01"

rules:
  - DOMAIN-SUFFIX,tiktok.com,TikTok-Region-Lock
  - DOMAIN-SUFFIX,tiktokv.com,TikTok-Region-Lock
  - DOMAIN-SUFFIX,tiktokcdn.com,TikTok-Region-Lock
  - DOMAIN-SUFFIX,tiktokcdn-us.com,TikTok-Region-Lock
  - DOMAIN-SUFFIX,byteoversea.com,TikTok-Region-Lock
  - DOMAIN-SUFFIX,ibytedtos.com,TikTok-Region-Lock
  - DOMAIN-SUFFIX,muscdn.com,TikTok-Region-Lock`,
        },
      },
      {
        heading: '逐层排错“连着正常节点依然无网络连接黑屏”标准五步法',
        paragraphs: [
          '遇到打开 App 后永远只转圈、连首页都不弹出来的症状，按顺序逐一排除这五项基本百发百中。',
        ],
        bullets: [
          '第一步查地区：是不是不小心把全局或规则指去了 **香港节点**？一秒切去日本、新加坡、台湾或美国重试！',
          '第二步查物理 SIM 卡与系统权限：用独立干净的备用苹果/安卓测试机拔出物理 SIM 卡，并在系统隐私彻底关停 TikTok 对“定位服务 / 精准位置”及“本地网络”的读取权限，同时把系统区域改配为与当前节点一致的国家，时区调成同步当地时区（例如用美国节点就把时间切美国太平洋/东部时区）。',
          '第三步查泄漏检测：打开手机浏览器进 `ipleak.net` 确认手机无国内 IPv6 漏出且 DNS 全部留在目标海外区（千万切记关掉手机 Chrome 的安全 DNS 及检查系统私人 DNS 是否误开启！）。',
          '第四步查 App 自身旧缓存：如果此前在被识别状态下启动过 TikTok，它早已在本地沙盒缓存打上了风控黑名单标记！务必 **彻底卸载重装 TikTok（清理干净全部本地数据缓存）** 后再在全新干净环境下首次点开登录！',
        ],
      },
    ],
    references: [
      { title: 'RFC 8910 / Mobile Carrier MCC-MNC Identification Standards (ITU E.212)', url: 'https://www.itu.int/rec/T-REC-E.212' },
      { title: 'IPLeak Mobile Browser IPv6 & DNS Leakage Detection', url: 'https://ipleak.net/' },
    ],
    internalLinks: [
      { label: '配合了解 Android 系统 Chrome 异步 DNS 冲突排查', href: '/articles/android-chrome-async-dns-doh-bypass/' },
      { label: '如果跨境账号需高度防关联，使用独立静态住宅 IP 串联教程', href: '/articles/sing-box-chain-landing-ai-static-ip/' },
      { label: 'Crossborder 跨境电商（Amazon/Shopify）普通机场防坑界限', href: '/articles/crossborder-erp-amazon-shopify-isolation/' },
    ],
    faqs: [
      { q: '为什么网上有教程教人在小火箭里导入一个所谓的“TikTok 去黑屏/换区解密重写脚本模块”就可以不拔卡直接看？那样做安全安全可靠吗？', a: '原理上确实存在针对旧版本 App 的 `[MITM] + [URL Rewrite]` 修改 HTTP 请求里附带的 `mcc_mnc` / `region` 参数的方式去骗过早期纯接口判断；但正如我们在前面小火箭安全专题强调的：**一方面 TikTok 极高频升级客户端协议加固、不断封装加密底包使老脚本很快失效或封号；另一方面引入来源不明的第三方高权限 `MITM` 重写与远程 JS 脚本存在极高的账户安全风险**，且在严重风控下根本过不了 0 播放校验！若要严肃使用或学习测试，物理备机隔离（拔卡 + 干净时区 + 原版官方 App）才是最安全干净无后患的规范思路。' },
      { q: 'TikTok 视频全是一帧一帧短视频，是不是很吃机场流量额度？', a: '非常吃！高清短视频流连续滑屏预加载（App 通常会一口气在后台预下载好下 3–5 条高清视频放进内存里待命播放！），连续刷 1 小时消耗轻松接近 **`1GB–2.5GB`**！如果买的是仅有几十 GB 的入门级流量包，天天重度刷短视频两周内即可清零；高频影音需求推荐选配如 #11 闪跃 Flicker/Leap（150GB/300GB 1×）、#3 云界线（150GB）或 #10 飞V（380GB）才游刃有余。' },
    ],
  },
  {
    id: 'ART-214',
    slug: 'overseas-meeting-zoom-teams-jitter-buffer',
    title: '跨境视频会议（Zoom / Teams / Meet）低抖动配置：优先 UDP 媒体流与绕过重负载节点',
    summary: '远程跨国面试、向海外客户演示 PPT 或者参加重要线上全员会议最怕画面马赛克、对方听你说话机器人电音卡顿掉帧！详细剖析 **Zoom / Teams / Google Meet** 媒体层低抖动（Jitter Buffer）传输机制，给出让音视频流在代理与本地混合网络下稳定零卡帧的配置守则。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/security/',
    diagramId: 'DIAG-21',
    primaryKeyword: 'Zoom Teams 代理 卡顿优化',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '视频会议怕的不是网速只有 10Mbps，怕的是超过 30ms 的“抖动（Jitter）”与 TCP 强退化',
        paragraphs: [
          '一场流畅的高清远程视频会议其实只需要区区 `2–4 Mbps` 的上下行有效带宽，然而许多哪怕在 Speedtest 跑出 500Mbps 高分的线路上开 Zoom 或 Google Meet 照样卡成幻灯片或声音断断续续！元凶永远集中在两点：**一是不必要的路由兜圈与过高的延迟抖动（Jitter）**（如果节点时而 35ms、下一秒突跳至 140ms 又丢掉 2% 的包，会议软件为了拼齐声音不得不拼命拉长 `Jitter Buffer 抖动缓冲池` 导致对话延迟飙高甚至声音吞字卡顿）；**二是很多会议软件本身在国内拥有极其优秀、直连完全无压力的官方加速边缘节点，你偏偏开了不讲道理的全量全局规则把它强行推进代理隧道，反而增加了不必要的中转节点卡点；或者反过来当需要使用代理才能稳定直连海外 Meet/Zoom 服务器时，却忘了开 `TUN` 与 `udp: true` 迫使音视频流惨烈降级成了极其卡顿的 TCP 443 回退通道！**',
        ],
        bullets: [
          '第一优先判断：**先区分这款会议软件该直连还是该代理！** 例如 **Microsoft Teams / Zoom** 的大多数国内跨企/普通海外混合房间本身在国内拥有极畅通的直连商业合规中继接入（直接走本地千兆直连或带 SQM `cake` 优化的家宽通道抖动最低、音画最顺！）；唯有针对部分海外严格隔离会议室及完全被墙屏蔽的 **Google Meet (`meet.google.com`)** 时才必需走低抖动高稳海外专线隧道！',
          '降级杀手 TCP Fallback：一旦音视频被迫退回到走单条 `TCP 443` 而不是实时丢弃过时包保流畅的 **`UDP`（例如 Zoom UDP 8801–8810 / Teams UDP 3478–3481 / Meet UDP 19302–19309）**，只要发生轻微一次丢包整段声音立刻卡死停顿等待重传！',
        ],
      },
      {
        heading: '在 Mihomo / 软路由下为跨国实时会议配置低抖动专用策略与直连保护（YAML）',
        paragraphs: [
          '下面配置同时给出两项工程最佳实践：一是放行本地国内及通用 Zoom/Teams 会议直通（配合前文家宽 SQM 防抢网），二是给必须走代理的 Google Meet / 特定美区会议精确绑定 **`TUN 模式 + 开启 udp: true 的低抖动手选专线节点`**！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中优化 Zoom/Teams 直连优先及 Google Meet 专用低抖动 UDP 代理设置（YAML）',
          code: `tun:
  enable: true
  stack: mixed
  auto-route: true

proxy-groups:
  # 开重要跨国会议期间，务必锁定最稳固、低丢包率的单一手选专线 (切忌使用 url-test 中途抢着切线踢断会议!)
  - name: "Meeting-LowJitter"
    type: select
    proxies:
      - "HK-IPLC-Stable"
      - "SG-Shanyue-Stable"

rules:
  # 1. Google Meet（必需走代理）绑定到确认支持稳定 udp: true 的专线组
  - DOMAIN-SUFFIX,meet.google.com,Meeting-LowJitter
  # 2. Zoom / Microsoft Teams 优先测试放回国内直连或按需分流，避免无谓过代理增延
  - DOMAIN-SUFFIX,zoom.us,DIRECT
  - DOMAIN-SUFFIX,zoom.com,DIRECT
  - DOMAIN-SUFFIX,teams.microsoft.com,DIRECT`,
        },
      },
      {
        heading: '重要会议与在线技术面试前 3 分钟必须完成的三项准备排查',
        paragraphs: [
          '为了在关键的线上远程面试或国际会议中零事故稳稳发挥，开会前按下面三步习惯性确认。',
        ],
        bullets: [
          '查一次网络并发与家里路由器抢带宽：确保此刻没有 NAS 或同事电脑正在后台开着满速 BT 下载、镜像拉取或大系统更新，以免打爆窄小上行通道引发上传声音卡顿（强烈建议家庭主路由部署前文介绍过的 OpenWrt `SQM cake` 流控！）。',
          '确保选中节点具备低抖动与开启了 `udp: true`：如果公司本身是连接境外受限网必须走代理开 Zoom/Meet，打开你所用节点属性确保写明了 `udp: true`；在会前用上面学过的 `curl` 测试无丢包抖动且绝不打开自动节点测速切线（防止聊到最精彩处换线路重连 5 秒！）。',
          '有线以太网永远碾压拥挤 2.4G Wi-Fi：哪怕电脑跟路由器只隔一堵承重墙，关键面试也建议临时插上一根网线或坐近 5GHz 主频段，消灭无线空中重传干扰！',
        ],
      },
    ],
    references: [
      { title: 'Zoom Support: Network Firewall & UDP/TCP Proxy Ports Requirements', url: 'https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0060548' },
      { title: 'Google Meet Help: Prepare Your Network & Firewall Rules', url: 'https://support.google.com/meet/answer/7317473' },
    ],
    internalLinks: [
      { label: '家庭/办公路由开启 SQM CAKE 消灭一人下载全家会议卡顿掉帧', href: '/articles/openwrt-lan-bandwidth-qos-sqm-cake/' },
      { label: 'TUIC v5 native 无重传 UDP 模式与低延迟实时语音适配', href: '/articles/tuic-v5-bbr-congestion-and-quic-stream/' },
      { label: '为什么必须防备实时语音与 WebRTC 绕出导致掉线', href: '/articles/openai-sora-realtime-voice-udp-ports/' },
    ],
    faqs: [
      { q: '为什么我在上面把 `zoom.us` 和 `teams.microsoft.com` 建议标为了 `DIRECT`，万一我们跨国总部建的会议室或者公司网络规则限制国内直连卡顿怎么办？', a: '这完全需要根据你所在的省份宽带以及这场会议接入的服务器集群位置灵活调整！对于绝大部分标准 Zoom 国际与国内合用账号以及国内部署有本地中继优化节点的 Teams，直连本来就跑在专线商业节点直达速度极快、零多余封包消耗；但如果你实测发现当前某一场跨欧美会议直连丢包严重（比如你的宽带进海外会议路由极其绕远），随时把规则里的 `DIRECT` 在面板或配置文件手动切换进 `Meeting-LowJitter`（配合开启了 `TUN + udp: true` 的核心低延迟专线节点，如 #1 环球梯 / #11 闪跃）即可享受物理专网护航，两条路比对一下谁稳用谁！' },
      { q: '开视频会议的途中如果突然发现别人说话开始掉帧卡顿，我手贱去代理面板里点了「刷新节点测试」或者「切换另一个地区」，会马上恢复还是彻底重连？', a: '如果你正在开着 **Google Meet（本身全部靠代理）** 而手滑去点切换到了完全不同的国家节点，甚至把正在跑的全部连接杀掉了，**你的会议会直接中断重连 5–15 秒**（弹出“重新加入中...”），切记尽量在开会前测试选定一条最稳节点不要中途随便大跨度换国家！而如果是仅在后台点延迟探测而不改变手选固定 `select` 节点的选中项，连接是不会断开的。' },
    ],
  },
  {
    id: 'ART-215',
    slug: 'academic-zotero-scholar-ieee-split-rules',
    title: '高校科研工作流分流规则：Google Scholar、arXiv、Sci-Hub、IEEE 与 Zotero 同步直连/代理配比',
    summary: '博士生、高校老师与科研工程师的必备精细规则教程！手把手拆分清楚日常文献检索与下载里的“生死分水岭”：**哪些站点绝对必须走高校校园网直连（否则直接丢掉 IEEE/Springer/Elsevier 正版图书馆机构下载权限！）**，哪些开源与搜索站点（Scholar/arXiv/Zotero WebDAV）必须优雅加速走代理！',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/security/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'Google Scholar Zotero 代理',
    relatedBrandIds: ['jilian', 'huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '千万别拿代理一键全包“学术出版商”：丢掉机构 IP 认证就只能面对付费墙！',
        paragraphs: [
          '大学研究生和科研人员在宿舍/实验室最常撞见一桩让人哭笑不得的事故：在校园网环境下明明学校图书馆花了每年几百万经费买下了 **IEEE Xplore**、**SpringerLink**、**ScienceDirect (Elsevier)**、**ACM Digital Library** 与 **Web of Science** 的全校机构 IP 授权，打开 PDF 一点即可直接下载；可偏偏一打开外挂机场代理的规则模式后，搜论文的 `Google Scholar` 是流畅打开了，紧接着顺手一点搜索结果跳进 `ieeexplore.ieee.org` 下载正文，网页却冷冷弹出 **`Purchase PDF $39.95` 或要求登录机构账号**！',
          '病因非常直观：大型学术出版商认准的机构购买凭证，就是发自你们学校校园网官方备案给对方的**校园网公网出口 IP 段（`*.edu.cn` 校方认证）**！如果代理工具的规则集错把 `ieee.org`、`springer.com`、`sciencedirect.com` 放进了海外代理分组，你的下载请求就变成打着香港或者新加坡散户的普通公网 IP 去敲出版社大门，出版社自然不认识你是哪所高校学生而拒绝放行！因此，科学科研分流的核心秘诀在于精准做到 **“海外检索发现走专线、校园付费版权文献走直连、云端同步/预印本按需加速”**！',
        ],
        bullets: [
          '必须强制 **`DIRECT` 走校园网授权（如果自身处高校或连着学校 VPN）**：`ieee.org`, `springer.com`, `sciencedirect.com`, `elsevier.com`, `webofscience.com`, `wiley.com`, `nature.com`（若校内已采购全库）及全系 `cnki.net` / `*.edu.cn`。',
          '强烈推荐走稳定专线 **`Academic-Proxy`**：`scholar.google.com`（以及谷歌学术引用插件）、`arxiv.org`（海外加速预印本极快拉大 PDF）、`semanticscholar.org`、`huggingface.co/papers`、`api.zotero.org`（以及 Zotero 插件市场 GitHub 更新与海外同步仓库）。',
        ],
      },
      {
        heading: '科研专属防丢机构授权与高速文献同步标准分流配置模板（YAML）',
        paragraphs: [
          '把以下精准分流条插进你的客户端规则最顶部（优先于任何全盘海外规则集生效），既保证校园图书馆高价值权限稳稳在线，又能用仅几十块钱甚至 #7 极连云 ¥9.9 轻套餐畅享全年极速科研查阅体验！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '科研人员与高校师生专用文献授权直连 + 检索预印本加速规则配置（YAML）',
          code: `rules:
  # 第一优先：学校已买断 IP 授权的国内及国际权威付费出版库必须保留走校园网直连！
  # (提示：如平时离开校园网在外面用家用宽带没有校内授权，可通过学校官方 VPN 后直连访问)
  - DOMAIN-SUFFIX,edu.cn,DIRECT
  - DOMAIN-SUFFIX,cnki.net,DIRECT
  - DOMAIN-SUFFIX,ieeexplore.ieee.org,DIRECT
  - DOMAIN-SUFFIX,sciencedirect.com,DIRECT
  - DOMAIN-SUFFIX,springer.com,DIRECT
  - DOMAIN-SUFFIX,link.springer.com,DIRECT
  - DOMAIN-SUFFIX,onlinelibrary.wiley.com,DIRECT
  - DOMAIN-SUFFIX,dl.acm.org,DIRECT
  - DOMAIN-SUFFIX,webofscience.com,DIRECT

  # 第二优先：检索、预印本与文献管理云同步平稳通过轻量稳定专线
  - DOMAIN-SUFFIX,scholar.google.com,Main-Proxy
  - DOMAIN-SUFFIX,arxiv.org,Main-Proxy
  - DOMAIN-SUFFIX,semanticscholar.org,Main-Proxy
  - DOMAIN-SUFFIX,zotero.org,Main-Proxy
  - DOMAIN-SUFFIX,zoterostatic.com,Main-Proxy`,
        },
      },
      {
        heading: 'Zotero 文献附件同步与客户端软件独立代理配置实用技巧',
        paragraphs: [
          '针对使用 **Zotero 7** 构建自己千篇 PDF 文献库的同学，同步存储方式的选择直接决定你是秒同步还是慢卡超时。',
        ],
        bullets: [
          'Zotero 元数据 vs 附件储存分开看：Zotero 官方免费只送 300MB 空间（核心结构元数据走 `api.zotero.org` 需要稳定代理才能快速秒同步）；至于动辄几个 GB 的海量 PDF 全文附件，在 Zotero「设置 -> 同步 -> 文件同步」强烈推荐使用国内支持稳定 WebDAV 的个人私盘（或自家 NAS WebDAV，确保该 WebDAV 域处于 `DIRECT`！），从此 0 机场流量消耗高速跨端拉文献！',
          '为 Zotero 自身单独配置或自动吃进系统代理：Zotero 底层基于 Firefox Gecko 内核架构，如电脑开启了常规桌面系统代理且软件处于 `about:config` 默认读取系统配置，即可顺畅抓取 Meta；倘若系统不开全局只挂了局部端口，可以在 Zotero 高级设置编辑器调整 `network.proxy.type = 1` 并指向你的稳定端口。',
        ],
      },
    ],
    references: [
      { title: 'Zotero Official Documentation: Syncing & WebDAV File Storage', url: 'https://www.zotero.org/support/sync' },
      { title: 'arXiv.org Bulk Access & Technical Guidelines', url: 'https://info.arxiv.org/help/api/index.html' },
    ],
    internalLinks: [
      { label: '校园网特殊双栈环境下防 IPv4 额度白耗分流指南', href: '/articles/campus-ipv6-tunnel-teredo-isatap-risk/' },
      { label: '科研检索伴侣 NotebookLM / Perplexity 全 AI 规则配置', href: '/articles/perplexity-grok-notebooklm-rule-group/' },
      { label: '核心超轻量高性价比学生月付包对比（极连云 ¥9.9 / 可信云 ¥15）', href: '/articles/kexin-sujie-bianyuan-15-cny-triad/' },
    ],
    faqs: [
      { q: '为什么我在宿舍里连上了上面配置直连的 `scholar.google.com` 依然偶尔连续输入验证码或者提示 `We\'re sorry...` 拦截？', a: '因为使用共享商业机场的人群体里存在大量自动化文献爬虫或学术批量采集脚本，导致某几个极其热门节点出口 IP 在 Google Scholar 那里触发了短期并发率阈值限制！解决极其顺滑：只需切用冷门区域节点或者使用提供丰富低拥堵独立区域的线路（如在手选组里从热门香港一号换去新加坡或冷门日本、美西线路）并保持固定节点，通常马上通过验证无需再屡次画红绿灯。' },
      { q: '我已经在家里离开学校连着自己家的普通电信宽带（并没有直连高校校园网授权了），那还能像上面写的那样把 IEEE / ScienceDirect 放在 `DIRECT` 吗？', a: '在家没有校内 IP 权限时，有两种正规途径拿到全文：**一是通过你所在大学图书馆提供给在校师生的正规官方 `CARSI` 机构统一认证登录或正版校内 SSL VPN**——只要点击“Institutional Sign In”认证上本校学工号，直连访问同样直接拿满全权（甚至把出版商留作 `DIRECT` 配合国内加速与校方 CARSI 门户正合适！）；二是从 `arXiv`、作者个人 GitHub/主页或 `Unpaywall` 获取开放获取（Open Access）合规版本！' },
    ],
  },
  {
    id: 'ART-216',
    slug: 'crossborder-erp-amazon-shopify-isolation',
    title: '跨境电商（Amazon / Shopify）合规防关联常识：为什么日常娱乐机场不适合多店铺主号',
    summary: '严肃提醒出海卖家与电商运营从业者！绝不要因为图省几十元月费，就直接用自己平时刷 YouTube 看剧的共享商业机场去登录操作 **Amazon Seller Central 卖家后台**、**Shopify 主账号** 或 **PayPal / 独立站收款后台**！从关联检测原理讲清为什么高并发日常机场与合规独享静态环境存在本质不可跨越界限。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/security/',
    diagramId: 'DIAG-24',
    primaryKeyword: '跨境电商 可以用机场吗',
    relatedBrandIds: ['shanyue', 'yinxingren', 'feiv'],
    sections: [
      {
        heading: '电商业“账号关联”的灭顶之灾：一旦共享机场撞车，整店资金与十年库存在瞬间冻结',
        paragraphs: [
          '对于个人普通极客和开发者而言，节点偶尔因为某几百人共用造成网页跳个 Cloudflare 人机验证、甚至哪怕被风控冻结一个小免费聊天号，大不了重开一个号就能恢复工作。**然而在正规跨境电商领域（Amazon、eBay、Shopify Payments、TikTok Shop、Stripe/Payoneer 商户端），后台反欺诈与多店铺防关联引擎的判罚逻辑无比残酷冷血——只要检测到两个不同卖家店铺使用了相同的出口公网 IP（即便在不同日子先后连过同一台机场服务器！）、同一块 WebGL/Canvas 硬件指纹或者曾从高危机房数据中心段频繁切换跨国登录，平台风控极有极大概率直接把两家店瞬间判定为“关联规避审查的同一主号”或“遭劫持异常盗号账户”，引发连坐封店冻结全部应收货款（资金冻结常长达 90 天以上且申诉极难通过）！**',
          '正因如此，**哪怕如本图站核心 20 家再稳定高速的专线机场（专为日常研发、查资料、流媒体和常规网络工具提供高速廉价专网加密通信），它们天然面向多用户并发池复用出口 IP 且大多位于云数据中心 ASN (`hosting`)——天生绝对不适用于作为跨境电商正式店铺后台与资金收款主账号的运营登录线路！**',
        ],
        bullets: [
          '千万别心存侥幸的致命动作：绝对禁止“临时用一下手机挂着的机场打开卖家后台看一眼今天出了多少单”——只需那短短 1 秒钟的一次记录绑定，你这只干净的高价值主号 IP 档案里就已经留下了一条永远抹不掉的数据中心关联污染记录！',
          '真正正规的跨境卖家合规三件套方案：**1. 独立合规海外企业/住宅静态独享宽带（Dedicated Static Residential / ISP IP 或 AWS/云厂商绑定只专属于你单店单户的独享静态弹性公网 VPS 结合严格指纹隔离浏览器）；2. 绝不和任何人混用分享同一个落地出口；3. 确保同一台工作设备严格隔离！**',
        ],
      },
      {
        heading: '明确区分“电商公开选品/日常查资料线”与“核心店铺运营专有隔离线”',
        paragraphs: [
          '清晰理清商业边界并不意味着跨境团队一点用不上正规专线机场——恰恰相反，只要把“查竞品公开信息”与“真正登店后台收款”用物理环境彻底一刀切开，两者各司其职成本最优且安全性满分！',
        ],
        codeBlock: {
          lang: 'json',
          title: '跨境电商工作流网络分级合规配置红线边界表（JSON）',
          code: `{
  "crossBorderNetworkTiers": {
    "tier1_CoreStoreOperation": {
      "targets": ["Amazon Seller Central", "Shopify Admin", "PayPal / Stripe / Bank"],
      "requiredEnv": "一店一IP独享纯净静态住宅/独立静态专属云网关 + 隔离指纹容器/独享VPS远控",
      "sharedAirportAllowed": false
    },
    "tier2_MarketResearchAndDev": {
      "targets": ["前台浏览调研竞品定价", "Google Trends / SEO 分析", "AI 文案图片生成与 Git 开发"],
      "requiredEnv": "正规稳定低抖动专线机场（如 Core 20 品牌，配独立浏览器 Profile 彻底隔离）",
      "sharedAirportAllowed": true
    }
  }
}`,
        },
      },
      {
        heading: '合规团队在用独立静态节点遇到直连卡顿的合法加速路线提示',
        paragraphs: [
          '国内卖家最经常遇见的苦恼就是花钱买了完全合法合规的一手独立海外静态家庭/企业固定 IP（或用海外云端 VPS 自建单户指纹浏览器中转机），但从自己国内办公室直连过去操作远程桌面却卡到鼠标拖影打不开。',
        ],
        bullets: [
          '正规接入解决法：购买三大运营商政企合规出海 SD-WAN / 企业精品固定专线云网关（针对正规电商企业资质办理合规稳定加速），或在自建纯私有可控环境下理解其单边转发路由规则并确保 **严禁将普通公开多用户共享机场与核心店铺操作混在同台浏览器与同一组规则内**！',
          '日常研究竞品前台页面、跑 SEO/AI 辅助设计物料，完全放心且经济实惠地交给专门独立工作电脑上运行的核心 20 家专线处理即可，既省钱又保护主资产零污染。',
        ],
      },
    ],
    references: [
      { title: 'Amazon Seller Central: Multiple Selling Accounts & Security Policy Overview', url: 'https://sellercentral.amazon.com/help/hub/reference/external/G1801' },
      { title: 'IPinfo Developer Docs: ASN & IP Metadata Classification', url: 'https://ipinfo.io/developers' },
    ],
    internalLinks: [
      { label: '深度认识风控库的 isp vs hosting IP 归类权重的真正影响', href: '/articles/residential-isp-asn-vs-hosting-asn-score/' },
      { label: '普通办公研究如何利用浏览器独立 Profile 隔绝日常工作环境', href: '/articles/browser-multi-profile-proxy-isolation/' },
      { label: '全站安全与风险隔离合规指南目录', href: '/security/' },
    ],
    faqs: [
      { q: '为什么我在网上还是看到个别小商店卖家说自己平时就在指纹浏览器里绑一个最便宜机场的独立日本节点开某平台，好几个月也没事？', a: '那纯粹是在用高价值店铺压注“还没刚好撞上风控巡检或还没凑巧有同一机场同行在同一节点搞灰产暴雷”的极高危幸存者偏差！今天没事不代表三个月后大促刚压几十万备货发出去的旺季突然系统一次扫关联或机场某天微调出口集群 IP 时不炸雷。正规做跨境生意的商家在任何时候都绝不允许拿共享机场公网出口充当主账号登录底座。' },
      { q: '如果我只用普通机场看公开的亚马逊前台商品页面做选品调研（不登录任何卖家号），会触发关联风险吗？', a: '仅仅用**不登录任何敏感主账号的纯净独立浏览器窗口**浏览公开的 Amazon 消费端前台页面做选品比价、查看竞品 Review 或跑海外社媒营销灵感素材与 AI 写文案，对你的核心商业卖家后台没有任何直接关联危险！只需严格遵循前面介绍的独立浏览器物理隔离，永远确保“登店环境”和“选品/日用环境”不碰头、不在同一机器共用账号 Cookie 即可。' },
    ],
  },
  {
    id: 'ART-217',
    slug: 'vscode-remote-ssh-offline-server-sync',
    title: '远程 Linux 服务器无法直连外网时，通过本地 VS Code 中转下载 Remote-SSH Server',
    summary: '内网开发与服务器运维超高频绝症：拿一台本机能顺滑连 GitHub 和外网的桌面笔记本用 **VS Code Remote-SSH** 连向一台处于完全严密隔离（无任何代理无外网权！）的内网 Linux 开发机或裸配服务器时，卡在 `Downloading VS Code Server...` 无限死等超时！手把手教用官方内建 **`remote.SSH.localServerDownload`** 一键救活！',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'VS Code Remote SSH 下载慢',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '卡死幕后原理：VS Code 默认强迫远端无网机器自己连微软 CDN 下载核心包',
        paragraphs: [
          '当你在本地电脑安装好微软官方插件 **Remote - SSH** 第一次尝试连入一台公司测试服务器、或者新买的国内纯内网计算节点时，VS Code 需要往目标 Linux 机器的 `~/.vscode-server/` 目录下放进一组大约 `50–80MB` 的与你本地 IDE 版本号精确一模一样的远程 Node 服务包（VS Code Server）及你打算远程启用的扩展插件。',
          '在绝大多数默认出厂配置里，VS Code 认为你连过去的远端服务器自己有高速全网连接权限，于是仅仅轻飘飘给远端 SSH 发出一条 `wget https://update.code.visualstudio.com/...` 让服务器自己去外网拉！一旦那台远程 Linux 机器本身身处严格内网没法出公网（或者连微软下载节点龟速几十 KB 直接断开），整个连接界面就会永远死在 `Setting up SSH Host ... Copying/Downloading VS Code Server` 直到失败退出——**明明你自己的桌面笔记本此时就挂着高速代理丝滑如飞，它却硬不用本地电脑帮忙下载！**',
        ],
        bullets: [
          '官方内建零折腾救星开关：**`remote.SSH.localServerDownload`**！只要把它的默认值 `auto` 改为 **`always`**，VS Code 立刻改变策略：**先全权使用你这台连着专线机场飞快的本地电脑把服务器安装包和远程扩展全部在桌面端极速拉取完毕，再直接顺着已经建好加密通道的 SSH (`scp`/SFTP) 直接无阻推入目标远端服务器的 `~/.vscode-server` 完成解压挂载！**',
          '额外省心红利：除了主核心 Server 包，装远程插件（如 Python/C++ 工具链/Remote Copilot 扩展）时如果在 `remote.extensionKind` 或默认下载遇阻，开启本地辅助下载转发或 `SSH -R` 临时反向代理通道，彻底让零外网裸机一秒变身全功能云 IDE！',
        ],
      },
      {
        heading: 'VS Code `settings.json` 一行强制开启本地极速中转下载配置 + SSH 反向代理进阶',
        paragraphs: [
          '按 `Ctrl + Shift + P` 打开 `Preferences: Open User Settings (JSON)` 加上下方配置即可立即绕过远端服务器没外网的痛点；如果需要那台完全无外网的机器在编译时也能临时借你电脑代理拉包，下方第二段展示顺手开启安全 `SSH RemoteForward` 的高阶配合技巧！',
        ],
        codeBlock: {
          lang: 'json',
          title: '本地 VS Code settings.json 开启强制本地代下 Remote Server 开关（JSON）',
          code: `{
  "remote.SSH.localServerDownload": "always",
  "remote.SSH.connectTimeout": 30,
  "remote.SSH.showLoginTerminal": true
}`,
        },
      },
      {
        heading: '若连远程扩展（Copilot/Claude/GitLens）也需要借本地电脑通道出海时的 SSH `RemoteForward` 方法',
        paragraphs: [
          '仅仅把 `vscode-server` 本体推上内网服务器跑起来还不够，有时你想在远端装个新插件或者让跑在远端服务器上的远程扩展本身也拥有临时上外网调用 API 的权限——此时不需要在服务器上另装整套复杂机场软件，一条本地 `~/.ssh/config` 反向端口映射就能安全借道（前提符合所在单位网安规定！）。',
        ],
        codeBlock: {
          lang: 'text',
          title: '~/.ssh/config 通过 RemoteForward 把本地桌面 7897 代理临时借道映射进远端服务器回环口',
          code: `# 注意：仅在授权合规环境使用。在电脑端将远端服务器 127.0.0.1:17897 反向绑定到本地桌面代理 7897！
Host internal-build-server
  HostName 10.20.30.40
  User devuser
  RemoteForward 17897 127.0.0.1:7897

# 登录远端服务器后，只要运行以下临时命令，该服务器当次会话即可高速通过你笔记本专线拉包:
# export HTTPS_PROXY="http://127.0.0.1:17897" HTTP_PROXY="http://127.0.0.1:17897"`,
        },
      },
    ],
    references: [
      { title: 'Visual Studio Code Docs: Remote Development over SSH & Proxy Tips', url: 'https://code.visualstudio.com/docs/remote/troubleshooting' },
      { title: 'OpenSSH Manual: ssh_config RemoteForward Tunneling', url: 'https://man.openbsd.org/ssh_config#RemoteForward' },
    ],
    internalLinks: [
      { label: '同理对等场景：用本地电脑为远程 JetBrains Gateway / Copilot 打通代理', href: '/articles/jetbrains-gateway-copilot-proxy-sync/' },
      { label: 'VS Code 扩展 Cline 与本地模型路由全面指南', href: '/articles/cline-roo-code-vscode-proxy-routing/' },
      { label: 'Linux ssh ProxyCommand 连接海外主机与 Git 跳板做法', href: '/articles/linux-ssh-proxycommand-nc-socat/' },
    ],
    faqs: [
      { q: '为什么我在 VS Code 设置里明明改成了 `"remote.SSH.localServerDownload": "always"` 并且本地电脑开了系统代理，可点击连入远端服务器的时候还是卡在本地下载环节失败？', a: '检查一下你本地电脑的 VS Code 本身有没有顺利读到你本地代理！正如我们在 `ART-177` 讲过的，如果不小心没开 TUN 虚拟网卡、只开了桌面 HTTP 系统代理而 VS Code `"http.proxy"` 没配或 `"http.proxySupport"` 被挡住，VS Code 桌面端自己跑向微软下载 Server 包的进程依然是直连超时的！给 VS Code 显式配齐 `"http.proxy": "http://127.0.0.1:7897"` 或开启全机 TUN 后，本地代下载立刻跑满专线！' },
      { q: '在用 `RemoteForward 17897 127.0.0.1:7897` 临时把电脑代理借给远端内网机器使用时，会不会把代理端口暴露给公司这台服务器上的其他所有共享开发同事使用？', a: '在默认值下（不配置 `GatewayPorts yes` 且保持只写监听端口 `17897`），OpenSSH 在远端服务器仅监听在 **`127.0.0.1:17897`** 回环口——也就是说虽然同一物理机上其他拥有同一服务器登录账号的用户理论上可以通过 `127.0.0.1:17897` 触及到那个端口，外部服务器依然扫描不到它；且只要你**关闭关掉那个 SSH 窗口，映射隧道会即刻跟着安全烟消云散**，绝不留任何长期配置或账密 token 落盘在远程机器上！' },
    ],
  },
  {
    id: 'ART-218',
    slug: 'jetbrains-gateway-copilot-proxy-sync',
    title: 'JetBrains Gateway 与内置 AI Assistant/Copilot 在多层代理环境下的证书与端口配置',
    summary: '全面搞定 **IntelliJ IDEA / PyCharm / GoLand / JetBrains Gateway** 全家桶在开发时经常撞上的两大网络坑：内置 HTTP Proxy 设置遗漏导致的 AI 插件/Copilot 报错 `SSL / Connection Error`，以及借助 **`Remote Backend`** 远程网关时本地客户端与远程主机各自到底谁走哪路代理！',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'JetBrains Copilot 代理设置',
    relatedBrandIds: ['shanyue', 'huanqiuti'],
    sections: [
      {
        heading: 'Java / Node 混跑现场：JetBrains 界面填了 HTTP Proxy 为什么 Copilot 依然连接超时？',
        paragraphs: [
          '使用 JetBrains 系列 IDE 的后端与科研工程师经常碰到一桩怪事：明明自己到 IDE 设置菜单 `Settings -> Appearance & Behavior -> System Settings -> HTTP Proxy` 已经老老实实选了 Manual HTTP (`127.0.0.1:7897`) 并且点击「Check connection」测试连接 `https://google.com` 绿字秒通——结果装好 **GitHub Copilot** 或者 **JetBrains AI Assistant** 插件一敲提示代码，依然弹出红框报错 **`Unable to connect / RequestError / TLS error`**！',
          '破案的关键在于底层运行架构分裂：**JetBrains IDE 主界面自身运行于 Java JVM 之上，它的 `HTTP Proxy` 界面主要管控 JVM 自带的插件市场下载、Maven 同步与 IDE 本身授权校验**；而像 **GitHub Copilot** 这类强跨平台扩展内部居然悄悄拖着一个独立的 **`copilot-language-server` (Node.js 编译二进制子进程)** 在后台跑请求！虽然新版本 Copilot 尽力尝试从 IDE Settings 里读取同步 JVM 代理配置，但只要碰上复杂的 `SOCKS5` 设置、特定未填写 `NO_PROXY` 的企业网关或者使用了 **JetBrains Gateway 远程开发模式（本地瘦客户端只管画 UI，真正所有代码索引、JVM 与 Copilot 子进程统统跑在另一台远端 Linux 服务器里！）**，代理链接立刻出现严重断裂！',
        ],
        bullets: [
          '铁律一：JetBrains `HTTP Proxy` 页面**优先选择标准的 `HTTP` 单选按钮（不要在里头盲目勾选 `SOCKS`）**！因为 Node.js 语言服务器子进程及部分 Java 插件对带认证或无认证 HTTP 隧道支持远稳于 SOCKS5！',
          '铁律二：如果你用 **JetBrains Gateway** 远程连到了内网无外网服务器上，在本地桌面笔记本里设好的 IDE Proxy 设置只作用于本地拉取网关客户端；远端真跑着的 IDE Backend 与 Copilot 必须依赖远端服务器自身的代理或由你配置本地 SSH `RemoteForward` 借道后注入远端机器环境！',
        ],
      },
      {
        heading: 'JetBrains HTTP Proxy + 兼容环境变量及受管证书信任配置实战',
        paragraphs: [
          '为了确保 IDEA 主体、AI Assistant 以及内部拖带的 Node.js Copilot Language Server 无死角彻底顺畅（无需盲目开启有安全危险的全局免证书校验 `Accept non-trusted certificates automatically`！），对照下列配置同步做好双重对准。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'JetBrains IDE 与 GitHub Copilot 协同网络配置参考基准清单（JSON）',
          code: `{
  "jetbrainsIdeSettings": {
    "HTTP_Proxy_Mode": "Manual proxy configuration -> HTTP",
    "HostName": "127.0.0.1",
    "Port": 7897,
    "NoProxyFor": "localhost, 127.0.0.1, 192.168.*, *.internal",
    "ServerCertificates": "若身处公司审计网关才通过 Server Certificates 手动导入企业根CA，严禁常态乱开无视证书错误！"
  },
  "copilotNodeSubprocessBackup": {
    "note": "如开启 TUN 虚拟网卡一切自动接管；若未开 TUN 且子进程偶发读不到 IDE 代理，请同步在系统环境变量赋予标准 HTTP_PROXY/HTTPS_PROXY 并重开 IDE！",
    "HTTPS_PROXY": "http://127.0.0.1:7897",
    "NO_PROXY": "localhost,127.0.0.1"
  }
}`,
        },
      },
      {
        heading: '遭遇 JetBrains Gateway 远程开发初始化卡死与 AI 登录失败排障技巧',
        paragraphs: [
          '针对通过 Gateway 远程连 Linux 主机开发时的卡顿现象，记住以下两条提效招数就能完全跑通。',
        ],
        bullets: [
          '本地先行下载好远程 Backend IDE 包上传免卡死：与 VS Code Remote 类似，如果远程无外网，可以在本地直接通过 JetBrains Toolbox 或官网提前把对应 Linux 架构的 `.tar.gz` 完整核心包拉下来，通过 Gateway 选择「Installation options -> Upload installer file」手工推送安装过去！',
          'Copilot / AI Assistant 账号登录授权 OAuth 回调：部分版本授权会从你本地浏览器弹出 github 授权码输入流或本地回跳页，保持本地浏览器与 IDE 插件走同样的规范无泄漏出口并且始终把 `127.0.0.1,localhost` 放通免代理，三秒完成授权绑定。',
        ],
      },
    ],
    references: [
      { title: 'JetBrains IntelliJ IDEA Docs: HTTP Proxy Configuration', url: 'https://www.jetbrains.com/help/idea/settings-http-proxy.html' },
      { title: 'GitHub Docs: Configuring Network Settings for GitHub Copilot in Your Environment', url: 'https://docs.github.com/en/copilot/managing-copilot/configure-personal-settings/configuring-network-settings-for-github-copilot' },
    ],
    internalLinks: [
      { label: '对等参照：VS Code Remote-SSH 在无外网服务器通过本地代下安装包', href: '/articles/vscode-remote-ssh-offline-server-sync/' },
      { label: 'Git Push / GitHub 登录凭证管理器卡在浏览器回调解决', href: '/articles/git-credential-manager-oauth-proxy/' },
      { label: '2027 AI 开发栈与全平台工具代理工程汇总', href: '/ai/' },
    ],
    faqs: [
      { q: '为什么我在 JetBrains 设置的 `HTTP Proxy` 界面最下面点了 `Check connection` 测试 `https://api.github.com` 明明弹出绿色 Connection successful，可点开 AI 插件或者插件市场还是刷不出来？', a: '除了前面提到的子进程（如 Copilot 语言服务）没重启继承外，**修改过 JetBrains Proxy 设置以后一定要彻底关掉所有打开着的 IDE 窗口并重新启动（`File -> Exit / Quit`）**！另外千万留意有没有在系统以前配置过错误残余 `HTTP_PROXY` 环境变量与你新改的端口打架（比如 IDE 框里写了 `7897`，而桌面系统环境残留了老掉牙失效的 `10809` 被插件优先读取了），清理统一一致再重启立刻搞定。' },
      { q: '为什么在配置 JetBrains 代理的时候不建议顺手打开 `Tools -> Server Certificates -> Accept non-trusted certificates automatically`？', a: '因为打开“自动毫无校验接收一切不可信证书”本质上完全等同于浏览器层面的全局关闭证书防伪防窃听警告！如果某天连在外面的公共无线或被恶意篡改中间网络时，你的 IDE 就会毫无知觉地将核心代码仓库凭证、GitHub 授权 Token 或公司秘钥吐给持假证书的中间人窃密！只在确定是公司安全部门合规部署的企业级加密扫描网关下手工导入唯一官方签发的企业根证书，绝不能粗暴把所有不受信任证书全部默认自动放行。' },
    ],
  },
];
