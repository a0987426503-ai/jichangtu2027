import type { PillarArticle } from '../pillars-part1';

export const BATCH_06_ARTICLES: PillarArticle[] = [
  {
    id: 'ART-084',
    slug: 'openwrt-homeproxy-nftables-outbound-set',
    title: 'HomeProxy 原生 `nftables` 表结构解析：排查特定局域网网段未进链的命令',
    summary: '深入 OpenWrt 新生代官方仓库直原生支持的 HomeProxy 插件底层网络机制，逐行解析它向 `firewall4 (nftables)` 注入的 `inet homeproxy` 专属表与集合结构，快速诊断旁路终端为何没走代理。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-11',
    primaryKeyword: 'HomeProxy nftables 排查',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '原生契合 firewall4：HomeProxy 为什么比传统插件更干净',
        paragraphs: [
          '与依靠老旧 `iptables-nft` 转译层再拼装数十个冗余 shell 钩子的老插件不同，`luci-app-homeproxy` 从出生第一天起就专为 OpenWrt 22.03+ 全新防火墙架构 `firewall4 (nftables)` 与 `sing-box` 单核心设计。它在运行时直接利用标准 `nft` 指令挂载专属命名的原生表与高速动态 IP Set（例如保留地址段、中国大陆 IPv4/IPv6 CIDR 集合以及节点入口服务器防环集合）。',
          '然而，一旦你在多网口复杂环境中改动过 LAN 网桥、加挂了多 VLAN 或者在配置页面调整过「路由模式 -> 指定来源子网排除」，经常会疑惑“为什么客厅电视或者某一台 Docker 宿主机依然没有进入代理链”。此时不要盲目重启路由器，直接用一条命令把 `inet homeproxy` 实时运行规则树打印出来即可一目了然。',
        ],
        bullets: [
          '关键表架构：HomeProxy 主要在 `inet homeproxy`（或带 `mangle/prerouting` 钩子的专用命名表）完成 TPROXY/TUN 打标劫持。',
          '防环集合核心：每条机场节点的域名解析真实入口 IP 都会自动推进绕过集合中，确保 `sing-box` 自身发往机场的加密连接免于循环重入自己！',
        ],
      },
      {
        heading: 'HomeProxy nftables 链、集合状态与流量计数核查命令集',
        paragraphs: [
          'SSH 进入 OpenWrt 执行下方命令，可以实时查看特定局域网设备的包究竟命中了 `return`（放过直连）还是成功加上了 `meta mark` 送往 `sing-box`。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '查看 HomeProxy 注入的 nftables 规则树、集合元素与实时命中的数据包计数（Bash/Ash）',
          code: `# 1. 列出 HomeProxy 创建的全部 nftables 规则（配合 -a 显示句柄，并能看到 packets/bytes 计数验证到底进流没有！）
nft list table inet homeproxy

# 2. 检查绕过/直连的局域网及中国大陆 IP 集合是否完整装载（避免规则没下载导致集合为空！）
nft list sets inet homeproxy | grep -E "set |elements"

# 3. 验证单条策略路由表与 fwmark 打标规则是否正确指向本机 loopback (TPROXY 模式)
ip rule show && ip route show table 100`,
        },
      },
      {
        heading: '出现“规则全通但某特定网段不走代理”的两类高频排雷',
        paragraphs: [
          '核对上方输出后，绝大多数漏网终端问题都可以迅速定位并解决。',
        ],
        bullets: [
          '子网与访问控制漏勾：检查 HomeProxy 页面「访问控制 -> LAN IP 过滤」，确认未将你以为需要加速的新增 VLAN 子网误列入排除（或者在白名单模式下忘了加新子网段）。',
          '缺少 `kmod-nft-tproxy` 或 `kmod-tun` 内核组件：在自编译精简版镜像上若丢失了这两个核心 kmod，规则渲染时要么 `nft` 命令直接报错退出，要么包打了 mark 却进不去 `tproxy` 端口，查看 `logread | grep homeproxy` 可立刻抓现行。',
        ],
      },
    ],
    references: [
      { title: 'OpenWrt Firewall4 (nftables) Technical Reference', url: 'https://openwrt.org/docs/guide-user/firewall/firewall_configuration' },
      { title: 'nftables Wiki: Sets, Maps and Flowtables', url: 'https://wiki.nftables.org/wiki-nftables/index.php/Sets' },
    ],
    internalLinks: [
      { label: 'OpenWrt 24.10+ apk 包环境依赖报错修复', href: '/articles/openwrt-2410-apk-package-openclash-deps/' },
      { label: '开启硬件流量加速 Flow Offloading 导致失效解析', href: '/articles/openwrt-hardware-flow-offloading-vs-tproxy/' },
      { label: 'PassWall 2 与 HomeProxy 分流思路对比', href: '/articles/openwrt-passwall2-xray-singbox-hybrid/' },
    ],
    faqs: [
      { q: 'HomeProxy 的运行模式选 `TUN` 还是 `TPROXY + REDIRECT` 更好？', a: '在现代 OpenWrt（含 x86 与强 ARM64 如 R5S/MT7986）上，原生 `TPROXY` 在内核级直接零拷贝透传 UDP 与 TCP，性能开销微小于穿一层虚拟 TUN 网卡且不涉及接口 MTU 修改问题；但在一些内核模块被裁切的特定虚拟化环境或 Docker LXC 宿主机限制下，切到 `TUN`（`kmod-tun`）反而兼容性最强、排错最直觉。' },
      { q: '为什么每次重启之后我手工用 `nft` 命令行改过 HomeProxy 规则一更新订阅就全没了？', a: '因为插件底层每次重载或系统重开防火墙时，都会通过 `/etc/init.d/homeproxy` 脚本重新生成并强刷覆盖整个 `inet homeproxy` 表！永久修改分流或设备名单应当一律在 LuCI 网页管理界面、UCI 配置文件 `/etc/config/homeproxy` 或者标准自定义规则槽内完成，而不是直接硬敲一次性 `nft` 命令。' },
    ],
  },
  {
    id: 'ART-085',
    slug: 'openwrt-nikki-mihomo-plugin-guide',
    title: 'OpenWrt 新兴原生 Mihomo 插件 Nikki 上手：与 OpenClash 的体积和架构对比',
    summary: '详尽介绍在 OpenWrt 现代 `nftables` 固件圈迅速普及的轻量化原生 Mihomo 客户端 Nikki（原 MihomoTProxy 演进）：对比传统 OpenClash 在系统入侵性、文件体积、热重载与 `.mrs` 原生兼容方面的优势。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-11',
    primaryKeyword: 'OpenWrt Nikki Mihomo 教程',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '从 OpenClash 到 Nikki：减掉历史包袱的纯原生架构思路',
        paragraphs: [
          '老牌插件 OpenClash 诞生于 OpenWrt `iptables` 盛行年代，为了向后兼容所有老路由器固件与老 Clash 配置格式，它不得不堆叠大量复杂的 shell 处理脚本、第三方 ruby/bash 转译依赖以及兼容代码，安装包连同所需组件往往轻松占据 30MB–60MB 以上闪存，启动和重载服务动辄等待十几二十秒。',
          'Nikki 则是完全拥抱 2025–2027 现代环境的「极简原生 Mihomo 前端」，完全舍弃旧版 iptables 与老内核包袱，专注于 **原生 firewall4 (nftables) TPROXY/TUN 转发 + 原生调用官方未经魔改的 Mihomo 单一二进制核**。它的核心理念是不替 Mihomo 重造轮子——你在电脑 Clash Verge Rev 里验证顺手的 `.mrs` 二进制规则配置与 JS/YAML 思路，几乎可以零学习成本直接放进 Nikki！',
        ],
        bullets: [
          '极小体积与秒级启停：前端界面纯精简 Lua/JS + `nftables` 原生表操作，依赖清爽（仅需基本 kmod 与 `mihomo`），服务重启速度比传统脚本快数倍。',
          '紧跟 Mihomo 前沿特性：对于新版本的 `sub-rules`、`listeners` 多端口、`.mrs` 规则与 `respect-rules: true` 原生无缝兼容，无需担心外层 shell 脚本误删或魔改配置关键字。',
        ],
      },
      {
        heading: 'Nikki 在 OpenWrt 上安装与安全配置初始化步骤',
        paragraphs: [
          '部署前先确定自己路由器芯片架构（`uname -m` 或 `opkg/apk` 架构标识，常见 x86_64、aarch64_cortex-a53、aarch64_generic），并从可信项目官方 Releases 拉取匹配包安装。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '核对 OpenWrt 硬件架构与 Nikki / firewall4 环境匹配状态（Bash/Ash）',
          code: `# 1. 精确核对路由器 CPU 指令集与发行版类型 (决定下载哪种底座安装包)
ubus call system board

# 2. 确认当前固件处于原生 firewall4 / nftables 体系 (OpenWrt 22.03 及以上均适用)
command -v fw4 && command -v nft && echo "Firewall4 Ready"

# 3. 服务启用后查看 Mihomo 核心实时配置文件与运行日志路径
uci show nikki | head -n 30
# 如排查异常启动：logread -e nikki -e mihomo`,
        },
      },
      {
        heading: '混用多插件与配置迁移时的关键避坑点',
        paragraphs: [
          '正准备从 OpenClash 或 PassWall 迁至 Nikki 的软路由折腾党，切勿抱着“先留着老插件对比试试”的心态同时开机自启两家代理服务。',
        ],
        bullets: [
          '彻底卸载或停用旧插件开机自启：两个代理前端同时往 `nftables` 写入 PREROUTING TPROXY 拦截且抢夺 53/7890/9090 端口，必定全网瘫痪死锁。过渡期务必先确认旧插件 `/etc/init.d/openclash disable && stop` 后再拉起 Nikki。',
          '充分利用混入（Mixin）覆写：在 Nikki 界面「配置 -> 混入（Mixin）」处只填 DNS 监听口与本机 TPROXY 放行项，不要把完整原始订阅和手工改写混搅在一起，确保订阅正常自动热更新。',
        ],
      },
    ],
    references: [
      { title: 'Nikki (OpenWrt Mihomo Native Client) Documentation', url: 'https://github.com/nikkinikki-org/OpenWrt-nikki' },
      { title: 'Mihomo Official Configuration Wiki', url: 'https://wiki.metacubex.one/' },
    ],
    internalLinks: [
      { label: 'HomeProxy nftables 表结构与排查实战', href: '/articles/openwrt-homeproxy-nftables-outbound-set/' },
      { label: 'OpenWrt 24.10 apk 新包环境依赖修复', href: '/articles/openwrt-2410-apk-package-openclash-deps/' },
      { label: 'OpenWrt 与家庭软路由专题枢纽', href: '/clients/openwrt/' },
    ],
    faqs: [
      { q: '我的老路由器刷的还是基于 `iptables` 的 OpenWrt 19.07 或 21.02 固件，能装 Nikki 吗？', a: '不能！Nikki 硬性依赖现代 Linux `nftables` (`firewall4`) 架构以实现高性能零转译包打标。运行旧版 iptables 的古董系统只能继续用兼容性老版本 OpenClash 或升级刷新版 OpenWrt 23.05 / 24.10+ 固件。' },
      { q: 'Nikki 支持自动只拉取核心机场订阅里部分节点、或者像电脑端那样自动剔除到期提示节点吗？', a: '完全支持。在 Nikki 的「配置文件」托管策略里支持完整的 Mihomo 原生 `proxy-providers` 过滤器语法（`filter` 与 `exclude-filter`），直接就能筛掉高倍率或不常用地区节点，甚至连 UI 也是直接内置连接现代 Metacubexd/Zashboard Web 面板。' },
    ],
  },
  {
    id: 'ART-086',
    slug: 'esxi-ikuai-openwrt-dual-softrouter',
    title: '经典「爱快 iKuai 主路由 + OpenWrt 旁路由」架构接线、静态路由与端口映射标准图',
    summary: '国内 HomeLab 最广泛使用的虚拟化双软路由组合：在 ESXi / PVE 中合理搭配爱快（担当高性能 PPPoE 多拨、流控、DHCP 与端口映射主闸口）与 OpenWrt（纯旁路由负责科学分流与 DNS）。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-12',
    primaryKeyword: '爱快 OpenWrt 旁路由 设置',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'feiv'],
    sections: [
      {
        heading: '为什么“爱快主 + OpenWrt 旁”能常年稳居全屋软路由经典范式',
        paragraphs: [
          '单一 OpenWrt 虽然也能完成 PPPoE 宽带拨号、科学上网与全部路由功能，但国内不少多线多拨、智能精细限速（识别常见国内视频/游戏流控保障工作网课不卡顿）以及清晰直观的端口映射管理仍以商用/准商用国产固件爱快（iKuai）更为拿手稳定；反之，爱快官方闭源系统并不提供现代自由代理内核。',
          '因此在 ESXi 或 Proxmox VE 上将两者部署为双宿主机虚拟机组合，分工堪称黄金搭档：**爱快 iKuai（例如 `192.168.1.1`）死死把握 WAN 口拨号、流控、全屋基础 DHCP 派发以及 DDNS 外网端口映射**——哪怕 OpenWrt 升级系统折腾崩了，爱快自身带着全屋基础直连毫无压力。而 **OpenWrt（`192.168.1.2`）卸下沉重的 WAN 拨号重担，砍掉自身多余 DHCP 服务，只留单一 LAN 接口接在同一个虚拟交换机上充当优雅的科学旁路网关与防污染 DNS 节点**。',
        ],
        bullets: [
          '标准虚拟化内部接线法：PVE/ESXi 创建两块虚拟网桥——`vSwitch-WAN` 仅直通物理网口接光猫进爱快；`vSwitch-LAN` 连接爱快 LAN、OpenWrt 单网口、NAS 虚拟机与接出客厅交换机的物理网口！',
          '旁路由核心铁律：OpenWrt 取消自身 LAN 口的 DHCP 服务端（勾选“忽略此接口”），把自身网关与 DNS 手工严格写向主路由 `192.168.1.1`，并决定是否需要开启 IP 伪装（SNAT/Masquerade）。',
        ],
      },
      {
        heading: '单臂旁路由架构防环路与爱快 DHCP 定向分发配置参数',
        paragraphs: [
          '在这个双软路由架构中，如果全屋终端直接在爱快「DHCP 服务端」将默认网关设成 `192.168.1.2`，或者利用爱快强大的「DHCP 静态分配 + 指定终端下发网关」让特定手机/电脑走旁路由、其余设备继续走 `1.1`，需配合 OpenWrt 侧的网关对称规则。',
        ],
        codeBlock: {
          lang: 'ini',
          title: 'OpenWrt 旁路由 (/etc/config/network 与 firewall) 作为纯单臂网关的标准参数参考（UCI）',
          code: `# /etc/config/network — 仅保留单臂 LAN 接口并准确回指爱快主路由
config interface 'lan'
    option device 'br-lan'
    option proto 'static'
    option ipaddr '192.168.1.2'
    option netmask '255.255.255.0'
    option gateway '192.168.1.1'
    # OpenWrt 自身的底层域名解析切勿再指回 1.2 造成死循环，指向干净公共/直连 DNS
    list dns '223.5.5.5'

# 重要提醒：若不希望关闭爱快上的 ICMP 重定向且旁路由上跑 TPROXY，
# 在 OpenWrt LAN 防火墙区开启 Masquerade (SNAT动态伪装) 可避免旁路非对称回包丢失；
# 反之若希望爱快流控页能看见内网真实每个终端独立源 IP 而不是全变成 1.2，
# 则可在 OpenWrt 关闭动态伪装并务必关闭主路由和旁路由上的 SYN-Flood 严格校验及 ICMP 重定向！`,
        },
      },
      {
        heading: '排障细节：为什么装好后爱快流控全是 `192.168.1.2` 或者 BT 无法公网连入',
        paragraphs: [
          '当你在架构中打开 OpenWrt 的“IP 动态伪装（Masquerade）”后，所有经由 OpenWrt 转发回给爱快出公网的数据包源地址都会被重写成 `192.168.1.2`。',
        ],
        bullets: [
          '优点：极高兼容性，基本杜绝一切“同一子网非对称来回路径丢包”（即从爱快回程直发手机不经过旁路由导致的 TCP 断链）。',
          '权衡：你在爱快终端限速列表里只能看到一个统称 `192.168.1.2` 的流量大户。解法很简单：**让跑 PT 下载的 NAS 与无需科学上网的设备在爱快里维持默认直连网关 `192.168.1.1`**，只有手机、电脑与智能电视走 `192.168.1.2`！',
        ],
      },
    ],
    references: [
      { title: 'iKuai OS Official Portal & Documentation Center', url: 'https://www.ikuai8.com/' },
      { title: 'OpenWrt Wiki: Dumb AP / Side Gateway Single-Arm Setup', url: 'https://openwrt.org/docs/guide-user/network/wifi/dumbap' },
    ],
    internalLinks: [
      { label: 'DHCP Option 3/6 仅指定少量设备走旁路由而不改全局', href: '/articles/openwrt-bypass-gateway-dhcp-option-3-6/' },
      { label: '群晖 NAS 走旁路由导致外网 DDNS 与反代打不开修复', href: '/articles/synology-dsm7-ddns-reverse-proxy-conflict/' },
      { label: 'HomeLab 虚拟化 PVE LXC 轻量替代旁路由方案', href: '/articles/pve-lxc-sing-box-lightweight-gateway/' },
    ],
    faqs: [
      { q: '为什么很多人教程里强调“做旁路由必须去关掉 OpenWrt 里的桥接或者关闭 IPv6 DHCP，否则主路由全乱了”？', a: '完全正确！一个局域网里正常情况下绝不能同时存在两个互相抢着发 DHCPv4 分配或发 IPv6 RA 路由通告的服务端，否则手机一会儿拿到爱快的网关、一会儿拿到旁路由的无效假网关导致彻底断网。旁路由务必关闭其所有 LAN 口的 DHCP 与 RA/DHCPv6 服务功能，只安分当好被主路由指向的数据转发网关节点。' },
      { q: 'OpenWrt 旁路由做透明代理，需要分两块虚拟网卡（WAN 和 LAN）去接入爱快吗？', a: '没必要！如果仅作内网单臂旁路由（同一物理网段下进出都在这根网线上），只需要接单张 `LAN` 口就足够稳健高效，双口互串还容易带来多余的二重 NAT 转发开销。只有在把 OpenWrt 摆成“物理串联二级路由”（即光猫 -> 爱快 -> OpenWrt WAN -> OpenWrt LAN 下挂 AP 交换机）的双层隔离模式下才接双网口。' },
    ],
  },
  {
    id: 'ART-087',
    slug: 'apple-tv-homepod-thread-mdns-bypass',
    title: 'Apple TV 4K 接入软路由后 HomeKit 与隔空投送 (`mDNS` 5353) 失效修复方案',
    summary: '解释为什么将客厅 Apple TV 4K 或家庭中枢接入旁路由/软路由后出现手机隔空投送 AirPlay 找不到电视、HomeKit 家庭中枢“无响应”，深入拆解 UDP 5353 组播与私有 IPv6 链路本地直连放行。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-11',
    primaryKeyword: '软路由 mDNS 隔空投送 失效',
    relatedBrandIds: ['shanyue', 'huanqiuti'],
    sections: [
      {
        heading: 'Apple TV + HomeKit 的两套关键本地神经网：`mDNS` 与 `Thread/IPv6`',
        paragraphs: [
          '苹果生态客厅设备（Apple TV 4K、HomePod / HomePod mini）并非单纯靠公网服务器交互的普通流媒体播放器。当你的 iPhone 搜寻「屏幕镜像 / 隔空播放 AirPlay」设备、或者在家庭 App 里充当 Matter / HomeKit 智能家居中枢时，设备彼此之间首先依靠局域网组播 DNS（**mDNS**，固定目的组播地址 `224.0.0.251` 与 IPv6 `ff02::fb`、UDP `5353` 端口）互相发现，紧接着通过 IPv6 链路本地地址（`fe80::/10`）或内网私有地址建立点对点快速认证。',
          '许多玩家为了在 Apple TV 顺滑刷 Netflix/YouTube/Infuse，在软件网络里将 Apple TV 设为静态指向 OpenWrt 旁路由网关甚至开了全 TUN 激进劫持——一旦软路由防火墙拦截或把组播/链路本地单播（如 `*.local` 查询、`224.0.0.0/4`）顺手吸进了代理 Fake-IP 处理，或者路由器的无线 AP 开启了隔离与 IGMP Snooping 丢弃了组播包，手机画面瞬间就刷不出客厅的电视和音箱了！',
        ],
        bullets: [
          '第一根神经（mDNS `224.0.0.251:5353`）：任何透明代理拦截不得碰 UDP 5353 及多播网段 `224.0.0.0/4` 与 `ff00::/8`，必须 `DIRECT` 或在进入防火墙钩子第一行直接放行。',
          '第二根神经（`.local` 后缀域名）：苹果设备名称（如 `LivingRoom-AppleTV.local`）解析绝不可由代理内核返还 `198.18.0.x` 假 IP！务必将 `+.local` 写死在 Fake-IP 豁免清单顶部。',
        ],
      },
      {
        heading: '软路由侧保护苹果本地发现机制的核心 YAML 规则清单',
        paragraphs: [
          '无论你在 OpenWrt 跑的是 Mihomo (Nikki / OpenClash) 还是在家用网关跑 sing-box，在配置文件最高顺位补齐下面几条即可确保原生苹果设备发现体验完美复原。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '保护 Apple TV / HomeKit mDNS 与 .local 不进代理隧道核心配置（YAML）',
          code: `dns:
  fake-ip-filter:
    - "+.local"
    - "+.lan"
    - "*.home.arpa"
    - "time.*.apple.com"
    - "+.push.apple.com"

tun:
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
    - 224.0.0.0/4
    - fe80::/10
    - ff00::/8

rules:
  # 确保 mDNS 5353 端口及 Apple 推送长连接绝不被错误劫持
  - DST-PORT,5353,DIRECT
  - IP-CIDR,224.0.0.0/4,DIRECT,no-resolve
  - DOMAIN-SUFFIX,local,DIRECT`,
        },
      },
      {
        heading: '除软路由外，家用 Wi-Fi 与 Mesh 节点上必须核对的一步',
        paragraphs: [
          '有时软路由本身毫无问题，但 Apple TV 插着有线网口连主路由、iPhone 连在 Mesh 子节点 Wi-Fi 上照样找不到设备。',
        ],
        bullets: [
          '关闭路由器/AP 无线配置里的「AP 隔离 / 客户端隔离（Client Isolation）」并慎查「IGMP 嗅探 / 组播转单播」选项：部分低端无线路由器开启错误组播优化后直接吃掉了跨越有线-无线的 mDNS 组播包。',
          '检查 Apple TV 自身时区与 DNS 设置：当 Apple TV 代理指向软路由且关闭全局直通时，确保电视内部 DNS 填为旁路由 IP 而不要残留公共外网 DNS，否则电视上的 Infuse/YouTube 同样会被墙屏蔽或分流错位。',
        ],
      },
    ],
    references: [
      { title: 'RFC 6762 Multicast DNS (mDNS 224.0.0.251:5353)', url: 'https://www.rfc-editor.org/rfc/rfc6762' },
      { title: 'Apple Platform Security & HomeKit Local Transport', url: 'https://support.apple.com/guide/security/welcome/web' },
    ],
    internalLinks: [
      { label: '家庭 VLAN 隔离后怎样用 Avahi 跨网段保留 AirPlay', href: '/articles/vlan-isolation-iot-guest-proxy-gateway/' },
      { label: 'Mihomo sniffer 导致苹果推送通知延迟 skip-domain 配置', href: '/articles/mihomo-sniffer-skip-domain-apple-push/' },
      { label: '海外流媒体 4K 同户验证与 Apple TV 规则分组', href: '/articles/overseas-streaming-4k-household-rules/' },
    ],
    faqs: [
      { q: '为什么我在 Apple TV 4K 上装了 Stash / Surge 跑在电视自己内部，隔空投送 AirPlay 有时还是不好使，不如在软路由代理好？', a: '因为 Apple TV tvOS 上的本地代理 App 同样受制于极其严苛的电视系统后台内存配额限制，一旦后台待机播放 4K HDR 大片，不仅易被 tvOS 回收扩展，还要在电视上输入繁琐密码配置。将 Apple TV 连上有线网线并通过 DHCP Option 3/6 直接托管给家里的稳定 OpenWrt 旁路由网关，才是公认的最稳零折腾客厅方案。' },
      { q: '为什么把 `+.push.apple.com` 加进 `fake-ip-filter` 也有助于 HomeKit 响应？', a: '因为 Apple 推送与 HomeKit 远程状态变更通知维持着与苹果服务器固定端口（5223）的长连接；如果对这些苹果基础设施域名返回 `198.18.0.x` Fake-IP 或强制嗅探转发进不稳定远端节点，极易产生几分钟甚至十几分钟的控制状态延迟！' },
    ],
  },
  {
    id: 'ART-088',
    slug: 'openwrt-wireguard-site-to-site-coexist',
    title: '家里软路由同时开机场代理与 WireGuard 回家组网：路由表优先级 (`ip rule`) 冲突解决',
    summary: '彻底解开“既在 OpenWrt 上跑透明代理出国，又想用 WireGuard 让手机在外面平安连回家里访问 NAS”时的双向流量打架难题，梳理 UDP 监听端口回环、路由 `fwmark` 隔离与出口借道规则。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-13',
    primaryKeyword: 'OpenWrt WireGuard 机场共存',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'feiv'],
    sections: [
      {
        heading: '回家 VPN 与出国透明代理相遇时的两大死循环爆点',
        paragraphs: [
          '对于拥有公网 IP（或动态公网 IPv6）的 HomeLab 玩家，把 WireGuard 服务端架设在家里 OpenWrt 软路由上是公认的极低功耗高安全回家利器。但一旦这台软路由同时挂着机场透明代理客户端（如 Nikki / HomeProxy / PassWall），往往同时引爆两个网络冲突：',
          '第一个爆点是 **入站握手包被透明代理拦截**：手机在外面用 5G 向家里的公网 IP `UDP 51820` 发起 WireGuard 握手，家里 OpenWrt 收到包并准备回复时，如果你在 `prerouting` 链未跳过 `51820` 端口或未豁免 WireGuard 虚拟子网（如 `10.10.99.0/24`），回包或者入站加密包可能会被代理规则误打上标记扔去机场，瞬间失联！第二个爆点是 **回家后访问外网规则丢失**：当手机顺利建连回家访问内网 NAS 的同时，如果客户端勾选了 `0.0.0.0/0` 全局走家里网关，必须保证 `wg0` 网卡进来的数据包能够顺畅穿透路由器的 LAN/透明代理转发表，再通过家里代理规则丝滑出国，而不会撞回自身网口！',
        ],
        bullets: [
          '核心隔离铁律 1：WireGuard 服务端监听端口（如 UDP `51820`）以及对端远程握手流量必须在防火墙与 `nftables` 透明劫持的最顶部直接 `RETURN` 放行，走原生物理 WAN 出口直连。',
          '核心隔离铁律 2：为 WireGuard 隧道分配独立的私网网段（例：`10.10.99.0/24`），并在代理规则 `tun.route-exclude-address` 及防火墙转发区明确视同局域网安全信任区，避免对 `10.10.99.x` 执行误拦截。',
        ],
      },
      {
        heading: 'OpenWrt 多路路由规则优先级 (`ip rule`) 与 `nftables` 避让排错检查',
        paragraphs: [
          '若出现“外部连不上家里 WireGuard”或“连上家里后看不了海外网站，只打得开本地路由后台”时，立即在路由器 SSH 用以下命令查看路由策略权重与隧道口规则绑定。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '排查 WireGuard 端口与代理 fwmark 路由优先级及直连放行（Bash/Ash）',
          code: `# 1. 查看策略路由优先顺位 (注意表号与 fwmark 是否吞掉了 WireGuard 自身加密外发包)
ip rule show
ip route show table all | grep -E "wg0|10.10.99"

# 2. 检查代理插件（以 Mihomo/OpenWrt 为例）是否把 wg0 加进了可接管入站接口列表
# 若希望手机通过 WireGuard 连回家后顺便借用家里软路由的机场规则上网：
# 需要确认 OpenWrt 防火墙将 wg0 划分在 lan 区域（或允许转发到 lan & wan），并允许 DNS 53 入站查询`,
        },
      },
      {
        heading: '手机回家兼并出国的推荐双模式分流策略',
        paragraphs: [
          '手机在外面时究竟把全部流量拉回家里走，还是只切内网段回家、公网自己直出，取决于你家里宽带的上传带宽。',
        ],
        bullets: [
          '家里上行带宽小（例如家用 30Mbps 上行）：在手机端 WireGuard 客户端配置 `AllowedIPs = 192.168.1.0/24, 10.10.99.0/24`（仅居家内网与 NAS 走家里隧道，手机照常用外面极速代理或蜂窝直连）。',
          '若要彻底复用家里软路由机场出口（出差避开麻烦或连无环境设备）：手机设 `AllowedIPs = 0.0.0.0/0, ::/0`、DNS 填家里旁路由 `192.168.1.2`，同时在家里 OpenWrt 插件把 WireGuard 网卡 `wg0` 加入代理拦截监测接口且把 WireGuard 的 UDP 监听端口设为彻底绕过。',
        ],
      },
    ],
    references: [
      { title: 'WireGuard Official Documentation: Routing & Integration', url: 'https://www.wireguard.com/netns/' },
      { title: 'OpenWrt Wiki: WireGuard Server Setup & Firewall Zones', url: 'https://openwrt.org/docs/guide-user/services/vpn/wireguard/server' },
    ],
    internalLinks: [
      { label: '零公网 IP 懒人替代方案：Tailscale Subnet Router 借用家里分流', href: '/articles/homelab-tailscale-subnet-router-exit/' },
      { label: 'IPv6 动态 PD 前缀变化导致防泄漏失效修复', href: '/articles/openwrt-ipv6-pd-dynamic-nftables-reload/' },
      { label: 'Linux 系统与软路由拓扑工程入口', href: '/clients/openwrt/' },
    ],
    faqs: [
      { q: '为什么手机在外面连接家里 WireGuard，在家里没开机场插件时秒连，只要一开 OpenClash/HomeProxy 手机立刻完全握手超时？', a: '这就是最典型的「代理拦截了 WireGuard 自身出站返包」现象！家里软路由收到手机从外网打进来的加密 UDP 包解密后准备按原公网地址端口发回确认包时，透明代理在 `output` 或 `prerouting` 链未设置跳过 `UDP 51820`（或者你的机场不支持对外部非标准高端口反向回包），导致返回给手机的加密包被误吞进机场网关丢掉。把代理插件的“不走代理源端口 / 跳过本机端口”填入 `51820` 并放行本地 `wan` 口即可秒通！' },
      { q: '能不能在家里软路由里把机场的节点当成出口，给连回来的 WireGuard 手机跑分流的同时让家里电视不受影响？', a: '当然可以！只要把 `wg0` 接口归入 OpenWrt 防火墙的常规 `lan` 安全区域（让 `nftables`/TPROXY 像对待台式机一样接管从 `wg0` 进来的流量，同时注意允许手机把 DNS 指向网关去查询代理 DNS），回家访问内网 NAS 与通过机场专线浏览谷歌都能在一条 WireGuard 隧道里并发无阻运行。' },
    ],
  },
  {
    id: 'ART-089',
    slug: 'openwrt-ram-overlayfs-flash-protection',
    title: '防止路由器闪存写穿：将 Mihomo/sing-box 规则缓存与日志全部挂载至 `/tmp` 内存盘',
    summary: '许多硬路由与低成本路由器盒子使用寿命有限的 SPI NOR/NAND Flash 作为 `/overlay` 分区，每天高频写代理日志和更新 GeoDB 极易导致闪存坏块变砖。教你用 `/tmp` tmpfs 内存盘彻底零损耗保护闪存。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-11',
    primaryKeyword: 'OpenWrt 规则放 /tmp 防写穿',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '硬路由 `/overlay` 闪存坏块元凶：每天数万次的数据库状态与 Geo 规则重写',
        paragraphs: [
          '与动辄拥有数百 TBW 耐久度的现代 NVMe 固态硬盘不同，市面上大量百元级硬路由及入门 ARM 盒子（比如 MT7621 / 早期 128MB SPI-NAND 机型）采用的闪存不仅容量逼仄，且缺乏企业级磨损均衡算法，经不起持久反复擦写（P/E Cycle 寿命通常仅几千次）。',
          '而在默认状态运行的代理内核中，有三类高频率磁盘写入静悄悄发生着：`cache.db`（bbolt 存储的 Fake-IP 映射表及上次选用节点记录，每切换解析海量域就持续刷写）、每天/每几小时定时热更新下载覆盖数十兆的 `geoip.dat` / `geosite.dat` / `.mrs` 规则库，以及没有设限流级的调试文本运行日志！长期直接挂载在 `/etc/openclash/` 或 `/overlay/` 闪存目录里，往往只需一两年即可引起 `/overlay` 只读报错甚至损坏启动分区。',
        ],
        bullets: [
          '认清 `/tmp` 的安全特性：OpenWrt 上的 `/tmp` 挂载的是纯内存虚拟盘 `tmpfs`，断电重启自动清空复原，读写速度高达内存总线级且 **对硬件闪存绝对产生 0 次写入消耗**！',
          '黄金划分法则：体积小且极少变动的核心配置文件主干（如仅几 KB 的 `config.yaml` 模板）安稳放在 `/etc/` 闪存保证断电不丢；体积大且高频刷新的日志、`cache.db`、订阅缓存与规则数据包全部挪向 `/tmp/` 目录，开机启动服务时按需自动拉取或由本地轻量脚本初始化。',
        ],
      },
      {
        heading: '通过环境变量/符号链接将重度读写缓存重定向至内存盘',
        paragraphs: [
          '如果你部署的是自定义原生服务或者像 Nikki / PassWall2 / HomeProxy 这类现代插件，优先在配置页选择「规则数据存放在 `/tmp`（临时目录）」选项；若是手动运行守护核心，可以用下列软链接方案一秒迁移重写入路径。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '核对闪存挂载分布并将核心 cache.db 与临时日志重定向进 /tmp 内存盘（Bash/Ash）',
          code: `# 1. 检查当前 /overlay（可写闪存）剩余健康空间与 /tmp 内存盘容积
df -h /overlay /tmp

# 2. 在启动配置或服务前置脚本中，将核心运行工作目录的高频状态文件导流进内存区
mkdir -p /tmp/proxy-runtime/ruleset
# 例：Mihomo 中关闭持久化 store-fake-ip 可极大抑制 bbolt 数据库疯狂写盘！
# 并通过参数设置将规则临时存储和运行时日志输出限位于 /tmp 目录下
# log-level: error`,
        },
      },
      {
        heading: '避免“塞爆内存导致 OOM 死机”的容积分配原则',
        paragraphs: [
          '既然把规则拉进了纯内存盘 `/tmp` 里面存放，也就等于和系统运行核心共享同一块物理内存空间（OpenWrt 默认给 `/tmp` 分配一半物理内存作为上限），千万注意别在只有 `128MB` 或 `256MB` RAM 的小路由上玩脱了。',
        ],
        bullets: [
          '内存小于 256MB 路由器警告：不可同时塞进几套几十兆的完整无裁剪 `geosite.dat` 到 `/tmp` 并开满核心缓存，必须只挑选核心精简规则集（推荐体积仅几十至数百 KB 的专用 `.mrs` 或 `.srs` 压缩集合）。',
          '停掉 Fake-IP 落盘记忆：在 Mihomo 配置中加上 `profile: { store-fake-ip: false }`，每次重启直接全新秒分配假 IP 映射，不把毫无长期价值的一万条临时映射塞进闪存或撑大 `cache.db`！',
        ],
      },
    ],
    references: [
      { title: 'OpenWrt Wiki: Flash Memory Wear & tmpfs Guidelines', url: 'https://openwrt.org/docs/techref/flash.layout' },
      { title: 'Mihomo Profile Storage Options (store-fake-ip)', url: 'https://wiki.metacubex.one/config/general/' },
    ],
    internalLinks: [
      { label: 'Linux 端 journald 日志限制防爆磁盘指南', href: '/articles/linux-journalctl-mihomo-log-rotate/' },
      { label: 'Mihomo memconservative 与 .mrs 二进制省内存对比', href: '/articles/mihomo-geodata-loader-memconservative/' },
      { label: '华硕梅林与硬路由跑代理内存硬件瓶颈评估', href: '/articles/asus-merlin-clash-merlin-vs-arm-limits/' },
    ],
    faqs: [
      { q: '把规则数据包放进 `/tmp` 之后，每次家里突然停电重启岂不是一分钟内连规则都没了，导致重启瞬间全网无法分流？', a: '是的，这是一个很合理的权衡。当规则放在 `/tmp` 时，路由器重启开机后的前几秒需要先靠上游基础网络重新把规则缓存从远端拉进内存才能就位（或者在闪存固定只保留一份极小的只读压缩包备份，开机脚本瞬间将其 `cp` 拷贝解压进 `/tmp` 里让核心读取运行！）。这种“闪存只读存储核心备份 + 开机拷贝到 `/tmp` 里运行重写”的做法既防掉电无规则又达成对闪存零高频损耗。' },
      { q: '我用的是带 128GB SSD 固态硬盘的 x86 工控机或者 R5S 带有 NVMe 接口的小主机，也有必要费劲全挪 `/tmp` 吗？', a: '如果你跑在正经大容量现代 SSD / 高耐久 NVMe 固态盘上，数十 TBW 的写入寿命日常代理那几 MB 日志和数据库缓存根本消耗不到万分之一，直接正常存放享受重启无感秒启完全放心；本篇方案主要是针对依赖几十 MB 小容量板载 Flash 与低端 TF 卡的路由器用户。' },
    ],
  },
  {
    id: 'ART-090',
    slug: 'openwrt-conntrack-table-exhaustion-fix',
    title: 'P2P/BT 或多设备高并发下 `nf_conntrack: table full` 导致全家断网？表上限调优',
    summary: '解释为什么一旦家里打开下载机狂飙 BT、或者多开连接测试及代理高频测速，路由器就会在内核日志刷屏 `nf_conntrack: table full, dropping packet` 瞬间全家彻底断网，给出安全扩表与超时回收参数。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-11',
    primaryKeyword: 'nf_conntrack table full 修复',
    relatedBrandIds: ['feiv', 'langwang', 'huanqiuti'],
    sections: [
      {
        heading: '当连接状态追踪表溢出：`table full` 是怎样把全家所有正常网页一起掐死的',
        paragraphs: [
          '作为运行在状态防火墙后的家用路由器，无论是主路由 NAT 地址转换还是旁路由的透明 TPROXY 拦截，Linux 内核都必须依靠 `nf_conntrack` 子系统在内存中为每一条活跃经过的网络五元组建立一条状态追踪记录（每条连接记录占用大约 300 字节左右物理内存）。',
          '许多小内存路由器或默认发行版保守将连接表最大容量限制 `nf_conntrack_max` 定在 `16384`（一万六千条）甚至更低。平时全家浏览网页只占用不到一千条，毫无异常；然而只要书房 NAS 突然启动几个热门冷种 PT/BT 并发建连、或者代理软件把几十个节点并发高频率探测加上浏览器百开标签页同时跑，瞬间就冲破了一万六上限！一旦连接表彻底装满，内核保护机制就会立即无差别粗暴丢弃所有**新进来的握手报文 (`dropping packet`)**——哪怕只是打开百度微信或是访问路由器后台，也全都被拒之门外，直到等待旧超时条目慢慢释放！',
        ],
        bullets: [
          '瞬间确诊凭证：SSH 跑一句 `dmesg | grep conntrack` 就能看到一长串血淋淋的 `nf_conntrack: table full, dropping packet`。',
          '双向治理逻辑：一方面对高内存硬件（1GB–8GB RAM 软路由）放宽表容量上限并匹配对应哈希桶数；另一方面缩短僵尸 `TCP ESTABLISHED / UDP` 超时留存秒数快速腾位置！',
        ],
      },
      {
        heading: '核查实时占用率并持久化优化 `/etc/sysctl.d/` 参数',
        paragraphs: [
          '千万不要光把上限调到几百万导致内存耗尽，按路由器可用物理内存科学折算（比如 1GB 内存给 `65536` 或 `131072` 条连接表仅耗费区区 20–40MB 内存，极其宽松充裕）配合缩短闲置清理时间最稳妥。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '查看当前 conntrack 实时水位数与在 OpenWrt 中安全扩容及加速释放（Bash/Ash）',
          code: `# 1. 立即检查实时已用连接数 vs 当前上限限制
sysctl net.netfilter.nf_conntrack_count net.netfilter.nf_conntrack_max

# 2. 按现代 512MB~4GB RAM 软路由推荐调优写入持久配置文件 /etc/sysctl.d/99-conntrack.conf
cat <<'EOF' | tee /etc/sysctl.d/99-conntrack.conf
net.netfilter.nf_conntrack_max=131072
# 将默认的超长 5 天闲置 TCP 连接超时(432000秒)安全收紧至 2 小时(7200秒)
net.netfilter.nf_conntrack_tcp_timeout_established=7200
net.netfilter.nf_conntrack_udp_timeout=30
net.netfilter.nf_conntrack_udp_timeout_stream=90
EOF

# 3. 立即应用配置生效
sysctl -p /etc/sysctl.d/99-conntrack.conf`,
        },
      },
      {
        heading: '配合代理内核并发控制与 PT 下载软限流消除源头隐患',
        paragraphs: [
          '盲目一味扩大连接表还不够，若不限制 BT/P2P 客户端无限发包与代理节点探针滥开，迟早连百万表也可能遇上上游光猫自己的小表提前卡死。',
        ],
        bullets: [
          '光猫已改桥接尤要控制：很多运营商百元低配光猫在路由模式下自身的连接数上限仅有两四千条！软路由自己接管 PPPoE 拨号并管住 qBittorrent 全局最大连接数在 `300–500` 以内，能从根源杜绝家庭网络雪崩。',
          '禁止让下载软件的端口经过代理客户端追踪或做不必要的 `NOTRACK` 内核绕过标记（针对特定已知大并发直连端口）。',
        ],
      },
    ],
    references: [
      { title: 'Linux Kernel Netfilter Conntrack Sysctl Parameters', url: 'https://www.kernel.org/doc/html/latest/networking/nf_conntrack-sysctl.html' },
      { title: 'OpenWrt Forum & Sysctl Tuning Reference', url: 'https://openwrt.org/docs/guide-user/perf_and_log/sysctl.user' },
    ],
    internalLinks: [
      { label: '飞牛 fnOS Docker 拉镜像与 PT/BT 彻底隔离开箱教程', href: '/articles/fnnas-fnos-docker-proxy-and-pt-bypass/' },
      { label: '高并发家庭下用 SQM cake 消灭游戏高延迟波动', href: '/articles/openwrt-lan-bandwidth-qos-sqm-cake/' },
      { label: '软路由与 HomeLab 拓扑优化专区', href: '/clients/openwrt/' },
    ],
    faqs: [
      { q: '在只有 128MB 内存的硬路由上，我可以也直接把 `nf_conntrack_max` 设成 `131072` 吗？', a: '千万别！131072 条连接表本身就要吃去 ~40MB 连续内核内存（再加上其它网络缓存和包队列），128MB 内存路由器如果再开了透明代理，瞬间触发 OOM 内核恐慌重启！小内存硬路由最多设在 `32768` 左右，更重要的是大幅收紧超时的 `tcp_timeout_established` 降到 `3600` 并限制电脑上 P2P 软件的连接上限。' },
      { q: '既然连接追踪那么耗性能，能不能对整个局域网关闭 `nf_conntrack`？', a: '普通家用宽带环境下绝不能整体关掉 `nf_conntrack`，因为宽带上网赖以成立的源地址转换 `NAT / Masquerade` 和所有状态防火墙规则全依赖于它。只能借助特定规则对局域网内高速互访或极少部分明确直通的端口使用 `notrack` 绕过追踪优化。' },
    ],
  },
  {
    id: 'ART-091',
    slug: 'istoreos-beginner-transparent-proxy-setup',
    title: 'iStoreOS 图形化一键安装与配置代理插件指南：中文界面下避开常见网关陷阱',
    summary: '很多从普通硬路由初次迈向 x86 / ARM 软路由的用户会优选主打优雅中文向导界面与内建商店的 iStoreOS，手把手教你避开首页“网络向导”误改直连网关坑并平稳跑通旁路由与主路由模式。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-11',
    primaryKeyword: 'iStoreOS 旁路由 插件教程',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'jilian'],
    sections: [
      {
        heading: 'iStoreOS 的“傻瓜化方便”与旁路由切换时最容易点错的两个按钮',
        paragraphs: [
          '作为基于原生 OpenWrt 分支深度美化、内置图形「首页网络向导」和 `iStore` 软件中心的发行版，iStoreOS 大幅降低了新手玩透 R2S/R5S 和 x86 软路由门槛。只要接好网线进中文界面，几下点击即可选择「作为主路由 PPPoE 拨号」或「作为旁路由接在现有路由器下」。',
          '然而恰恰因为“旁路由一键向导”过于省心，许多新手配置完却在后期遇上莫名其妙的陷阱：一是有些设备连上来能访问国内却死活进不去代理，或者在未装好软件前先改好了全屋手机的网关指过去导致短暂失联；二是安装了社区第三方的离线 `.run` 或 `.ipk` 代理包后，发现其与系统原本自配的 `dnsmasq` 监听冲突或者误开了旁路由内部重复 DHCP！',
        ],
        bullets: [
          '安全第一顺位：无论是单网口旁路由还是双网口主路由，请**先装好插件、导入如 #1 环球梯或 #11 闪跃订阅并在插件管理界面确认能连通测试后再动家庭 DHCP 切换**！',
          '避开向导误操作：在 iStoreOS 「网络向导 -> 配置为旁路由」面板中，填入的主路由网关 IP（如 `192.168.1.1`）和静态本身 IP（`192.168.1.2`）必须真实处于主路由分配范围之外且网段一致，同时建议将默认开关选项中的「关闭 IPv6」按需理性斟酌（不要无脑瞎关）。',
        ],
      },
      {
        heading: 'SSH 检查 iStoreOS 旁路由关键配置项自检命令（标准 OpenWrt UCI）',
        paragraphs: [
          '通过 iStoreOS 后台点完中文配置向导后，进入系统自带的「TTYD 终端」运行下面三行检验指令，能在三秒钟内确定所有核心网络底层处于健康无冲突态势。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'iStoreOS 旁路由模式配置完成后底层校验三板斧（Bash/Ash）',
          code: `# 1. 核对网关与静态 IP 设置是否正确指向主路由 (非自己指自己)
uci show network.lan

# 2. 确认旁路由模式下自身的 DHCP 服务已经正确设为 ignore='1'，绝不跟主路由抢夺 DHCP 权！
uci get dhcp.lan.ignore
# 正常必须输出: 1 (若需用旁路由独自管全屋 DHCP 则前提是把主路由的 DHCP 关了)

# 3. 检查路由器本身内部能否正常先连上外网解析软件源
ping -c 2 223.5.5.5 && nslookup github.com 223.5.5.5`,
        },
      },
      {
        heading: '新手选插件与安装后必调的两项防卡顿设置',
        paragraphs: [
          '装完基础代理核心之后，记住最后这两道校验可以避掉绝大部分网上流传的老报错问题。',
        ],
        bullets: [
          '关闭“防火墙 -> 硬件/软件流量加速”：如果界面默认或你在其他优化帖顺手点开了 Flow Offloading，透明分流随时会断流失灵，务必关闭它。',
          'DNS 检查与域名劫持绑定：确保插件的“DNS 转发/接管 `dnsmasq` 上游”或“Fake-IP”模式处于正常开启，并在电脑验证运行 `ipconfig` 看到当前 DNS 确切指向旁路由 IP 地址。',
        ],
      },
    ],
    references: [
      { title: 'iStoreOS Official Wiki & Network Wizard Docs', url: 'https://doc.linkease.com/zh/guide/istoreos/' },
      { title: 'OpenWrt Base System UCI Configuration', url: 'https://openwrt.org/docs/guide-user/base-system/uci' },
    ],
    internalLinks: [
      { label: 'OpenWrt Nikki 原生 Mihomo 插件极简教程', href: '/articles/openwrt-nikki-mihomo-plugin-guide/' },
      { label: '仅让指定手机和电脑走旁路由：DHCP Option 3/6 用法', href: '/articles/openwrt-bypass-gateway-dhcp-option-3-6/' },
      { label: 'OpenWrt 跨大版本升级不丢配置保留名单规范', href: '/articles/openwrt-backup-sysupgrade-preserve-list/' },
    ],
    faqs: [
      { q: '为什么我在 iStoreOS 的 iStore 软件商店里面翻遍了都找不到某几款常见科学代理插件？', a: '出于合规与系统纯净定位，iStoreOS 官方默认在线商店目录仅收录标准合规开源的存储、媒体及内网工具软件（如 Docker、Aria2、DDNSTO、HomeBox）。涉及第三方路由翻墙插件需要用户前往对应的 GitHub 官方开源仓库核实安全签名后下载原生安装包上传安装，切勿轻信不知名的魔改聚合商店镜像。' },
      { q: '如果我在 iStoreOS 使用了旁路由，主路由和旁路由上的“动态 DNS (DDNS)”应该设在哪一个上？', a: '一定要设在负责实际宽带拨号的**主路由**（拥有真公网 WAN 接口那台）或者遵循对称原则配置在主路由端口映射下！旁路由本身并不直接连接光猫拨号获取 WAN 口真实外网 IP，如果让它盲目开启基于外网检测接口的 DDNS 很可能会把机场出口 IP 当成你家的公网 IP 上传覆盖，导致家里穿透全灭！' },
    ],
  },
  {
    id: 'ART-092',
    slug: 'raspberry-pi-cm4-arm64-proxy-gateway',
    title: '树莓派 / NanoPi R5S/R6S ARM64 设备跑透明代理：网口绑定与加密指令集检查',
    summary: '针对采用 ARM64 处理器（如 RK3568 的 R5S、RK3588 的 R6S 以及树莓派 CM4/Pi 5）充当全屋软路由网关的玩家，实测梳理硬件 AES 加密指令支持情况、多网口 IRQ 中断平衡与千兆满载不卡帧技巧。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-11',
    primaryKeyword: 'R5S R6S 软路由 代理性能',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '决定 ARM 软路由跑满千兆乃至 2.5G 宽带的三大硬件命门',
        paragraphs: [
          '和自带完整 `AES-NI` 硬件加速及大缓存的 x86 工控机不同，ARM 阵营小盒子之所以成为居家桌面极受欢迎的静音无风扇代理网关，核心卖点在于 `3–8W` 超低整机功耗。但它们在实际跑分流与重加密转发时极度看重三个底层硬件细节：',
          '第一是 **ARMv8 Cryptography Extensions (`aes` / `pmull` / `sha2`)**：正牌现代主流 ARM64 芯片（例如树莓派 5 搭载的 BCM2712、RK3568、RK3588）完整具备硬件级 AES 指令集，运行常见 VLESS / Trojan TLS 或 AES-128-GCM 时 CPU 负载极低；而老掉牙被阉割过指令集的特定入门机顶盒或早期树莓派 4B (BCM2711 无硬件 AES!) 若强推 AES-GCM 则会触发纯软件算力爆表，此时必须换用对 ARM 纯软算更友好的 `ChaCha20-Poly1305`！第二是 **物理网口芯片架构与 IRQ 中断绑核（`irqbalance` / RPS）**：如果单颗弱核心硬扛整条 2.5G 网卡收发中断，单核跑满 100% 时整条线路就开始丢包卡顿；第三是散热硅胶垫与稳定 PD/DC 供电！',
        ],
        bullets: [
          '查看核心指令集标志：`grep Features /proc/cpuinfo` 检查是否输出 `aes` 字样；含 `aes` 选标准现代加密流畅跑满千兆以上；不含 `aes`（如部分树莓派 4 及老盒）则优先选 ChaCha20 节点。',
          '双网口架构（如 R5S/R6S `eth0`/`eth1` 与 Pi CM4 转接板）：注意看清哪一颗是直连 PCIe 总线上的真多口控制器（2.5G 口通常是 RTL8125B 等），切忌把高流量主交换口插在通过 USB3.0 转出来的廉价网卡上。',
        ],
      },
      {
        heading: 'ARM64 软路由排查硬件暗号能力、多核中断均衡与 CPU 频率检查命令',
        paragraphs: [
          '如果你买了一台 R5S/R6S 或树莓派当网关却发现跑到 300Mbps 某颗 CPU 就卡死掉速，打开 SSH 执行这几条命令立刻找准卡点。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '检验 ARM64 软路由加密指令集支持、网卡中断分配与散热降频检查（Bash/Ash）',
          code: `# 1. 检查 ARM64 芯片是否真正暴露了硬件级 AES-GCM 加密扩展指令集
grep -m 1 -E "Features|aes" /proc/cpuinfo

# 2. 观察单颗物理核心是否被网卡硬中断全部塞满 (注意查看各 CPU0~CPU7 分配是否均摊)
cat /proc/interrupts | grep -E "eth|enp|r8125|igc"

# 3. 检查 CPU 是否由于铝壳散热不良在 80度 以上被强制降频锁死至 400MHz/600MHz
cat /sys/class/thermal/thermal_zone0/temp
cat /sys/devices/system/cpu/cpu0/cpufreq/scaling_cur_freq 2>/dev/null || true`,
        },
      },
      {
        heading: 'RPS 多核包分发与选对供电避免假死重启',
        paragraphs: [
          '对于拥有大小核（big.LITTLE，如 RK3588 四颗 A76 + 四颗 A55）或四核芯片的网关设备，两项基础运维能让稳态运行时间以年计算。',
        ],
        bullets: [
          '开启适度的 `Packet Steering` / `RPS` 与 `irqbalance`：把繁重的以太网收发软中断分散到不同核心，防止 CPU0 单核跑死其余三核围观（注：大小核芯片如 R6S 可把高负载代理进程与网络软中断偏重绑定在性能更高的 A76 大核簇！）。',
          '独立足瓦高品质 12V/5V 稳压电源：很多号称“树莓派插满移动硬盘死机、R5S 半夜无故丢网卡重启”的玄学问题，九成来源于用便宜多口手机快充头供电在握手切换瞬间掉压触发掉盘重启。',
        ],
      },
    ],
    references: [
      { title: 'OpenWrt Supported Devices: FriendlyARM NanoPi R5S / R6S', url: 'https://openwrt.org/toh/friendlyarm/nanopi_r5s' },
      { title: 'Linux Kernel: Scaling in the Linux Networking Stack (RPS/RFS)', url: 'https://docs.kernel.org/networking/scaling.html' },
    ],
    internalLinks: [
      { label: '图解百科：AES-GCM vs ChaCha20 在硬件加密上的性能差异', href: '/articles/wiki-cipher-aes-gcm-vs-chacha20/' },
      { label: '防止 R5S TF 卡/eMMC 被日志写坏：/tmp 内存挂载法', href: '/articles/openwrt-ram-overlayfs-flash-protection/' },
      { label: '软路由与 HomeLab 拓扑优化专题', href: '/clients/openwrt/' },
    ],
    faqs: [
      { q: '用树莓派 4B (只有 1 个千兆网口) 当旁路由，单网口能跑到全速千兆翻墙吗？', a: '可以满足常规数百兆，但受限于两点：第一，树莓派 4B 所采用的 Cortex-A72 在当年并未向操作系统授权开启硬件 `AES` 指令集，全靠纯 CPU 跑 TLS/AES 加密极限大约停在 200–350Mbps（改用节点支持的 `ChaCha20` 会明显好转不少）；第二，单网口旁路由模式下所有出入流量都在同一物理网线上来回折叠一次（物理单臂瓶颈）。对 500Mbps–2.5G 宽带建议直接选择如搭载硬件 AES 的树莓派 5 或 NanoPi R5S / R6S。' },
      { q: '为什么我在 OpenWrt 勾选了“数据包引导（Packet Steering）”以后网速反而下降了一点点？', a: '因为跨 CPU 核心迁移流数据包会带来额外的 L1/L2 缓存未命中开销（Cache Miss）。在日常宽带不超过 300Mbps、单核远未满载的轻度场景中开启多核强分流有时延迟略微抖动；只有当你从监控里真实看到某一颗物理核软中断 (`sirq`) 已经冲到 90% 成为瓶颈时，启用 Packet Steering 与针对性 RPS 才会立刻带来显著提速！' },
    ],
  },
  {
    id: 'ART-093',
    slug: 'openwrt-chinadns-ng-upstream-group',
    title: 'ChinaDNS-NG 工作原理与可信 DNS 组配置：配合代理核心降低国内域名误判率',
    summary: '虽然新一代内核自带强大分流，为什么 PassWall / HomeProxy 在 OpenWrt 仍高频依赖 `ChinaDNS-NG` 这位“老将”充当 DNS 路由哨兵？拆解它的双路并发探测 (`chnlist`/`gfwlist`/返回 IP 属地检验) 原理。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-26',
    primaryKeyword: 'ChinaDNS-NG 配置原理',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '传统单表过滤的困局与 ChinaDNS-NG 的三线校验设计',
        paragraphs: [
          '国内大量中小型网站、新推出的游戏加速服务以及采用跨区域混杂 CNAME 调度的大型站点并不总能第一时间收录进有限长度的公开域名表（如 `gfwlist` 或基础 `geosite:cn`）。如果路由器仅凭“看域名是不是在某列表里”就一刀决定走阿里直连 DNS 还是走海外代理 DNS，未收录的国内小网站域名会被错误地全送去海外远端 DNS 解析，拿到海外 CDN IP（国内看极其缓慢卡顿）；而反过来漏网的新海外网站被送进本地运营商解析则立刻吃回被抢答污染的假 IP。',
          '`ChinaDNS-NG`（纯 C 语言编写、仅几百 KB 极致省内存的 OpenWrt 神器）采用一套极为聪明的双流协作与属地反推机制：**它同时维护「国内可信上游组 (China DNS，如 `223.5.5.5` / `119.29.29.29`)」与「防污染可信上游组 (Trust DNS，经代理隧道查询远端 `1.1.1.1`/`8.8.8.8`)」**。对已知名单秒走对应路径；面对谁都不认识的**未知灰色域名**，它同步向两组发送请求——并检查国内上游最先吐回来的那个 IP 到底属不属于真实 `chnroute` 中国大陆 IP 段！若果真是干净的中国 IP 且未被污染劫持，立刻秒用国内解析极速直连；一旦发现国内返回的居然是国外伪造污染 IP（或超时没回中国 IP），立刻丢弃本地结果并只采用可信海外组的干净回答！',
        ],
        bullets: [
          '极低内存硬件福音：对比动辄需要数十 MB Go 跑起来的庞大方案，纯 C 实现的 `chinadns-ng` 配合极精简规则甚至可在几十 MB 空余内存老硬路由稳稳飞转。',
          '无缝联动防火墙集合：现代版 `chinadns-ng` 支持在确认解析出某域属于海外或国内后，直接实时把对应 IP 动态塞入 `nftset` / `ipset` 让内核防火墙瞬间精确放行直连或进代理，无需等内核第二次嗅探！',
        ],
      },
      {
        heading: 'OpenWrt 中典型 `chinadns-ng` 双上游联动安全配置结构',
        paragraphs: [
          '当你在命令行配置或排错 OpenWrt 里的 `chinadns-ng`（无论由 PassWall 托管还是独立挂载在 `dnsmasq` 下游），务必核实以下三个关键命令行或配置核心字段。',
        ],
        codeBlock: {
          lang: 'ini',
          title: 'chinadns-ng.conf 核心分流上游与可信防污染判定参数示例（INI/Key-Value）',
          code: `# 1. 本地监听端口（通常挂接在 dnsmasq 上游 5353/65353 端口）
bind-addr 127.0.0.1
bind-port 65353

# 2. 国内极速干净解析组（带 ECS 支持本地就近 CDN 调度）
china-dns 223.5.5.5,119.29.29.29

# 3. 绝不可污染的海外可信上游组（必须明确经本地代理端口/隧道出站！）
#    注意：绝对不能让 trust-dns 也直连发往国内宽带，否则依然会被途中劫持！
trust-dns 127.0.0.1#5354

# 4. 校验国内组返还结果是否为干净大陆 IP 段（过滤抢答污染核心开关）
chnlist-file /etc/chinadns/chnlist.txt
ipset-name4 inet@fw4@chnroute
reuse-port`,
        },
      },
      {
        heading: '排查 ChinaDNS-NG 不生效或国内打开慢的三大常见失误',
        paragraphs: [
          '部署好之后一旦出现“解析海外极慢”或“国内网站抽风”，多半撞上了下面三种配置错接。',
        ],
        bullets: [
          '错误一：把 `trust-dns` 直接填了一个明文 UDP `8.8.8.8` 且没走代理出口转发——任何明文发往海外 53 端口的包一过国内国际口就会被高速注入抢答假 IP，`ChinaDNS-NG` 反而把假 IP 当真用了！正确做法是将 `trust-dns` 指到经代理隧道加密发送的本地 `dns2socks` / `xray dns` / `sing-box` 端口（如 `127.0.0.1#5354`）。',
          '错误二：未关闭 `dnsmasq` 的重绑定保护（`rebind_protection`）或在 `dnsmasq` 中漏填 `noresolv 1`，导致 `dnsmasq` 一半跑去读 `/tmp/resolv.conf.auto` 上运营商自带脏 DNS 造成污染串流。',
        ],
      },
    ],
    references: [
      { title: 'ChinaDNS-NG OpenWrt Architecture & Documentation', url: 'https://github.com/zfl9/chinadns-ng' },
      { title: 'OpenWrt Wiki: Dnsmasq & Upstream Forwarding', url: 'https://openwrt.org/docs/guide-user/base-system/dhcp_configuration' },
    ],
    internalLinks: [
      { label: 'PassWall 2 Shunt 与 DNS 分段配置实战', href: '/articles/openwrt-passwall2-xray-singbox-hybrid/' },
      { label: '比 ChinaDNS-NG 更强力的全能流水线：MosDNS v5 配合 Mihomo', href: '/articles/openwrt-mosdns-v5-pipeline-integration/' },
      { label: '国内网站使用跨国 CNAME 被误送去海外兜圈规避', href: '/articles/china-direct-cdn-cname-leak-avoid/' },
    ],
    faqs: [
      { q: '现在 Mihomo 和 sing-box 自己都内置了 `fallback` 和分流 DNS 引擎，我还有必要额外多跑一套 `chinadns-ng` 吗？', a: '如果你使用的是现代架构（例如直接采用 Nikki 跑原版 Mihomo Fake-IP、或者 HomeProxy 直接用 sing-box 自带 DNS 路由模块），代理内核本身就已经把 DNS 分流吃透，完全不用画蛇添足再去挂 `chinadns-ng`！但如果是使用 PassWall 等依赖外部前置 `dnsmasq + nftset` 分派体系的组合，或是内存很吃紧的小路由器，`chinadns-ng` 依然是极其轻快且几乎零假阳性的神兵利器。' },
      { q: '为什么我在 `chinadns-ng` 用起来发现部分海外流媒体（例如 Netflix）反而没用上解锁落地机的本地智能解析？', a: '注意看 `trust-dns` 走谁发出去！如果 `trust-dns` 只通过你当地某个特定节点的出口转发去问 `8.8.8.8`（比如默认走香港节点出去问解析），那拿回来的是对香港优化好的服务器 IP；遇到某些依赖严格地理邻近解析的大型服务或双线解锁机，将相关域名规则放进代理内核远端直接解析域名模式效果更准。' },
    ],
  },
  {
    id: 'ART-094',
    slug: 'openwrt-mosdns-v5-pipeline-integration',
    title: 'MosDNS v5 搭配 Mihomo/sing-box 高级 DNS 流水线：去广告、乐观缓存与分流',
    summary: '深入讲解高阶 HomeLab 最推崇的“DNS 处理前置枢纽 MosDNS v5 + 代理内核”组合架构：告别高延迟冷查询，利用乐观缓存（Lazy Cache）、国内 DoH 并行竞速、广告屏蔽与完美避开死锁环路。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-26',
    primaryKeyword: 'MosDNS v5 Mihomo 配合',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'langwang'],
    sections: [
      {
        heading: '把 DNS 调度剥离给专业流水线：MosDNS v5 到底带来了什么质变',
        paragraphs: [
          '虽然 Mihomo 和 sing-box 内置了足够好用的 DNS 模块，但面对家庭几十台设备高并发、极致的秒级网页打开响应以及“就算翻墙重启那十秒钟家里国内网页照样不断”的严苛需求时，专业级插件 **MosDNS v5** 的流式可编程处理管道（Pipeline）展现出巨大的工程优势。',
          '首先，MosDNS v5 拥有极强的 **乐观缓存（Lazy Cache）与高并发内存缓存**：绝大多数常访网站哪怕刚刚过期了几分钟，MosDNS 在 `1ms` 内立刻先把缓存旧结果还给浏览器开始加载渲染，同时在后台异步顺手静默刷新最新 IP，消除一切等待上游响应的“卡首屏半秒感”；其次，它可以把全屋的 DNS 入站口（53 端口）统一牢牢掌控在自己手里，对国内域名（包括含国内 CNAME 溯源检查、自动拒绝无效 AAAA、以及广告域归零拒绝）原地极速直连并发竞速返回就近 CDN IP，而仅把需要翻越的境外未知域名按路径移交内部代理内核 `Fake-IP` 或远程安全解析池处理！',
        ],
        bullets: [
          '解耦抗故障（最关键优点）：一旦你的透明代理插件崩溃或者你手动停止升级 Mihomo 两分钟，因为全屋 DNS 入口由独立的 MosDNS 扛着（配合回退逻辑），全家人的国内微信、淘宝与网课照常零掉线高速解析！',
          '防死锁环路规范：绝对严格遵守 **“代理核心（解析机场节点自身域名）绝不再反指回 MosDNS！”**，Mihomo 的 `proxy-server-nameserver` 必须直指干净的 `223.5.5.5` 或 `119.29.29.29`！',
        ],
      },
      {
        heading: 'MosDNS v5 + Mihomo 无死锁黄金拓扑配置骨架（YAML）',
        paragraphs: [
          '以下是极高稳定性的架构分配：OpenWrt 主接口接管 53 端口交由 `MosDNS`（或 `dnsmasq` 转发至 MosDNS `:5335`），`Mihomo` 仅作为下层专职转发引擎监听 `:7874` / `:1053` 专答境外 Fake-IP 或可信解析请求，且在 Mihomo 内彻底避免依赖 MosDNS。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'MosDNS v5 核心分流序列片段（v5 极简模块化 pipeline 语法，YAML）',
          code: `plugins:
  # 1. 定义国内直连加密上游 (阿里/腾讯并发竞速)
  - tag: forward_cn
    type: forward
    args:
      concurrent: 2
      upstreams:
        - addr: "https://223.5.5.5/dns-query"
        - addr: "https://1.12.12.12/dns-query"

  # 2. 定义转发向本机运行着的 Mihomo/sing-box 加密解析/Fake-IP 内部接口 (假设端口 5336)
  - tag: forward_proxy_core
    type: forward
    args:
      upstreams:
        - addr: "127.0.0.1:5336"

  # 3. 乐观缓存 (毫秒级秒开常访站点)
  - tag: lazy_cache
    type: cache
    args:
      size: 20480
      lazy_cache_ttl: 86400

  # 4. 核心判别流水线：国内域名走 forward_cn 且检核 CNAME/IP 防绕路；其余扔向代理核
  - tag: main_sequence
    type: sequence
    args:
      - matches: "qtype 65" # 示例按需拦截 SVCB/HTTPS 类型促使其平滑走标准 A 记录逻辑（可选）
        exec: reject 0
      - exec: $lazy_cache
      - matches: "has_resp"
        exec: accept
      - matches: "qname $geosite_cn"
        exec: $forward_cn
      - matches: "has_resp"
        exec: accept
      - exec: $forward_proxy_core`,
        },
      },
      {
        heading: '部署联动后最常遭遇的三处排障核实清单',
        paragraphs: [
          '当整套双引擎跑通之后，若发觉某网站卡顿或节点死锁不上线，重点看这三处配置细节。',
        ],
        bullets: [
          '检查环路死锁：绝不要在 MosDNS 的直连并发 `forward_cn` 自身用域名形式写 DoH 服务器地址（如 `https://dns.alidns.com/...`）而没配 Bootstrap，必须直写硬编码 IP `https://223.5.5.5/dns-query` 避免自我死锁。',
          '检查 Mihomo 端口防抢 53：确保关掉了 Mihomo 内置配置里的 `:53` 监听（改用 `:5336` 或仅由 MosDNS 递交转接），而把网关门面 53 端口只留给 `dnsmasq` -> `MosDNS`（或者由 MosDNS 直接独占 53）。',
          '检查 Mihomo 规则兼容度：如果 MosDNS 向外返回的本身是普通真实 IP 而不是 Fake-IP（Redir-Host 模式协同），要保障 Mihomo 开启 `sniffer` 并具有足够精确的分流规则表避免漏流。',
        ],
      },
    ],
    references: [
      { title: 'MosDNS v5 Official Documentation & Plugin Pipeline', url: 'https://irine-sistiana.gitbook.io/mosdns-wiki/mosdns-v5' },
      { title: 'Mihomo DNS Pipeline & Proxy-Server-Nameserver', url: 'https://wiki.metacubex.one/config/dns/' },
    ],
    internalLinks: [
      { label: 'SmartDNS + Mihomo 双级 DNS 缓存架构比较', href: '/articles/smartdns-mihomo-dual-tier-cache-topo/' },
      { label: '彻底搞懂 Mihomo 的 respect-rules 与防死锁机制', href: '/articles/mihomo-dns-respect-rules-explained/' },
      { label: '防范代理开启时 DNS Type 65 (HTTPS/SVCB) 造成漏流', href: '/articles/dns-rfc9460-svcb-https-record-leak/' },
    ],
    faqs: [
      { q: 'MosDNS v5 和 SmartDNS 都号称超强 DNS 调度，搭配 Mihomo 时选哪个更省事？', a: '两者各有侧重：`SmartDNS` 最大强项是面向普通宽带的“Ping/TCP测速选取最快本地节点 IP”，界面化参数更直观且自带网页面板（尤其 OpenWrt 下操作极简）；`MosDNS v5` 则胜在完全由用户把控逻辑流水线的绝对可编程自由度、极强的 `lazy cache` 缓存机制以及与 `geosite`/`geoip` 等分流引擎深度协同去广告能力。想一步到位、偏好流式配置与超轻量内存优先选 MosDNS v5，偏好可视化 IP 测速对比选 SmartDNS。' },
      { q: '配好 MosDNS v5 后，为什么我电脑 `ping google.com` 依然返回 `198.18.0.x`？', a: '这正是成功联动的标准正常表现！MosDNS 正确识别出 `google.com` 不属于国内域名列表，因此将解析任务精准转交给了后方的 Mihomo Fake-IP 端口（`127.0.0.1:5336`），由 Mihomo 分配了无害的 `198.18.0.x` 虚拟保留地址，让透明代理 TPROXY/TUN 在毫厘之间免延迟完成分流接管！' },
    ],
  },
  {
    id: 'ART-095',
    slug: 'openwrt-lan-bandwidth-qos-sqm-cake',
    title: '软路由启用 SQM (`cake`) 队列管理减少家庭一人下载全家游戏延迟暴增的 Bufferbloat',
    summary: '很多家庭宽带高达千兆却常常一有人开电脑拉模型、刷高清网盘，客厅打手游与远程视频会议立马跳红 460ms，详解用 OpenWrt 原生 `SQM` + `CAKE` 算法治理缓冲膨胀 (`Bufferbloat`) 并合理配合透明代理调优。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-12',
    primaryKeyword: 'OpenWrt SQM cake 降延迟',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '千兆宽带照样卡顿的幕后黑手：缓冲膨胀 (`Bufferbloat`)',
        paragraphs: [
          '家里装了 500M 甚至 1000M 光纤宽带（通常上行却依然只有可怜的 `30M–50M`），可每当书房有人通过机场全速拉取一个几十 GB 镜像、或者家里 NAS 自动开启上行备份，全屋微信视频通话与跨国远程会议立刻变成 PPT，手游延迟飙上三四百毫秒。',
          '这不是电脑性能不行，也往往不是机场专线堵了——真凶是光猫与普通路由器默认挂载的巨型无差别先进先出排队队列引起的 **Bufferbloat（缓冲膨胀）**！哪怕是 30Mbps 的上行细管一旦被某个单一大并发上传占满，排在光猫大缓冲队列后面等待发送的哪怕仅仅几十字节的游戏坐标包和语音实时包，也得被迫傻傻排在几兆大小的数据块尾巴后面等待几十上百毫秒。而 OpenWrt 极其强大的原生 **SQM (Smart Queue Management) + `CAKE` 现代排队算法**，能够在软路由 WAN 口人工把带宽稳妥锚定在物理极限的 `85%–95%`（把排队主导权从傻瓜光猫手中抢回软路由内核），利用公平流隔离与精确 AQM 主动丢包信令，做到哪怕全速疯狂满载下载，游戏与会议语音报文依然 0ms 无排队插队优先瞬发！',
        ],
        bullets: [
          '黄金调参口诀：测一次裸网真实上下行满载极限带宽，随后在 SQM 里把限速栏设在真实测得极限值的 **`88%–92%`** 左右（宁略低于光猫瓶颈绝不高于它，才能抢下队列调度权！）。',
          'CAKE 领先之处：`piece_of_cake.qos` 配合 `layer_cake.qos` 能基于五元组（按设备与按流）做绝对公平排队（Per-Host Isolation），一人猛拉 100 条线程依然分不到超过全宽带应得的公平份额！',
        ],
      },
      {
        heading: 'OpenWrt 安装 `luci-app-sqm` 与 CAKE 高阶参数部署校验命令',
        paragraphs: [
          '在 OpenWrt 安装好 `luci-app-sqm` 并在 LuCI 页面绑定向外的 `WAN` 口后（注意如果是单臂旁路由架构且不管拨号，须由承担出口限流的那台主网关路由控制），按如下配置与诊断接口实测效果。',
        ],
        codeBlock: {
          lang: 'ini',
          title: 'OpenWrt /etc/config/sqm 优化家庭宽带防缓冲膨胀推荐参数（UCI）',
          code: `config queue 'eth1'
    option enabled '1'
    # 接口必须选实际承载公网出口的物理接口名（如 pppoe-wan 或 eth1）
    option interface 'pppoe-wan'
    # 设定实测极限 90% 的带宽 (例: 500M下行/50M上行宽带对应 450000 / 45000 kbit)
    option download '450000'
    option upload '45000'
    option qdisc 'cake'
    option script 'layer_cake.qos'
    # 关键：按设备主机内网 IP 公平隔离，防止单一设备开多线程饿死全家！
    option eqdisc_opts 'nat dual-dsthost'
    option iqdisc_opts 'nat dual-srchost ingress'
    option linklayer 'ethernet'
    option overhead '44'`,
        },
      },
      {
        heading: 'SQM CAKE 与跨境透明代理共存时的特别注意事项',
        paragraphs: [
          '透明代理将大量原本属于几十台内网设备的零散连接全都封装进了发往机场国内入口机器的少许长加密隧道之中，这里有两个核心细节决定优化上限。',
        ],
        bullets: [
          '针对代理单条大加密隧道：如果几十台设备走同一条单端口 TCP 加密专线去下载大文件同时又在同一端口打游戏，在外网 `WAN` 口看来它们只是同一个连接五元组！解决之道极其优雅——借助双机场或策略组在本地代理规则就把**高频下载类大流量**与**低延迟会议/语音流**分发往不同地区入口 IP 或不同连接（`CAKE` 就立刻能精准区分两条隧道并保护低延迟流优先通行！）。',
          '算力消耗估量：软路由开启千兆全速 `CAKE` 整形会明显增大单核 CPU 负载，超过 500Mbps 上下的家庭宽带建议使用现代多核 x86（N100 等）或强劲 ARM64（如 RK3588 R6S）启用；若宽带高达 2.5G 而仅需控制几十兆孱弱上行防卡顿，完全可以在 SQM 里把「下行 Download」填 `0` 仅开启对窄小的「上行 Upload」做 CAKE 整形，CPU 负载近乎为零且立竿见影消掉上传抢网！',
        ],
      },
    ],
    references: [
      { title: 'OpenWrt Wiki: SQM (Smart Queue Management) & CAKE Details', url: 'https://openwrt.org/docs/guide-user/network/traffic-shaping/sqm' },
      { title: 'Bufferbloat.net: CAKE (Common Applications Kept Enhanced)', url: 'https://www.bufferbloat.net/projects/codel/wiki/Cake/' },
    ],
    internalLinks: [
      { label: '高并发家庭下解决 conntrack 连接表满溢断网', href: '/articles/openwrt-conntrack-table-exhaustion-fix/' },
      { label: '跨境视频会议（Zoom/Teams/Meet）低抖动策略组隔离', href: '/articles/overseas-meeting-zoom-teams-jitter-buffer/' },
      { label: '软路由与 HomeLab 拓扑优化专题', href: '/clients/openwrt/' },
    ],
    faqs: [
      { q: '为什么开了 SQM 之后我去测网速少了一点点（比如原本 520M 变成了 450M），是不是变慢了？', a: '这是特意设计的工程交换！那“少掉的 10%”并不是损坏变慢，而是把排队缓冲从愚蠢卡死的光猫主动接管回来给软路由自己调度控制的必需缓冲安全余量。拿这 10% 几乎无感的理论峰值换取哪怕全速跑下载时延迟稳在 `A+` 不飘红、视频会议零掉帧，是一笔绝对稳赚不赔的交易。' },
      { q: '我的软路由目前只作为单臂旁路由（`192.168.1.2`）运行而光猫或爱快才做拨号主路由，应该在旁路由上开 SQM 吗？', a: '没用甚至适得其反！控制全屋 Bufferbloat 必须在**真正与光猫连接、汇总全家所有上行下行（包括未走旁路由的国内流、下载和游戏）唯一狭窄出口的那台主网关路由**上的 WAN 口执行才能奏效；旁路由管不着直连设备去往主路由的下载并发，装在旁路由控制不全屋。' },
    ],
  },
  {
    id: 'ART-096',
    slug: 'smart-home-xiaomi-tuya-direct-rules',
    title: '米家、涂鸦与海康威视摄像头走代理反而离线？IoT 设备全直连 MAC 列表实践',
    summary: '很多人在家里主/旁路由一开全局代理接管，客厅扫地机、智能开关与安防摄像头大面积莫名报“设备离线”且小爱同学反应迟钝！教你按静态 MAC/IP 段及 IoT 核心域名彻底令全屋家电永久绕开代理隧道。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-13',
    primaryKeyword: '米家设备 走旁路由 离线',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '国产智能硬件为什么特别讨厌走跨境代理与 Fake-IP',
        paragraphs: [
          '米家、涂鸦智能、Aqara 绿米网关以及海康威视萤石监控摄像头这类嵌入式物联网设备（IoT），为了塞进不到几元钱成本的 MCU 芯片与极简固件，网络协议栈实现高度封闭且精简。它们连接中国大陆 MQTT 控制服务器或 P2P 视频推流中心时，通常对三项网络特征极端敏感：',
          '第一，部分设备硬编码直接向国内特定 IP 或通过自有非标准 UDP 心跳协议（甚至校验客户端出口源 IP 与服务器区域是否同属中国国内）；第二，一些智能硬件极度不兼容 Fake-IP（`198.18.0.x`）虚拟假地址映射，拿到假 IP 后内部证书或绑定校验立刻异常重连；第三，一旦代理机场因为几秒钟波动抖动，许多低成本固件不会优雅指数退避重连，而是直接挂起假死变红“设备已离线”，得拔电源才能救回来。',
        ],
        bullets: [
          '治本核心铁律：所有智能家居设备 **压根不需要任何科学上网能力**！它们必须百分百走本地宽带物理直连通道。',
          '双层保护架构：最佳层面直接在网络入口通过 **VLAN 隔开** 或 **DHCP 静态绑定不分配旁路由网关**；退一步在单路由全局接管模式下，则通过客户端源 IP 段排除及防 Fake-IP 规则保护。',
        ],
      },
      {
        heading: '在 Mihomo / 软路由控制层将全屋 IoT 网段与域名死锁为纯直连',
        paragraphs: [
          '如果家里是单一主路由统一跑了透明代理（全部连上 Wi-Fi 的东西默认都要过代理网关），强烈建议把家里智能家居统统静态分配到一个集中连续的小段内（如 `.200`–`.250`），并在代理规则及网关防火墙里一刀切全放行！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '为全屋智能家居集中直连划定源 IP 掩码与禁用 Fake-IP 保护段（YAML）',
          code: `tun:
  route-exclude-address:
    - 192.168.1.192/26 # 举例集中将 .193 ~ .254 设为智能家电专属地址池不进虚拟接管

dns:
  fake-ip-filter:
    - "+.miwifi.com"
    - "+.xiaomi.com"
    - "+.io.mi.com"
    - "+.tuyacn.com"
    - "+.ezviz7.com"

rules:
  # 第一优先顺位：来自 IoT 地址池的源 IP 全部零条件直接发往本地宽带出口！
  - SRC-IP-CIDR,192.168.1.192/26,DIRECT
  - DOMAIN-SUFFIX,io.mi.com,DIRECT
  - DOMAIN-SUFFIX,tuyacn.com,DIRECT
  - DOMAIN-SUFFIX,ys7.com,DIRECT`,
        },
      },
      {
        heading: '比改规则更彻彻底底的物理无感方案',
        paragraphs: [
          '相比于靠代理插件规则条慢慢一条条写 IoT 域名去拦漏，以下两种拓扑级的绕开办法哪怕软路由重装十次都不会让家里的开关断网。',
        ],
        bullets: [
          '利用软路由插件自身的「局域网控制 -> 仅代理指定 IP / MAC 绕过列表」：直接将网关里查到的米家、扫地机、电视空调 MAC 地址添入「不走透明代理黑名单（内核防火墙 PREROUTING 直接 RETURN）」——数据包连代理软件的用户态边都摸不到，延迟 0ms 增加！',
          '独立旧硬路由（或者主路由开出专门的 2.4G IoT Wi-Fi SSID）专接直连：家里百元老路由留着当专门只放 2.4GHz 频段且直通光猫/主路由的纯正国内物联网 AP，不仅稳定永不掉线，顺便把老旧缓慢的 2.4G 芯片踢出家里高速 5G/Wi-Fi 7 主网络信道！',
        ],
      },
    ],
    references: [
      { title: 'Mihomo SRC-IP-CIDR Rule Syntax & Fake-IP Filter', url: 'https://wiki.metacubex.one/config/rules/' },
      { title: 'RFC 1918 & Subnet Masking Practices for Home IoT', url: 'https://www.rfc-editor.org/rfc/rfc1918' },
    ],
    internalLinks: [
      { label: '高阶安全方案：用 VLAN 物理隔离 IoT 网段与办公区', href: '/articles/vlan-isolation-iot-guest-proxy-gateway/' },
      { label: 'Apple TV / HomeKit 接入软路由防失效规则配置', href: '/articles/apple-tv-homepod-thread-mdns-bypass/' },
      { label: '一机双 Wi-Fi：主 SSID 走直连、副 SSID 走代理教程', href: '/articles/openwrt-multi-vlan-per-ssid-proxy/' },
    ],
    faqs: [
      { q: '为什么我在代理配置 `rules` 顶部明明写了 `SRC-IP-CIDR,192.168.1.200/32,DIRECT`，小米摄像头还是看不了回放？', a: '常见原因在于「DNS 污染或 Fake-IP 冲突」！即使连接流规则写了 `DIRECT`，只要摄像头的 DNS 还是被路由器截胡进了 Fake-IP 模块（吐出了 `198.18.0.x` 给摄像头），然后匹配 `DIRECT` 规则直出本地宽带，本地宽带怎么可能连通不存在的 `198.18.0.x`？！因此**从根源上（防火墙 PREROUTING + DHCP Option 6 指向直连网关/DNS）完全跳过透明代理劫持**，才是最完美的一步治本解法。' },
      { q: '如果家里的物联网设备有少量买的是美版/国际版（比如海外版智能网关只连 Google Home），那该怎么处理？', a: '针对极个别明确依赖海外云服务器工作的跨境智能硬件，把那单独一两台设备的 IP 排除在全直连 IoT 池外，划归到正常的带分流代理子网或者独立赋予一个稳固的固定落地出口地区节点组即可；其余九成九国内品牌生态电器全部直连隔离。' },
    ],
  },
  {
    id: 'ART-097',
    slug: 'asus-merlin-clash-merlin-vs-arm-limits',
    title: '华硕梅林改版固件跑代理插件的内存与闪存上限评估：何时该加挂旁路由盒子',
    summary: '很多华硕 RT-AX86U / AX88U Pro 或旧款 AC 系列玩家仍习惯在梅林改版固件中心折腾内置插件，实事求是评估博通 ARM 芯片性能、JFFS 闪存局限及加挂现代百元软路由旁路盒子的分界线。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-11',
    primaryKeyword: '华硕梅林 Clash 内存不足',
    relatedBrandIds: ['jilian', 'huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '华硕梅林固件跑科学插件的三大硬件物理天花板',
        paragraphs: [
          '华硕高端硬路由（尤其运行改版官改/梅林固件 Koolcenter/Asuswrt-Merlin）向来以超强 Wi-Fi 无线射频稳定性与优良外观散热口碑著称。正因为很多玩家舍不得替换手里高达一两千元的华硕路由器，常试图靠在“软件中心”强行安装各类 Clash/MerlinClash/Fancyss 插件一机包办一切。',
          '然而到了 2027 年，随着核心节点全面普及现代 VLESS/Reality、Hysteria 2 以及几十兆体积规则数据库（GeoSite / GeoIP / .mrs），传统博通（Broadcom）硬路由芯片平台立刻撞上三堵死墙：**第一，老款博通主频低且绝大部分早期中低端型号同样缺乏硬件加速或内存仅 `256MB–512MB`**（一加载完整规则加核心立刻吃到 OOM 边缘，导致路由器高负载无线断流、网页管理卡死）；**第二，华硕内置 `/jffs` 分区闪存常常只有 `48MB–120MB`** 且读写速度极慢，频繁写大规则库极易撑满空间导致无线配置丢失或无法重启插件；**第三，博通专有闭源硬件加速（Runner / Flow Cache）与现代透明代理 TPROXY 之间长期存在冲突妥协**！',
        ],
        bullets: [
          '纯硬路由内嵌插件可勉强胜任线：仅仅用于精简少量规则（或单用极轻量化旧工具配合几十 KB 规则），且主宽带日常需求在 100Mbps 以内、内存 ≥1GB（如 AX86U Pro/AX88U Pro 等旗舰高配机型尚有一战之力）。',
          '强烈推荐直接“华硕专注当主路由 + 外加一台极简旁路由盒子”分水岭：当出现经常插件爆内存红字重启、宽带超过 300M 以上、或者想要上完整 Mihomo/sing-box 现代 `.mrs`/`.srs` 规则及家庭复杂 DNS 分流时！',
        ],
      },
      {
        heading: '在华硕梅林 SSH 诊断内存与 JFFS 健康余量的核心检验命令',
        paragraphs: [
          '决定究竟是继续硬抗、精简规则勉强运行，还是彻底给华硕卸下重担转交旁路由之前，先登录路由 SSH 用下面四行查看当前实时底细。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '华硕梅林固件检验 /jffs 闪存、内存水位线及博通核心指令能力（Bash/Ash）',
          code: `# 1. 核对 /jffs 可用空间（低于 15MB 随时有配置损毁无法保存风险！）
df -h /jffs

# 2. 观察当前物理内存与实际剩余可用空闲 (free / available)
free -m

# 3. 核查核心架构与加密特性支持情况
uname -a && cat /proc/cpuinfo | grep -E "Features|BogoMIPS|processor" | head -n 12`,
        },
      },
      {
        heading: '让千元华硕与百元旁路由联手的最优“无线零损耗”配合接线图',
        paragraphs: [
          '千万别以为加了旁路由就是浪费原有的昂贵华硕路由器！恰恰相反，卸掉第三方重度内核负担、恢复华硕原版纯净硬件转发加满血博通无线，再把百元小主机接上去，能发挥出 1+1>2 的极致家庭网体验。',
        ],
        bullets: [
          '接线角色转换：光猫改桥接 -> 华硕继续做主路由负责 PPPoE 拨号、博通硬件加速、顶级 Wi-Fi 6/7 无线发射以及全屋稳定 DHCP 管总 -> 华硕 LAN1 网口插一根短线连接一台纯正百元级 ARM64（R2S/R5S/或闲置小迷你主机运行纯净 OpenWrt/iStoreOS 旁路由 `192.168.1.2`）。',
          '选择性放行控制：在华硕内置「LAN -> DHCP 服务器 -> DNS / 默认网关」按需全局指往旁路由，或直接采用华硕高阶静态指派功能及手动调整高需要设备——从此华硕路由器一辈子不用再重刷复杂第三方固件，无线再也不掉线！',
        ],
      },
    ],
    references: [
      { title: 'Asuswrt-Merlin Official Wiki & Hardware Limitations', url: 'https://github.com/RMerl/asuswrt-merlin.ng/wiki' },
      { title: 'Linux Out-Of-Memory (OOM) Management Overview', url: 'https://docs.kernel.org/admin-guide/mm/concepts.html' },
    ],
    internalLinks: [
      { label: 'NanoPi R5S/R6S ARM64 旁路由硬件算力对照指南', href: '/articles/raspberry-pi-cm4-arm64-proxy-gateway/' },
      { label: '只让指定手机与办公笔记本走旁路由：DHCP Option 3/6 教程', href: '/articles/openwrt-bypass-gateway-dhcp-option-3-6/' },
      { label: '保护路由内置闪存：缓存挪入 /tmp 内存盘实践', href: '/articles/openwrt-ram-overlayfs-flash-protection/' },
    ],
    faqs: [
      { q: '为什么我在华硕路由开着 Clash 插件并开启硬件加速之后，下载极快但网页经常打不开或者规则乱套？', a: '因为华硕梅林使用的博通芯片硬件转发加速（Runner / Flow Cache）机制和开源 OpenWrt 提到的 Flow Offloading 如出一辙，一旦一条长流进入硬件加速旁路通道，防火墙的拦截分流规则就会丢失感知！如果强行关掉华硕的硬件加速，博通弱鸡小核心靠纯软转发很快就会把 CPU 跑满且降速严重——这正是加挂独立旁路由盒子比在一台博通路由内部死磕强百倍的根本物理原因。' },
      { q: '加了一台百元旁路由专门负责科学上网，原来的华硕还需要刷第三方梅林固件吗？', a: '完全不需要了！甚至刷回最稳稳妥妥、官方实时安全更新的**华硕原厂正版固件**当主路由反而更安全稳定。因为原厂固件的「内部网络 -> DHCP 服务器」界面就已经原生提供了「默认网关」与「DNS 服务器」两个填框，只要直接填进旁边小盒子的静态内网 IP 地址就无缝完成了全屋协同！' },
    ],
  },
];
