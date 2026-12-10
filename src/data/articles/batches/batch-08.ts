import type { PillarArticle } from '../pillars-part1';

export const BATCH_08_ARTICLES: PillarArticle[] = [
  {
    id: 'ART-114',
    slug: 'sing-box-urltest-interrupt-exist-connections',
    title: 'sing-box `urltest` 里的 `interrupt_exist_connections` 开关：切节点是否踢掉老连接',
    summary: '讲解为什么自动测速组 `urltest` 刚检测到节点延迟波动切线时，手头正跑着的大模型对话流或 SSH 会话会突然被强制切断或卡死，深挖 `interrupt_exist_connections` 与 `tolerance` 协同稳流策略。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C4',
    hubPath: '/protocols/sing-box/',
    diagramId: 'DIAG-17',
    primaryKeyword: 'interrupt_exist_connections 作用',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '切换选优出口的一瞬间：活跃中的长连接究竟该踢还是该留',
        paragraphs: [
          '无论是手选 `selector` 还是自动择优 `urltest` 分组，在出站目标切换的瞬间都面临一个工程抉择：**之前老节点已经建立并正在持续收发数据的现有 TCP/UDP 连接，要不要立即掐断让客户端被迫按新节点重连？**',
          '在 sing-box 的出站选项里，这个开关叫作 `interrupt_exist_connections`。若保持默认关闭 (`false`)，即使 `urltest` 悄悄将默认出口从东京切换到了新加坡，你后台已经在下载中的 Docker 大层或已经维持半小时的远端 SSH 终端连接仍会安安静静留在老节点继续走完，只有新发出的请求才会用新节点；可当你的需求变成“原来的节点彻底卡住半死不活假死（TCP 卡死但未主动发 RST），或者在手机上发现切换到了高风控节点、需要手动切节点立刻让现有所有软件放弃旧坏通道”，开启 `interrupt_exist_connections: true` 才会瞬间关闭对应组的所有旧活跃套接字。',
        ],
        bullets: [
          '何时坚决设 `false`：挂在 **`urltest` 自动测速择优组** 上，尤其需要跑 Claude/ChatGPT 流式代码、SSH 或在线游戏！绝不可以在每次几毫秒延迟抖动自动改选节点时把整条正在用的会话全踢爆重来！',
          '何时适合设 `true`：主要用来配合**手动 `selector` 组**或作为 **`failover` 故障切换场景**，当你明确意识到原出站失效而手工点换另一地区时，希望正在转圈卡住的连接立刻中断报错重走新线。',
        ],
      },
      {
        heading: 'sing-box 生产环境推荐的防打断 `urltest` JSON 写法',
        paragraphs: [
          '下面配置结合 `tolerance: 80`（80ms 抖动宽容阈值）、`interval: 10m` 与显式关闭 `interrupt_exist_connections: false`，让你在享受多节点自动容灾的同时告别无端中断。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box urltest 稳定防打断参数配置示例（JSON）',
          code: `{
  "outbounds": [
    {
      "type": "urltest",
      "tag": "auto-hk",
      "outbounds": ["hk-01", "hk-02", "hk-03"],
      "url": "https://cp.cloudflare.com/generate_204",
      "interval": "10m",
      "tolerance": 80,
      "idle_timeout": "30m",
      "interrupt_exist_connections": false
    }
  ]
}`,
        },
      },
      {
        heading: '如果老节点真的已经完全物理失联，设为 `false` 会怎么反应',
        paragraphs: [
          '很多用户担心把 `interrupt_exist_connections` 关掉后遇到真故障不会切回，其实只需分清老连接和新连接的生命周期。',
        ],
        bullets: [
          '老连接自动超时：即使关着强杀开关，一旦原出口确实完全物理丢包，浏览器发起的新 HTTP/TLS 请求在 `urltest` 探测到故障完成切线后，**全部新开连接都会立刻走新节点**；而老的半残废连接本身也会很快触发应用层读写超时或 Keep-Alive 报错后自行重连新出口。',
          '对绝对要求 IP 连贯性的场景（例如 Anthropic Claude 防封控）：根本连 `urltest` 都别用，直接绑定单选 `selector` 手选固定节点！',
        ],
      },
    ],
    references: [
      { title: 'sing-box Outbound Selector & URLTest Documentation', url: 'https://sing-box.sagernet.org/configuration/outbound/urltest/' },
      { title: 'sing-box Idle Timeout & Interrupt Connection Behavior', url: 'https://sing-box.sagernet.org/configuration/outbound/selector/' },
    ],
    internalLinks: [
      { label: 'Clash / Mihomo 中同样防偷跑且防抖的 lazy 与 tolerance 配置', href: '/articles/mihomo-health-check-url-and-lazy/' },
      { label: 'sing-box 1.12 Endpoints 与 Route Action 架构讲解', href: '/articles/sing-box-1-12-endpoints-architecture/' },
      { label: 'Claude 账号严格风控：固定单一国家节点与禁止切线操作法', href: '/articles/claude-strict-risk-single-exit-discipline/' },
    ],
    faqs: [
      { q: '为什么我在 Karing 或基于 sing-box 的面板手动切换了一个节点，网页里的下载或聊天机器人还是用的旧 IP 没切换过来？', a: '这就是因为你的 `selector` 出站或者全局组设置了 `"interrupt_exist_connections": false` 且当前浏览器正在使用同一个已开启 HTTP/2 或 HTTP/3 QUIC 的复用长连接通道！要让手动切换瞬间在全浏览器立马彻底改道换 IP，应当把**手动 `selector` 组**的 `interrupt_exist_connections` 设为 `true`，而只把**后台自动跑测速的 `urltest` 组**保留为 `false`。' },
      { q: 'sing-box 的 `idle_timeout` 参数设成 `"30m"` 有什么实际效果？', a: '`idle_timeout` 类似 Mihomo 里的 `lazy: true` 机制：当超过 30 分钟没有任何真实用户流量从该 `urltest` 策略组经过时，sing-box 将自动暂停后台定时发送 `generate_204` 测速探测包，大幅降低手机电量和备用机场不限时包的无效消耗。' },
    ],
  },
  {
    id: 'ART-115',
    slug: 'sing-box-clash-mode-compatibility',
    title: '在 sing-box 路由里无缝实现 Clash 的 Rule / Global / Direct 三模式切换 (`clash_mode`)',
    summary: '很多刚从 Clash Verge Rev 迁入 sing-box / HomeProxy / Karing 的用户纳闷为何顶部控制面板没有了熟悉的「规则 / 全局 / 直连」切换按钮，实操演示用内置 `experimental.clash_api` 与路由匹配 `clash_mode` 完整复原。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C4',
    hubPath: '/protocols/sing-box/',
    diagramId: 'DIAG-17',
    primaryKeyword: 'sing-box clash_mode 配置',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '理解 sing-box 原生纯净架构：规则集里本无全局/直连切换概念',
        paragraphs: [
          '与天生围绕“Rule / Global / Direct”三大总模式设计的 Clash 生态不同，sing-box 在核心底层将自己定位为一架高度通用化的可编程路由引擎（Routing Engine）：一切数据包进门之后一律严格按 `route.rules` 从上到下照单匹配，本身并没有把所谓的“一键切换全局或直连”硬编码成特权分支。',
          '不过为了顺滑对接如 Yacd / Metacubexd / Zashboard 等经典 Web 控制台以及现代桌面 GUI 的顶部模式下拉框，sing-box 在路由规则与 DNS 规则匹配条件里专门原生提供了 **`clash_mode`** 条件字段，只要在 `experimental.clash_api` 中开启模式记忆并将 `clash_mode: "global"` 与 `clash_mode: "direct"` 放在整个路由匹配的最顶部优先判断即可完美实现三态一键秒切换！',
        ],
        bullets: [
          '同时照顾 `route.rules` 与 `dns.rules`：千万别只在流量转发路由写了 `clash_mode`，忘记在 `dns.rules` 里同步加两条模式分支——如果开了 Global 全局代理却还在用本地阿里直连 DNS 查域，还是会出现部分污染域查不准问题！',
          '自定义名字对齐：`experimental.clash_api.default_mode` 通常设置为 `"rule"`，这样开机重启即自动落回最安全的规则分流状态。',
        ],
      },
      {
        heading: '在 sing-box 1.12 完整配置 `clash_mode` 路由与 API 对接（JSON）',
        paragraphs: [
          '注意配合新版 sing-box `1.11/1.12` 的 `action` 语法（如 `direct`、`route`），下方示范直接贴合 Zashboard 等现代面板实现全兼容三模式控制。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box 支持 Zashboard/Metacubexd 一键切换 Rule/Global/Direct 模式示范（JSON）',
          code: `{
  "experimental": {
    "clash_api": {
      "external_controller": "127.0.0.1:9090",
      "external_ui": "ui",
      "secret": "replace_with_strong_token",
      "default_mode": "rule"
    }
  },
  "route": {
    "rules": [
      { "action": "sniff" },
      { "protocol": "dns", "action": "hijack-dns" },
      { "clash_mode": "direct", "outbound": "direct" },
      { "clash_mode": "global", "outbound": "select-main" },
      { "ip_is_private": true, "outbound": "direct" },
      { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "direct" }
    ],
    "final": "select-main"
  }
}`,
        },
      },
      {
        heading: '避免在 Global 模式下陷入死锁的三个先后顺序细节',
        paragraphs: [
          '注意看上方 `route.rules` 的顺序位置，`clash_mode` 并不是摆在绝对第 0 行最划算！',
        ],
        bullets: [
          '保留 `hijack-dns` 置顶：把 DNS 协议劫持与嗅探放在 `clash_mode` 之上，确保哪怕切去了 `direct` 或 `global` 模式，基础的 DNS 流量依旧正常进核心解析链处理而不会直接撞上代理端口死锁。',
          '保留或放开内网 `ip_is_private`（视个人需求而定）：很多人在切 `global` 测试外网时其实依然需要访问本地局域网路由管理页 `192.168.1.1`——如果把 `ip_is_private: true` 挪在 `clash_mode: "global"` **之前**，连开着全局测试也不怕把本地内网网页关在外面！',
        ],
      },
    ],
    references: [
      { title: 'sing-box Route Rule Fields: clash_mode Documentation', url: 'https://sing-box.sagernet.org/configuration/route/rule/' },
      { title: 'sing-box Experimental Clash API Reference', url: 'https://sing-box.sagernet.org/configuration/experimental/clash-api/' },
    ],
    internalLinks: [
      { label: 'Zashboard / Metacubexd 控制台面板实用高阶快捷键与连接过滤', href: '/articles/mihomo-external-ui-zashboard-hotkeys/' },
      { label: '图解 Rule / Global / Direct 三大模式内部路由决策矩阵', href: '/articles/wiki-rule-vs-global-vs-direct-matrix/' },
      { label: 'sing-box 新版 DNS Rule Action 写法规范', href: '/articles/sing-box-dns-rule-action-hijack/' },
    ],
    faqs: [
      { q: '为什么我在面板点击了 `Global` 模式，打开某个国内网站走代理成功了，但看某些需要远程解析的站点依然打不开？', a: '查一下你的 `dns.rules` 部分有没有也配好 `{ "clash_mode": "global", "action": "route", "server": "dns_remote" }`！如果仅仅在传输层 `route.rules` 里加了 global 放进海外出口，而 `dns.rules` 还是按老规则把部分域名丢给本地直连阿里 `223.5.5.5` 去查，就会导致你用海外机场带着错误被干扰过或本地调度 IP 去连接海外。两端齐加才彻底一致。' },
      { q: '为什么不建议把 `external_controller` 随便监听成 `0.0.0.0:9090` 来方便手机跨机器操控？', a: '没有设置高强度 `secret` 或放开局域网暴露，同一办公区 Wi-Fi 里其他人可以通过你的 `9090` 接口看光你正访问的所有连接域名、甚至往你配置里发送指令操纵出站规则。在本地电脑严格绑定 `127.0.0.1:9090` 才是核心安全守则。' },
    ],
  },
  {
    id: 'ART-116',
    slug: 'sing-box-detour-dial-fields-reuse',
    title: 'sing-box `detour` 与 `dial` 参数复用：为机场出口套上自定义 DNS 解析和源地址绑定',
    summary: '深入讲解 sing-box 极具工程表达力的统一基础拨号字段群（Dial Fields）：从用 `detour` 让后跳出口穿过前置机场专线，到利用 `domain_resolver`、`bind_interface` 与 `connect_timeout` 精确防死锁防网卡漂移。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/sing-box/',
    diagramId: 'DIAG-18',
    primaryKeyword: 'sing-box detour dial 参数',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'langwang'],
    sections: [
      {
        heading: '理解 sing-box Dial Fields：统一控制每一个出站节点是如何发出连接请求的',
        paragraphs: [
          '在传统代理软件里，出站节点的协议参数（如 VLESS 的 UUID、Trojan 密码）与底层 TCP/UDP 是由哪个本地网卡拨出去、域名靠哪台 DNS 解析、要不要经由上一个代理跳板转发往往是割裂写死在全局大开关里的。一旦电脑同时插着网线和无线网卡、或者需要将机场做前置节点转发另一个私有小节点，全局混在一起很容易相互干扰。',
          'sing-box 把这一整套拨号底层行为直接统一抽象成了可独立写在**每一个 Outbound（或共享 Endpoint）内部的标准 Dial Fields**！其中核心三把利剑包括：**`domain_resolver`（指定仅解析这个节点本身域名的干净 DNS 标签，一刀砍死套娃解析死锁）**、**`bind_interface` / `routing_mark`（强制锁死走特定物理网卡或标记防路由自环）**，以及最强大的 **`detour`（指名借用另一个已有出站节点 Tag 作为下一跳的载体隧道！等效 Mihomo 的 `dialer-proxy`）**。',
        ],
        bullets: [
          '解决多网口机器出站乱跳：双网卡笔记本或软路由可通过 `bind_interface` 或 `inet4_bind_address` 将专线流量稳死在高频千兆有线网卡而不偷跑慢速无线备用口。',
          '1.12 版本 `domain_resolver` 进化：取代早年旧的 `domain_strategy`（仍作兼容/控制 IPv4 偏好存在，但现代新版优先推荐为机场节点显式指定清晰的 `domain_resolver` 避免依靠全局默认）。',
        ],
      },
      {
        heading: 'sing-box 中结合 `domain_resolver`、`connect_timeout` 与 `detour` 链式配置（JSON）',
        paragraphs: [
          '下面配置演示两个场景完美并存：前置核心机场出口显式用本地干净 `dns_direct` 解析自身域名防死锁，然后后端干净固定 IP 节点通过 `"detour": "airport-hk-front"` 借由前置专线直达目标服务！',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box Dial Fields (domain_resolver + detour + tcp_fast_open) 规范示范（JSON）',
          code: `{
  "outbounds": [
    {
      "type": "vless",
      "tag": "airport-hk-front",
      "server": "hk-entry.example.invalid",
      "server_port": 443,
      "uuid": "00000000-0000-0000-0000-000000000000",
      "domain_resolver": "dns_direct",
      "connect_timeout": "5s",
      "tcp_fast_open": false,
      "tls": { "enabled": true, "server_name": "hk-entry.example.invalid" }
    },
    {
      "type": "socks",
      "tag": "static-ai-landing",
      "server": "203.0.113.10",
      "server_port": 1080,
      "detour": "airport-hk-front"
    }
  ]
}`,
        },
      },
      {
        heading: '配置 Dial Fields 时常见的死锁循环与 MTU 调优',
        paragraphs: [
          '当你为出站节点定制了底层拨号条件或搭建了 `detour` 链式隧道时，需要注意两个隐蔽边界。',
        ],
        bullets: [
          '禁止互相套娃绕圈：如果 A 的 `detour` 填 B，绝对禁止 B 的 `detour` 或 B 的 `domain_resolver` 反过来借道经过 A，否则启动自检直接报错或运行瞬间自锁卡死！',
          '双层隧道与 UDP 转发提醒：如果外层用基于 TCP 的前置机场再包一层基于 TCP 的内层落地，会遭遇双重阻塞风险；尽量保证前置使用高质量稳定 IEPL/IPLC 专线（如 #1 环球梯 / #11 闪跃），内层优先轻量协议且避免叠加过大包分片，适当测试降一点系统/TUN MTU（如 `1400`）提升大包顺滑度。',
        ],
      },
    ],
    references: [
      { title: 'sing-box Official Shared Dial Fields Documentation', url: 'https://sing-box.sagernet.org/configuration/shared/dial/' },
      { title: 'sing-box DNS Resolver Routing & Migration Reference', url: 'https://sing-box.sagernet.org/configuration/dns/' },
    ],
    internalLinks: [
      { label: '串联实战：如何用 sing-box detour 搭起零风控静态住宅落地流', href: '/articles/sing-box-chain-landing-ai-static-ip/' },
      { label: '对标方案：在 Mihomo 中用 dialer-proxy 专线中转自建节点', href: '/articles/mihomo-dialer-proxy-airport-to-vps/' },
      { label: 'sing-box 1.12 Endpoints 现代结构精解', href: '/articles/sing-box-1-12-endpoints-architecture/' },
    ],
    faqs: [
      { q: '为什么我在 sing-box 给某机场节点写 `"domain_resolver": "dns_direct"` 后，还需要确认前面 `dns_direct` 自身写的是什么地址？', a: '因为如果 `dns_direct` 自身服务器填成了类似 `https://dns.alidns.com/dns-query` 这样的域名而没直接填纯 IP `223.5.5.5`，那解析 `dns.alidns.com` 又得再查一次 DNS——形成经典的“鸡生蛋死锁”！所以专门用来兜底解节点域名的直连解析器（Bootstrap / Local DNS）一定要使用硬编码 IP 格式如 `223.5.5.5` 或 `119.29.29.29`。' },
      { q: '在机场订阅自动下发的几十个节点配置里，怎样不逐个手写就能把 `detour` 或 `connect_timeout` 批量塞进去？', a: '不要用手动去硬修改一次性节点表！你可以依托诸如 Sub-Store 或本地轻量脚本/客户端自带覆写机制，在自动订阅更新入本地 JSON 时通过一段极简的 JavaScript 或 jq 管道自动化为所有满足名称条件的节点统一插入 `"domain_resolver": "dns_direct"` 或按需指定前置出口 Tag。' },
    ],
  },
  {
    id: 'ART-117',
    slug: 'sing-box-tls-ech-fragment-support',
    title: 'sing-box 原生支持 TLS Fragment 分片与 ECH：应对早期 SNI 阻断的客户端参数边界',
    summary: '客观解析 sing-box 对现代客户端抗探测增强特性——`TLS Record Fragmentation（分片）` 与 `ECH (Encrypted Client Hello)` 的原生配置方式，划清“适用于自建/直连场景”与“标准机场已建好专线入口无需滥用”的工程边界。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/sing-box/',
    diagramId: 'DIAG-17',
    primaryKeyword: 'sing-box tls fragment 配置',
    relatedBrandIds: ['shanyue', 'huanqiuti'],
    sections: [
      {
        heading: 'TLS Fragment 与 ECH 各自解决什么传输层问题',
        paragraphs: [
          '当标准 HTTPS / TLS 客户端发起连接时，在第一个尚未加密的明文握手报文 `ClientHello` 里会携带一条非常醒目的明文标签 **`SNI (Server Name Indication)`**，告诉对端服务器准备请求哪个网站域名。早期或特定地区网络审查/中间盒干扰正是盯着一条完整的 `ClientHello` 报文里的这个明文 `SNI` 字符来实施直接复位（TCP RST）拦截。',
          '为应对这种探测阻断，客户端进化出了两大技术手段：**一是 `TLS Fragment`（TLS 记录分片/TCP 分段拆分）**：在发送 `ClientHello` 前刻意将其切碎成多个极其零碎的小 TLS 记录片段或小 TCP 数据包分段发送，并附带微小的错峰间隔，使没有强大流重组算力的普通无状态中游检测设备无法一次性在单包内读全 `SNI` 关键字；**二是底层标准的 `ECH` (Encrypted Client Hello)**：在发起真实连接前先借加密 DNS 拉取目标站点的公钥 `ECHConfig`，把真实的内部 `ClientHello`（含真正目的 SNI）用 HPKE 非对称加密彻底打包封死，只在外面露出一层无害的公共默认名字（如 `cloudflare-ech.com`）！',
        ],
        bullets: [
          '核心适用边界声明：**绝大多数核心 20 家专线机场（如 IEPL/IPLC 直通）由于跨境段走私有通道或国内入口本身正常建连，不需要在订阅节点盲目强开 Fragment 分片！**乱开高延迟人为间隔反而会白白拖慢自己每一次新建连接的握手起播速度。',
          '真实发威场景：主要服务于直连（`direct` 出站）测试或访问部分轻度直连被 SNI 阻断的海外 CDN 网站，以及配合支持最新特性（如 TLS ECH 加密握手）的自建后端节点！',
        ],
      },
      {
        heading: 'sing-box 1.11+ / 1.12 标准 `fragment` 与 `tls.ech` 配置结构（JSON）',
        paragraphs: [
          '要注意 sing-box 对这两项机制做了极度严谨的划分：`tls_fragment` 可直接在 `direct` 或具体拨号底层启用（在 1.12 中演进了简洁独立的分片开关）；而客户端主动连接启用 `tls.ech` 则必须同步启用支持读取 `Type 65 HTTPS` 记录的上游加密 DNS 解析器。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box TLS Fragment 参数与 Outbound TLS 基础结构示意（JSON）',
          code: `{
  "outbounds": [
    {
      "type": "direct",
      "tag": "direct-fragment-test",
      "tcp_fast_open": false,
      "tls_fragment": true,
      "tls_fragment_fallback_delay": "500ms"
    },
    {
      "type": "vless",
      "tag": "node-with-ech-client",
      "server": "cdn-backend.example.invalid",
      "server_port": 443,
      "uuid": "00000000-0000-0000-0000-000000000000",
      "tls": {
        "enabled": true,
        "server_name": "cdn-backend.example.invalid",
        "ech": {
          "enabled": true
        }
      }
    }
  ]
}`,
        },
      },
      {
        heading: '切勿混淆“客户端开启 ECH”与“分片能突破彻底 IP 封锁”',
        paragraphs: [
          '使用这两项时必须看清两大硬性技术物理限制，以免投入半天排查走错方向。',
        ],
        bullets: [
          '分片仅抗单纯 DPI SNI 关键词拦截：**如果目标服务器 IP 本身已经在防火墙路由表被彻底封死/黑洞丢包，哪怕把数据包切成 1 字节碎片也一样根本送不到目的地**！这也就是为什么面对完全无法直连的海外主站仍需要正规专线机场。',
          'ECH 需要目标服务器与 DNS 同步支持：如果服务端根本没公布可用的 HTTPS/SVCB Type 65 记录公钥，在出站写死强开 `tls.ech` 只会导致握手直接报缺密钥失败；且需注意在规则中防止其他设备浏览器绕过客户端去直发 ECH！',
        ],
      },
    ],
    references: [
      { title: 'sing-box TLS Configuration & ECH Options Reference', url: 'https://sing-box.sagernet.org/configuration/shared/tls/' },
      { title: 'IETF Draft / RFC Track: TLS Encrypted Client Hello (ECH)', url: 'https://datatracker.ietf.org/wg/tls/documents/' },
    ],
    internalLinks: [
      { label: 'Chrome 开启 ECH 后为何会导致本地嗅探看不见真域名', href: '/articles/chrome-ech-encrypted-client-hello-proxy/' },
      { label: 'DNS Type 65 (HTTPS/SVCB) 与 ECH 参数防漏解析实战', href: '/articles/dns-rfc9460-svcb-https-record-leak/' },
      { label: 'sing-box 协议引擎与配置大全', href: '/protocols/sing-box/' },
    ],
    faqs: [
      { q: '为什么我在普通机场节点的配置里打开了 `tls_fragment: true`，网速反而变卡或者偶尔无法握手？', a: '因为 `tls_fragment` 刻意把首包拆分成多个碎片并以一定延迟逐片发送，部分严格按完整握手帧快速校验或者运行在特殊转发网关上的机场国内中转端并不适配被过度碎片化甚至被延迟拆碎的握手头，且人工增加了建连延时！机场连接稳定就完全不要乱开 Fragment。' },
      { q: '要使 sing-box 中的 `tls.ech.enabled: true` 生效，DNS 层面还要注意什么前提？', a: '客户端之所以能够用 ECH 外层壳包起真正 SNI，完全靠查询目标域名的 `HTTPS (Type 65)` DNS 记录里附带的公钥字符串 `echconfig`。如果你上游接了一个古老只回答 `A` 记录而不传 `HTTPS` 记录的老路由器，或者你在规则里不小心拦截丢弃了 `Type 65`，ECH 公钥就会获取失败！' },
    ],
  },
  {
    id: 'ART-118',
    slug: 'sing-box-v2ray-api-stats-prometheus',
    title: '开启 sing-box `v2ray_api` 统计接口并接入 Prometheus/Grafana 观测各出站流量分布',
    summary: '面向家庭软路由管理员与工程师，演示如何使用 sing-box 原生集成的 `v2ray_api` gRPC 统计服务（或搭配 Clash API 端点导出器），长期精细监控每个机场节点、各个设备的上下行流量消耗防漏流暴走。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/sing-box/',
    diagramId: 'DIAG-17',
    primaryKeyword: 'sing-box v2ray_api 监控',
    relatedBrandIds: ['feiv', 'shanyue', 'yinxingren'],
    sections: [
      {
        heading: '长期留痕观测：用量化曲线找出真正偷跑机场额度的设备与出口',
        paragraphs: [
          '传统的 Web 面板（如 Yacd / Zashboard）虽然能看当下实时连接速率和自本次开机以来的瞬时累计字节数，但只要软路由一重启、或者手机睡眠中断，前面这几小时到底是哪一台设备、在哪一条规则组里、通过哪一个备线出站悄悄走掉了 `20GB` 数据就随风消散了。',
          '对于在家庭侧配置了双机场（例如主力包月配搭不限时备线），或者全家合买了一张大额度的家庭网关管理员，最稳健的可观测实践就是让 `sing-box` 开启内建实验性 `v2ray_api.stats`（或者通过同源 `clash_api` websocket/JSON + 轻量 Prometheus exporter）持续导出时序流量计数器。把数据喂给 Prometheus + Grafana 后，每天哪个时段谁拉了什么出站一目了然，月底流量账单与机场后台相差多少倍率误差也能精准对账！',
        ],
        bullets: [
          '细粒度分维度打点：`stats.outbounds` 记录每一条主备机场链路跑了多少字节；`stats.users` / `stats.inbounds` 则分别观测不同入口端口或用户的实际出入流量总和。',
          '零暴露安全铁律：千万把 `v2ray_api.listen` 稳稳锁定在 `127.0.0.1:8080`（或专用内网监控接口），禁止把未加认证的 gRPC 统计端口随意暴露至公网！',
        ],
      },
      {
        heading: 'sing-box 开启 `experimental.v2ray_api.stats` 标准配置文件（JSON）',
        paragraphs: [
          '注意确保所使用的 sing-box 二进制构建包在编译时勾选了 `with_v2ray_api` Tags（主流官方 Release 默认构建及全量版本均已包含此组件），将下方结构并入主 JSON 后跑一遍 `sing-box check` 校验。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box 开启 v2ray_api gRPC 统计暴露节点与入站实时字节计数器（JSON）',
          code: `{
  "experimental": {
    "v2ray_api": {
      "listen": "127.0.0.1:10085",
      "stats": {
        "enabled": true,
        "inbounds": ["tun-in", "mixed-in"],
        "outbounds": ["primary-shanyue", "backup-feiv-lifetime", "direct"]
      }
    }
  }
}`,
        },
      },
      {
        heading: '本地通过 `grpcurl` 快速抽查计数及接通 Prometheus 看板思路',
        paragraphs: [
          '不想在桌面额外搭庞大 Prometheus 的极简玩家，甚至只需每隔一小时跑一句轻量命令查询即可快速对账某条不限时备线是否发生误触发消耗。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '基于社区开源 v2ray-exporter 对接 v2ray_api 并暴露 Prometheus /metrics（Bash 示意）',
          code: `# 1. 确认 sing-box 10085 端口已正常监听
ss -lntp | grep 10085

# 2. 通过社区 exporter（如 v2ray_exporter / singbox_exporter）定时抓取 127.0.0.1:10085
#    并将其作为标准 scrape target 接入 Prometheus (prometheus.yml 片段):
#    - job_name: 'singbox_proxy_stats'
#      static_configs:
#        - targets: ['127.0.0.1:9550']`,
        },
      },
    ],
    references: [
      { title: 'sing-box Experimental V2Ray API & Stats Documentation', url: 'https://sing-box.sagernet.org/configuration/experimental/v2ray-api/' },
      { title: 'Prometheus Official Documentation: Instrumenting & Scraping', url: 'https://prometheus.io/docs/introduction/overview/' },
    ],
    internalLinks: [
      { label: '反算为什么下了 30GB 面板扣了 90GB：倍率账单核对指南', href: '/articles/high-multiplier-download-bill-reverse-math/' },
      { label: '家庭多设备共用 1 份大流量防盗用防偷跑控制方案', href: '/articles/family-shared-router-vs-individual-plans/' },
      { label: 'sing-box 协议与高阶特性专题目录', href: '/protocols/sing-box/' },
    ],
    faqs: [
      { q: '开启 `v2ray_api.stats` 会对日常看 4K 视频或千兆跑分带来明显 CPU 性能损耗吗？', a: '损耗几乎可以忽略不计！sing-box 在统计开启的出站/入站字节计数时采用了高度优化的原子整型递增计数（`atomic.AddInt64`），仅当你列出的明确 `outbounds`/`inbounds` 数组里几个核心 Tag 流量通过时顺手给内存计数器加一下数值，不涉及全包复制或文本落盘。' },
      { q: '我的路由器精简版 sing-box 启动时报错 `v2ray api is not included in this build` 怎么办？', a: '由于某些极度精简空间的嵌入式 OpenWrt 固件编译包为了省去庞大的 `gRPC / Protobuf` 依赖体积，刻意剔除了 `with_v2ray_api` 编译标签。遇到这种情况无须折腾重编译，改用所有发行版默认都会自带的轻量化 HTTP RESTful `clash_api` 接口（定时轮询 `GET /connections` 或 `/traffic` WebSocket）同样能用几十行 Python/Go 轻量采集入 Prometheus！' },
    ],
  },
  {
    id: 'ART-120',
    slug: 'vless-xhttp-splithttp-architecture',
    title: 'VLESS XHTTP (SplitHTTP) 传输层图解：上下行通道分离与 CDN / H3 抗干扰机制',
    summary: '深入讲解 Xray-core 新一代核心传输模式 XHTTP（前身 SplitHTTP）的革命性工程创新：打破上行与下行捆绑在同一条长连接的传统约束，如何完美驾驭 HTTP/2、HTTP/3 QUIC 及反代 CDN 穿透能力。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C4',
    hubPath: '/protocols/vless-reality/',
    diagramId: 'DIAG-20',
    primaryKeyword: 'VLESS XHTTP SplitHTTP 原理',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '摆脱单连接捆绑宿命：从 WebSocket/gRPC 迈向 XHTTP 上下行解耦',
        paragraphs: [
          '多年来在穿墙与跨 CDN 中转领域，传统传输层（如 WebSocket、早年 H2 与 gRPC）有一个天生死穴：**同一个会话的上行请求与下行数据流必须死死绑在同一条双向 TCP 长连接之中**。一旦面对现代严苛中间件——比如部分 CDN 会粗暴拦截、重整或限时踢掉长时间双向流传输中的 gRPC Frame，或者中间某条链路突发丢包触发 gRPC 基于 HTTP/2 造成的整个单连接队头阻塞（HOL Blocking），传输速度与连接稳定性立刻急剧下跌。',
          'Xray-core 推出的新一代 **XHTTP（早期实验期称 `SplitHTTP`）** 则完美模拟了现代 Web 应用在浏览器的真实双向异构请求范式：利用普通的 **`POST` / `STREAM-ONE` 短时多路或连续流送上传数据包**，而同步利用一个干净长效的标准 **`GET` 流**源源不断把服务器下行的响应用网页常规流式下载拉回客户端！最惊艳的进化在于它的 **`xmux` 复用与上下行完全拆走物理路线能力（如上行直接直连、下行甚至经过 CDN 回源，或者全双工原生无缝跑在标准 HTTP/3 QUIC 之上）**。',
        ],
        bullets: [
          '极致伪装真实度：无论在普通 CDN 还是支持 HTTP/3 的 Nginx/Caddy 反向代理眼里，XHTTP 请求完全等价于符合通用规范的正常 HTTP/2 或 HTTP/3 数据分块收发，不依赖容易被检测器打标签的稀缺 `Upgrade: websocket` 头部或强制流式 `gRPC`！',
          '自适应多模式（`auto` / `packet-up` / `stream-up` / `stream-one`）：客户端只需与服务端协商适配，就能在直接连接时发挥全双工零额外开销的极限速度，而在穿过严苛 CDN 边缘节点时瞬间平滑降级成兼容性最高的多包分片模式。',
        ],
      },
      {
        heading: 'XHTTP 标准核心客户端与流式连接参数示例（Xray JSON）',
        paragraphs: [
          '实际配接支持 XHTTP 的高端自建节点或最新前沿接口时，配置重心主要聚焦在 `xhttpSettings` 内的 `path`、`mode` 以及针对现代长连接抗超时探测的 `xmux` 上下限控制。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'Xray-core v24.11+ VLESS + XHTTP 传输层配置模板（JSON）',
          code: `{
  "protocol": "vless",
  "settings": {
    "vnext": [
      {
        "address": "edge.example.invalid",
        "port": 443,
        "users": [{ "id": "00000000-0000-0000-0000-000000000000", "encryption": "none" }]
      }
    ]
  },
  "streamSettings": {
    "network": "xhttp",
    "xhttpSettings": {
      "path": "/cdn-assets-stream",
      "mode": "auto",
      "scMaxEachPostBytes": 1000000,
      "xmux": {
        "maxConcurrency": "16-32",
        "cMaxReuseTimes": 0
      }
    },
    "security": "tls",
    "tlsSettings": {
      "serverName": "edge.example.invalid",
      "alpn": ["h3", "h2"]
    }
  }
}`,
        },
      },
      {
        heading: '部署与客户端接入 XHTTP 的版本兼容与实操避坑',
        paragraphs: [
          '虽然 XHTTP 前景极亮眼，但它也对运行双方软件的版本新鲜度有着清晰要求，切勿拿着陈年旧版客户端强连报错。',
        ],
        bullets: [
          '版本要求清晰标注：必须升级到较现代的 **Xray-core (v24.11+ 以正式确立 `xhttp` 命名替代旧 `splithttp`)**、新版 **Mihomo (v1.19+ 对 xhttp 的演进兼容)** 或最新分支桌面客户端（v2rayN/Clash Verge Rev 需更新附带最新内核版本）；而传统的 `sing-box` 主线当前对 Xray 私有体系的 `xhttp` 扩展并非默认全面覆盖所有特性，选用客户端前需逐一查对支持列表！',
          '普通核心机场需配吗？记得本图站核心 20 家均运行于高稳可控的专网物理级 IEPL/IPLC（主协议 VLESS/Trojan 配合标准隧道即可全速跑满），XHTTP 主要是公网直连与穿透极端恶劣封锁环境自建机器时的顶级防御利器。',
        ],
      },
    ],
    references: [
      { title: 'Project X (Xray-core) XHTTP / SplitHTTP Architecture Docs', url: 'https://xtls.github.io/config/transports/splithttp.html' },
      { title: 'Xray-core GitHub Discussion: Beyond Reality with XHTTP', url: 'https://github.com/XTLS/Xray-core/discussions/4113' },
    ],
    internalLinks: [
      { label: 'HTTPUpgrade 与传统 WebSocket 传输开销及速度对比', href: '/articles/vless-httpupgrade-vs-websocket-overhead/' },
      { label: '为什么老牌 VLESS + gRPC 在丢包弱网下易遭遇队头阻塞', href: '/articles/vless-grpc-multistream-head-of-line/' },
      { label: 'VLESS + Reality 与前沿传输协议大全枢纽', href: '/protocols/vless-reality/' },
    ],
    faqs: [
      { q: '旧版配置里的 `"network": "splithttp"` 和现在的 `"network": "xhttp"` 是一回事吗，怎么有的老软件报错？', a: '它们是同一技术的演进前后代名称！Xray-core 在早期测试版本中曾暂命名为 `splithttp`，随后随着上下行拆分彻底完善及支持 `stream-one`/CDN/Reality 组合，在 2024 年末主线正式更名为 `xhttp`。如果客户端与服务端一个写 `splithttp` 一个升级到了只认规范 `xhttp` 且未保留别名的老核心就会建连失败，两头同步更新到最新稳定核心再统一写 `xhttp` 是正解。' },
      { q: '开启了 XHTTP 的 `h3` (HTTP/3 QUIC) 之后，如果处于运营商对 UDP 疯狂限速 QOS 的地方岂不是更慢？', a: '是的！正因此处展示的 `mode: "auto"` 与 `alpn` 控制极其重要：如果身处对外部 UDP 443 限速严重的公司或校园宽带网络，把 `tlsSettings.alpn` 限定在 `["h2"]`（走纯正稳健的 TCP HTTP/2 隧道）会比强行走 QUIC UDP 稳得多且不掉速。' },
    ],
  },
  {
    id: 'ART-121',
    slug: 'vless-reality-spiderx-shortid-security',
    title: 'Reality 参数 `spiderX` 与 `shortId` 的安全意义：防止固定路径被主动爬虫识别',
    summary: '很多教程教人配 VLESS + Reality 时让 `shortId` 留空、`spiderX` 固定写死 `/` 却根本不知道这两栏为何而存在！从服务端主动探测防伪装原理出发，拆解如何正确生成高质量 `shortId` 及随机深度路径防探测。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/vless-reality/',
    diagramId: 'DIAG-19',
    primaryKeyword: 'Reality spiderX shortId 作用',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '借用大站证书之外的最后两把密码锁：短 ID 与模拟爬虫路径',
        paragraphs: [
          'VLESS + Reality 的惊艳之处在于“偷证书”——当不明探针或正常外部浏览器向你的 VPS 443 端口发起 TLS 握手，如果拿不出有效合法私钥签名授权，服务端直接把原原本本的真大站目标（如 `www.microsoft.com` 或 `swdist.apple.com`）TLS 握手转发过去回应给探测者，真假完全无法分辨。',
          '然而如果仅仅靠公私钥对认证，还有两处微小的安全缝隙会暴露特征：**第一处是权限验证身份区分的 `shortId`**——作为服务端与客户端事先约定的一串最多 8 字节的十六进制随机校验因子（例如 `"a1b2c3d4e5f60708"`），它相当于一把极其轻巧快速的认证门票（同时可用于区分多用户，服务端仅凭校验通过这一截短密钥匹配才正式将流量拉进代理内核；未持有合法 `shortId` 或填错的一律被踢回原目标网站去呈现真站页面！）；**第二处便是常被忽视的 `spiderX`**——当客户端启动基于真实目标站模拟预建连或使用特定 TLS 特性失败触发内层访问行为时，`spiderX` 指定客户端去真实拉取哪个特定合理路径（如 `"/zh-cn/software-download"` 而非千篇一律的默认根目录 `/`），以模拟真正人类爬虫去真实大站的访问流轨迹，防止千篇一律固定根请求被侧面行为分析关联标记！',
        ],
        bullets: [
          '避坑铁律一（别懒省事留空 `shortId`）：虽然早期服务端规范允许留空数组 `[""]` 实现免配快速连，但实际工程部署强烈建议生成 `8` 至 `16` 个随机十六进制字符（即 4 到 8 字节偶数长度 hex），绝不可全留 `""` 或瞎填易猜数字如 `"1234"`！',
          '避坑铁律二（`spiderX` 真实性校验）：填写 `spiderX` 时一定要确切核实目标伪装网站（`dest`）里**真实存在且能正常返回 HTTP 200** 的子路径或页面（例如 `/en-us/`），不可填返回 404 的瞎编路径，且不可带末尾多余空格！',
        ],
      },
      {
        heading: '合规且安全的 VLESS Reality 参数对比（JSON）',
        paragraphs: [
          '无论你在服务端用 Xray 生成配置还是用 sing-box / Mihomo 客户端解析连接，下表清晰展示了关键安全性参数的标准格式要求。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'Xray-core 客户端 VLESS Reality 合规短 ID 与 spiderX 配置示例（JSON）',
          code: `{
  "streamSettings": {
    "network": "tcp",
    "security": "reality",
    "realitySettings": {
      "show": false,
      "fingerprint": "chrome",
      "serverName": "learn.microsoft.com",
      "publicKey": "ReplaceWithRealServerX25519PublicKeyBase64Url",
      "shortId": "4f8e9a12b03c7d61",
      "spiderX": "/en-us/training/"
    }
  }
}`,
        },
      },
      {
        heading: '使用 `openssl` 生成高质量 `shortId` 与 Mihomo/sing-box 兼容性差异',
        paragraphs: [
          '切记不同核心对 `spiderX` 与 `shortId` 的格式支持存在极易写错的细节差异。',
        ],
        bullets: [
          '终端秒生合法 8 字节 `shortId`：在 Linux/macOS 终端跑一行 `openssl rand -hex 8` 即吐出 16 位完全符合规范、高随机熵的偶数长度十六进制字符串。',
          '核心配置字段转换提示：**注意 `spiderX` 仅用于 Xray-core 客户端底层**；在 Mihomo (`short-id`) 与 sing-box (`short_id`) 的 Reality 配置中，它们无需客户端自己写 `spiderX` 字段，只需准确把从服务器（或机场）拿到手的 `public-key`、`short-id` 和对应伪装 `servername` 对齐填好即可正常工作！',
        ],
      },
    ],
    references: [
      { title: 'XTLS REALITY Official Technical Design & Config Reference', url: 'https://github.com/XTLS/REALITY' },
      { title: 'Xray-core StreamSettings Reality Configuration', url: 'https://xtls.github.io/config/transport.html#realityobject' },
    ],
    internalLinks: [
      { label: 'Wireshark 抓包追踪 VLESS Reality 无特征完整握手过程', href: '/articles/vless-reality-handshake-wireshark-trace/' },
      { label: 'XTLS-Vision 如何靠随机首包 Padding 抹除内层特征', href: '/articles/vless-vision-padding-length-analysis/' },
      { label: 'VLESS + Reality 与前沿协议专区汇总', href: '/protocols/vless-reality/' },
    ],
    faqs: [
      { q: '为什么我在客户端配置里改了 `shortId` 为 15 位字符（奇数长度）或者包含了字母 `z`，一启动就立刻报错？', a: '因为规范强约束 `shortId` 必须是合法的 **十六进制字符串（仅限 `0–9` 与 `a–f` 字符）且字节完整——长度只能是 0 到 16 之间的偶数个字符**（如 4、8、12、16 个字符）！哪怕少敲了一个字母变奇数或者多掺杂了 `g-z` 字母都会导致内核解码解析失败拒绝连接。' },
      { q: '如果别人手里不知道我的 UUID，但猜到了我公开配的 `shortId` 和 `publicKey`，能拿我的节点翻墙吗？', a: '绝对不能！`publicKey` 和 `shortId` 只是外层 Reality 加密外衣验证门票，用来区分当前访客是不是“合法携带暗号的自己人客户端”；拆开壳之后最核心的真身份鉴权凭据依然是你那串 128-bit 极高随机性的 **VLESS `UUID`**。只有两者同时匹配服务端登记才予放行！' },
    ],
  },
  {
    id: 'ART-122',
    slug: 'vless-vision-padding-length-analysis',
    title: 'XTLS-Vision 如何通过首包随机 Padding 抹平不同协议内层 TLS 长度特征',
    summary: '很多用户对“为什么用了加密隧道（如 VLESS+TLS），防火墙还是能靠包大小特征识别你是「TLS 套 TLS」？”感到疑惑，深度剖析流量长度指纹攻击（TLS-in-TLS）以及 `xtls-rprx-vision` 如何通过随机流填充破解并彻底免除双层加密损耗。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C4',
    hubPath: '/protocols/vless-reality/',
    diagramId: 'DIAG-19',
    primaryKeyword: 'XTLS Vision padding 原理',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '传统“TLS 里面套 TLS”为什么会被精准识别出包长异常',
        paragraphs: [
          '当你在本地电脑开着普通的 HTTPS 网页时，你的浏览器会先向机场节点外层建立一次标准外层 TLS 隧道，紧接着浏览器自身又要向真正目标网站（例如 Google/GitHub）发起第二次内层 TLS 握手。由于外层隧道采用标准对称加密（如 AES-GCM），它虽然隐藏了里面的明文内容，**却原封不动暴露出了每一次数据往返的精确时间顺序与加密数据包长度分布特征**！',
          '安全分析师与高速探测规则很快发现了一个惊人的统计规律：一条纯粹人类正常浏览单个网站的 TLS 连接，只会在最开始的几个回合出现标准大小的 ClientHello (约 517 字节) 与 ServerHello + 证书包（约 2–4KB）；而一旦发现有一条外层 TLS 连接已经建好了，紧接着里面竟然又出现一模一样固定节奏的二次约 500 字节小包请求加上紧接回传 2–4KB 证书包特征——这就是典型无法伪装的 **“TLS-in-TLS（嵌套握手特征）”**！',
        ],
        bullets: [
          '致命暴露点 1（内层握手长度特征）：前 2–5 个数据块长度规律与普通单层 HTTP 流量大相径庭。',
          '致命暴露点 2（算力双倍加解密冗余）：建连之后全程依然在外层与内层各自做了一遍完全多余的双重 AES/ChaCha20 对称加密，耗损设备与服务器 CPU 算力。',
        ],
      },
      {
        heading: 'XTLS-Vision 的破局双技：首包随机 Padding 混淆 + XTLS 零拷贝直通splice',
        paragraphs: [
          '为了根治上述两大顽疾，VLESS 联合 `xtls-rprx-vision` 流控模式执行了两步极为巧妙的设计：',
          '第一步，在刚建好连接、察觉内层正在进行 TLS 握手那最初关键的几个包期间，Vision 发送端与接收端实时介入解包并往每一个数据帧里强行塞入变长随机尺寸的 **Padding（最高随机填至约 900–1400+ 字节范围的杂乱噪声负载）**，让外部观察者看到的长度序列变成完全没有固定指纹模板的一串高熵随机杂散波形；第二步，一旦确认内层 TLS 1.3 加密握手已经安全妥当完成（双方拿到了可靠的密钥进行独立保护），Vision 发出控制指令切换状态——**直接撤掉外层重复冗余的加密封装，让内核级 `splice` 零拷贝直通接管纯密文流转发**，算力利用率瞬间飙升！',
        ],
        bullets: [
          '严苛前置依赖条件：正因为需要由端到端双方实时介入观察并修改首几个数据包的流帧边界，**`xtls-rprx-vision` 必须建立在纯原生流传输载体之上**——即主要配合原始 `TCP` + `TLS` 或 `Reality` 使用；绝不能硬塞进还裹着一层 WebSocket / gRPC / HTTP 的分帧传输流里面！',
        ],
      },
      {
        heading: '客户端正确开启 Vision 流控的核验配置（JSON / YAML）',
        paragraphs: [
          '下面展示在 sing-box 与 Mihomo 中严格对齐 `xtls-rprx-vision` 流控名，千万别误拼老掉牙已停用的 `xtls-rprx-direct`。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中启用 VLESS + Reality + xtls-rprx-vision 标准字段示例（YAML）',
          code: `proxies:
  - name: "VLESS-Vision-Sample"
    type: vless
    server: 203.0.113.20
    port: 443
    uuid: "00000000-0000-0000-0000-000000000000"
    network: tcp
    tls: true
    udp: true
    flow: xtls-rprx-vision
    servername: learn.microsoft.com
    client-fingerprint: chrome
    reality-opts:
      public-key: "ReplaceWithRealPublicKey"
      short-id: "4f8e9a12b03c7d61"`,
        },
      },
    ],
    references: [
      { title: 'XTLS-Vision Protocol Flow Specification & Padding Analysis', url: 'https://github.com/XTLS/Xray-core/discussions/1295' },
      { title: 'Mihomo VLESS Proxy Configuration (flow: xtls-rprx-vision)', url: 'https://wiki.metacubex.one/config/proxies/vless/' },
    ],
    internalLinks: [
      { label: 'Reality 协议中 shortId 与 spiderX 字段防爬虫要点', href: '/articles/vless-reality-spiderx-shortid-security/' },
      { label: '2027 新兴协议 AnyTLS 怎样在传输层彻底消除长度特征', href: '/articles/anytls-protocol-padding-and-session-reuse/' },
      { label: 'Wireshark 实战拆包对比 Reality 握手过程', href: '/articles/vless-reality-handshake-wireshark-trace/' },
    ],
    faqs: [
      { q: '为什么我在配置了 `network: ws` (WebSocket) 或者 CDN 节点的节点上加上 `flow: xtls-rprx-vision` 会立刻报错启动失败？', a: '因为 Vision 流控的核心机制要求外层传输通道本身直接对接纯字节 TCP 流（且外层一般由 Reality 或原始标准 TLS 直连），才能精确感知内层包边界并在内核层面取消多余加密直接 `splice`！如果节点经过了 WebSocket 帧封装或者中间隔了一层 Cloudflare CDN 反代服务器，CDN 无法认识你自定义的高阶直通标记就会报错！套了 CDN 的节点必须使用常规空 `flow` 配合 WebSocket / HTTPUpgrade 或 XHTTP。' },
      { q: '为什么早期教程用的 `"flow": "xtls-rprx-direct"` 或 `"origin"` 现在在主流新客户端全部提示不支持了？', a: '历史上的老版 XTLS（如 `xtls-rprx-direct`、`origin`）由于存在刚才正文提到的「未消除 TLS-in-TLS 首几个握手的包长度序列指纹漏洞」已被安全学界验证可被识别，Xray 上游团队早在数年前已彻底废弃移除那些旧分支流控，全面强制升级迁移到带有随机首包 Padding 的现代唯一规范标准 **`xtls-rprx-vision`**！' },
    ],
  },
  {
    id: 'ART-123',
    slug: 'vless-httpupgrade-vs-websocket-overhead',
    title: 'HTTPUpgrade 与 WebSocket 传输对比：免帧掩码开销在专线中转下的性能差别',
    summary: '针对经过 Nginx/Caddy 反代或必须过 CDN 中转网关的场景，深入解释后起之秀 `HTTPUpgrade` 如何用一条干净标准的 HTTP `Upgrade` 请求头拿到 TCP 原生字节流后彻底抛弃 WebSocket 繁琐的数据掩码（Masking），对比二者包头体积与 CPU 吞吐。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/vless-reality/',
    diagramId: 'DIAG-20',
    primaryKeyword: 'HTTPUpgrade 和 WebSocket 区别',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: 'WebSocket 在高并发代理里拖后腿的两笔无意义性能税',
        paragraphs: [
          '当你需要让代理服务端悄悄躲在标准反向代理服务器（如 Nginx / Caddy / Cloudflare CDN）后面走 443 端口共享网站域名时，`WebSocket` (`ws`) 长期以来是最普遍的万金油方案。然而大家常常忽略了 WebSocket 协议设计初衷是为了防止浏览器恶意 JS 脚本污染老旧代理服务器缓存，因此它在 RFC 6455 规范里强加了强制帧包装：**从客户端发往服务端的每一个数据包碎片，都必须附带 WebSocket 二进制帧头部加上强制 4 字节 XOR 掩码（Masking Key）并与完整载荷按字节异或加密一遍**！',
          '这对于外层已经裹了 TLS 加密、内层又跑着 AEAD/VLESS 协议的代理隧道而言纯属“多此一举的纯 CPU 负担与字节头冗余”！于是在 Xray-core 与 sing-box / Mihomo 生态迅速普及的 **`HTTPUpgrade`** 传输模式应运而生：它在连接第 1 秒依然客客气气向 Nginx 或 Cloudflare 发出一个标准合法的 `GET /path` + `Upgrade: websocket`（或兼容自定义协议升级头），一旦上游代理服务器回复 `101 Switching Protocols` 同意升格成裸流管道，两边立刻达成默契——**扔掉所有 WebSocket 的二进制帧头与 XOR 异或掩码计算，直接在这条热腾腾打通的隧道里全速跑原生态零包头开销的字节流**！',
        ],
        bullets: [
          '零掩码加解密省电降延迟：在树莓派或手机端高并发大下载时，免除了双端对每 KB 载荷做纯软件字节异或运算和多余帧拆分开销，且完美契合现代单边流控制！',
          '反代兼容度极佳：包括 Nginx、Caddy 以及主流支持标准 WebSocket 透传的 CDN 在默认配置下把 `101 Switching Protocols` 后的连接当纯流双向无脑透传即可，大多数无需额外修改基础设施即可无缝升级！',
        ],
      },
      {
        heading: 'sing-box & Mihomo 中配置 HTTPUpgrade 传输参数（YAML）',
        paragraphs: [
          '注意核对 `network: httpupgrade` 在客户端的精确字段写法（以及如果在代理后有反代路径 `path` 时的严格对齐，不要画蛇添足错填进老旧 `ws-opts` 里）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo / Clash Meta 中配置 VLESS HTTPUpgrade 传输层的标准语法（YAML）',
          code: `proxies:
  - name: "VLESS-HTTPUpgrade-CDN"
    type: vless
    server: cdn.example.invalid
    port: 443
    uuid: "00000000-0000-0000-0000-000000000000"
    network: httpupgrade
    tls: true
    udp: true
    servername: cdn.example.invalid
    httpupgrade-opts:
      path: "/upgrade-tunnel"
      host: "cdn.example.invalid"`,
        },
      },
      {
        heading: '使用 HTTPUpgrade 时反代与特定 WAF/CDN 的兼容性边界',
        paragraphs: [
          '天下没有百分之百通杀所有中间件的方案，切换 HTTPUpgrade 之前须知道这一细节。',
        ],
        bullets: [
          '少数强制深层解析 WebSocket 帧的网关除外：市面上极个别安全严苛的企业级防火墙 WAF 或某些极其特殊的小众网关，在收到 `Upgrade: websocket` 回复 `101` 之后**还会继续审查后续每一段报文是不是合法的 RFC 6455 帧格式（查 Mask 位）**；一旦碰到这种严格校验器，裸流发出去会被直接掐断！因此遇到此类特殊中间件依然需要退回标准 `ws` 或改用上面提到的现代 `xhttp`！',
          '常见配置写错点：很多朋友从 `ws` 改写成 `httpupgrade` 却忘了同步改掉客户端的 `ws-opts:` 节点名字，导致客户端用普通裸参数拨过去直接触发服务端 400 Bad Request 报错，对照上面 YAML 字段仔细检查即可零出错。',
        ],
      },
    ],
    references: [
      { title: 'Xray-core HTTPUpgrade Transport Specification', url: 'https://xtls.github.io/config/transports/httpupgrade.html' },
      { title: 'sing-box HTTPUpgrade Transport Configuration', url: 'https://sing-box.sagernet.org/configuration/shared/v2ray-transport/#httpupgrade' },
    ],
    internalLinks: [
      { label: '比 HTTPUpgrade 更进一步的抗阻塞新范式：VLESS XHTTP (SplitHTTP)', href: '/articles/vless-xhttp-splithttp-architecture/' },
      { label: 'VLESS + gRPC 为什么容易在丢包网络产生队头阻塞', href: '/articles/vless-grpc-multistream-head-of-line/' },
      { label: 'VLESS + Reality 协议生态汇总页', href: '/protocols/vless-reality/' },
    ],
    faqs: [
      { q: '如果本身用的是 Core 20 家这种专业 IEPL/IPLC 专线机场，需要自己在本地把节点的 `ws` 改写成 `httpupgrade` 吗？', a: '绝对不行！传输层协议（`ws` / `httpupgrade` / `tcp` / `grpc`）必须是**客户端与机场服务器两端完全一致配对**的！机场后台下发节点已经决定了那台落地机监听的是哪种传输插件，本地自己擅自把 `ws` 改成 `httpupgrade` 只会立刻报错建连失败。只有在自己搭建节点或选择支持两者的官方多协议面板选项时才去按需选配。' },
      { q: '在同样跑 Cloudflare CDN 中转的情况下，日常体验 `HTTPUpgrade` 真的比普通 `WebSocket` 快很多吗？', a: '在低端移动设备和低性能路由节点大流量并发下，`HTTPUpgrade` 省去了双边额外的 WebSocket Frame 封装+XOR 掩码计算以及少了几字节头部冗余，确实能看到略微更低的 CPU 负载与微弱吞吐优势；但在高带宽专线且电脑性能充足环境下二者单线体感极其接近，HTTPUpgrade 最大的意义在于架构极其简洁干净（尤其搭配后端大流量与极低延迟追求时）。' },
    ],
  },
  {
    id: 'ART-124',
    slug: 'vless-grpc-multistream-head-of-line',
    title: 'VLESS + gRPC (HTTP/2) 多路复用为何在丢包环境下易触发队头阻塞 (HOL Blocking)',
    summary: '曾几何时过 CDN 反代极其火热的 VLESS + gRPC 为什么在晚高峰跨网丢包环境下常常出现“整条通道突然全部画面停滞卡死几秒”？从 TCP 单连接复用 HTTP/2 多逻辑流的底层原理剖析队头阻塞 (HOL Blocking) 机制。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/vless-reality/',
    diagramId: 'DIAG-20',
    primaryKeyword: 'VLESS gRPC 队头阻塞',
    relatedBrandIds: ['huanqiuti', 'feiv'],
    sections: [
      {
        heading: '当几十个网页请求全挤在一根 TCP 管子里：HTTP/2 与 gRPC 的阿喀琉斯之踵',
        paragraphs: [
          '前些年流行采用 `gRPC`（构建在标准 `HTTP/2` 之上的远程过程调用框架）充当代理传输层，最大甜头是它可以像高效多路复用引擎一样，在客户端与服务器之间仅仅维持 **极少数几条（甚至只有 1 条）长期存活的底层 TCP 连接**，然后把你电脑上同时打开的十几个网页标签、Git 请求和消息长连接打包成几十条逻辑 `HTTP/2 Stream` 塞进这一根管子里传输，极大降低了频繁建连的三次握手开销，还能原汁原味穿过 Nginx 和主流 CDN。',
          '但一旦身处的网络环境存在明显公网丢包（如晚高峰普通线路 2%–5% 随机丢包），**TCP 层的物理顺序约束就会瞬间把这种设计反噬成灾难（即经典的 TCP 级队头阻塞 Head-of-Line Blocking）**！因为操作系统 TCP 协议栈强制要求按字节序列号严格递增交付给上层的 HTTP/2 解析器：哪怕整根管道里正在传输着 20 个毫不相干的不同网页的 Stream，只要其中**仅仅属于第 1 号 Stream 的那区区 1 个小小 TCP 数据包在中途意外丢了**，内核协议栈就必须死死扣住后面早已安然抵达的属于第 2 到第 20 号网页的所有海量后续数据，全部卡在接收缓冲区里动弹不得，干等发端超时重传拿到那 1 个补发包为止——直观手感就是浏览器十几个网页同时卡白屏数秒，然后又突然“噗”一下全吐出来！',
        ],
        bullets: [
          '交叉恶化效应：拥塞窗口受挫进一步拖累了同一根管子上其他所有原本毫无阻碍的高优先级小包交互（例如正在流畅进行的语音通话或终端按键输入瞬间全部卡停！）。',
          '为什么在高质量专线里却还不算明显：若通道跑在极低丢包（`<0.1%`）的干净专网物理层 IEPL/IPLC 之上，很少触发 TCP 重传，gRPC 多路复用照样流畅无比；只有在公网跨洋普通直连高丢包高抖动时，gRPC 的短板被成倍放大！',
        ],
      },
      {
        heading: '客户端缓解 gRPC 断连僵死与切换对比参考参数（JSON）',
        paragraphs: [
          '若手中必须使用服务端固定下发的 gRPC 节点，在客户端配置适当的保活心跳（Keep-Alive）与控制连接池多路分散数量（`h2` ping 探活间隔调优，且严禁在 gRPC 上面再套多一层 client mux！）可以大幅改善长连接假死现象。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'Xray-core 中优化 VLESS + gRPC 防假死与防止叠加二次 Mux 示范（JSON）',
          code: `{
  "streamSettings": {
    "network": "grpc",
    "grpcSettings": {
      "serviceName": "tunnel-grpc",
      "multiMode": true,
      "idle_timeout": 60,
      "health_check_timeout": 20,
      "permit_without_stream": false
    },
    "security": "tls"
  },
  "mux": {
    "enabled": false
  }
}`,
        },
      },
      {
        heading: '遇到弱网高丢包场景时的更好协议替换路线',
        paragraphs: [
          '明白队头阻塞机理后，在有条件选择底层架构时便能够有的放矢切开瓶颈。',
        ],
        bullets: [
          '避开套娃叠加：`mux.enabled` 面对本身就是多路复用的 `gRPC` 或 `Hysteria2` 时必须始终保持 `false`！叠床架屋会导致双重流控互卡。',
          '换用无队头阻塞的现代架构：彻底解决弱网跨流互卡的终极演进方向有两条——要么直接转向基于 **UDP / QUIC 原生独立流互不干扰** 的 Hysteria 2 / TUIC v5；要么在基于 TCP 场景转而选择拥有灵活连接拆解调度能力的 **VLESS + Reality/Vision（原生多条独立平行 TCP）** 或 **VLESS + XHTTP (`mode: auto` + 多路合理 `xmux`)**！',
        ],
      },
    ],
    references: [
      { title: 'RFC 9113 HTTP/2 Protocol & Multiplexing Overview', url: 'https://www.rfc-editor.org/rfc/rfc9113' },
      { title: 'Xray-core gRPC Transport Settings & Keepalive Tuning', url: 'https://xtls.github.io/config/transports/grpc.html' },
    ],
    internalLinks: [
      { label: '新世代无队头阻塞拥塞对抗：Hysteria 2 原理深度剖析', href: '/articles/hysteria2-brutal-vs-bbr-packet-loss-curve/' },
      { label: '同为复用对比：mux.cool vs sing-box h2mux vs smux 差异', href: '/articles/mux-cool-vs-sing-box-h2mux-smux/' },
      { label: 'VLESS + Reality / XHTTP 传输层前沿专题', href: '/protocols/vless-reality/' },
    ],
    faqs: [
      { q: '为什么我在某些机场的节点列表里看到很多写着 `gRPC` 的节点在平时白天跑极快，晚上却突然全网页卡死十秒再跳通？', a: '恰恰验证了这篇讲的 TCP 队头阻塞机制！白天骨干路由不堵零丢包时，单条复用链路省去了反复建连开销极快；到了晚上八九点一旦某个跨网跳点发生突发 3%–5% 丢包，单根被几十个标签页塞满的 TCP 管道里哪怕丢失任意一小片包就会整车全停等重传。换用同专线集群下的原生 VLESS/Trojan 或多流无阻塞传输节点立刻缓解。' },
      { q: '`grpcSettings` 里面的 `multiMode: true` 打开和不打开具体区别在哪里？', a: '关闭 `multiMode` 时每一个独立逻辑连接单独走单一标准的单次请求式 gRPC 通信流程，在面对极端拥塞丢包时不如普通通道灵活；打开 `multiMode: true` 会把所有流量汇进更少量的长稳多流（Multi-stream）并发信道减少每次启动耗费握手时间并加快连续请求吞吐，但在极端恶劣长连接丢包下也更容易体现多流一荣俱荣一损俱损的特征——如果服务端启用了多流模式则客户端也必须严格保持匹配打开。' },
    ],
  },
  {
    id: 'ART-125',
    slug: 'anytls-protocol-padding-and-session-reuse',
    title: 'AnyTLS 协议深挖：如何通过动态 Padding 与长连接复用消除代理 TLS 握手特征',
    summary: '全面拆解 2026–2027 年在 Mihomo 与 sing-box 主流阵营悄然起飞的新兴通用混淆增强协议 **AnyTLS**：看懂它如何不像传统框架硬造全新加密算法，而是优雅聚焦于缓解嵌套 TLS 首包长度指纹与建连开销痛点。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/vless-reality/',
    diagramId: 'DIAG-19',
    primaryKeyword: 'AnyTLS 协议 原理 客户端',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '继承抗识别痛点：不魔改 TLS 底层，专门解决“套娃长度特征 + 多路频繁握手”',
        paragraphs: [
          '如果你已经读过关于 TLS-in-TLS（嵌套 TLS）如何通过首包大小规律暴露指纹的分析就会明白：传统老协议如早年的 Trojan 或标准 TLS+WebSocket 虽然有真实证书保护外层，但只要内层开始走浏览器的 HTTPS 请求，那几个极具规律性的首包字节尺寸分布就在公网检测器眼皮底下亮了红灯；而传统 Reality+Vision 虽然极强，但强依赖直接穿透原始直连 TCP 443 端口、很难像普通标准 TLS 那样兼容部分传统中转或者在已有常规代理拓扑中极其轻便地复用已有成熟会话池。',
          '**AnyTLS** 采取了一种极具工程务实精神的中间路线：**它不去发明高危的自定义底层加密密码体制，外层依然是干干净净的标准安全 TLS（或自签/常规 ACME 域名证书）；它的全副精力全部用于在内层封装一套高度可控的「动态分片长度填充协议（Dynamic Padding Scheme）」与「服务端连接热池复用（Session Multiplexing Pool）」**！每一条逻辑流量在刚刚开启前几包均会经过精确设计的随机切片与补充垃圾载荷涂抹掉所有可测长度形状，且外层物理长连接在请求结束后可以保留一段时间热池给后续新网页瞬间复用，极大减轻弱设备与长RTT专线下的重复握手等待！',
        ],
        bullets: [
          '动态可编程 Padding 方案：服务端能灵活动态统一下发或定制前几包填充范围规则（Padding Scheme），无需写死单一固定模式，能随对抗环境变化平滑升级填充策略。',
          '极高响应速度：得益于长会话热连接池复用机制，连点多个网页标签不必每开一个域就从头走完整 2-RTT 外部 TLS 握手，显著改善跨国高延时访问开屏速度。',
        ],
      },
      {
        heading: 'Mihomo 与 sing-box 中接入 AnyTLS 节点标准配置规范',
        paragraphs: [
          '值得注意的是，AnyTLS 已经获最新主线 **Mihomo（v1.19.x 近代新分支）** 与 **sing-box 1.12+** 相继正式原生吸纳合入出站体系！下方示范如何正确写好对应连接条目与热连接池参数。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo (v1.19+) 原生支持 AnyTLS 出站标准参数示例（YAML）',
          code: `proxies:
  - name: "Node-AnyTLS-Sample"
    type: anytls
    server: jp-edge.example.invalid
    port: 443
    password: "replace-with-strong-password"
    client-fingerprint: chrome
    udp: true
    idle-session-check-interval: 30
    idle-session-timeout: 30
    min-idle-session: 1
    skip-cert-verify: false`,
        },
      },
      {
        heading: '在客户端使用 AnyTLS 时的版本号检查与排雷要点',
        paragraphs: [
          '如果手头的老设备突然导入不了写着 `type: anytls` 的新订阅配置，原因极简单。',
        ],
        bullets: [
          '版本要求清晰提示：2024 年及更早发行的老版 Clash Verge / v2rayNG / sing-box 1.10 并未集成 AnyTLS 引擎！若面板或自建服务开启了该协议，桌面端须将内核升至 **Mihomo >= 1.19.x** 或 **sing-box >= 1.12.0**；移动端需跟进对应新版 FlClash / Karing / Shadowrocket 最新版。',
          '切勿在上面无端打开 `skip-cert-verify: true`：除明确使用私有内网不可信自签场景且明确验证指纹外，生产环境应当让节点使用正经合法证书或遵循服务端下发指定规范。',
        ],
      },
    ],
    references: [
      { title: 'AnyTLS Official Specification & Implementation Overview', url: 'https://github.com/anytls/anytls-go' },
      { title: 'sing-box 1.12 AnyTLS Outbound Configuration Reference', url: 'https://sing-box.sagernet.org/configuration/outbound/anytls/' },
    ],
    internalLinks: [
      { label: '对比同源技术思路：XTLS-Vision 随机首包填充', href: '/articles/vless-vision-padding-length-analysis/' },
      { label: '深度拆解 JA3 与现代 JA4 TLS 指纹差异', href: '/articles/ja3-ja4-tls-fingerprint-detection-lab/' },
      { label: 'sing-box 1.12 全新特性体系全面解析', href: '/articles/sing-box-1-12-endpoints-architecture/' },
    ],
    faqs: [
      { q: 'AnyTLS 既然也是复用长连接发送多个子流，它会不会像前面提到的 gRPC 一样面临很严重的队头阻塞？', a: '这是本质差异点之一！不同于 gRPC 把几百个毫不相干的长流长期死死捆死在唯一一根 HTTP/2 TCP 连接上直到超时，AnyTLS 的连接池机制更接近灵活的「TCP 热连接借还池」——每借出一个空闲已握手好的长连接在当前阶段专为单次或短时请求服务、结束后放回保活池复用；遇到多个真并发大请求时池子会自动并行再拉起新的物理 TLS 管道协同并发分摊，因此极好地兼顾了省握手时间与抗并发互卡！' },
      { q: '为什么我在机场推荐与排行榜里很少看到所有机场标着 AnyTLS？核心 20 家能支持日常使用吗？', a: '核心 20 家名录的主力传输架构仍是以业界极高通用兼容性验证稳健的 VLESS 与 Trojan 跑在直连/专线 IEPL/IPLC 管道上，无需依赖太新的边缘协议。AnyTLS 目前更多作为自建前沿机器以及少数快速迭代的机场/高对抗公网环境下的新一代可选补充方案。' },
    ],
  },
  {
    id: 'ART-127',
    slug: 'hysteria2-port-hopping-iptables-dnat',
    title: '图解 Hysteria 2 端口跳跃在节点侧与客户端侧的匹配时序：如何避开单端口限速',
    summary: '很多用户在机场或自建节点配置好 Hysteria 2 之后，白天全速几百兆一到晚上直接限速剩几百 KB，彻底拆解“单端口 UDP 长期高并发大流量引爆运营商 QoS”物理痛点与双端 `Port Hopping` 端口跳跃定时动态跳港防限机制。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/hysteria2/',
    diagramId: 'DIAG-22',
    primaryKeyword: 'Hysteria2 端口跳跃 原理',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '运营商 UDP QoS 是怎样把固定 443 端口的 QUIC 隧道扼杀在晚高峰的',
        paragraphs: [
          'Hysteria 2 建立在基于 `UDP` 的 `QUIC` 协议之上。在国内部分省份电信/联通/移动跨境国际出口甚至某些本地城域网网关中，网络管理设备针对持续在**单一固定五元组（同一个源端口 + 同一个远端目的 UDP 端口如 `443`，尤其是连续几十分钟持续发出大流量高速下载）**的 UDP 隧道往往实施极严格的 **QoS 限速阈值惩罚甚至间歇性随机丢包打压**（部分宽带会在连跑满几分钟后将单一 UDP 流硬限速死死压在 `1–5Mbps`）。',
          '**端口跳跃（Port Hopping）**正是为专治此类针对“长寿命单 UDP 目的端口流控”而诞生的巧妙工程设计：在服务端无需同时监听一万个端口进程，只需借 Linux 防火墙一条极轻量的 `DNAT / REDIRECT` 规则，把诸如 `20000–50000` 一整段范围的入站 UDP 包统统暗中转发给服务器内部真正监听单一端口（如 `443`）的 Hysteria 2 进程；同时在客户端配置相同的端口段区间与 **`hop-interval`（例如 `30` 秒或 `60` 秒）**，客户端内部每隔几十秒便主动利用 QUIC 原生支持的无缝连接迁移特性（Connection ID 保持连接不中断！），悄然换一个新的目的端口号发包——在外面运营商的五元组限速记账眼里，每一条 UDP 流不过刚刚跑了 30 秒几百兆就优雅“结束了”，彻底避开惩罚门槛！',
        ],
        bullets: [
          'QUIC Connection ID 保驾护航：如果这是传统 UDP VPN 随意切换端口必然当场断网重登；Hysteria 2 凭靠 QUIC 协议自身用连接号 `CID` 识别身份而不是死认端口 IP 的天生优势，哪怕半分钟换一次端口号，正在播着的 4K 视频连一帧都不会卡顿！',
          '单双端完美同步前提：端口跳跃能够生效的前提永远是 **服务器侧必须真的在防火墙配好对应一整段端口的范围重定向规则**！客户端绝对不能自己擅自乱加上一段 `ports: 20000-30000` 去连一台只开了单端口的普通节点，否则一到跳跃周期直接全部报文打丢断网！',
        ],
      },
      {
        heading: '服务端防火墙范围映射与客户端 Mihomo / sing-box 端口跳跃标准配置',
        paragraphs: [
          '下面同时给出 Linux 服务器 `nftables` 原生范围转发写法（适用于自己搭建体验或运维核查）以及客户端 Mihomo 正确配置端口范围和跳跃间隔的规范写法。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 客户端配置 Hysteria 2 端口跳跃（ports + hop-interval）实战写法（YAML）',
          code: `proxies:
  - name: "Hy2-PortHopping-Sample"
    type: hysteria2
    server: jp-hy2.example.invalid
    port: 443
    # 关键点：向客户端声明服务器已做好转发的可用跳跃端口大区间（必须服务端同步配置有效！）
    ports: "20000-50000"
    # 每隔多少秒自动平滑切往范围中下一个随机可用端口号 (通常建议 30 ~ 60 秒)
    hop-interval: 30
    password: "replace-with-strong-password"
    sni: jp-hy2.example.invalid
    skip-cert-verify: false`,
        },
      },
      {
        heading: '服务端单行 `iptables/nftables` 重定向示意及跳跃频率反作用警告',
        paragraphs: [
          '如果是自主管理服务器（记住绝不可把频率调成几秒一跳引发副作用）。',
        ],
        bullets: [
          'Linux 服务器端映射参考：`nft add rule inet nat prerouting iifname "eth0" udp dport 20000-50000 redirect to :443`（把外网进来的 2万至5万段 UDP 一键全扭进本机 443，记得确保云厂商外层安全组已放通该区间 UDP 入站！）。',
          '切勿盲目设成 `hop-interval: 3` 秒极高频乱跳：每隔两三秒就疯换一次端口不仅极大耗费 NAT 设备与家用光猫本就脆弱的 `nf_conntrack` 连接追踪表（一分钟就能造出 20 条新连接状态残留在家用路由器缓存等待超时），还可能反过来直接触发企业或学校防火墙的端口扫描告警拉黑！稳妥间隔定在 **`30–60` 秒**是行业标准甜点。',
        ],
      },
    ],
    references: [
      { title: 'Hysteria 2 Official Docs: Port Hopping Server & Client Setup', url: 'https://v2.hysteria.network/docs/advanced/Port-Hopping/' },
      { title: 'Mihomo Hysteria 2 Outbound Options (ports / hop-interval)', url: 'https://wiki.metacubex.one/config/proxies/hysteria2/' },
    ],
    internalLinks: [
      { label: '深度对照：Hysteria 2 Brutal 强力发包 vs BBR 拥塞曲线', href: '/articles/hysteria2-brutal-vs-bbr-packet-loss-curve/' },
      { label: '为什么多条 UDP 连接或疯狂端口跳跃会触发光猫表溢出', href: '/articles/openwrt-conntrack-table-exhaustion-fix/' },
      { label: 'Hysteria 2 前沿拥塞控制专题入口', href: '/protocols/hysteria2/' },
    ],
    faqs: [
      { q: '为什么我在电脑客户端订阅看到的 Hysteria 2 节点有时候已经自动填好了 `ports: 20000-30000`，而有的老客户端连上它每过半分钟还是掉线？', a: '一是检查客户端核心版本是否真实完整支持 `Hysteria 2` 端口跳跃语法（旧版只支持到早期 Hy1 端口范围写法而错误丢弃或触发不兼容）；二是极少数老旧的家庭用光猫开启严苛防攻击模式后，短时间内内网主机向同一台远端服务器 IP 连续切换不同高端口 UDP 可能会被误判扫描或引发旧设备 NAT 状态错乱。若确定本地家庭网关极老旧，可以尝试在单条测试把 `hop-interval` 放宽至 120 秒甚至停用跳跃观察是否恢复稳态。' },
      { q: 'sing-box 1.12 支持 Hysteria 2 端口跳跃（`server_ports` / `hop_interval`）了吗？', a: '支持的！sing-box 早已正式合入对 Hysteria 2 端口跳跃的支持——字段名称对应下划线风格：在 outbound 中可配置 `"server_ports": ["20000:50000"]`（注意 sing-box 使用冒号分隔范围！）以及 `"hop_interval": "30s"`，迁移配置时务必要留心斜杠与冒号的格式不同。' },
    ],
  },
  {
    id: 'ART-128',
    slug: 'hysteria2-quic-0rtt-replay-protection',
    title: 'QUIC 0-RTT 与客户端连接迁移（Wi-Fi 切 5G 不重连）在 Hysteria 2 中的实际表现',
    summary: '讲清楚为什么大家都称赞基于 QUIC 的代理协议（如 Hysteria 2 / TUIC v5）在手机出行开关屏幕、电梯出来及从 Wi-Fi 无缝切去 5G 蜂窝网络时能够“秒级复连不断流”，同时客观解析 `0-RTT` 重放安全限制。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/hysteria2/',
    diagramId: 'DIAG-21',
    primaryKeyword: 'Hysteria2 QUIC 连接迁移',
    relatedBrandIds: ['shanyue', 'huanqiuti'],
    sections: [
      {
        heading: 'TCP 绑死四元组 vs QUIC 连接 ID (CID)：电梯切网瞬间的真实差别',
        paragraphs: [
          '使用基于纯 TCP 协议（VLESS TCP / Trojan）的手机用户都有过这种切身体验：在家里客厅开着 YouTube 视频或语音会议，一脚跨出大门走出 Wi-Fi 信号覆盖范围切换成 5G 蜂窝流量的那一两秒，手机公网源 IP 瞬间彻底变动！由于传统操作系统 TCP 协议栈用**“源 IP + 源端口 + 目的 IP + 目的端口”**这死板的四元组唯一标识一条连接，源 IP 一改，原本与服务器沟通得好好的连接瞬间化作互不认识的陌生人——服务器不认新 IP 发来的 ACK 确认，手机旧包石沉大海，应用只能苦苦等待几十秒超时彻底断开，再重新启动一次全套 TCP 三次握手 + TLS 1.3 握手 + 业务鉴权才能起死回生。',
          '而底层基于标准 QUIC（RFC 9000）协议架构的 Hysteria 2 和 TUIC v5，直接抛弃了将通道生死绑死在易变物理 IP 地址上的老套路，转而把识别核心交给了加密保护且唯一的 **Connection ID (CID 连接标识符)**！当手机从家里 Wi-Fi 换成了外部 5G 基站新 IP 发包过来，只要服务器检查包头里携带的那串高安全 `CID` 与合法加密校验码吻合，服务器立刻微笑无缝地将这条老会话的新回包路径重新更新指向你最新的 5G IP——正在缓冲的网页与对话流几乎不断连继续往下跑，甚至连 TCP 握手重启的整套几百毫秒延迟一并省去！',
        ],
        bullets: [
          '跨网秒连体感最显著人群：每日频繁进出公司、电梯、地铁闸口，不停在多热点之间切换且不愿断掉重要工作会话的移动手机端用户。',
          '客观工程边界说明：虽然客户端发起的迁移无缝，**当处于连续十几秒全无信号地铁黑洞完全断网恢复后，若运营商分配了严格防呆策略或远端已清理闲置老会话，依然会触发迅速重建**——但得益于 QUIC 1-RTT 及支持 `0-RTT` 快速恢复，起播速度仍比传统建连快出一截！',
        ],
      },
      {
        heading: '理解 QUIC 0-RTT 极速建连的便利性及为什么它存在严格重放防御边界',
        paragraphs: [
          '很多文章把 `0-RTT`（零往返时间快速建立连接，随第一个加密报文直接顺手发送业务数据）吹成无脑全开的神药，事实上主流安全标准（RFC 9001）与 Hysteria 2 对 `0-RTT` 是有着极其谨慎克制限制的。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中 Hysteria 2 与标准 fast-open / UDP 并发参数清晰示例（YAML）',
          code: `proxies:
  - name: "Hy2-QUIC-Migration"
    type: hysteria2
    server: sg-hy2.example.invalid
    port: 443
    password: "replace-with-strong-password"
    # 注意：Hysteria 2 在协议握手认证成功后借助 QUIC 流特性天然享有极快复用与快速恢复，
    # 而某些实现中明确关闭不安全无状态重放敏感请求的 0-RTT 写入（遵循幂等性安全边界）
    udp: true
    sni: sg-hy2.example.invalid
    skip-cert-verify: false`,
        },
      },
      {
        heading: '排查手机移动网络迁移依然触发“切网断网 5 秒”的客户端系统设置',
        paragraphs: [
          '即使节点跑的是全套原生 Hysteria 2 QUIC，为什么有时从家里出门切换到 5G 手机界面还是转圈好几秒？绝大多数卡在这个手机系统动作上。',
        ],
        bullets: [
          '检查 iOS / Android 客户端的「网络变更重连（Restart on Network Change）」设置：部分较老或过于保守的手机代理前端为了兼容普通 TCP 节点，只要监听到手机系统网络从 Wi-Fi 切换至 Cellular 5G，就会“贴心地”强行把整个后台 VPN 隧道进程杀掉重启一次——等于你自己人为摧毁了 QUIC 本身能无缝维持的底层 CID！关闭过激的全隧道自动重建并保留系统平稳交付即可体验真迁移。',
          '同样检查我们之前讨论过的 iPhone「低数据模式」与「无线局域网助理」，避免手机底层在边缘信号区来回反复摇摆发包干扰路由缓存。',
        ],
      },
    ],
    references: [
      { title: 'IETF RFC 9000: QUIC Connection Migration Mechanism', url: 'https://www.rfc-editor.org/rfc/rfc9000#name-connection-migration' },
      { title: 'Hysteria 2 Official Protocol Architecture & QUIC Details', url: 'https://v2.hysteria.network/docs/developers/Protocol/' },
    ],
    internalLinks: [
      { label: '图解百科：彻底看懂 QUIC vs TCP Connection ID 迁移原理', href: '/articles/wiki-quic-vs-tcp-connection-migration/' },
      { label: 'iPhone 低数据模式与无线局域网助理对切网断流影响', href: '/articles/ios-cellular-5g-low-data-mode-impact/' },
      { label: 'Hysteria 2 与 Brutal 拥塞控制实战专题', href: '/protocols/hysteria2/' },
    ],
    faqs: [
      { q: '什么是 `0-RTT` 重放攻击风险，在代理软件里用它危险吗？', a: '`0-RTT` 允许客户端在拿到服务器的会话门票后，下次建连不等待服务端回音、第一包就把加密数据送过去——但如果中间网络攻击者截获并原封不动重发这一条第一包数据，服务端不加防备就可能重复执行两次同样的数据传递！在代理协议语境里，内层传输的往往是你自己的二次加密 TLS 流（自身具备防重放随机数序列号，重放外层无效），但对于纯粹没有内层防护的明文幂等以外 HTTP 请求还是得小心。好在现代 Hysteria 2 在协议层已经妥善规范了认证交换序列，遵循主流客户端默认设定无需额外焦虑。' },
      { q: '为什么我在机场很少见把核心主力节点全换成 Hysteria 2，多数核心 20 家主力还是稳守 IEPL + VLESS？', a: '原因极其现实：一是大量高校校园网及国内个别省份运营商在晚高峰对外部高吞吐 `UDP` 实施极其严厉的 QoS 限速甚至直接丢包掐断；二是全节点走 **IPLC / IEPL 物理内网专线** 的核心 20 家品牌在跨海端本身丢包率接近于零（`<0.1%`），并不需要用极度激进的 UDP 发包去“暴力硬扛 20% 跨海丢包”！VLESS 与 Trojan 在稳定专网上反而拥有最低抖动和近乎百分之百的全设备路由器兼容率。' },
    ],
  },
  {
    id: 'ART-129',
    slug: 'hysteria2-masquerade-http3-camouflage',
    title: 'Hysteria 2 `masquerade` 伪装机制：主动浏览器访问节点端口时如何返回正常网页',
    summary: '剖析老版代理遇上公网端口探测一抓就现原形的痛点，详述现代 **Hysteria 2 `masquerade`** 如何把真实身份隐藏在一套完整合规 HTTP/3 + HTTPS 网站壳之下——普通浏览器敲 IP 或域名访问照常弹出真实网页而非 404/拒绝。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C4',
    hubPath: '/protocols/hysteria2/',
    diagramId: 'DIAG-21',
    primaryKeyword: 'Hysteria2 masquerade 伪装',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '把代理鉴权融合进标准 HTTP/3 认证，不匹配的访问直接跌入正常 Web 站',
        paragraphs: [
          '如果一位好奇的分析人员或者自动化扫描爬虫发现了某台服务器开放着 UDP `443`（与 TCP `443`），用标准现代浏览器（支持 HTTP/3 QUIC）或普通 `curl --http3` 直接输入它的域名去访问，它会看到什么？如果服务器只运行一个裸露无伪装的早年私有 UDP 代理，浏览器要么一直转圈直到超时，要么收到一段莫名其妙的特定报错字节——这立刻就在茫茫公网端口扫描清单上点亮了红灯。',
          'Hysteria 2 的重大进步之一，就是彻底以 **标准的 `HTTP/3` 认证握手** 包装自身！它本身就是一个合规监听并能吐出标准网页响应的 HTTP/3 服务器（配置了 **`masquerade`** 伪装响应模式）：只有携带着正确预设 Auth Token 与规范特定路径的客户端发来 `POST /auth`，才会被批准激活成一条高速双向代理隧道并返回专用伪装的 `HTTP 233 Auth OK`；而任何**不知道暗号的普通网页请求、错误密码请求甚至常规浏览器访问 `GET /`**，服务端立刻会像一台最正经的静态网站或反向代理一样，给它优雅地返回一个正常无破绽的真实站点页面（例如 `type: proxy` 直接反代一个真实合规开源文档站或 `type: file` 返回套现成的静态企业/个人主页 HTML）！',
        ],
        bullets: [
          '三选一常见伪装类型：`type: string`（极简自定义文本返回，伪装隐蔽度较弱仅供内部测试）、`type: file`（挂载一套本地真实干净静态 HTML 网站文件夹，抗主动浏览审查极佳且零外网延迟）、`type: proxy`（直接反向代理回源至任意一家真实公网合规网站如官方新闻站或技术静态站，连 HTTP 头、图片、子页面全真无缺）。',
          '配套 `listenHTTP` 加固：`masquerade` 还支持同时附带打开 TCP `443` 端口监听提供相同的真实网站 HTTPS 响应（`listenHTTP: ":443"`），因为真正的现代 HTTP/3 网站往往都是 TCP/443 HTTPS 与 UDP/443 QUIC 成对开放并发送 `Alt-Svc: h3=":443"` 宣告的！',
        ],
      },
      {
        heading: '标准 Hysteria 2 服务端高仿真 `masquerade: proxy` 与客户端核对配置',
        paragraphs: [
          '下面示例清晰演示了合规服务端是如何把自身伪装成一台正常静态资源站点的（以及对应客户端连接时需要严密注意匹配哪个 `sni` 证书名字）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Hysteria 2 Server 完整高仿真 masquerade: proxy 伪装段参考（YAML）',
          code: `listen: :443

acme:
  domains:
    - blog.example.invalid
  email: admin@example.invalid

auth:
  type: password
  password: ReplaceStrongSecretPassword2027

# 核心抗主动探测伪装模块：非合法客户全部直接透明代理返回正常公开网站页面！
masquerade:
  type: proxy
  proxy:
    url: https://nginx.org/
    rewriteHost: true
  listenHTTPS: :443`,
        },
      },
      {
        heading: '配置 `masquerade` 与客户端连接时的两个常见低级错误',
        paragraphs: [
          '在测试自建或核对伪装效果时，常见报错多出自以下两点被忽略了。',
        ],
        bullets: [
          '反代目标选址错误：用 `type: proxy` 千万别去反代国内无法从你服务器直连的网站、或者套着重度 Cloudflare 5秒盾盾牌的站点（否则普通访客一敲开你的域名弹出个“Blocked by Cloudflare”或者反代 502 错误反而显得欲盖弥彰！）。找个加载飞快、结构简单的合规常规开源页面或自己本地放一套静态 HTML (`type: file`) 更加稳妥真实。',
          '忘记关闭浏览器或客户端里的 `skip-cert-verify`：正经使用合法域名的 `acme` 自动证书时，客户端绝对要把 `sni` 填准到这个域名上且保持 `skip-cert-verify: false`，绝不可在没买域名的纯 IP 上糊弄测试完就放到生产环境去！',
        ],
      },
    ],
    references: [
      { title: 'Hysteria 2 Documentation: Masquerade & Active Probing Defense', url: 'https://v2.hysteria.network/docs/getting-started/Server/#masquerade' },
      { title: 'RFC 9114 HTTP/3 Specification Overview', url: 'https://www.rfc-editor.org/rfc/rfc9114' },
    ],
    internalLinks: [
      { label: '同样主打无懈可击伪装回落的经典协议：Trojan fallback 原理', href: '/articles/trojan-fallback-mechanism-and-iepl/' },
      { label: 'Hysteria 2 端口跳跃配置与防运营商 UDP 限速详解', href: '/articles/hysteria2-port-hopping-iptables-dnat/' },
      { label: 'Hysteria 2 与 QUIC 传输专题总览', href: '/protocols/hysteria2/' },
    ],
    faqs: [
      { q: '在配置 `masquerade: proxy` 时，如果我填 `rewriteHost: false` 会怎么样？', a: '如果你的后端目标网站开启了多域名虚拟主机绑定（几乎所有现代 Nginx 与 Cloudflare 托管站点都是！），不把请求头中的 `Host` 重写为目标站自己的域名（`rewriteHost: true`），而是把你自己的节点域名 `Host: mynode.com` 原样转发过去，对方服务器会彻底懵圈并吐出一个 404 Not Found 或 403 Misdirected 错误页！务必保持 `rewriteHost: true`。' },
      { q: '开启了 `masquerade` 之后，别人如果访问我节点的网页浏览上面的开源站，会不会吃光我服务器带宽？', a: '普通搜索引擎或扫描探测程序一两次握手页面仅耗费区区几 KB–几十 KB，根本不值一提；为了彻底防恶意刷流或无聊挂人反代你充当免费镜像站，千万不要拿大型视频站、网盘或热门大模型网站地址充当你的 `masquerade.proxy.url` 目标，选个轻量简洁的静态说明页或文档库主页最安全干净！' },
    ],
  },
];
