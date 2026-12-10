import type { PillarArticle } from '../pillars-part1';

export const BATCH_07_ARTICLES: PillarArticle[] = [
  {
    id: 'ART-098',
    slug: 'openwrt-multi-vlan-per-ssid-proxy',
    title: '一个路由器开两个 Wi-Fi：主 Wi-Fi 直连国内网、副 Wi-Fi 全屋直通海外落地实现',
    summary: '很多访客来访、测试海外智能电视盒子或不想改变主要 Wi-Fi 上网习惯的用户，希望一台跑 OpenWrt 的路由器直接发出两个 SSID：`Home-CN` 纯净国内直连、`Home-Global` 自动全部接入代理专线，手把手拆解接口桥接、DHCP 独立网段与防火墙分流。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-13',
    primaryKeyword: '路由器 双WiFi 一个翻墙',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '比按设备手动改静态网关更优雅的物理维度：SSID 即分流开关',
        paragraphs: [
          '当你在家里拿着测试版海外安卓平板、外区游戏机（不方便安装任何第三方代理软件），或者家里人临时需要上外网查看一段学术教程而不打算动自己手机原有设置时，单凭传统的“修改 DHCP 静态 IP 与网关”不仅操作繁琐，换个客人的手机还得专门进路由器后台登记 MAC 地址。',
          'OpenWrt 天然支持在同一块无线物理射频芯片（`radio0` / `radio1`）上分出多个虚拟 VAP 无线接口（即多个 SSID 名称），并把其中一个新建为完全独立的二层网桥接口（例如 `proxy_lan`，划定网段 `192.168.88.1/24`）。只需在代理插件的入站过滤列表中设定「**仅代理来自 `192.168.88.0/24`（或特定接口 `br-proxylan`）的数据包**」，原有默认 `Home-CN` 流量压根一比特都不会触碰到代理内核，而只要手机电视切进 `Home-Global`，立刻无感完成全屋代理甚至固定分流！',
        ],
        bullets: [
          '极高隔离兼容性：`Home-CN` 纯正走 `lan` 宽带线速，打国服手游、米家设备永远不受半点波动牵连；`Home-Global` 专属给 Apple TV、Switch 与偶尔出国测试终端用。',
          '频段共享提示：在同一物理射频芯片每多加一个活跃 SSID 会微微分摊一点管理信标开销（建议最多不超过 3–4 个 SSID），日常建两个（直连主网 + 出国副网）对现代 Wi-Fi 6/7 吞吐几乎零损耗。',
        ],
      },
      {
        heading: 'OpenWrt 独立虚拟接口 `proxylan` 网络定义与透明分流规则',
        paragraphs: [
          '不要把新创建的 `Home-Global` SSID 依然挂在原先那个自带的 `lan` 接口下面！必须首先在「网络 -> 接口」新建独立接口与独立 DHCP 地址池，才能从根源通过源 IP 网段彻底分开两组用户。',
        ],
        codeBlock: {
          lang: 'ini',
          title: 'OpenWrt /etc/config/network 与 /etc/config/wireless 双 SSID 独立网段核心段落（UCI）',
          code: `# 1. 在 /etc/config/network 新增独立子网 br-proxylan (192.168.88.1/24)
config device
    option type 'bridge'
    option name 'br-proxylan'

config interface 'proxylan'
    option device 'br-proxylan'
    option proto 'static'
    option ipaddr '192.168.88.1'
    option netmask '255.255.255.0'

# 2. 在 /etc/config/wireless 将第二个 SSID 精确绑定到 proxylan 接口（而非默认 lan）
config wifi-iface 'wifinet_proxy'
    option device 'radio1'
    option mode 'ap'
    option ssid 'Home-Global'
    option encryption 'psk2'
    option key 'ReplaceStrongPassword2027'
    option network 'proxylan'`,
        },
      },
      {
        heading: '防火墙域绑定与代理插件设置的关键最后两步',
        paragraphs: [
          '仅仅建好新接口和无线广播并不足以出公网，新手配置“副 Wi-Fi 没网”往往就是漏了下面这两步。',
        ],
        bullets: [
          '配置 `/etc/config/dhcp` 与 `/etc/config/firewall`：为 `proxylan` 启用基础 DHCP 服务下发 `192.168.88.x` IP；并在防火墙将 `proxylan` 加入转发允许往 `wan`（若与主 `lan` 不想互访则保持区间隔离，做到客网直直向外走代理，摸不到主力 NAS！）。',
          '对齐代理核心（如 Nikki / HomeProxy / PassWall）：在透明代理规则页面勾选监听 `proxylan` 网口或仅针对 `192.168.88.0/24` 进流开启接管（并在 Mihomo 内可决定该网段是走 `Rule` 智能国内外分流，还是用一条 `SRC-IP-CIDR,192.168.88.0/24,Global-Proxy` 彻底直连海外）。',
        ],
      },
    ],
    references: [
      { title: 'OpenWrt Wiki: Guest Wi-Fi / Multiple Isolated Networks Setup', url: 'https://openwrt.org/docs/guide-user/network/wifi/guestwifi/configuration_webinterface' },
      { title: 'OpenWrt Wireless Configuration Reference (/etc/config/wireless)', url: 'https://openwrt.org/docs/guide-user/network/wifi/basic' },
    ],
    internalLinks: [
      { label: '家庭多 VLAN 隔离办公与 IoT 完整拓扑架构', href: '/articles/vlan-isolation-iot-guest-proxy-gateway/' },
      { label: '如果不用 Wi-Fi，有线设备如何借助 DHCP Option 3/6 局部走旁路', href: '/articles/openwrt-bypass-gateway-dhcp-option-3-6/' },
      { label: 'OpenWrt 软路由与网络拓扑专栏', href: '/clients/openwrt/' },
    ],
    faqs: [
      { q: '连入副 Wi-Fi (`Home-Global`) 的苹果电视，还能被连在主 Wi-Fi (`Home-CN`) 的 iPhone 用隔空投送 AirPlay 找到吗？', a: '因为把两套 SSID 放在了两个相互隔绝的不同二层网段和广播域里（`192.168.1.x` 与 `192.168.88.x`），它们默认彼此收不到对方的 `mDNS` 组播包，会找不到投屏设备！如果客厅既需要隔离控制又要投屏，要么直接放进主网并用 `DHCP Option 3/6` 仅对 Apple TV 下发分流网关，要么在路由器安装并配置 `avahi-daemon` 做跨子网反射。' },
      { q: '我的主网跑的是 192.168.1.x，副 Wi-Fi 是否需要手动去关闭“客户端隔离”？', a: '如果你给 `Home-Global` 起的是完全面向家庭外区设备用的网段，关掉无线 AP 客户端隔离能方便同类外区设备互相发现（如手机投屏给外区电视棒）；但如果是同时防着外人蹭网的“访客出海 Wi-Fi”，记得开启 `option isolate 1` 并只允许它转发到 `wan` 不允许访问你原有的 `lan`！' },
    ],
  },
  {
    id: 'ART-099',
    slug: 'homelab-tailscale-subnet-router-exit',
    title: '在内网代理网关同时运行 Tailscale Subnet Router：出差用手机无缝借用家里软路由分流',
    summary: '身处外地酒店、高铁移动网络或没有公网 IPv4 的运营商宽带环境下，如何通过在家里那台开着代理的 OpenWrt/Linux 网关挂载 Tailscale（配置 Subnet Router 与 Exit Node 边界），实现移动设备一键安全回连家庭分流体系。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-13',
    primaryKeyword: 'Tailscale 子网路由 借用家宽',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '免去折腾公网 DDNS 与机场超并发红线：HomeLab 移动出海的异构融合方案',
        paragraphs: [
          '出差或者在外部办公时有两个刚需痛点：一是临时急需调取家里内网 NAS 与 Git 服务器数据；二是外部设备（如公用笔记本来不及装全套桌面客户端，或避免自己所有随身设备分别直连核心机场而同时占爆两三个在线 IP 名额）。',
          '如果在家里原本已经配好 #11 闪跃或 #1 环球梯分流的 OpenWrt/Debian 网关上安装轻量 `tailscaled` 并打开 **出口节点（Exit Node）+ 子网路由（Subnet Router）**，无论家用宽带背后藏着多少层运营商 CGNAT 都没有任何障碍！你外出的笔记本只需运行极简合规的官方 `Tailscale` 客户端并选中家里机器为 Exit Node——全部网络请求经 WireGuard 加密 P2P 穿透直达家里的软路由网关，在家庭网关顺带完成精细规则分流后再统一 via 家里专线出海！在机场后台看来，这永远等同于“只有家里那一个固定公网源 IP 在连接”。',
        ],
        bullets: [
          '唯一性能前提：你在外面用家里当全流量 Exit Node 时，下载和看海外视频的速度天花板等于 **你家里宽带的物理上行上传带宽**（家庭千兆常见 30M–50Mbps 上行，日常文档查资料和 AI 编码完全绰绰有余）。',
          '透明代理防冲突：绝对不要让 `tailscaled` 自身去连官方协调中心及 DERP 中继节点走代理出问题，应保持其控制面直接畅通连接，而仅把从虚拟 `tailscale0` 网卡进来的子网转发流量导流进软路由内网分流表！',
        ],
      },
      {
        heading: 'Linux / OpenWrt 上启用 Tailscale Subnet Router + Exit Node 标准命令',
        paragraphs: [
          '在家庭软路由启用 IP 转发及安装好官方 `tailscale` 后，执行以下指令发布家庭内网段和全局出口通告，并在 Tailscale Web 控制台批准开关。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '在家里代理网关上安全发布 Subnet Router 与 Exit Node（Bash/Ash）',
          code: `# 1. 开启 Linux 内核转发许可 (IPv4 & IPv6)
sysctl -w net.ipv4.ip_forward=1
sysctl -w net.ipv6.conf.all.forwarding=1

# 2. 启动 tailscale 并宣告内网子网及自身可作出口网关
# --snat-subnet-routes=false 仅高级对称路由需要；一般家庭默认开启自动 NAT 更省事免改主路由静态路由表
tailscale up \\
  --advertise-routes=192.168.1.0/24 \\
  --advertise-exit-node \\
  --accept-dns=false

# 3. 提示：--accept-dns=false 可防止 Tailscale 的 MagicDNS 意外覆盖破坏你本地软路由原有的 53/MosDNS/Fake-IP 服务！`,
        },
      },
      {
        heading: '排除“连上家里 Exit Node 后手机依然上不了海外网站”的两大隐疾',
        paragraphs: [
          '配置完毕且在外连回家内网 NAS 秒通后，一旦发觉开启「Use Exit Node」反而不出外网，按以下顺序立刻能修好。',
        ],
        bullets: [
          '检查 OpenWrt 防火墙区域（Firewall Zone）：很多人装完后忘了把新生成的 `tailscale0` 虚拟设备放进 `lan` 区域或者为其新建区域允许转发往 `wan`，并且没有让软路由上的透明代理服务（Nikki/HomeProxy/OpenClash）勾选同时**监听转发接口 `tailscale0`**！',
          '检查 DNS 分流环路：若你家里软路由使用了 `MosDNS` 或 `Mihomo` Fake-IP，要确保在 Tailscale Web 控制后台「DNS -> Nameservers」里填好家里的 DNS 处理节点（或开启 Override local DNS 指至你家网关内网 IP `192.168.1.2`），以免外面手机端发来的域名查询找不到出口！',
        ],
      },
    ],
    references: [
      { title: 'Tailscale Knowledge Base: Exit Nodes & Subnet Routers', url: 'https://tailscale.com/kb/1103/exit-nodes' },
      { title: 'OpenWrt Wiki: Tailscale Setup & Firewall Zone Mapping', url: 'https://openwrt.org/docs/guide-user/services/vpn/tailscale/start' },
    ],
    internalLinks: [
      { label: '多设备同时在线 IP 限制排查与软路由防触红线指南', href: '/articles/concurrent-device-vs-online-ip-audit/' },
      { label: '若家里拥有公网 IP：WireGuard 服务端与机场代理并存写法', href: '/articles/openwrt-wireguard-site-to-site-coexist/' },
      { label: '软路由全家共用 1 份大流量方案核算', href: '/articles/family-shared-router-vs-individual-plans/' },
    ],
    faqs: [
      { q: '为什么运行 `tailscale up` 时建议加上 `--accept-dns=false`？', a: '一旦软路由默认接受 Tailscale 云端派发的 DNS（MagicDNS `100.100.100.100`），它会悄悄改写本机 `/etc/resolv.conf` 与接管顺序，极易跟你家里本来精心调教好的 `MosDNS` / `dnsmasq` / `Mihomo Fake-IP` 发生打架甚至污染环路！加上 `--accept-dns=false` 让家里网关安稳做主 DNS、自己对外宣称服务就稳稳当当。' },
      { q: '我把手机连入 Tailscale 选家里为 Exit Node，如果外地处于公司严密防火墙，手机 P2P 直连打洞失败走了 DERP 中继会很卡吗？', a: '是的！若两端处于严格对称 NAT 下未能成功直连（执行 `tailscale status` 看到显示 `relay "hkg"` 或 `"tok"` 而非 `direct`），流量会被迫绕行 Tailscale 公共免费 DERP 服务器中继，速率一般限制在数 Mbps 且延迟上升。遇此情形仅建议用来查内网 NAS 文件，在外部手机直接打开随身轻量单机客户端连机场节点效率更高。' },
    ],
  },
  {
    id: 'ART-100',
    slug: 'openwrt-backup-sysupgrade-preserve-list',
    title: 'OpenWrt 固件跨版本升级保留代理配置清单：`/etc/sysupgrade.conf` 规范写法',
    summary: '教你不再每次升级 OpenWrt 大版本时都要彻夜重配全部网卡、分流规则及自定义脚本！理清系统标准保留白名单 `/etc/sysupgrade.conf` 写法，并避开升级前后的常见“跨核心/跨软件包死机”雷区。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-11',
    primaryKeyword: 'OpenWrt 升级保留配置',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为什么勾选了“保留配置升级 (Keep Settings)”，重启后第三方代理文件还是丢光了',
        paragraphs: [
          '执行 OpenWrt `sysupgrade` 升级固件时，哪怕你在网页端或 CLI 明确勾选了保留配置文件（`-n` 的反向行为），系统默认也只会保护在 `/lib/upgrade/keep.d/` 预先登记在案的**官方标准基础路径**（如 `/etc/config/network`、`/etc/config/dhcp`、`/etc/config/firewall` 等）。',
          '但凡你在系统里手动创建过自定义的 `hotplug.d` 脚本、在 `/etc/mihomo/` 或 `/etc/homeproxy/` 存下了手工精调的 YAML 订阅模板与二进制规则档案、或者写过 `systemd`/`sysctl` 超时参数优化文件，OpenWrt 默认并不会帮你备份这些额外路径！如果升级时不提前把这些自定义资产登记入 `/etc/sysupgrade.conf`，重启新系统后你的代理核心就会因为找不到主配置文件原地停摆。',
        ],
        bullets: [
          '保留与不保留的关键边界：**配置文件（如 YAML、UCI、自建脚本）应当保留**；而**已编译好的旧二进制插件包或大型旧版内核扩展依赖切勿硬拷跨大版本**（如跨越 `opkg` 向 `apk` 或者跨越 `23.05` 向 `24.10` 大内核升级，应利用新固件自带库重新安装或借助官方 Attended Sysupgrade 自动编译进固件包！）。',
          '核查现行生效保留名单命令：`sysupgrade -l` 可随时在真正刷机前模拟打印出此次会被系统带入新固件的完整文件清单，先看再刷，心里百分之百踏实！',
        ],
      },
      {
        heading: '规范化编写 `/etc/sysupgrade.conf` 并检验导出列表',
        paragraphs: [
          '通过将手工维护的代理目录、规则覆写文件及网络调优脚本显式写入 `/etc/sysupgrade.conf`（每行一个绝对路径目录或文件名，不支持通配符乱写），无论在 WebUI 点升级还是用命令行刷写，系统都会自动一并打包归档。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '配置 OpenWrt /etc/sysupgrade.conf 并在刷机前通过 sysupgrade -l 预先干跑验证（Bash/Ash）',
          code: `# 1. 向 /etc/sysupgrade.conf 追加必须跟随升级迁移的代理与系统优化自定义路径
cat <<'EOF' >> /etc/sysupgrade.conf
/etc/mihomo/
/etc/nikki/
/etc/mosdns/
/etc/hotplug.d/iface/95-proxy-ipv6-pd-sync
/etc/sysctl.d/99-conntrack.conf
EOF

# 2. 强烈建议！在真正点击刷机之前运行列出备份文件列表命令核对无遗漏
sysupgrade -l | grep -E "mihomo|nikki|mosdns|hotplug|conntrack"`,
        },
      },
      {
        heading: '跨越大版本升级最安全的“两步兜底操作规范”',
        paragraphs: [
          '再完备的保留列表也怕跨架构改动（比如以前防火墙还是 `fw3`，新版改成了 `fw4`）引爆防火墙重启失败。',
        ],
        bullets: [
          '永远先通过 LuCI「系统 -> 备份与升级 -> 生成备份」把整个 `.tar.gz` 完整配置包下回本地电脑磁盘留存，再去点写入新固件！',
          '遇跨大版本（如从 21.02 跨入 24.10）：宁可不勾选保留旧核心杂项（刷成全纯净全新系统），随后手工把刚才下载的 `.tar.gz` 解包，只从中拷出你需要的具体账号参数和 YAML 规则贴回去重新启用新固件原生插件！这比带病保留一堆过时兼容性残渣省心十倍。',
        ],
      },
    ],
    references: [
      { title: 'OpenWrt Wiki: Sysupgrade Configuration & Preserving Files', url: 'https://openwrt.org/docs/techref/sysupgrade' },
      { title: 'OpenWrt Attended Sysupgrade Tooling Docs', url: 'https://openwrt.org/docs/guide-user/installation/attended.sysupgrade' },
    ],
    internalLinks: [
      { label: 'OpenWrt 24.10+ apk 包环境变化后插件迁移排错', href: '/articles/openwrt-2410-apk-package-openclash-deps/' },
      { label: '客户端桌面版本升级失败快速回退目录方案', href: '/articles/client-rollback-and-changelog-check/' },
      { label: '软路由与 HomeLab 拓扑优化枢纽', href: '/clients/openwrt/' },
    ],
    faqs: [
      { q: '为什么用 `sysupgrade` 保留配置升级完重启之后，代理服务虽然配置还在，但就是没有生效？', a: '因为标准 OpenWrt 固件升级过程只打包留存静态配置文件，**不会自动跨升级给你重装你之前后装进来的第三方 `.ipk` / `.apk` 用户态软件包**（比如 `luci-app-nikki`、`mihomo` 或 `mosdns` 本身）！要么改用 `luci-app-attendedsysupgrade` 在云端将所需包一并编译打进新固件直接升级，要么先连上游临时基础直连网络后用脚本一键重装所需软件包——包一旦装回去，你的保留配置即刻接通运行！' },
      { q: '我可以直接把整个 `/usr/bin/` 加进 `/etc/sysupgrade.conf` 企图连第三方二进制程序一起带去新固件吗？', a: '极其危险！千万别这么干！不仅会将整个上百兆基础系统冗余全塞进压缩备份包撑爆内存，甚至可能把旧体系库绑定不兼容的核心旧命令直接覆盖坏掉新系统的系统指令导致刷机变砖无法进 SSH。`/etc/sysupgrade.conf` 只准用来存**纯文本配置、规则库及自己的小脚本**！' },
    ],
  },
  {
    id: 'ART-102',
    slug: 'mihomo-find-process-mode-cpu-cost',
    title: 'Mihomo `find-process-mode`（`strict` / `always` / `off`）对并发性能与内存的影响',
    summary: '系统拆解 Mihomo 配置文件顶部极高频出现却常被忽视的参数 `find-process-mode`，讲透它如何影响每条 TCP/UDP 连接的 `/proc` 或系统句柄检索开销，以及桌面 PC vs OpenWrt 软路由截然不同的设定法则。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-15',
    primaryKeyword: 'find-process-mode 怎么选',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为了抓出“哪个进程发起连接”，内核每一次建连都要付出什么代价',
        paragraphs: [
          '当我们在 Mihomo 配置规则写入一条按程序名分流规则（例如 `PROCESS-NAME,steam.exe,DIRECT` 或 `PROCESS-NAME,claude,AI-Exit`）时，代理引擎是如何知晓一个刚刚撞进 `7897` 本地端口或 `TUN` 虚拟网卡的 TCP 源端口号究竟归属于电脑上的 `chrome.exe` 还是 `python` 的？它必须顺着当前建连的本地端口去轮询或调用操作系统内核接口（Windows IP Helper `GetExtendedTcpTable`、macOS/BSD 系统调用或 Linux 遍历 `/proc/<pid>/fd` 套接字表）进行进程快照反查！',
          '`find-process-mode` 拥有三个决定性能天差地别的枚举取值：**`always`（强制无论规则集是否用到 `PROCESS-NAME`，每一条新建连接全量反查进程，供面板日志展示程序图标与名字）**；**`strict`（仅当配置规则确实存在明确需要读取进程属性的规则条目且连接非外部局域网入站时才按需查询）**；以及 **`off`（完全彻底关闭进程反查，即使写了相关规则也不再耗时去翻内核进程表）**。',
        ],
        bullets: [
          '桌面 Windows / macOS 个人主力电脑：推荐 **`strict`**（既在真正用上 `PROCESS-NAME` 防 Steam 下载走代理时精准生效，又不会在局域网或纯域名分支上白做无效功）或算力充沛时选 `always` 以便在 Zashboard 面板一眼揪出哪款软件在偷跑流量。',
          'OpenWrt / Linux 旁路由及家庭网关：必须强制设为 **`off`**！因为软路由拦截的成百上千条连接全都来自局域网里别的物理电脑和手机，在路由器自己本机 `/proc` 里根本查不到外部手机上的进程名字——留着 `strict` 或 `always` 纯粹是白烧弱鸡路由器 CPU 与平白拖高建连延迟！',
        ],
      },
      {
        heading: '按不同设备定位精准设定 `find-process-mode` 模板',
        paragraphs: [
          '检查你的现有配置或手机客户端 Override，根据硬件跑在哪一侧立刻调准这一个字段，能明显感官提速高并发网页或爬虫/下载场景。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '桌面工作站 vs 软路由网关场景下的 find-process-mode 设定标准（YAML）',
          code: `# 场景 A：OpenWrt 软路由 / HomeLab PVE 网关（绝对只设 off！）
# 网关设备仅处理转发流量，关闭进程反查可直接省去高频系统调用
find-process-mode: off

# ---
# 场景 B：Windows / Mac 个人开发机且规则中有明确 PROCESS-NAME 规则
# find-process-mode: strict
# rules:
#   - PROCESS-NAME,aria2c.exe,DIRECT
#   - PROCESS-NAME,qbittorrent.exe,DIRECT`,
        },
      },
      {
        heading: '开启 `always` 时在高并发爬虫或 Docker 容器密集场景下的卡顿现象排查',
        paragraphs: [
          '哪怕是在顶级桌面台式机 CPU 上，如果遇上某种极端瞬时发包场景，`always` 模式也会成为隐藏的吞吐瓶颈。',
        ],
        bullets: [
          '高并发自动化爬虫/压力测试卡死：当开发机用 Playwright 或异步脚本在一秒内狂开 `500–1000` 个短生命周期连接并全进 Mihomo 时，`always` 触发每秒五百次系统句柄表全局加锁扫描，可直接把核心线程占满导致整台电脑网络卡死！此时立刻切为 `off` 即可恢复如飞。',
          '移动 Android/iOS 注意：`Clash Meta for Android` 在非 Root 环境下实际上无法读取其他沙盒 App 的进程表，安卓原生是靠 UID 获取并由核心透传，遵循前端默认值即可，不需要刻意硬改。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo General Settings: find-process-mode Official Docs', url: 'https://wiki.metacubex.one/config/general/' },
      { title: 'Linux proc(5) Manual Page (/proc/pid/fd socket resolution)', url: 'https://man7.org/linux/man-pages/man5/proc.5.html' },
    ],
    internalLinks: [
      { label: 'Mihomo 数据包完整生命周期与入站出站拓扑全解', href: '/articles/mihomo-packet-lifecycle-diagram-deep/' },
      { label: 'Zashboard 与 Metacubexd 面板性能排查技巧', href: '/articles/mihomo-external-ui-zashboard-hotkeys/' },
      { label: '代理内核、规则集与协议前沿枢纽', href: '/protocols/clash-mihomo/' },
    ],
    faqs: [
      { q: '为什么我在 Windows 电脑把 `find-process-mode` 改成 `strict` 后，明明配置文件末尾规则里根本没用 `PROCESS-NAME`，面板却也查得到某些进程，而设为 `off` 就全显示 unknown？', a: '因为 `strict` 是默认由 Mihomo 根据你规则树里是否包含进程匹配规则智能决定的——如果你用的是某些社区一键全能规则集或者隐式子规则（`sub-rules`）里带了 `PROCESS-NAME`，核心就仍会开启反查；完全不需要按应用名字分流（或全靠端口/域名就能搞定）时，直接明确写死 `off` 是极致降低延迟最干脆的选择。' },
      { q: '关闭了 `find-process-mode: off` 之后，我如何定位电脑上究竟是哪款软件在不讲武德偷跑代理流量？', a: '日常长稳使用推荐设 `off` 或 `strict`；只有当某天怀疑账单异常耗流量准备做抓包排错时，在配置或客户端点击开启 `always` 观察面板 `Connections -> Process` 几分钟揪出元凶并写好规则，抓完关回 `strict/off` 即可兼顾性能与排查力！' },
    ],
  },
  {
    id: 'ART-103',
    slug: 'mihomo-geodata-loader-memconservative',
    title: 'Mihomo `geodata-loader: memconservative` 与 `.mrs` 前缀树加载原理及实测内存差',
    summary: '解释为什么加载同样的规则集，老版默认配置能吃掉 120MB+ 内存直接卡崩溃百元路由器与 iOS 50MB 限制，而启用 `memconservative` 与二进制 `.mrs` 格式后，内存锐减高达 70% 且查询速度快到纳秒级。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-16',
    primaryKeyword: 'geodata-loader memconservative',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '文本正则列表与老式 Protobuf `.dat` 为何成为内存吞金兽',
        paragraphs: [
          '过去几年里，Clash 生态普遍习惯从网上拉取庞大的 YAML 文本型分流规则集（比如包含七八万条国内与境外域名的列表），或者直接塞入一份数十兆未裁切的完整版 `GeoSite.dat`（Protobuf 格式）。当代理内核启动解析 `GeoSite.dat` 时，为了用通用内存索引匹配正则和所有关键词节点，如果不加控制（即使用默认的 `standard` 加载器），Go 运行时不仅需要加载整块解析缓冲对象并在堆上构造海量字符串切片指针，瞬时内存峰值很容易膨胀到 `100MB–180MB`！',
          '为终结这种“小路由、低配机装不下现代规则”的顽疾，Mihomo 先后祭出两项决定性的底层进化：**第一，加入 `geodata-loader: memconservative` 模式**，改用更紧凑的流式分段与压缩映射表在加载旧款 `.dat` 时立省一半堆内存；**第二，彻底推出 Mihomo 专有原生二进制规则格式 `.mrs` (Mihomo Rule-Set)**！它利用紧凑排列的基数树（Radix Tree / Domain Trie 与 CIDR 压缩位段）在 GitHub Actions CI 端提前预编译好，客户端运行时几乎接近零解析开销、毫秒级映射入内核字典，文件尺寸缩小 80% 的同时内存耗用骤降至数 MB！',
        ],
        bullets: [
          '数量级对比实感：一份包含 60,000+ 域名的纯文本 YAML 规则在内存中可能膨胀占用 50–80MB，而等价编译出的 `.mrs` 二进制文件在磁盘仅 ~200KB，在内存驻留常不足 4–8MB 且查询速度比正则快数十倍！',
          '双轨协同提示：`geodata-loader: memconservative` 专门用来救仍在读取大型 `.dat`（`GEOSITE` / `GEOIP` 内联标签）时的加载峰值；若全面改写为基于 `.mrs` 的 `RULE-SET` 方式，连 `geosite.dat` 都可以干脆精简不装，达到真正的极致轻量化！',
        ],
      },
      {
        heading: '开启 `memconservative` 与全面接入官方 `.mrs` 规则的标准配置写法',
        paragraphs: [
          '在现代 Mihomo 配置中替换掉老旧繁重的 YAML 文本规则集，只需将 `rule-providers` 中的 `format` 指定为 `mrs` 并引用对应官方预编译好的 `.mrs` 链接即可。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 配置紧凑内存加载与零解析开销 .mrs 二进制规则标准示范（YAML）',
          code: `# 1. 强制采用低内存消耗型 geodata 加载器保护嵌入式设备或老电脑
geodata-mode: true
geodata-loader: memconservative

# 2. 全面以原生二进制 .mrs 格式替换庞大的 yaml/text 规则下载源
rule-providers:
  cn-domain:
    type: http
    behavior: domain
    format: mrs
    url: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/cn.mrs"
    path: ./ruleset/cn.mrs
    interval: 86400
  cn-ip:
    type: http
    behavior: ipcidr
    format: mrs
    url: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/cn.mrs"
    path: ./ruleset/cn-ip.mrs
    interval: 86400

rules:
  - RULE-SET,cn-domain,DIRECT
  - RULE-SET,cn-ip,DIRECT
  - MATCH,Proxy`,
        },
      },
      {
        heading: '使用 `.mrs` 格式时常见受限规则类型排查提醒',
        paragraphs: [
          '并非所有天马行空的规则条件都能塞进超高压缩的 `.mrs` 前缀树里，转换与使用时需注意这一物理限制边界。',
        ],
        bullets: [
          '目前 `.mrs` 原生支持高频率大批量化的 **`domain`（域名后缀与完整域名，如 `+.google.com`）** 以及 **`ipcidr`（IP 段）** 两种行为。',
          '如果你的小列表里混用了 `DOMAIN-KEYWORD`（任意子串关键词匹配）、`DOMAIN-REGEX` 或复杂的混合条目（`classical`），则不能编译进 `.mrs`，应当剥离出来保留仅数十条极短文本写法或直接写在主文件 `rules:` 底部即可，万万不要试图将几千条 `classical` 规则硬塞 `mrs` 编译器！',
        ],
      },
    ],
    references: [
      { title: 'Mihomo MRS Rule-Set Binary Specification & Usage', url: 'https://wiki.metacubex.one/config/rule-providers/content/' },
      { title: 'MetaCubeX meta-rules-dat Automated Repository', url: 'https://github.com/MetaCubeX/meta-rules-dat' },
    ],
    internalLinks: [
      { label: '手把手用 GitHub Actions 自动化编译托管你自己的 .mrs / .srs 仓库', href: '/articles/github-actions-compile-mrs-srs-rules/' },
      { label: '降低桌面端 Electron / Tauri 客户端渲染进程及核心内存', href: '/articles/desktop-client-tray-gpu-memory-tuning/' },
      { label: 'sing-box 对应的 .srs 二进制编译实战指南', href: '/articles/sing-box-srs-rule-set-json-compiler/' },
    ],
    faqs: [
      { q: '为什么我在老版的 Clash 内核或 iOS Stash 导入上面这段 `format: mrs` 规则时会报错提示未知的规则格式？', a: '因为 `.mrs` 是 **Mihomo (原 Clash.Meta)** 核心团队 2024 年底以来引入推广的专属高效二进制前缀树格式！如果你使用的是旧版本分支或部分尚未同步接入该二进制解包器的移动端前端，请先确认核心版本是否达标（如 Mihomo >= 1.18.5+），不兼容的老版本只能继续采用 `format: yaml` 或 `format: text`。' },
      { q: '改用了 `cn.mrs` 之后，我还可以自己用命令行看看它里面到底收录了哪些域名吗？', a: '完全可以！因为 `.mrs` 是开放标准压缩格式的二进制文件而非神秘加密黑箱，你可以直接用官方最新 `mihomo` 二进制命令行执行 `mihomo convert-ruleset domain mrs ./cn.mrs ./cn-decoded.txt`，一秒钟就把二进制还原成纯文本进行审查！' },
    ],
  },
  {
    id: 'ART-104',
    slug: 'github-actions-compile-mrs-srs-rules',
    title: '用 GitHub Actions 自动化编译并托管专属 `.mrs` 与 `.srs` 二进制规则集仓库',
    summary: '很多用户嫌公有大型规则库夹杂不需要的域或更新不同步，教你只维护一个几十行的纯文本源码列表放进自己的 GitHub 仓库，利用 GitHub Actions 每日全自动执行 `mihomo` 与 `sing-box` 命令行同时产出高速 `.mrs` 和 `.srs` 文件供全端消费。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-16',
    primaryKeyword: 'GitHub Actions 编译 mrs srs',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为什么值得花 5 分钟搭建自己的“私有规则编译工厂”',
        paragraphs: [
          '虽然社区维护了极优秀的现成 `meta-rules-dat` 和 `sing-geosite`，但在深入日常使用后，不少工程师与家庭管理员总会有几条个性化的需求：比如想把几十家自己常逛的海外小众冷门科技博客、特定 AI 镜像工具或公司内部分公司域名整理成一个独立的 `my-custom-ai` 分流包；或者为了绝对信任只把精简干净的几千条规则编成极致小巧的文件推给家里的软路由与手机 Stash/Karing。',
          '与其每次新增一个域名就手动在电脑敲一次转换指令然后艰难复制粘贴进五台设备里，利用免费的 **GitHub Actions CI 工作流**，你只需用手机或在网页端编辑那一份人眼可读的纯文本 `.txt` / JSON 规则清单并提交 Commit，云端自动化脚本会在几十秒内自动下载官方原版 `mihomo` 与 `sing-box` 二进制编译器，编译生成好二进制 `.mrs` 和 `.srs` 推送回仓库专属分发分支（或 Release），家中所有客户端随后即自动在后台热更新生效！',
        ],
        bullets: [
          '真正做到一处源码双核通用：一份维护良好的域名列表源码，在同一套 Pipeline 里既吐出给 Verge/Nikki 用的 `.mrs`，也顺手吐出给 Karing/HomeProxy 用的 `.srs`。',
          '公开库安全底线：**规则库仓库内永远只存放域名与 IP 列表规则**，严禁把机场面板节点 IP、密码或订阅 URL 混杂上传！',
        ],
      },
      {
        heading: '同时生成 `.mrs` 与 `.srs` 的标准 GitHub Actions YAML 工作流',
        paragraphs: [
          '以下工作流文件放到你自己仓库的 `.github/workflows/build-rules.yml` 路径即可自动生效；注意它同时严格演示了官方标准转换命令语法。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '.github/workflows/build-rules.yml 自动编译 mrs 与 srs 规则流水线（YAML）',
          code: `name: Build MRS and SRS Rulesets

on:
  push:
    branches: [ main ]
    paths: [ 'src/**' ]
  schedule:
    - cron: '0 4 * * *'
  workflow_dispatch:

permissions:
  contents: write

jobs:
  compile:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout source repository
        uses: actions/checkout@v4

      - name: Install mihomo & sing-box compilers
        run: |
          mkdir -p tools dist
          # 生产环境建议锁定具体稳定发行版本 Tag 并核验 SHA256
          curl -sL https://github.com/MetaCubeX/mihomo/releases/download/v1.19.1/mihomo-linux-amd64-v1.19.1.gz | gunzip > tools/mihomo
          chmod +x tools/mihomo
          # 同理按实际版本拉取 sing-box 二进制后即可调用 compile：
          # tools/mihomo convert-ruleset domain text src/my-ai-domains.txt dist/my-ai.mrs
          # tools/sing-box rule-set compile src/my-ai-rules.json -o dist/my-ai.srs

      - name: Commit compiled binaries
        run: |
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git add dist/
          git diff --staged --quiet || (git commit -m "chore: update compiled rulesets" && git push)`,
        },
      },
      {
        heading: '源码目录规范撰写（避免编译失败）与常见误区',
        paragraphs: [
          '为了让自动构建流水线每次零失败产出有效数据，输入源文件语法有严格边界。',
        ],
        bullets: [
          'Mihomo `.mrs` 输入 `domain` 文本格式规范：每行仅写一个合法域名或以 `+.` 开头的通配后缀（例如 `+.openai.com` 匹配其本身和全部子域），禁止夹带带引号注释、空白逗号后缀如 `,DIRECT` 或正则表达式！',
          'sing-box `.srs` 输入要求严格合规的 JSON schema（须包含 `"version": 2` 或对应最新版本与 `"rules": [...]` 对象数组），提交前在本地用 `jq .` 过一遍保证 JSON 无多余尾部逗号就不会卡死自动脚本。',
        ],
      },
    ],
    references: [
      { title: 'GitHub Docs: Automating Workflows with GitHub Actions', url: 'https://docs.github.com/en/actions' },
      { title: 'sing-box Rule-Set Compilation & Source Format Docs', url: 'https://sing-box.sagernet.org/configuration/rule-set/source-format/' },
    ],
    internalLinks: [
      { label: 'sing-box .srs 规则源码规范与手动编译实例', href: '/articles/sing-box-srs-rule-set-json-compiler/' },
      { label: 'Mihomo memconservative 加载器与 .mrs 性能深度对比', href: '/articles/mihomo-geodata-loader-memconservative/' },
      { label: 'iOS Stash 与桌面端的远程同步托管避坑', href: '/articles/ios-stash-geoip-remote-sync/' },
    ],
    faqs: [
      { q: '为什么我在 `mihomo convert-ruleset domain text` 输入源里写了一条 `DOMAIN-SUFFIX,anthropic.com` 却直接报错编译失败？', a: '因为纯文本（`text`）的 `domain` 行为列表里不需要、也不允许写重复的 `DOMAIN-SUFFIX,` 前缀指令头！在 `behavior: domain` 下只需要干干净净地写成 `+.anthropic.com`（代表 `anthropic.com` 及任意多级子域名），完整匹配的写裸域名 `anthropic.com` 即可。' },
      { q: '我拉取 GitHub 上生成的 `.mrs`/`.srs` 文件链接时，国内软路由直连 `raw.githubusercontent.com` 老是超时怎么更新？', a: '有两种稳妥解法：一是只在代理核心连着节点畅通时顺带定时刷新（现代客户端默认就能配置通过代理拉取远程规则文件），二是开启你的 GitHub Pages 或可信官方镜像分发你的公开纯规则文件，绝不借用未知不可信的私人转换站！' },
    ],
  },
  {
    id: 'ART-105',
    slug: 'mihomo-geoip-asn-database-routing',
    title: '在 Mihomo 中按 ASN 自治系统号（`IP-ASN`）分流：精准识别 CN2 / 9929 与 Cloudflare',
    summary: '很多用户用传统 `GEOIP,US` 规则抓不准跨地域广播 IP 或全球 Anycast 服务器归属，讲解如何启用核心的 `IP-ASN` 规则直接按物理运营商 BGP 自治系统号实现极致精确的线路分流。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-36',
    primaryKeyword: 'Mihomo IP-ASN 规则写法',
    relatedBrandIds: ['langwang', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '传统国家代码 GeoIP 的局限与 BGP 自治系统号 ASN 的确定性',
        paragraphs: [
          '传统的 GeoIP 分流数据库（如 MaxMind GeoLite2 Country）只记录一个抽象属性：「当前 IP 在某个统计快照里登记在哪一个国家或地区」。然而随着现代互联网走向全面云化、CDN 任播化（Anycast）以及大量机房跨区迁移广播 IP，单凭“中国 `CN` / 美国 `US`”极其容易误判——典型例子包括香港服务器用着从美国 ARIN 借来的广播段被识别成美国 IP、Cloudflare 在香港或新加坡节点吐着相同的通用 `104.x.x.x` 段被统统算作美国本土访问，或者国内外企使用电信海外 CN2 (`AS4809`) 节点结果混在普通线路里。',
          '如上方 **`DIAG-36` 双维决策模型图** 所示，每一块在公网合法流转的 IP 网段在路由协议（BGP）眼里都严格隶属于一个全球唯一的编号实体——**自治系统号 ASN（Autonomous System Number）**。例如电信骨干 `AS4134`、电信 CN2 优质精品网 `AS4809`、联通 9929 `AS9929`、移动国际 `AS58453`、Cloudflare `AS13335`、AWS `AS16509`、Google `AS15169` 与 Telegram 官方段 `AS62041`。Mihomo 内置的 `IP-ASN` 规则允许你直接跳过地理库的同步误差，像运营商核心路由器一样按真实 ASN 归属做微秒分流！',
        ],
        bullets: [
          '超高稳健性应用：把全球所有 **Telegram DC 段 (`AS62041`, `AS62014`, `AS59930`, `AS44907`)** 凭 4 条 ASN 规则全部一键送入专用极速机场节点，再也不用怕官方新换数据中心 IP 后漏网断圈！',
          '精准识别云厂商和运营商特级线路：将本地直连已具备优质访问的云服务特定 ASN（如 `AS4809` 精品专线落地或国内阿里云 `AS37963`/腾讯云 `AS45090`）与纯海外服务器在规则链早期果断区分开。',
        ],
      },
      {
        heading: '配置 Mihomo 加载 `GeoLite2-ASN.mmdb` 与编写 `IP-ASN` 规则示例',
        paragraphs: [
          '要使 `IP-ASN` 规则生效，前提是你的运行配置开启了 `geodata-mode` 并配妥了权威有效的 ASN 数据库下载来源 (`geox-url.asn`)。以下配置可直接并入常见 Mihomo YAML。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 配置 GeoLite2-ASN 数据库及精确 IP-ASN 分流实战（YAML）',
          code: `geodata-mode: true
geox-url:
  asn: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/GeoLite2-ASN.mmdb"

rules:
  # 1. 按 ASN 将 Telegram 全部数据中心精准绑定固定稳妥低延迟线（可加 no-resolve 跳过已确定IP的重复反解析）
  - IP-ASN,62041,Telegram-Group,no-resolve
  - IP-ASN,62014,Telegram-Group,no-resolve
  - IP-ASN,59930,Telegram-Group,no-resolve
  - IP-ASN,44907,Telegram-Group,no-resolve

  # 2. 按 ASN 将所有国内主要云/骨干网 IP 在域规则漏网时进一步防环防绕道保底直连
  - IP-ASN,4134,DIRECT
  - IP-ASN,4837,DIRECT
  - IP-ASN,9808,DIRECT
  - MATCH,Main-Proxy`,
        },
      },
      {
        heading: '使用 `IP-ASN` 时有关 DNS 解析死锁和参数 `no-resolve` 的避坑提醒',
        paragraphs: [
          '同所有基于目标 IP 匹配的规则一样，`IP-ASN` 运行在一个重要机制边界之上。',
        ],
        bullets: [
          '何时不能用 `no-resolve`：如果流量来自浏览器访问域名（如 `api.openai.com`）并且此前域名在 `rules` 顶部已经被 Fake-IP 替换成 `198.18.0.x`，那么这条请求此时根本没有真实远端公网 IP，写 `IP-ASN` 且加 `no-resolve` 时对域名流完全跳过；只有当你关闭 Fake-IP、或者目标应用本来就用裸公网 IP 直接连（如 Telegram 客户端直连 DC IP、游戏直连 IP），`IP-ASN` 才能直接瞬时命中！',
          '检查数据库文件是否存在：如果没在日志或目录里成功拉取到 `ASN.mmdb`（部分精简软路由空间太小没下下来），启动配置写着 `IP-ASN` 会报找不到 ASN 数据库甚至核心拒启，配置前请先核实本地存储空间约 7–10MB 的 `GeoLite2-ASN.mmdb` 容纳余量。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo IP-ASN Rule Syntax & Geox-URL Configuration', url: 'https://wiki.metacubex.one/config/rules/' },
      { title: 'bgp.tools Global ASN & Routing Information Registry', url: 'https://bgp.tools/' },
    ],
    internalLinks: [
      { label: '结合 bgp.tools 验证节点真实 ASN 与上游线路指南', href: '/articles/bgp-tools-looking-glass-verify-asn/' },
      { label: '原生 IP RIR WHOIS 与 GeoIP 库地区不一致深度原因', href: '/articles/native-ip-who-is-rir-vs-geoip-db/' },
      { label: '为什么部分 Telegram 一直接收 Connecting 及固定 DC 分流解决', href: '/articles/telegram-connecting-mtproto-dc-loop/' },
    ],
    faqs: [
      { q: '为什么我在 `IP-ASN` 后面写了 `4134`（中国电信）作为 `DIRECT`，但打开某些国内电信托管域名依然要先卡一下发了 DNS 查询？', a: '因为只要不带 `no-resolve`，当一条域名请求走到了你这条 `IP-ASN` 规则时，Mihomo 会立刻被迫暂停下来向系统上游发一次 DNS A 记录查询以获取它的真 IP，然后拿真 IP 去查 ASN 数据库！因此务必把确定依靠域名就能直接命中放行的规则（如 `RULE-SET,cn-domain,DIRECT`）尽量摆在所有 `IP-ASN`/`GEOIP` 规则**最前方**，让 95% 的国内域名不用查 IP 就直接通过，而仅用 `IP-ASN` 给纯裸 IP 应用（例如 Telegram）或者域名兜底防漏使用。' },
      { q: 'Cloudflare 的 `AS13335` 如果直接设为直连 `DIRECT` 靠谱吗？', a: '极度不靠谱！Cloudflare 是全球最大 CDN 之一，无数纯正被墙屏蔽或者境外严密限制的海外核心站点、乃至部分 AI 接口全都在使用 Cloudflare `AS13335` 代理 IP！千万别盲目按 `AS13335` 直连，否则大半个海外网直接打不开；按 ASN 直连仅建议针对明显属于中国大陆本地主体的运营商与本地云厂 ASN（如 4134、4837、9808、37963 等）或在测试特定云环境时精准启用。' },
    ],
  },
  {
    id: 'ART-106',
    slug: 'mihomo-health-check-url-and-lazy',
    title: '策略组测速 URL 怎么填最科学？`cp.cloudflare.com` vs `gstatic` 对延迟与流量的影响',
    summary: '别盲目把节点自动测试地址留空或瞎填大型网站首页！深挖 `url-test` / `fallback` 探针地址对延迟真实度、HTTP 状态码容错、手机耗电与不限时流量包偷跑的真实影响，给出高精准省流测速模板。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-15',
    primaryKeyword: 'Clash 测速 URL 推荐',
    relatedBrandIds: ['yinxingren', 'feiv', 'huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '测速 URL 选得不对，延迟图绿油油却照样上不了网',
        paragraphs: [
          '在 Clash / Mihomo 与 sing-box 的 `url-test`（自动测速择优）和 `fallback`（故障回退）策略组中，决定哪个节点被标绿保留、哪个节点被踢下线的唯一哨兵就是那一串不起眼的 `url:` 探测网址。许多随便改写的网络配置里面至今填着 `http://www.google.com` 或某大型视频官网首页，这是非常低效甚至错误的工程实践。',
          '填大型普通网页的三大弊端：第一，每次自动测速如果服务器没返回轻量的空包 `HTTP 204 No Content`，而是吐出几十上百 KB 的首页 HTML 与跳转脚本，几十个节点每五分钟轮测一遍一年也能耗掉好几 GB 冤枉套餐额；第二，如果所用探测站启用了复杂前端风控或者 301/302 重定向链，测出来的 RTT 包含了跳转时间而非纯净节点往返耗时；第三，部分国内宽带或特殊机房会劫持或屏蔽旧版 `connectivitycheck.gstatic.com` 的明文 HTTP 请求，造成明明线路通畅却误报全红 Timeout！',
        ],
        bullets: [
          '最优行业工业标准（首选轻量 `generate_204` 空返回端点）：使用 **`https://cp.cloudflare.com/generate_204`**（全球全节点泛播且无国内常规业务干扰）或 **`https://www.gstatic.com/generate_204`**。它们专门为了网络连通探测设计，收到请求只回复极其纯净的几百字节空状态头 `HTTP 204`，几乎零流量损耗且响应稳定一致。',
          '验证真实可用性（高配建议）：当测试某个专门用来跑 AI 平台或严格解锁的节点策略组时，也可考虑搭配特定接口（或者手动触发校验 `expected-status: 204`）确认代理隧道确实打到了外网真实目标，防止节点自身本地回环假死返回假绿字！',
        ],
      },
      {
        heading: '兼顾高精度探测、防误切与极省电省流的参数黄金组合（YAML）',
        paragraphs: [
          '真正让专业配置文件与垃圾模板拉开体验差距的，除了 `url` 本身，还有紧随其后的 `interval`、`tolerance`、`lazy` 以及 Mihomo 扩展 `expected-status` 五剑客。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '高精准、防抖动且绝对省流防偷跑的 Mihomo url-test 策略组（YAML）',
          code: `proxy-groups:
  - name: "Auto-Smart-HK"
    type: url-test
    url: https://cp.cloudflare.com/generate_204
    # 关键 1：仅允许明确返回 HTTP 204 状态码算通过，绝不让报错拦截页面(502/403 HTML)混水摸鱼算绿灯！
    expected-status: 204
    # 关键 2：间隔拉长至 600 秒(10分钟)，不频繁打扰运营商和耗尽电池
    interval: 600
    # 关键 3：宽容度设 60ms！防止日本1节点 52ms 与 2节点 55ms 相差区区3ms 就来回疯狂重连踢断在线游戏和SSH！
    tolerance: 60
    # 关键 4：没有流量经过该组时彻底休眠暂停测速，保命不偷跑任何备用/不限时流量包！
    lazy: true
    proxies:
      - "HK-01"
      - "HK-02"`,
        },
      },
      {
        heading: '各参数数值错配导致的常见诡异症状定位',
        paragraphs: [
          '调校自动选线策略组参数时遇到以下情况，只需改改上面那四行数值立马顺畅。',
        ],
        bullets: [
          '症状：电脑打 SSH 或挂 Claude 长对话总是十来分钟就莫名突然断一下——因为 `tolerance` 未设置（默认 0 或过小），一点点网络毛刺波动（如 A 节点 41ms、B 节点 39ms）引发 `url-test` 把活跃出站切换掉、甚至触发打断旧会话！将 `tolerance` 设为 `50–100` ms 或在 AI 专线组直接选用固定不变的 `select` 手选组即可彻底消除！',
          '症状：买的不限时流量包明明一个月都没选过它怎么流量少了——因为你在 `proxy-providers` 节点池里开启了 `health-check` 却忘记写 `lazy: true` 甚至把 `interval` 设为了 60 秒！务必对备线和不限时包开启 `lazy: true` 甚至直接关闭自动定时巡检。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo URL-Test & Fallback Parameters (expected-status, lazy, tolerance)', url: 'https://wiki.metacubex.one/config/proxy-groups/url-test/' },
      { title: 'RFC 9110 Status Code 204 No Content', url: 'https://www.rfc-editor.org/rfc/rfc9110#name-204-no-content' },
    ],
    internalLinks: [
      { label: '如何搭配不限时备用包设置安全的 fallback（零偷流）', href: '/articles/dual-airport-heterogeneous-failover-budget/' },
      { label: 'sing-box urltest 的 interrupt_exist_connections 防断长连接开关', href: '/articles/sing-box-urltest-interrupt-exist-connections/' },
      { label: '为什么节点测速全绿字低延迟浏览器还是打不开网页', href: '/articles/green-ping-but-cannot-open-webpage/' },
    ],
    faqs: [
      { q: '为什么我在桌面客户端面板手动点击「测速」，有些美国节点用 `cp.cloudflare.com` 显示 170ms，而换成 `www.apple.com` 显示 400ms，哪个才准？', a: '`cp.cloudflare.com` 部署在全球几十个地区离落地机极近的 Anycast 边缘节点（所以测出的绝大多数是“你本地 -> 机场国内入口 -> 机场香港/美国落地机”的纯隧道真实物理握手+往返延时）；而像大商业网站首页包含大量主服务器跨越转发和前端响应计算，会掺入应用服务器自身耗时。衡量一条线路通往落地口的净时延，`cp.cloudflare.com/generate_204` 是非常科学干净的基准参照。' },
      { q: '为什么有人把测试地址改成 `http://cp.cloudflare.com/generate_204` 不加 `s`，它和 `https://` 测出来的延时差距为什么有一倍？', a: '因为纯明文 HTTP (`http://`) 测速只需要 1 次 TCP 握手+1 次请求即得出延迟（反映底层链路 RTT）；而 `https://` 真实探测包含了至少 1–2 次 TLS 握手往返以及远端服务器 SSL 建连验证！日常看网页和跑 AI 全靠 HTTPS 走 TLS 1.3，**用 `https://` 测出来包含完整加密握手时延才真正贴近真实访问第一帧体感**。' },
    ],
  },
  {
    id: 'ART-107',
    slug: 'mihomo-sniffer-skip-domain-apple-push',
    title: '为什么开启 `sniffer` 后苹果推送 (APNs) 或微信通知延迟？`skip-domain` 必加白名单',
    summary: '虽然开启流量域名嗅探（Sniffer）能拯救纯 IP 发包与 Fake-IP 遗留问题，但盲目对全端口开启强嗅探会直接卡断长链接心跳甚至让苹果推送 `push.apple.com` 及微信语音消息转圈延迟！本篇提供精准可靠的 `skip-domain` 防卡顿列表。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-15',
    primaryKeyword: 'Mihomo sniffer skip-domain',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '深度嗅探如何好心办坏事：首包拦截等待与非标准长连接特征冲突',
        paragraphs: [
          'Mihomo 的 `sniffer` 模块能够拆解经过代理网关的原始网络流首包，从 HTTP Header Host 字段、TLS ClientHello 明文 `SNI` 或 QUIC Initial 载荷中提取原本因上游 DNS 缓存而丢失的目标域名，进而精准纠正路由判定，是拯救现代网络架构下域名分流漏网的大杀器。',
          '可是凡事有利必有弊——为了完成这一动作，代理内核在刚收到某些特定新 TCP 连接的 `SYN` 握手完成之后，必须**先截留并缓冲等待客户端发出第一份带有域名标志的数据载荷（ClientHello 或 HTTP 请求）**！如果某应用使用的并不是规范常规的标准单向 TLS（比如苹果消息推送服务 APNs 在 `5223` 端口维持双向加密与心跳保活、微信/QQ 的专有二进制长连接协议、或者某些先由服务端主动向客户端开口说话的协议如 SMTP/IMAP/SSH），嗅探器苦苦等待客户端先吐出可识别 TLS/HTTP 特征包直到超时几百毫秒甚至几秒钟才被迫放弃放行——直接表现就是手机解锁后微信通知滞后、Mac 备忘录与 iMessage 推送半天不弹、甚至个别邮箱或游戏登录瞬间超时卡断！',
        ],
        bullets: [
          '根本规避机理 1：精准约束嗅探作用域——**只允许嗅探标准 web/加密常用端口 `ports: [80, 443, 8080-8880]`**，绝对不要对全端口或非 443 专用服务端口（特别是 5223、22、25、993 等长心跳与服务器先发言端口）打开盲嗅！',
          '根本规避机理 2：明确补齐 `skip-domain` 与 `skip-src-address` 豁免名单，将对时延和长连接极端敏感的推送域与内网控制协议绕过 Sniffer 复写逻辑。',
        ],
      },
      {
        heading: '兼顾极高精准分流率与零通知延迟的 Mihomo Sniffer 生产配置',
        paragraphs: [
          '按照以下官方最新规范写好 `sniffer` 区块，既能保住对 `Fake-IP` 漏流或硬写死 IP 浏览器的完美域名还原修正，又彻底保证微信、苹果 APNs、Google FCM 及桌面开发工具秒接通知不发抖。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo sniffer 生产级零卡顿防延迟配置（仅嗅探标准 Web/QUIC 端口 + 推送豁免，YAML）',
          code: `sniffer:
  enable: true
  # 关闭强制绕过非标准域的强拆，保留对 IP 请求的还原即可
  force-dns-mapping: true
  parse-pure-ip: true
  override-destination: true
  sniff:
    HTTP:
      ports: [80, 8080-8880]
      override-destination: true
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443, 8443]
  skip-domain:
    # 苹果全系推送与内网本地发现核心豁免（必加！）
    - "+.push.apple.com"
    - "courier.push.apple.com"
    - "Mijia Cloud"
    - "+.mi.com"
    - "+.local"
    # 常见对心跳和原生连接敏感的通讯软件域名段按需列入
    - "dlg.io.mi.com"`,
        },
      },
      {
        heading: '为什么部分老教程建议写 `TLS: ports: [443, 8443]` 而不是全开 `[1-65535]`',
        paragraphs: [
          '这正是排查“开了代理核心反而导致冷门邮件/金融/SSH工具卡死”的分水岭。',
        ],
        bullets: [
          '拒绝“全端口嗅探”偷懒写法：如果你在网络帖抄过把 `ports: [443, 5223, 8000-9000]` 甚至任意端口丢给 `TLS` 嗅探器的规则，请即刻删去 `5223` 等非 HTTP/TLS 标准端口；因为苹果 `5223` 端口上的二进制通道与微信语音通道一旦被强拆包等响应，极易产生连接僵死！',
          '遇到某海外冷门企业内网加密应用同样被卡住时：最快速检验方式是先临时将 `sniffer.enable` 设为 `false` 验证是否立刻恢复秒开；若恢复，只需在面板连接日志里查到该应用走的域名加到上面 `skip-domain` 中即可完美解决。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo Sniffer Architecture & Skip-Domain Config', url: 'https://wiki.metacubex.one/config/sniff/' },
      { title: 'Apple Support: TCP/UDP Ports Used by Apple Push Notification Service (5223/443)', url: 'https://support.apple.com/en-us/102266' },
    ],
    internalLinks: [
      { label: 'Apple TV / HomeKit 与 iOS 推送 mDNS 防失效规则', href: '/articles/apple-tv-homepod-thread-mdns-bypass/' },
      { label: 'Chrome 开启 ECH 后为何会导致 Sniffer 失效及应对', href: '/articles/chrome-ech-encrypted-client-hello-proxy/' },
      { label: 'Mihomo 数据包完整处理生命周期原理解密', href: '/articles/mihomo-packet-lifecycle-diagram-deep/' },
    ],
    faqs: [
      { q: '我已经全程在路由器和电脑上开启了 `Fake-IP`，那还需要开 `sniffer` 吗，干脆关了不就不怕推送延迟了吗？', a: '如果你百分百只用现代浏览器常规浏览且没人手填裸 IP 访问海外站，关闭 `sniffer` 确实极其省心零开销；但现如今仍有如 Chrome/Windows 异步加密 DNS 意外绕过劫持、某软件自己写死向公共 DNS 拿真 IP、或游戏客户端直连等复杂情形，保留仅限 `80/443/8443` 标准端口且配好 `skip-domain` 的精简 `sniffer`，相当于上了一道极轻巧的无死角防漏流保险！' },
      { q: '开启 `override-destination: true` 有什么作用和风险？', a: '作用极其重要：比如局域网内某设备不知何故走外网硬 DNS 拿到一个被墙或被错解析污染的旧目标 IP 去发起 HTTPS 443 连接，如果没有开启 `override-destination: true`，就算嗅探到了真实域名，发出去时仍连着那个错误的真 IP 去撞墙！打开 `override-destination: true` 后，代理核心直接丢弃原污染目标 IP，把提取出的真实完整域名直接发给机场远程安全解析出最近最优 IP 建连！唯一的极罕见例外就是某些对本地自定义测试 IP 的直连抓包服务（需要加进 `skip-domain`）。' },
    ],
  },
  {
    id: 'ART-108',
    slug: 'mihomo-tproxy-vs-redirect-vs-tun-linux',
    title: 'Mihomo 在 Linux 下的三种入站：`redir-port`、`tproxy-port` 与 `tun` 性能与 UDP 支持对照',
    summary: '从 Linux 内核 Netfilter 套接字转发原理讲清楚为什么做 Linux/OpenWrt 透明网关时老教程常用 `redir-port`，而现代性能与 UDP 全兼容部署却集中在 `tproxy-port` 与 `tun` 之间二选一。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-08',
    primaryKeyword: 'Mihomo tproxy tun 区别',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'feiv'],
    sections: [
      {
        heading: '底层截获路径的根本差异：NAT 目标地址重写 vs 透明套接字 vs 虚拟三层网卡',
        paragraphs: [
          '在 Linux（包括桌面发行版、Ubuntu Server 与 OpenWrt 软路由）下搭建透明网关接管全局及内网设备流时，Mihomo 核心文档列出三个看起来相似的入站监听器字段：`redir-port`、`tproxy-port` 与 `tun`。理解它们各自截获并转发 IP 报文的方式，能帮你瞬间分辨为什么游戏联机没声、为什么 IPv6 连不通或为什么 CPU 飙高。',
          '**1. `redir-port`（仅 TCP 重定向）**：依靠防火墙 `REDIRECT / DNAT` 规则把本来去向公网的 TCP 包目的地址直接强行改写成 `127.0.0.1:7892`。它实现最简单，但有着无法弥补的硬伤——**完全不支持转发 UDP 流量**（连 QUIC HTTP/3、DoQ 与语音通话统统走不通！）。**2. `tproxy-port`（Linux 原生透明代理）**：利用 `IP_TRANSPARENT` 套接字选项与防火墙策略路由 `fwmark` 打标，数据包不经过耗费性能的 DNAT 地址改写就能直接进出用户态程序，**完整原生高效率兼顾 TCP 与 UDP**！**3. `tun`（三层虚拟 TUN 网卡）**：内核直接在系统虚拟出一张虚拟以太设备（如 `Meta`），依靠普通静态路由表（`auto-route: true`）把目标 IP 流量像普通网卡一样导进去，用用户态协议栈（gVisor / System / Mixed）解包后处理，同样支持全协议（TCP + UDP + ICMP 响应）且**免去了编写任何复杂 `nftables/iptables` 脚本的心智负担**！',
        ],
        bullets: [
          '老旧 `redir-port` 退场信号：现在唯一还用到它的地方，往往只有极其缺少内核模块 `kmod-nft-tproxy` 且空间受限到塞不进 `kmod-tun` 的超古老路由残余，或配合仅转发 TCP、将 UDP 单独剥离交由 TPROXY 混跑的双通道折中脚本。',
          '`tproxy-port` vs `tun` 终极对比：`TPROXY` 免去了虚拟网卡额外一次内核态-用户态包拷贝封装与 TCP/IP 协议栈重解析开销，在大带宽高并发 OpenWrt 硬实战中极限吞吐往往微高且极低抖动；而 `TUN`（配合 `stack: mixed` 或 `system`）开箱零防火墙脚本配置、在各种奇怪容器（如 PVE LXC / WSL2 / 桌面端）里兼容性与防环能力最为省心！',
        ],
      },
      {
        heading: 'Linux 网关在生产环境推荐配置的 `tun` 与 `tproxy` 字段对比示范（YAML）',
        paragraphs: [
          '千万记住：**在同一套运行实例上不要盲目把两个模式的全局接管路由开关同时全部打开互相重叠抢流**！选准其中一种彻底调透。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Linux 上零防火墙脚手架的现代 TUN 模式 vs 高效网关 TPROXY 口设置对照（YAML）',
          code: `# 方案 A：Linux 桌面 / 轻量 LXC 容器最省心的全兼容 TUN 配置
tun:
  enable: true
  stack: mixed          # mixed 兼顾 System 栈的极高 TCP 性能与 gVisor 栈的高兼容性 UDP
  auto-route: true
  auto-detect-interface: true
  dns-hijack:
    - "any:53"

# ---
# 方案 B：配合 OpenWrt (Nikki / HomeProxy) 或自建 nftables 策略路由的高性能 TPROXY 入站
# tproxy-port: 7894     # 在防火墙将带 mark 的包 TPROXY 至本机 7894，同时确保关闭多余的 tun.enable: false`,
        },
      },
      {
        heading: '切换排查：为何有时候从 `tun` 切去 `tproxy` 反而彻底上不去网',
        paragraphs: [
          '使用纯 `tproxy-port` 时比启用 `auto-route: true` 的 `tun` 更讲究操作系统配合条件。',
        ],
        bullets: [
          'TPROXY 必需三件套缺一不可：系统内核加载 `nf_tproxy_core`（OpenWrt 安装 `kmod-nft-tproxy`）、正确的 `ip rule add fwmark 1 lookup 100` 与 `ip route add local 0.0.0.0/0 dev lo table 100` 回环本地表，以及防火墙必须绕开 Mihomo 本身发出包上的 `routing-mark`（如 `255`）避免本地回环爆炸！',
          'TUN 下的 `stack` 选择诀窍：如果你在 Linux 用 Docker 桥接容器共享宿主机 TUN 时发现 TCP 连得上却收不到响应，尝试从纯 `system` 切换为 **`mixed`** 或 **`gvisor`** 往往能立刻打通内网跨桥边界！',
        ],
      },
    ],
    references: [
      { title: 'Linux Kernel Docs: Transparent Proxy Support (TPROXY)', url: 'https://docs.kernel.org/networking/tproxy.html' },
      { title: 'Mihomo Inbound Listeners (TUN / TPROXY / Redir)', url: 'https://wiki.metacubex.one/config/inbound/' },
    ],
    internalLinks: [
      { label: '图解百科：五大模式在 OSI 七层模型里的工作位置', href: '/articles/wiki-http-socks5-tproxy-tun-layers/' },
      { label: 'PVE LXC 部署轻量 sing-box 网关（TUN vs TPROXY 实践）', href: '/articles/pve-lxc-sing-box-lightweight-gateway/' },
      { label: 'OpenWrt 22.03/24.10 原生 nftables 链排障命令集', href: '/articles/openwrt-homeproxy-nftables-outbound-set/' },
    ],
    faqs: [
      { q: '为什么常有人说“在 Linux 桌面个人电脑用 `TUN`，而在家庭软路由用 `TPROXY` 更好”？', a: '非常符合真实工程现状！在经常频繁切换 Wi-Fi、睡眠唤醒、接公司 VPN 的桌面个人机，Mihomo 的 `tun` (`auto-route: true`) 随服务启动即刻插入路由、关闭瞬间干净撤回全部路由，根本不用每次操心怎么往桌面发行版写复杂的持久防环 `nftables` 表；而在 24 小时不关机的专职路由器上，配合稳定固件插件生成的固定 `nftables + TPROXY` 链几乎完全省去了创建虚拟设备带来的内存拷贝和微弱包封装开销，千兆长时间转发稳若磐石！' },
      { q: '使用 `tproxy-port` 时如果不小心忘了在配置设置 `routing-mark`，会有什么现象？', a: '灾难性的本地死循环风暴！由于透明代理在拦截本地发出（`OUTPUT` 链）流量时没有区分“普通软件发的包”和“Mihomo 自己向外连机场节点发出的加密包”，如果没有给 Mihomo 自身出站套上专属 `routing-mark` 并在防火墙最顶部凭该标记放过直行，它自己发出的外连包会被自己再次拦回来无限嵌套，几秒钟内打满 100% CPU 与本地文件句柄直接崩溃！' },
    ],
  },
  {
    id: 'ART-109',
    slug: 'mihomo-listener-multi-inbound-isolation',
    title: '利用 Mihomo `listeners` 开设多端口独立出站：让端口 7891 锁死日本、7892 锁死美国',
    summary: '讲解如何使用 Mihomo 现代化的 `listeners` 多入站数组能力，在同一台主机仅启动一个轻量内核进程，就能同时暴露多组功能完全隔离的 SOCKS5/HTTP 本地端口分别锁死日本、美国或某一家特定机场出口，极致适配浏览器多开与 AI 研发隔离。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'Mihomo listeners 多端口',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '告别单一 `mixed-port: 7890`：多业务并发为何需要硬锁入口端口',
        paragraphs: [
          '默认情况下，绝大多数桌面代理软件仅仅暴露唯一的一个监听口（`mixed-port: 7890` 或 `7897`），全部流量混挤进这扇大门后交由统一庞大的全局规则（`rules:`）按域名拆解分配出口。这种做法在单人日常逛网页极其优雅，然而一碰到**开发者/多账号运营/AI 并行工作流**时就抓襟见肘：',
          '设想你既希望默认 Chrome 与日常工具继续稳稳利用规则引擎走香港低延迟高配（如 #1 环球梯）浏览常规视频文档，同时又需要在另一个 Chrome 浏览器 Profile、VS Code 插件 Claude/Cline、或者一台测试 Playwright 脚本进程中**百分百强制锁定死永远走美国静态落地（哪怕同样去访问 Google/GitHub 甚至查 IP 网站，绝不允许跟随全局规则切去香港！）**——靠传统单一端口加复杂易错域规则写起来非常混乱！而 Mihomo 提供的 `listeners` 数组字段允许你按需开出一排独立监听器，借助 **`proxy: <指定出站/策略组名>`** 参数实现“进某扇门即直通某条固定路线”的绝对物理隔离！',
        ],
        bullets: [
          '极低开销：不再需要为了分开出口而尴尬地启动三个不同代理软件进程、维护三份重复规则表！单一 Mihomo 进程在几十 KB 级增量下即可挂起几十个独立端口。',
          '绕过复杂规则或沿用 `sub-rules`：带了 `proxy` 直连属性的 Listener 甚至可直接将进站流量硬锁送至某固定策略组/特定机场节点（如 `#11 闪跃美国节点`），或者搭配 `sub-rules` 独立跑一套微规则！',
        ],
      },
      {
        heading: '配置 `listeners` 同时开放多组地区锁死端口与独立认证（YAML）',
        paragraphs: [
          '将下面配置追加至 Mihomo 主配置文件（或通过 Verge/Party 的覆写脚本动态写入）后，你本机瞬间就同时拥有了面向常规规则的默认口 `7890`、专供 AI 美区的硬锁口 `7891` 以及只认日本线路口 `7892`。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo listeners 多端口分流隔离硬锁出口实战配置（YAML）',
          code: `mixed-port: 7890

listeners:
  # 端口 7891：无论请求什么网站（含普通海外域和查 IP 站），强制永远走固定美区 AI 节点组！
  - name: ai-us-fixed
    type: mixed
    port: 7891
    listen: 127.0.0.1
    proxy: "US-AI-Lock"

  # 端口 7892：专供需要固定走日本线路的特定游戏客户端、开发爬虫或浏览器工作区 Profile 绑定
  - name: jp-lock
    type: mixed
    port: 7892
    listen: 127.0.0.1
    proxy: "JP-Direct-Lock"

proxy-groups:
  - name: "US-AI-Lock"
    type: select
    proxies:
      - "US-Shanyue-01"
  - name: "JP-Direct-Lock"
    type: select
    proxies:
      - "JP-Huanqiuti-01"`,
        },
      },
      {
        heading: '配套实用姿势：如何绑定 Chrome/CLI 工具以及防范端口暴露风险',
        paragraphs: [
          '端口建好之后，配合最简单的启动参数即可把多环境物理完全剥离开来。',
        ],
        bullets: [
          'Chrome 多窗口彻底隔离账号防关联：新建桌面快捷方式加上 `--user-data-dir="C:\\ChromeProfiles\\WorkUS" --proxy-server="http://127.0.0.1:7891"`，每次点开这个独立窗口即固定只从美国节点出站（完全与主浏览器 7890 香港 Cookie 绝缘）。',
          '监听地址绑定安全纪律：在本机开发和隔离多用时，**绝对保持 `listen: 127.0.0.1`**，禁止随意改写成 `0.0.0.0` 暴露在公司或咖啡馆无线网里给人白蹭额度！若确实需内网另一台测试机挂载，应绑定精确内网 IP 并配上 `users` 账户口令验证。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo Multi-Listeners Configuration Reference', url: 'https://wiki.metacubex.one/config/inbound/listeners/' },
      { title: 'Chromium Command-Line Network Proxy Switches', url: 'https://www.chromium.org/developers/design-documents/network-settings/' },
    ],
    internalLinks: [
      { label: '配合 Chrome/Firefox 多开 Profile 实现彻底多账号 IP 隔离', href: '/articles/browser-multi-profile-proxy-isolation/' },
      { label: '借助 sub-rules 嵌套子规则实现基于端口的模块化逻辑', href: '/articles/mihomo-sub-rules-nested-routing/' },
      { label: 'Antigravity / AI IDE 与终端 CLI 多端口固定出口方案', href: '/articles/antigravity-ide-network-proxy-setup/' },
    ],
    faqs: [
      { q: '配置了 `listeners` 锁定 `proxy: "US-AI-Lock"` 之后，假如在这个端口访问本地内网 IP（如 `192.168.1.1`）或者国内百度，它是不是也硬送去美国了？', a: '是的！只要一个 Listener 直接配置了 `proxy: <策略组名>`，就意味着进入该端口的所有流量会**彻底跳过全局的 `rules:` 分流表**，一律直接打往你指定的出站分组！如果希望某个独立端口（例如 7891）依然保留“访问局域网和国内直连，只有国外流量锁死去美国”的智能判断，就不要写直接硬指 `proxy:`，改写成 `rule: "AI-SubRule"` 并结合 `sub-rules` 嵌套子规则即可实现精细局部规则隔离！' },
      { q: '如果在桌面端使用了全局的 `TUN` 模式，上面开出来的 `7891` 和 `7892` 端口还能给多开浏览器用吗？', a: '完全可以并发共存！当系统开着 TUN 时，只要你在某特定 Chrome 实例、Playwright 脚本或者 CLI 终端中显式配置了代理端口（如 `--proxy-server="http://127.0.0.1:7891"` 或 `HTTPS_PROXY=http://127.0.0.1:7891`），该进程向 `127.0.0.1:7891` 发起的连接走本地环回直接进入 `7891` Listener 锁死出站（本地回环流量不会被外层 TUN 二次拦走），既不妨碍电脑其余软件继续享受 TUN 透明分流，又达成了定点工作区的硬锁切换！' },
    ],
  },
  {
    id: 'ART-110',
    slug: 'mihomo-sub-rules-nested-routing',
    title: 'Mihomo `sub-rules` 嵌套子规则实战：只对特定本地 IP 段或应用生效的高级路由表',
    summary: '讲解传统扁平单一 `rules:` 列表在家庭多终端、多业务混杂时“越写越长、互相误伤”的痛苦，深入演示 Mihomo 进阶特性 `sub-rules` 如何让你用模块化、类似程序 `if / switch` 分支的思想精确编排多层条件路由。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-15',
    primaryKeyword: 'Mihomo sub-rules 教程',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '突破扁平规则表上限：传统 `rules` 一长串写法的痛点',
        paragraphs: [
          '写标准 Clash 配置时，所有设备、所有入站口和所有协议全部共享唯一的一条自上而下的扁平列表 `rules:`。一旦你想表达以下稍显复杂的工程逻辑就会变得极度别扭甚至无从下手：',
          '“我希望全屋其余电脑看 YouTube 走香港节点；唯独客厅 Apple TV（`192.168.1.102`）看 YouTube 走新加坡节点且其余流媒体走台湾，但访问国内网必须照常 `DIRECT`”；又或者“我希望给来自 `7891` 独立监听口的开发工具套用一套单独极简白名单分流，不要去撞主规则表里复杂的去广告规则”。若没有嵌套逻辑，只靠主表上的 `AND` 逻辑一行行硬拼，配置瞬间膨胀成几百行难以维护的意大利面条代码。Mihomo 引入的 **`sub-rules`（命名子规则树）** 则直接引入了类似编程里的子函数调度：在主线先用 `SUB-RULE,(条件表达式),子规则名称` 进行路由跳转分支，彻底模块化隔离各自的分流上下文！',
        ],
        bullets: [
          '主从隔离清晰：比如先按来源网卡（`IN-TYPE`）、进入端口号（`IN-PORT`）、源设备 IP（`SRC-IP-CIDR`）或进程名判定归属分支，命中即直接跃迁进专门的 `sub-rules` 子流程内部独立评估到底。',
          '防串扰与高复用：哪怕你在 `listeners` 上开了多端口，也可以用 `rule: <sub-rule名字>` 让某入站端口在进入内核那一秒直接绑定到对应的私有子规则集合（同时还能保有本地私有直连保障，解决直接写死 `proxy:` 全包送出国的死板）。',
        ],
      },
      {
        heading: '结合多端与独立工作口使用 `sub-rules` 嵌套规则的完整 YAML 实例',
        paragraphs: [
          '下面展示一份完整通过语法验证的生产级模板，同时完美兼顾了“特定内网设备（Apple TV）专属分流规则树”与“多端口（7891）直连豁免+海外固定出口”，结构极其干练清晰。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 使用 sub-rules 对特定监听口与特定内网设备实行独立分支路由（YAML）',
          code: `sub-rules:
  # 分支 A：给专供 AI 开发隔离的 7891 端口配备的独立规则树（内网/国内仍直连，其余全锁去美区）
  ai-workspace-rules:
    - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
    - GEOSITE,cn,DIRECT
    - MATCH,US-AI-Lock

  # 分支 B：专门分配给客厅 Apple TV (.102) 用的精简媒体规则树
  appletv-rules:
    - GEOSITE,cn,DIRECT
    - DOMAIN-SUFFIX,netflix.com,SG-Unlock-Line
    - MATCH,HK-HighSpeed

rules:
  # 1. 根据来源端口直接跳转进分支 A（注意也可直接在 listener 对象里指定 rule: ai-workspace-rules）
  - SUB-RULE,(IN-PORT,7891),ai-workspace-rules
  # 2. 根据客厅电视 IP 直接跳转进分支 B，完全不干扰家人的常规逻辑
  - SUB-RULE,(SRC-IP-CIDR,192.168.1.102/32),appletv-rules
  # 3. 常规全员共享规则（其余设备走这里）
  - GEOSITE,cn,DIRECT
  - MATCH,Default-Main`,
        },
      },
      {
        heading: '编排 `sub-rules` 必须留意的跳出语义与排错细节',
        paragraphs: [
          '使用子规则跳转语法时需掌握一条关键控制流机制，以免发生意料之外的落空穿越。',
        ],
        bullets: [
          '单向跳入与 `MATCH` 封底要求：当连接满足 `SUB-RULE` 条件跳入某一子规则表内部时，应当在该子规则末尾写明一个明确兜底行（如 `- MATCH,Default`）；**注意：如果整个子规则列表从头到底一条都没有命中且没设末尾 `MATCH`，请求才会退回到主 `rules:` 继续往下走后续匹配**！为了不产生迷惑性穿越，建议每个专用子规则明确收尾 `MATCH`。',
          '条件圆括号内写法核对：如 `(IN-PORT,7891)` 或 `(AND,(SRC-IP-CIDR,192.168.1.0/24),(DST-PORT,443))`，内含多条件组合时记得遵守 Mihomo 逻辑规则标准嵌套括号，配置保存前随时跑一遍 `mihomo -t` 检测语法无误！',
        ],
      },
    ],
    references: [
      { title: 'Mihomo Sub-Rules & Logic Rules Official Documentation', url: 'https://wiki.metacubex.one/config/rules/#sub-rule' },
      { title: 'Mihomo Listeners Rule Binding Reference', url: 'https://wiki.metacubex.one/config/inbound/listeners/' },
    ],
    internalLinks: [
      { label: '配合 Mihomo listeners 开多端口做硬隔离实战', href: '/articles/mihomo-listener-multi-inbound-isolation/' },
      { label: 'Apple TV 接入软路由后的 mDNS 与推送保活防丢清单', href: '/articles/apple-tv-homepod-thread-mdns-bypass/' },
      { label: '配置文件静默不按规则走的静态检查 Checklist', href: '/articles/yaml-silent-failure-linter-checklist/' },
    ],
    faqs: [
      { q: '为什么我在 `listeners` 上直接配了 `rule: ai-workspace-rules`，这样写和在主 `rules` 写 `SUB-RULE,(IN-PORT,7891),ai-workspace-rules` 有什么不同？', a: '两者达成完全一样的子规则分流隔离效果！区别在于：在 `listener` 本身属性直接绑 `rule: ai-workspace-rules` 时，数据包一进入那个指定端口直接就进子规则跑了，**连主 `rules:` 顶部的其它条目都不会路过检查**，配置隔离性更彻底、阅读上也更像“端口即独立路由表”。而用 `SUB-RULE` 匹配句则更适合应对动态条件（比如同一网关口进来的不同设备源 IP 或结合时间、协议组合条件）。' },
      { q: 'iOS 的 Stash 或者老版 Clash 内核支持 `sub-rules` 吗？', a: '注意区分：**`sub-rules` 是纯正 Mihomo 核心自较高版本新增的专有高阶特性**！不要把包含 `SUB-RULE` 写法的文件直接原样套用进早已停止维护的老旧 Clash 原版、传统客户端或未全面跟进该特性的老版本移动端界面中，否则会报配置文件语法错误。多端同步时应将含 `sub-rules` 能力保留在桌面端和现代 OpenWrt 软路由端（Nikki / OpenClash Meta）。' },
    ],
  },
  {
    id: 'ART-112',
    slug: 'sing-box-srs-rule-set-json-compiler',
    title: '手写 sing-box 规则源码并用 `sing-box rule-set compile` 编译为高压缩 `.srs` 文件',
    summary: '深入 sing-box 现代化去除了内置臃肿 `geoip.db`/`geosite.db` 后的规则哲学：讲解标准 JSON 规则源码（Source Format v2/v3）怎么手写、怎样用 CLI 编译出体积极小的 `.srs` 二进制档案及在生产环境引用。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/sing-box/',
    diagramId: 'DIAG-16',
    primaryKeyword: 'sing-box rule-set compile',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '为什么 sing-box 从 1.8+ 到 1.12 坚定抛弃传统内建 `geosite.db` 拥抱 `.srs`',
        paragraphs: [
          '如果你还记得早几版 sing-box，曾一度内置了动辄几十兆的整合式 `geosite.db` 与 `geoip.db`。到了现代版本（1.10 及目前主力 1.12），sing-box 作者全面正式废弃了老式大一统 `geoip/geosite` 路由字段，强制转向模块化的 **外部/本地 Rule-Set 二进制格式（`.srs`）**！',
          '原因非常简单工程化：老式数据库无论你配置里用到了几条（哪怕只查 `cn` 与 `openai`），启动时都要加载索引一大坨冗余分类、占据不小内存并拖累路由评估耗时；而 `.srs`（sing-box Rule-Set）是针对单一具体主题预先用算法打包压缩的微型二进制索引——如果你自己只需要“常用 AI 平台集合 + 私有特殊域名”，写一份只有 20 行的纯净 JSON 源文件，经过 `sing-box rule-set compile` 编译成几 KB 的 `.srs`，内存占用几近于零，并且能够无缝跑在仅有 50MB 内存红线的 iOS Karing/sing-box 端与小路由器 HomeProxy 之中！',
        ],
        bullets: [
          '极高表现力：不同与只存简单后缀与 CIDR 的部分简单规则容器，sing-box `.srs` 规则源码原生完整支持 `domain`、`domain_suffix`、`domain_keyword`、`domain_regex`、`ip_cidr`、`port` 等丰富维度条件组合！',
          '跨端共享：一份编译出来的 `.srs` 二进制档案无需重复拆解，既可托管于 GitHub 给手机 Karing 下载，也能直接放本地目录供桌面与 OpenWrt HomeProxy 加载！',
        ],
      },
      {
        heading: '标准 sing-box Rule-Set JSON 源码编写与 CLI 编译测试步骤',
        paragraphs: [
          '准备一份标准规范的源码文件 `custom-ai.json`（注意确保包含受当前 sing-box 支持的合法 `version` 版本字段，如 `2` 或 `3`），随后执行官方内置编译器直接产出压缩包并做语法核对。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'custom-ai.json — sing-box 规则源码标准格式（JSON）',
          code: `{
  "version": 2,
  "rules": [
    {
      "domain": [
        "chatgpt.com",
        "claude.ai"
      ],
      "domain_suffix": [
        "openai.com",
        "anthropic.com",
        "generativelanguage.googleapis.com"
      ],
      "domain_keyword": [
        "oaiusercontent"
      ]
    }
  ]
}`,
        },
      },
      {
        heading: '命令行一键编译、反解核查与常见版本报错应对',
        paragraphs: [
          '使用下面几条原生 `sing-box` 二进制工具指令即可零外部依赖完成打包、验证与调试。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'sing-box CLI 编译 .srs 与逆向反编验证清单（Bash）',
          code: `# 1. 将源 JSON 规则编译生成紧凑二进制 custom-ai.srs
sing-box rule-set compile custom-ai.json -o custom-ai.srs

# 2. 若忘记某未知 .srs 文件里究竟塞了什么，可随时反编译看原 JSON 验证完整性
sing-box rule-set decompile custom-ai.srs -o custom-ai-inspect.json

# 3. 格式校验技巧：直接把本地或远程 srs 挂载入主 config.json 后跑一次全面严格检查！
sing-box check -c config.json`,
        },
      },
    ],
    references: [
      { title: 'sing-box Rule-Set Source Format & Compilation Docs', url: 'https://sing-box.sagernet.org/configuration/rule-set/source-format/' },
      { title: 'sing-box 1.12 Migration Guide (Legacy GeoIP/GeoSite Removal)', url: 'https://sing-box.sagernet.org/migration/' },
    ],
    internalLinks: [
      { label: 'GitHub Actions 每日全自动同时编译托管 .mrs 与 .srs 仓库', href: '/articles/github-actions-compile-mrs-srs-rules/' },
      { label: 'sing-box 1.12 Endpoints 与 Route Action 全新架构深入指南', href: '/articles/sing-box-1-12-endpoints-architecture/' },
      { label: 'sing-box 客户端与内核技术总览枢纽', href: '/protocols/sing-box/' },
    ],
    faqs: [
      { q: '为什么我在跑旧版本 sing-box 1.9 时导入别人编出来的最新 `version: 3` `.srs` 文件会报错无法识别？', a: '这是版本代差带来的常见兼容性边界！sing-box 1.10/1.11+ 陆续引入更高版本号的 Rule-Set 格式特性（如新字段与特定压缩升级）。为确保团队或老路由器里的 sing-box 客户端全部稳定兼容，如果规则内容仅涉及标准域名和 CIDR，手写源码时坚持标明 `"version": 2` 并用对应稳定版本编译是最稳妥广泛的公约数写法。' },
      { q: '既然 `.srs` 这么好，主配置里需要自己全写一份中国大陆 `cn` 列表吗？', a: '完全不用人工收集维护庞大的国内域名表！直接引用 sing-box 官方团队同步维护的自动化分发规则集（如 `geosite-cn.srs` 和 `geoip-cn.srs`）作基本盘，只把你自己专属定制的那几十条特殊业务域放进自编 `custom-ai.srs` 即可极简优雅协同工作。' },
    ],
  },
  {
    id: 'ART-113',
    slug: 'sing-box-dns-rule-action-hijack',
    title: 'sing-box 新版 DNS `rule_action` 与 `predefined` 响应：零漏水本地拦截与自定义 Hosts',
    summary: 'sing-box 1.11 / 1.12 对 DNS 路由彻底重构，淘汰早年僵硬且易引发隐性循环的传统 `outbound` 绑定，全面换用明确的 `action: route` / `reject` / `predefined` 体系。详解如何用全新语法实现零泄露防污染拦截与本地局域自定义域名解析。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/sing-box/',
    diagramId: 'DIAG-17',
    primaryKeyword: 'sing-box dns action predefined',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '理解 sing-box 1.11+ DNS 路由重构：从隐式猜测转向精确显式 `action`',
        paragraphs: [
          '升级到现代 sing-box 1.11 至 1.12+ 版本的工程师在对照老博客教程抄写 `dns.rules` 时常常看到控制台报一大堆废弃警告甚至启动被拒，核心变化集中在两点：一是原先混用的 `geosite`/`geoip` 直接字段全面清退给 `rule_set`；二是更深层且更清晰的 **DNS Rule Action（规则动作体系）** 落地！',
          '在老版本中，无论你要把某域名发去哪个上游解析器、还是要直接拦截屏蔽、或者当成内网固定映射，一律混用 `server: ...` 加上各种拐弯抹角的虚拟 `block` / `rcode` 服务器标签；而现代 sing-box 用极度直观明确的 **`action`** 彻底规范了 DNS 流水线行为：正常交上游查表走 **`route`**、广告与 AAAA 防泄漏屏蔽直接给 **`reject`**（支持配 `method: default` 或 `drop` 或指定 rcode 拒答，彻底连发包查上游都不碰！）、而需要把公司私有内网或 NAS 固定解析成局域内 IP（如同本地 Hosts）时只需写一段 **`predefined`** 即可直接微秒级应答！',
        ],
        bullets: [
          '`action: reject`（极简防泄露零功耗）：用来替代笨重的伪黑洞服务器！特别是针对仅有 IPv4 节点的代理场景，配合条件过滤仅对海外域的 `query_type: AAAA` 触发 `action: reject`，稳稳拦截 IPv6 DNS 查询，连上游 DNS 都不用麻烦！',
          '`action: predefined`（替代复杂外置 Hosts 文件）：内置直接返回精准 `rcode: NOERROR` 及指定 `answer` 资源记录（如内网域名秒解回 `192.168.1.50`），干净集成在同一个 JSON 之中！',
        ],
      },
      {
        heading: 'sing-box 1.12 标准 `dns.rules` 完整示例（含 `route`/`reject`/`predefined`）',
        paragraphs: [
          '下面展示一段完全符合现代 sing-box 1.11–1.12+（使用 `rule_set` + `action` 规范）且直接通过 JSON 语法校验的 DNS 模块示范。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box 现代 DNS Action 流水线完整配置示例（兼容 1.11+/1.12，JSON）',
          code: `{
  "dns": {
    "servers": [
      { "tag": "dns_direct", "type": "https", "server": "223.5.5.5" },
      { "tag": "dns_remote", "type": "https", "server": "1.1.1.1", "detour": "proxy" },
      { "tag": "dns_fakeip", "type": "fakeip", "inet4_range": "198.18.0.0/15" }
    ],
    "rules": [
      {
        "domain": ["nas.home.internal"],
        "action": "predefined",
        "rcode": "NOERROR",
        "answer": ["nas.home.internal. 300 IN A 192.168.1.50"]
      },
      {
        "rule_set": ["geosite-category-ads-all"],
        "action": "reject"
      },
      {
        "rule_set": ["geosite-cn"],
        "action": "route",
        "server": "dns_direct"
      },
      {
        "query_type": ["A"],
        "action": "route",
        "server": "dns_fakeip"
      }
    ],
    "final": "dns_remote"
  }
}`,
        },
      },
      {
        heading: '迁移与运行排查要点（特别提醒：注意版本间的细微字段差别）',
        paragraphs: [
          '如果你是从 1.10 直接跳上最新 1.12 版本（含 `servers` 自身也在 1.12 迎来了现代化类型对象配置），遇到报错不要慌，看紧下面两条。',
        ],
        bullets: [
          '版本兼容性注意：在 `1.12.0+` 版本中，DNS `servers` 也迎来向带有 `"type": "https"` 等独立结构式转变（旧版写法 `"address": "https://..."` 将陆续提示废弃迁移）；如目前仍在 1.11 运行，`servers` 对象写 `"address"` 即可而 `rules` 的 `action` 逻辑同样完全受用。',
          '核对 `predefined` 资源记录格式：写 `answer` 数组里的记录须遵循规范 DNS Zone 字符串写法（如 `"example.com. 300 IN A 127.0.0.1"`，域名末尾带点与 TTL/IN/A 空格分隔不可缺漏，否则配置加载时 `sing-box check` 会立刻给出严谨报错行）。',
        ],
      },
    ],
    references: [
      { title: 'sing-box Official Documentation: DNS Rule Actions (predefined / route / reject)', url: 'https://sing-box.sagernet.org/configuration/dns/rule_action/' },
      { title: 'sing-box 1.12 DNS Server Type Migration Reference', url: 'https://sing-box.sagernet.org/migration/' },
    ],
    internalLinks: [
      { label: 'sing-box 1.12 Endpoints 与路由动作总览指南', href: '/articles/sing-box-1-12-endpoints-architecture/' },
      { label: '怎样在 DNS 层精准过滤海外域名 AAAA 记录防漏流', href: '/articles/ipv6-aaaa-filter-vs-dual-stack-dns/' },
      { label: 'sing-box 协议引擎深度专题', href: '/protocols/sing-box/' },
    ],
    faqs: [
      { q: '为什么我在上面那份示例里把 `"query_type": ["A"]` 指去 `dns_fakeip`，而不是连同 `AAAA` 一起塞给 Fake-IP？', a: '因为如果你所选购的机场节点并不具备完整海外 IPv6 出口支持（绝大多数跨境机场主打稳健纯 IPv4 专线），或者为了简化控制不想让浏览器发无用 IPv6 查询，在配置中没有写 `inet6_range` 或直接对海外 AAAA 返回 `reject` 时，仅让 `A` 记录获取 `198.18.0.0/15` 假 IP 是非常稳健零故障的选择！只有当你确保整个隧道与本地路由双栈全通时，才需按需加上 `inet6_range` 配合 AAAA。' },
      { q: '旧版配置里写 `"outbound": "block"` 或 `"server": "block"` 跟现在 `"action": "reject"` 有性能区别吗？', a: '有明显结构规范与语义清晰度提升！老版本靠往空服务器丢或者在传统路由侧等建连瞬间才 `block` 往往会导致额外上下文跳转；而直接在 DNS 层执行 `"action": "reject"` 在收到域名查询那一微秒即刻原地拒绝或返空（支持指定返回 `NXDOMAIN` 或 `REFUSED`），客户端应用程序直接死心免去了后续再向 TCP 443 建连撞墙的时间成本。' },
    ],
  },
];
