import type { PillarArticle } from '../pillars-part1';

export const BATCH_04_ARTICLES: PillarArticle[] = [
  {
    id: 'ART-052',
    slug: 'linux-flatpak-snap-sandbox-proxy',
    title: 'Ubuntu Snap 与 Flatpak 沙盒应用不读系统代理环境变量？权限与 D-Bus 传递修复',
    summary: '彻底讲清为何 Fedora/Ubuntu 桌面通过 Flatpak 或 Snap 安装的 Discord、Obsidian、Chrome 与 Telegram 常常无视代理设置，给出 GNOME/KDE D-Bus 门户放行与精确覆写命令。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/linux/',
    diagramId: 'DIAG-08',
    primaryKeyword: 'Flatpak Snap 代理设置',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '沙盒环境变量隔离：为什么你在 `.bashrc` 写代理完全管不到 Flatpak',
        paragraphs: [
          '现代 Linux 桌面越来越依赖 `Flatpak` 与 Ubuntu 原生的 `Snap` 沙盒打包格式分发桌面软件。它们运行在 `bubblewrap` 或 `snap-confine` 构建的隔离命名空间与精简环境变量容器中，不会自动读取你在 `~/.bashrc` 或 `~/.zshrc` 里导出的 `HTTP_PROXY` 壳层配置。',
          '部分遵守 Freedesktop 规范的沙盒软件会尝试通过 `xdg-desktop-portal` 的 `org.freedesktop.portal.ProxyResolver` D-Bus 接口向桌面环境（GNOME Settings / KDE Network Proxy）询问全局代理；但另一半移植不彻底的 Electron 或私有二进制应用既不读 D-Bus 也不读用户壳层环境。此时只有两个彻底方案：开启 Mihomo/sing-box TUN 三层虚拟网卡，或通过 `flatpak override` 与 `snap set` 定向注入。',
        ],
        bullets: [
          'TUN 方案最稳：三层 IP 路由直接在沙盒命名空间出口外侧生效（只要沙盒拥有 `--share=network` 常规权限）。',
          '非 TUN 定向代理方案：针对不同沙盒框架使用各自原生的配置注入工具 `flatpak override` 或桌面 D-Bus 门户。',
        ],
      },
      {
        heading: 'Flatpak 与 Snap 定向代理配置命令集',
        paragraphs: [
          '若需在不开启 TUN 的条件下让某个特定的 Flatpak 软件或全系 Snap 包通过本地代理端口号 `7897` 出网，可直接运行以下指令。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '为 Flatpak 沙盒应用与 Snapd 守护进程注入代理变量（Bash）',
          code: `# 1. 针对指定 Flatpak 应用注入标准代理环境变量（例：Obsidian）
flatpak override --user \\
  --env=HTTP_PROXY=http://127.0.0.1:7897 \\
  --env=HTTPS_PROXY=http://127.0.0.1:7897 \\
  --env=NO_PROXY=localhost,127.0.0.1 \\
  md.obsidian.Obsidian

# 2. 若桌面为 Ubuntu Snap，先设全局 snapd 下载拉取代理（供 snap refresh 加速）
sudo snap set system proxy.http="http://127.0.0.1:7897"
sudo snap set system proxy.https="http://127.0.0.1:7897"

# 3. 核查桌面 GNOME Proxy 门户是否已正确写入系统设置，供 xdg-desktop-portal 读取
gsettings get org.gnome.system.proxy mode`,
        },
      },
      {
        heading: '排查 Flatpak Electron 应用仍不生效的两大隐蔽坑',
        paragraphs: [
          '即使按上述注入完环境变量，少数以 Chromium 包装的 Flatpak App 仍会忽略 env 参数而坚持按桌面 GNOME 系统代理走。',
        ],
        bullets: [
          '检查是否启用 `--socket=session-bus`：无 D-Bus 访问权限时无法触发门户的 `ProxyResolver` 查询；在 Flatseal 工具检查对应软件已勾选 Network 与系统代理感知。',
          '为基于 Electron/Chromium 的 Flatpak 应用在启动参数追加 `--proxy-server="http://127.0.0.1:7897"` 或在代理软件界面同时打开「系统代理」开关。',
        ],
      },
    ],
    references: [
      { title: 'Flatpak Sandbox Permissions Reference (flatpak-override)', url: 'https://docs.flatpak.org/en/latest/sandbox-permissions.html' },
      { title: 'Canonical Snapcraft: System Options Proxy Configuration', url: 'https://snapcraft.io/docs/system-options' },
    ],
    internalLinks: [
      { label: 'Linux NetworkManager 事件脚本自动切换代理', href: '/articles/linux-networkmanager-dispatcher-auto-switch/' },
      { label: 'Linux cgroup v2 + nftables 按进程代理分流', href: '/articles/linux-cgroup-v2-nftables-process-proxy/' },
      { label: 'Linux 系统与客户端工程专栏', href: '/clients/linux/' },
    ],
    faqs: [
      { q: '给 Snap 设置 `snap set system proxy.https` 之后，里面跑的微信、Firefox 会不会自动走代理？', a: '`snap set system proxy.*` 管的是 `snapd` 后台拉取与更新商店包本身的流量！至于运行态的 Snap App（如 Snap Firefox），仍然遵循系统桌面（GNOME/KDE）系统代理或宿主机 TUN 规则，二者作用域不同。' },
      { q: '如果在 Ubuntu 上直接开着 Mihomo 的 TUN 模式，还需要做 `flatpak override` 吗？', a: '除了部分特殊企业防火墙规则限制外，绝大多数带网络访问权（`network` share）的 Flatpak 与 Snap 软件在 TUN 模式下都可以像原生二进制一样自动在内核底层被接管分流，不需要再折腾环境变量。' },
    ],
  },
  {
    id: 'ART-053',
    slug: 'linux-journalctl-mihomo-log-rotate',
    title: 'Linux 长时间运行代理内核防止日志撑爆磁盘：`journald` 容量限制与调试级别',
    summary: '解决在家用 ARM 小盒子（16GB eMMC）或轻量化 VPS/软路由上开启 debug/info 级别跑代理服务数月后，`/var/log/journal` 膨胀占用数 GB 导致磁盘 100% 宕机的运维隐患。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C2',
    hubPath: '/clients/linux/',
    diagramId: 'DIAG-08',
    primaryKeyword: 'journalctl 日志限制 Mihomo',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为什么一条 `log-level: debug` 能在两周内吃光小容量路由器闪存',
        paragraphs: [
          '在初始调试 Linux 代理内核阶段，开发者常习惯把配置文件里的日志等级设为 `debug` 或 `info`。当一台服务作为家庭网关跑在 8GB 或 16GB eMMC 存储的小工控机上，家庭每天数万次 DNS 查询、策略组连接心跳以及广告域拦截都会打印大量标准输出并被 `systemd-journald` 写入持久化日志。',
          '如果在 `/etc/systemd/journald.conf` 维持默认未封顶的配额（部分发行版允许占用物理分区的 10% 甚至最高 4GB），不出一两个月，极小的 `/` 根分区就会完全写满，进而引发 `apt` 更新失败、DNS 缓存报错甚至整个网关只读锁死。',
        ],
        bullets: [
          '常规生产级别设定：正常使用稳定后应立即将核心 `log-level` 调为 `warning` 或 `error`，既保留异常警报，又消除了每条正常 TCP 请求刷屏。',
          '系统级硬配额：通过 `journald.conf.d` 对系统持久化日志设定总量天花板（例如 `SystemMaxUse=80M`）。',
        ],
      },
      {
        heading: '配置 systemd-journald 磁盘限额与立即真空清理命令',
        paragraphs: [
          '通过独立的 drop-in 配置碎片限定整个系统的日志最大体积，并在高并发核心的 YAML 文件中下调默认日志级别。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '为 Linux 代理网关设置 journald 硬上限并清理历史冗余日志（Bash）',
          code: `# 1. 创建 journald 配额目录与限流文件，把最大日志盘占用压在 80MB 以内
sudo mkdir -p /etc/systemd/journald.conf.d
cat <<'EOF' | sudo tee /etc/systemd/journald.conf.d/99-limit.conf
[Journal]
SystemMaxUse=80M
SystemKeepFree=500M
MaxRetentionSec=7day
EOF

# 2. 重启 journald 立即应用并手动削减已有历史积压日志到 50MB
sudo systemctl restart systemd-journald
sudo journalctl --vacuum-size=50M

# 3. 检查当前日志真实磁盘占用
journalctl --disk-usage`,
        },
      },
      {
        heading: '内核自身配置文件与无磁盘写入技巧',
        paragraphs: [
          '对于老旧 SD 卡或 eMMC 容量极其有限的 ARM 开发板，除了限流，还可以把缓存直接落在内存。',
        ],
        bullets: [
          '配置 `log-level: warning` 与 `profile.store-selected: true`（只保存面板节点记忆，切勿频繁刷写高频率测试数据）。',
          '如果完全不依赖重启后翻查数天前的历史记录，可设置 `Storage=volatile` 让 `journald` 直接将日志放在内存 `/run/log/journal`，配合 `RuntimeMaxUse=32M` 实现彻底零闪存写穿保护。',
        ],
      },
    ],
    references: [
      { title: 'journald.conf(5) Systemd Journal Configuration Reference', url: 'https://www.freedesktop.org/software/systemd/man/latest/journald.conf.html' },
      { title: 'Mihomo General Settings (log-level)', url: 'https://wiki.metacubex.one/config/general/' },
    ],
    internalLinks: [
      { label: '防止 OpenWrt 闪存写穿：缓存放入 /tmp 内存盘', href: '/articles/openwrt-ram-overlayfs-flash-protection/' },
      { label: 'Ubuntu systemd-networkd 保护 TUN 不被清空', href: '/articles/linux-systemd-networkd-tun-mtu/' },
      { label: 'Linux 客户端高阶运维专题', href: '/clients/linux/' },
    ],
    faqs: [
      { q: '为什么我把 `log-level` 改成了 `warning`，打开 Metacubexd/Zashboard 面板还是能看到实时的连接域名列表？', a: '因为 Web 面板里的 Connections 列表与实时日志流是通过核心内存 WebSocket API 直接订阅的，跟是否落盘写进系统 `journald` 文件无关！调高 `log-level` 只减少无意义的硬盘文本刷写，完全不影响你调试网页排错。' },
      { q: '把 `journald` 设成 `Storage=volatile` 有什么副作用吗？', a: '唯一缺点是机器意外掉电或强制重启后，重启之前的历史系统日志会随着内存清空而消失，不利于事后查明半夜宕机原因；对于空间充足的台式机或普通硬盘服务器保留 `SystemMaxUse=80M` 持久化是最优折中。' },
    ],
  },
  {
    id: 'ART-054',
    slug: 'android-shizuku-advanced-routing-helper',
    title: 'Android 免 Root 结合 Shizuku 实现精细化网络权限与冻结后台偷跑流量 App 实战',
    summary: '讲解 Android 手机受限于系统单 VPN 独占与难以对杂牌应用彻底分应用的痛点，介绍利用免 Root ADB/无线调试赋能的 Shizuku 配合 AppOps / 冻结工具消除后台漏流并提升电池续航。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/mobile/',
    diagramId: 'DIAG-09',
    primaryKeyword: 'Android Shizuku 代理控流',
    relatedBrandIds: ['jilian', 'huanqiuti'],
    sections: [
      {
        heading: '免 Root 安卓上“分应用代理”依然被后台进程拖累的两大盲区',
        paragraphs: [
          '虽然 Android 上的 Clash Meta for Android (CMFA)、FlClash 与 Karing 都提供便利的「分应用代理白名单/黑名单（Access Control）」，允许把微信、支付宝和国内网银放进直连绕过清单，但在国内高度碎片化的定制 ROM（如 HyperOS / ColorOS / OriginOS）上仍存在两个常见痛点。',
          '第一，部分国产高频推送服务与冗余后台 SDK 在独立系统组件进程运行，即使用户界面切回直连，依然伴随隐性心跳频繁唤起 `VpnService` 造成翻墙耗电异常飙升；第二，某些海外社交媒体和流媒体会在夜间息屏时后台自动预加载 4K 视频片段或同步图片，如果未配合限流，哪怕购买的只是 #7 极连云 60GB 小包也极易在一觉睡醒后白白少掉几个 GB。',
        ],
        bullets: [
          'Shizuku 核心能力：借助 Android 原生系统自带的「无线调试（Wireless Debugging）」，在不解锁 Bootloader、不丧失保修的前提下授予工具安全调用特权系统 API（如 `appops`、停用后台网络权限）的能力。',
          '精准协同思路：由代理客户端管「走直连还是走专线」，由 Shizuku 赋能的工具管「哪些不常用海外 App 锁屏冻结、限制非 Wi-Fi 下预加载」。',
        ],
      },
      {
        heading: '使用无线调试激活 Shizuku 并核查 App 后台网络策略',
        paragraphs: [
          '在 Android 11+ 设备上无需连接电脑 USB 线即可直接从开发者选项激活 Shizuku；如需通过电脑终端检验，亦可使用官方 `adb` 工具验证特定包的后台网络运行权限限制。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 ADB / Shizuku 级权限排查与限制特定 App 后台静默耗流（Bash）',
          code: `# 1. 通过 USB 连接电脑时激活 Shizuku 服务守护进程（一次操作，重启前持续有效）
adb shell sh /storage/emulated/0/Android/data/moe.shizuku.privileged.api/start.sh

# 2. 借助 appops 核对某重度海外软件（例：com.example.heavyapp）的后台运行限制状态
adb shell cmd appops get com.example.heavyapp RUN_ANY_IN_BACKGROUND

# 3. 限制其在非前台使用时后台唤醒耗尽节点流量
adb shell cmd appops set com.example.heavyapp RUN_ANY_IN_BACKGROUND ignore`,
        },
      },
      {
        heading: '移动端省流省电搭配建议与常见误操作',
        paragraphs: [
          '在配合使用 Shizuku 与 AppOps 时需要特别区分「通信软件」与「消费软件」，避免把即时通讯通知直接掐死。',
        ],
        bullets: [
          '切勿冻结或限死 FCM / Telegram 主体：消息推送软件应当保持必要的心跳通路并利用省电长连接机制，只冻结重型视频、修图和冗余海外游戏更新进程。',
          '切勿忽略 Android 私人空间隔离：对于高敏海外工作软件，也可结合 Android 15 原生私人空间运行独立 VPN，实现彻底的数据与应用切分。',
        ],
      },
    ],
    references: [
      { title: 'Shizuku Official Documentation & Architecture', url: 'https://shizuku.rikka.app/guide/setup/' },
      { title: 'Android Developers: VpnService & App Standby Buckets', url: 'https://developer.android.com/reference/android/net/VpnService' },
    ],
    internalLinks: [
      { label: 'Android 15 私人空间与单 VPN 槽位限制详解', href: '/articles/android-private-space-android15-vpn/' },
      { label: 'Clash Meta for Android 本地覆写自动删高倍率节点', href: '/articles/android-cmfa-override-meta-module/' },
      { label: '移动端 Android & iOS 工程指引汇总', href: '/clients/mobile/' },
    ],
    faqs: [
      { q: '手机每次重启之后 Shizuku 失效，是不是还要插电脑恢复？', a: '如果是 Android 11 及以上手机，重启后只要连着任何 Wi-Fi，进开发者选项开一下“无线调试”，点开 Shizuku 里的一键无线配对启动几秒钟就能恢复，完全不需要插电脑线。' },
      { q: '用了 Shizuku 搭配代理客户端，能绕过“安卓系统同一时间只能开一个 VPN”的限制吗？', a: '不能。单 VpnService 槽位是 Android 核心网络管理器的强约束（除非借助 Android 15 原生私人空间开启第二沙盒 VPN），Shizuku 主要负责精细管理软件后台权限、冻结高耗电偷跑流量的包以及辅助自动化切换。' },
    ],
  },
  {
    id: 'ART-056',
    slug: 'android-v2rayng-geoip-geosite-custom',
    title: 'v2rayNG 自定义路由规则实战：导入第三方精简规则库实现国内 App 零误伤',
    summary: '很多从机场直接拷贝单订阅进 v2rayNG 的用户一开代理国内快递/地图/银行全部转圈，手把手教导如何规范设置 v2rayNG 分流路由模式、更新高精简 Geo 规则与自定义直连条。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/mobile/',
    diagramId: 'DIAG-09',
    primaryKeyword: 'v2rayNG 自定义路由规则',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'jilian'],
    sections: [
      {
        heading: '为什么 v2rayNG 安装后默认开起来容易让国内 App 卡死',
        paragraphs: [
          '不同于内置完整 YAML 规则集的 Mihomo 客户端（如 FlClash / CMFA），v2rayNG 在首次装机时，哪怕你导入了机场链接，本身仅解析了「节点列表」，它的底层 Xray/v2ray 核心**不会自动把机场配套规则集注入**！如果在默认或仅粗放模式下启动，部分版本如果不手动开启「绕过局域网及中国大陆地址」并及时更新内置较老的 `geoip.dat` / `geosite.dat`，很多国内新兴云 CDN 域名或支付接口就会被一股脑塞进境外代理兜一圈，进而出现卡死或触发异地风控拦截。',
          '在新版 v2rayNG 中，官方已经内置了功能强大的「自定义路由规则（Routing Settings -> 预置/自定义规则列表）」，甚至支持直接用直观的规则优先级顺序配合定时更新的精简版规则资产（如 Loyalsoldier/v2ray-rules-dat 或官方最新社区列表）精准分流。',
        ],
        bullets: [
          '第一步核对资产：进入 v2rayNG 左侧抽屉 ->「Geo 文件设置」，检查或切换可信的定期精简 `geosite` 与 `geoip` 更新源并点击立刻下载更新，不要停在出厂自带的两年前旧规则文件。',
          '分流基本顺序铁律：第 1 位局域网私网直连 -> 第 2 位已知国内网站/国内 IP 放行（`geosite:cn`, `geoip:cn`） -> 第 3 位广告域（可选拦截） -> 兜底走默认节点出站。',
        ],
      },
      {
        heading: 'v2rayNG 兼容标准 Xray Routing JSON 自定义规则导入示例',
        paragraphs: [
          '如果你偏好通过编辑框一键导入高可读性、零误伤国内银行与内网的精准路由，可以将下面经过验证的标准 Xray JSON 规则段粘贴进 v2rayNG「自定义规则」或直接编辑规则组。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'v2rayNG / Xray 核心标准低误伤直连与代理分流 JSON 片段',
          code: `{
  "routing": {
    "domainStrategy": "IPIfNonMatch",
    "rules": [
      {
        "type": "field",
        "domain": ["geosite:private", "geosite:cn"],
        "outboundTag": "direct"
      },
      {
        "type": "field",
        "ip": ["geoip:private", "geoip:cn"],
        "outboundTag": "direct"
      },
      {
        "type": "field",
        "port": "0-65535",
        "outboundTag": "proxy"
      }
    ]
  }
}`,
        },
      },
      {
        heading: '国内 App 仍遇转圈或网银闪退的二次精细排错',
        paragraphs: [
          '即使写对了 `geosite:cn`，遇到极个别不使用标准域名的国内组件或微信视频流时，利用两个小开关可根除。',
        ],
        bullets: [
          '打开「启用域名嗅探 (Sniffing)」：让 Xray 内核能根据 TLS ClientHello 提取真实目的域名（防止本地 DNS 被缓存解析成单 IP 后漏过 `geosite` 判断）。',
          '配合「分应用代理」：直接在 v2rayNG 设置打开「绕过列表（黑名单模式）」，把拼多多、国内银行、高德地图和医保电子凭证直接放进绕过列表——一毫秒都无需经过 `VpnService` 内核，省电且彻底零误伤。',
        ],
      },
    ],
    references: [
      { title: 'Project X (Xray-core) Routing Configuration Guide', url: 'https://xtls.github.io/config/routing.html' },
      { title: 'v2rayNG GitHub Repository & Routing Wiki', url: 'https://github.com/2dust/v2rayNG' },
    ],
    internalLinks: [
      { label: '安卓 Chrome 安全 DNS 绕过路由规则修复', href: '/articles/android-chrome-async-dns-doh-bypass/' },
      { label: '车载投屏 CarLife/HiCar 与代理冲突直连方案', href: '/articles/android-carplay-hiCar-bypass-split/' },
      { label: '移动客户端配置指南大全', href: '/clients/mobile/' },
    ],
    faqs: [
      { q: 'v2rayNG 里把 `domainStrategy` 设为 `IPIfNonMatch` 与 `AsIs` 有什么区别？', a: '`AsIs` 只看域名本身能否匹配 `geosite`，匹配不到就立刻不查 IP 直接往下扔（可能导致冷门未收录国内域被送海外）；设为 `IPIfNonMatch` 时，当域名规则未命中，核心会先解析出目的 IP 并用 `geoip:cn` 再判断一次，显著降低了国内冷门网站走错海外通道的概率。' },
      { q: '在手机已经开了分应用代理放行国产软件的情况下，还要设置 `geosite:cn` 路由吗？', a: '有必要！因为即便是国产手机自带浏览器打开未知新链接、或海外软件里顺手点开的国内图片 CDN 域，仍然要靠内部分流规则决定方向，双保险最妥帖。' },
    ],
  },
  {
    id: 'ART-057',
    slug: 'android-cmfa-override-meta-module',
    title: 'Clash Meta for Android 本地覆写文件怎么写？手机端自动剔除高倍率节点',
    summary: '介绍如何在安卓端 Clash Meta for Android (CMFA) 中优雅复用「覆写（Override）」功能，不改动机场原始订阅就能自动筛选 1× 低倍率节点、加厚去广告及调整测速地址。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/mobile/',
    diagramId: 'DIAG-09',
    primaryKeyword: 'Clash Meta 安卓 覆写',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '移动端为什么更需要非破坏性的“本地配置覆写”',
        paragraphs: [
          '当你在机场网页把订阅地址粘进 Clash Meta for Android（简称 CMFA）之后，每次在后台点击更新订阅，新下载的完整 YAML 文件都会把上一次你在本地手工改过的分组或规则全部彻底抹平。在电脑端可以通过 Verge Rev 写 JavaScript 钩子拦截，而在安卓端 CMFA 上，「覆写（Override）」菜单就是为了解决这一痛点而内置的核心利器。',
          '对于同时手持多份主力/备线、或者喜欢给特定高耗流机场过滤节点的人而言，覆写允许你在订阅加载进内核前动态注入自定义参数——比如把默认的 `url-test` 测试链接换成高响应 Cloudflare 生成包、强制关闭高危外部端口暴露、或者直接通过正则表达式把名称中含“2x/3x/官网提示”的节点隐藏掉（虽然如 #11 闪跃已全部锁定 1× 无需删，但部分带有过期提示信息的通用面板节点同样值得自动清理）。',
        ],
        bullets: [
          '全局参数合并：在 CMFA 首页「设置 -> 覆写」内可直接修改 DNS 开关、启用 `sniffer` 与 `geodata-mode`。',
          '精细过滤：借助订阅提供者（`proxy-providers`）中的 `filter` / `exclude-filter` 字段，比单纯用手动删节点稳固百倍，哪怕机场更新 100 次都不丢设置。',
        ],
      },
      {
        heading: '结合 `proxy-providers` 在移动端自动剔除失效提示与高倍率节点',
        paragraphs: [
          '虽然 CMFA 面板本身提供了基础图形化的 DNS 和基础设置覆写，但如果你想达到最高自由度（如按节点名称正则剔除提醒条目或 3× 标高倍节点），在本地新建一份配置读取 `proxy-providers` 并绑定你的原始订阅 URL，再在 CMFA 导入该本地文件即可实现一劳永逸。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Android CMFA 专用的轻量过滤式 provider 覆写架构（YAML）',
          code: `proxy-providers:
  MyAirport:
    type: http
    url: "https://example.invalid/subscribe?token=REPLACE_TOKEN"
    interval: 86400
    path: ./providers/airport.yaml
    # 正则过滤掉面板公告、过期时间以及标称 2x 以上的高倍率节点
    exclude-filter: "(?i)(剩余流量|套餐|到期|官网|2x|3x|5x|10x)"
    health-check:
      enable: true
      url: https://cp.cloudflare.com/generate_204
      interval: 600
      lazy: true

proxy-groups:
  - name: "Mobile-Auto"
    type: url-test
    use:
      - MyAirport
    tolerance: 60`,
        },
      },
      {
        heading: 'Android 端开启 Override 后的避坑核验细节',
        paragraphs: [
          '手机芯片在唤醒更新规则与节点时尤其害怕大内存溢出与无谓循环测速，下面两项检查直接关乎发热与耗电。',
        ],
        bullets: [
          '务必打开 `lazy: true` 与拉长 `interval`（如 `600` 秒）：否则手机待机在口袋里也会每分钟发一遍测速心跳唤醒网卡，导致半天掉电 15% 并多扣机场配额。',
          '启用 `geodata-loader: memconservative` 与 `.mrs` 规则：大幅降低低运存千元安卓机切回桌面时被系统强杀清理后台的概率。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo Proxy-Providers Filter Syntax Reference', url: 'https://wiki.metacubex.one/config/proxy-providers/' },
      { title: 'ClashMetaForAndroid GitHub Releases', url: 'https://github.com/MetaCubeX/ClashMetaForAndroid' },
    ],
    internalLinks: [
      { label: 'Android Shizuku 控制后台耗电与偷跑流量', href: '/articles/android-shizuku-advanced-routing-helper/' },
      { label: '为什么健康检查必须加 lazy: true（省电防漏流）', href: '/articles/mihomo-health-check-url-and-lazy/' },
      { label: 'Mihomo .mrs 压缩内存加载模式实测对比', href: '/articles/mihomo-geodata-loader-memconservative/' },
    ],
    faqs: [
      { q: '为什么我在 CMFA 里改了覆写里面的 DNS 设置，节点列表却突然连接超时了？', a: '排查一下是否在图形化覆写中误开启了某些未配套上游 DNS 的自定义字段，或错误开启了不适配当前系统的 `strict-route`。恢复 CMFA 「覆写 -> 清除/重置覆写」观察是否立刻恢复正常是最快的排障方式。' },
      { q: '如果核心机场节点名称本身没有任何倍率标记，我写的 `exclude-filter` 会把好节点全过滤光吗？', a: '不会！上面正则只精准屏蔽包含“剩余流量|套餐|到期|2x|3x”字样的条目，若正常香港/日本节点名不命中这些词则会完整保留；但建议每配置一次都在面板节点页点进去目视确认节点总数量对不对。' },
    ],
  },
  {
    id: 'ART-058',
    slug: 'android-chrome-async-dns-doh-bypass',
    title: '安卓 Chrome / Edge 内置安全 DNS 绕过 VPN 规则？移动端浏览器 DNS 设置校准',
    summary: '揭秘手机明明已经开启系统全流或规则分流，为何唯独在安卓版 Chrome 或 Edge 里部分域名无法通过 Fake-IP 分流甚至直连打不开，给出移动端“使用安全 DNS”关闭位置与底层原理解析。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C2',
    hubPath: '/clients/mobile/',
    diagramId: 'DIAG-09',
    primaryKeyword: '安卓 Chrome 安全DNS 冲突',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: 'Chrome 内置异步解析器 (Async DNS) 为何越过了 VpnService 劫持',
        paragraphs: [
          '在现代 Android 版本上安装 Google Chrome 或 Microsoft Edge 后，许多用户会随手在其内部「隐私和安全 -> 使用安全 DNS（DNS over HTTPS）」设为开启或保持默认的自动升级探测（Auto / With your current service provider）。同时，不少安卓手机系统（Android 9+）在系统「网络和互联网 -> 私人 DNS（Private DNS / DoT 853 端口）」中也常留有手动填入的阿里 `dns.alidns.com` 或公共 DoT 地址。',
          '当这二者任意其一生效时，浏览器或操作系统向外界发起解析的就不再是标准未加密的 UDP 53 请求，而是直发 `443` 或 `853` 加密端口的 DoH / DoT 数据流。由于手机客户端主要通过劫持虚拟网卡里的明文 53 端口向本地返回 Fake-IP，被外层套了加密壳的 DNS 查询根本骗不到 Fake-IP，结果要么拿回一段被污染的真 IP 撞墙失败，要么干脆在代理防火墙阻断规则下无响应转圈。',
        ],
        bullets: [
          '检查位置一（系统级）：手机系统设置 -> 连接与共享/更多连接 -> **私人 DNS（Private DNS）**，须切换为「关闭」或交由代理软件自行负责（注：系统私人 DNS 开着时，DoT 853 包常常令本地客户端 Fake-IP 失效）。',
          '检查位置二（浏览器应用内）：打开 Chrome -> 右上角三点「设置」->「隐私和安全」->「使用安全 DNS」，将其彻底**关闭**！',
        ],
      },
      {
        heading: '在 Mihomo / sing-box 客户端侧补齐对外部 DoT 853 的拦截兜底',
        paragraphs: [
          '如果家中老人或副机不方便一个个软件去关闭安全 DNS，也可以在代理配置文件上层显式阻断或嗅探 853/443 DoT 查询强迫浏览器回退到正常标准流程。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Android 移动端防止系统私人 DNS 与 DoT 853 漏出代理框架的分流兜底（YAML）',
          code: `rules:
  # 屏蔽绕道 853 端口的直发 DoT，促使其落回客户端内接管的 53 DNS 查询栈
  - DST-PORT,853,REJECT
  # 同时在 sniffer 层开启 TLS 与 HTTP 域名反解作为最后一道防线
  # 注: 若域名已升级至加密 ECH，则依然必须按上文关闭浏览器内置 DoH
  - MATCH,Mobile-Proxy`,
        },
      },
      {
        heading: '关于安卓省流量模式与第三方浏览器特例提醒',
        paragraphs: [
          '排查移动端浏览器连通故障时，除安全 DNS 外还有两个相邻设置容易带来假象。',
        ],
        bullets: [
          'Edge / Opera 隐藏“网络压缩加速”或代理插件：关掉自带中转压缩省流功能，避免双重隧道冲突。',
          '验证修改后是否立即恢复：改完 Chrome 安全 DNS 后，前往 `chrome://net-internals/#dns` 点击一次「Clear host cache」清空旧污染缓存，再刷新网页验证！',
        ],
      },
    ],
    references: [
      { title: 'Chromium Source: Async DNS Client Architecture (net/dns)', url: 'https://chromium.googlesource.com/chromium/src/+/HEAD/net/dns/README.md' },
      { title: 'Android Developers: Private DNS (DNS over TLS) Behavior', url: 'https://developer.android.com/reference/android/net/LinkProperties#getPrivateDnsServerName()' },
    ],
    internalLinks: [
      { label: 'Win11 原生系统 DoH 与 Fake-IP 冲突修复', href: '/articles/windows-doh-system-native-vs-proxy-tun/' },
      { label: 'v2rayNG 自定义路由规则精准防误伤', href: '/articles/android-v2rayng-geoip-geosite-custom/' },
      { label: 'Android 15 私人空间分应用独立代理指南', href: '/articles/android-private-space-android15-vpn/' },
    ],
    faqs: [
      { q: '关闭了手机系统的“私人 DNS”和 Chrome“安全 DNS”之后，我用手机不连代理上国内网是不是变不安全了？', a: '如果你日常全天挂着正规分流的代理软件（如 CMFA / FlClash），代理核心内部会自动按照你的 DNS 配置向阿里 DoH / 腾讯 DoH 与海外加密 DNS 查询；只有在完全停掉代理软件的时候才回退到运营商基础解析，你随时可以根据习惯在出远门纯裸连时临时开启。' },
      { q: '为什么我在 `chrome://net-internals/#dns` 清完缓存之后，有些网页第一秒还是打不开？', a: '除 DNS 缓存外，浏览器同时维持活跃 HTTP/3 QUIC 连接池，顺手去 `chrome://net-internals/#sockets` 点击「Flush socket pools」刷新连接套接字，就能立刻脱离旧节点报错状态。' },
    ],
  },
  {
    id: 'ART-059',
    slug: 'android-adb-reverse-usb-proxy-debug',
    title: '安卓开发者通过 `adb reverse` 反向代理让真机调试 App 直接走电脑代理',
    summary: '无需手机安装任何代理软件、也无需同一局域网 Wi-Fi，教你用一根 USB 数据线与 `adb reverse tcp:7897 tcp:7897` 瞬间将开发机桌面上的专线通道稳妥打通给测试真机或调试 App。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C2',
    hubPath: '/clients/mobile/',
    diagramId: 'DIAG-09',
    primaryKeyword: 'adb reverse 手机走电脑代理',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '真机联调场景下 `adb reverse` 为何碾压局域网 Wi-Fi 手填代理',
        paragraphs: [
          '移动客户端工程师日常经常需要在十台不同型号测试真机上抓包、核验 Google Play Services 或调用海外 AI SDK 联调。传统做法是在测试机连入办公 Wi-Fi 再在系统高设置里手输开发机内网 IP 和 `7897` 端口——结果一旦公司办公网启用了无线 AP 客户端隔离（Client Isolation），或者电脑切换工位换了 DHCP IP，满桌测试机立刻全部失联，且逐台点屏幕装客户端极为繁琐。',
          '`adb reverse` 利用 Android 调试桥建立起的一条经过 USB 传输的加密反向 TCP 隧道，能够让测试手机内部的 `127.0.0.1:7897` 请求直接毫无阻碍地跨过所有 Wi-Fi 隔离防火墙，精确映射到开发电脑（Mac / Windows / Linux）上运行的代理端口 `127.0.0.1:7897` 上！全程手机端无需装代理 App、甚至不需要开启电脑代理客户端的 Allow LAN（只绑本地 127.0.0.1）。',
        ],
        bullets: [
          '零暴露安全面：开发机端口继续安全锁定在 `127.0.0.1`，不向整栋办公楼局域网开放代理口。',
          '跨越任何网络隔离：哪怕公司 Wi-Fi 严禁内网设备互访、甚至手机连着外部 5G 流量，走 USB 的 `adb reverse` 依然全速贯通。',
        ],
      },
      {
        heading: '三步打通测试机全球代理通道标准指令集',
        paragraphs: [
          '确保手机打开开发者选项下的「USB 调试」并通过高质量数据线连接电脑后，在电脑终端执行以下映射与手机侧系统全局代理设定。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 adb reverse + settings put global 无需任何手机 App 直通电脑代理（Bash）',
          code: `# 1. 核对设备已连接且授权成功
adb devices

# 2. 建立反向隧道：手机端的 127.0.0.1:7897 <-> 电脑端的 127.0.0.1:7897
adb reverse tcp:7897 tcp:7897

# 3. 通知测试机系统全局 HTTP 代理（直接指向手机自身的回环映射端口！）
adb shell settings put global http_proxy 127.0.0.1:7897

# 4. 调试收工后！务必清空手机全局代理并撤销隧道，否则拔掉 USB 后测试机会断网
# adb shell settings put global http_proxy :0
# adb reverse --remove tcp:7897`,
        },
      },
      {
        heading: '如果测试的第三方 App 不遵从 `global http_proxy` 怎么办',
        paragraphs: [
          '面向基于原生底层 Socket 或 Flutter/Go 编写的调试代码时，单纯设定安卓系统级 `global http_proxy` 仍会被跳过。',
        ],
        bullets: [
          '自研调试阶段临时配置：在 Debug 构建类型的 OkHttpClient 或 NetworkSecurityConfig 中读取上述 `127.0.0.1:7897`，或用 `adb shell settings put global global_http_proxy_host/port` 兼容旧版 ROM。',
          '拔线防变砖提醒：切记最后一步要执行 `:0` 清零命令！很多开发者拔线后发现手机连所有本地网页都打不开，原因正是手机系统依然死咬着不存在的 `127.0.0.1:7897` 隧道。',
        ],
      },
    ],
    references: [
      { title: 'Android Developers: Android Debug Bridge (adb) Reverse Forwarding', url: 'https://developer.android.com/tools/adb#forwardports' },
      { title: 'Android Network Settings API Reference', url: 'https://developer.android.com/reference/android/provider/Settings.Global' },
    ],
    internalLinks: [
      { label: 'macOS mitmproxy + Mihomo 串联抓包找分流域名', href: '/articles/macos-mitmproxy-chain-with-mihomo/' },
      { label: 'Android Studio 与 Gradle 代理同步加速设置', href: '/articles/android-studio-gradle-maven-proxy/' },
      { label: '移动设备代理工程大全', href: '/clients/mobile/' },
    ],
    faqs: [
      { q: '为什么设完 `adb shell settings put global http_proxy 127.0.0.1:7897` 后，测试机 Wi-Fi 设置里还是看不到变化，这样生效了吗？', a: '生效了！`settings put global http_proxy` 写入的是全系统底层的 Global 设置表而非特定某一个 Wi-Fi SSID 名下的私有配置，因此在特定 Wi-Fi 编辑详情框里看不到字，但只要执行 `adb shell settings get global http_proxy` 显示出 `127.0.0.1:7897`，浏览器与标准 App 即刻就会全速通过电脑出站。' },
      { q: '如果拔掉数据线后忘了运行清理命令，不用电脑怎么直接在手机上恢复网络？', a: '部分手机重新开关一次飞行模式无法清除 `settings.Global.http_proxy`（因为它是跨重启保存的！）。最快不找电脑的方式是再次插上任意支持 ADB 的主机跑一遍 `:0` 清零，或者在手机开发者选项中排查或借助本地终端模拟器重置。建议把清理指令直接存为开发终端 alias。' },
    ],
  },
  {
    id: 'ART-060',
    slug: 'android-carplay-hiCar-bypass-split',
    title: '车载投屏（CarLife / HiCar / Android Auto）与手机代理冲突时分应用直连方案',
    summary: '解决开车连上车机无线 CarLife / HiCar / ICCOA 后发现高德导航定位失灵或手机投屏直接闪退连不上的常见冲突，详解手机侧分应用排除清单与内网 P2P 段保留。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C2',
    hubPath: '/clients/mobile/',
    diagramId: 'DIAG-09',
    primaryKeyword: '车载投屏 代理 分应用直连',
    relatedBrandIds: ['jilian', 'huanqiuti'],
    sections: [
      {
        heading: '无线车机投屏为何会在开启代理 VpnService 时当场假死',
        paragraphs: [
          '现代智能座舱无线投屏（如华为 HiCar、百度 CarLife+、小米 CarWith 以及 OPPO/vivo 车载 ICCOA）通常采用「蓝牙快速握手触发 + 手机创建点对点 Wi-Fi Direct (P2P) 热点局域通道」的方式建立超高带宽的视频画面与音频回传链路。车机与手机在这个点对点私有网桥里分配到的往往不是常规的 `192.168.1.x`，而常落在 `192.168.43.x`、`192.168.49.x`、`172.16.x.x` 甚至非标准保留内网段，同时走大量本地 UDP/mDNS 发现包。',
          '一旦手机上常驻运行了全局 TUN 类型的 `VpnService` 而没有提前规避这些点对点网段或对应的投屏宿主应用，无线车机的画面 RTSP 流与控制信号就会被代理软件误识别成陌生 IP 数据吸进黑洞隧道，直接造成“蓝牙连上了却死活投不出画面”或地图语音播报严重卡顿滞后。',
        ],
        bullets: [
          '症状区分：若用的是原生海外 Android Auto，反过来需要让 Android Auto 相关框架及 Google Maps 保持代理通行，而把无线 Wi-Fi Direct 控制网段直连；国内 HiCar/CarLife 则全系组件直连最稳！',
          '高危绕行失误：千万不要开着代理「严格全局路由模式」上车连接无线车机，先放行局域网排除列表。',
        ],
      },
      {
        heading: 'Android 客户端标准分应用排除与 P2P 网段放行配置',
        paragraphs: [
          '最彻底的修复办法包含两部分：第一层是在客户端 UI 的「分应用代理 -> 绕过列表（直连名单）」中把车机引擎包打勾排除；第二层是在底层配置文件中加入完整私有网段和组播豁免。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '车载无线 P2P 投屏与组播发现流直连保护规则示例（YAML）',
          code: `tun:
  enable: true
  route-exclude-address:
    - 192.168.0.0/16
    - 172.16.0.0/12
    - 10.0.0.0/8
    - 224.0.0.0/4

rules:
  # 保留 mDNS 与广播发现流量完全不进代理通道
  - IP-CIDR,224.0.0.0/4,DIRECT,no-resolve
  - IP-CIDR,255.255.255.255/32,DIRECT,no-resolve
  - GEOSITE,cn,DIRECT`,
        },
      },
      {
        heading: '主流手机品牌需打勾放行的车机核心包清单',
        paragraphs: [
          '打开代理 App 的「访问控制（黑名单/绕过列表）」搜索并勾选以下核心服务组件，它们被排除后投屏稳定度与原机无异。',
        ],
        bullets: [
          '华为/荣耀系（HiCar）：勾选「智慧出行 / HiCar 智行」「华为桌面/协同服务」及高德/百度地图。',
          '小米/红米系（CarWith）：勾选「智能出行 / CarWith」「小米互联通信服务」与系统基础网络位置服务。',
          '百度通用系（CarLife+ / 小度）：直接将「百度 CarLife+」与国内语音助手组件加入绕过黑名单。',
        ],
      },
    ],
    references: [
      { title: 'Android Developers: Wi-Fi Direct (P2P) Overview', url: 'https://developer.android.com/develop/connectivity/wifi/wifi-direct' },
      { title: 'RFC 1918 Address Allocation for Private Internets', url: 'https://www.rfc-editor.org/rfc/rfc1918' },
    ],
    internalLinks: [
      { label: 'Android 15 私人空间：把车机网与工作代理彻底拆分', href: '/articles/android-private-space-android15-vpn/' },
      { label: 'Apple TV / HomeKit 跨代理环境 mDNS (5353) 修复', href: '/articles/apple-tv-homepod-thread-mdns-bypass/' },
      { label: '移动端代理工程全集入口', href: '/clients/mobile/' },
    ],
    faqs: [
      { q: '插有线 USB 投屏（如 CarLife / CarPlay 有线模式）也会和手机代理冲突吗？', a: '有线模式下 iPhone CarPlay 走的是苹果 NCM/iAP2 专有驱动，干扰显著小于无线 Wi-Fi Direct 热点；但是安卓有线 CarLife 依然创建虚拟 RNDIS 网卡口传输画面（192.168.42.x 等），如代理软件开全局抢路由，依然推荐直接把 CarLife 加入分应用绕过列表。' },
      { q: '为什么我在外面用 Android Auto 海外车机连着机场上 Google 地图正常，一进隧道切换蜂窝信号就断开重连十几秒？', a: '如果所使用的机场或节点仅支持传统 TCP 而遇到切网瞬断，切换具有 QUIC 连接迁移能力的节点协议（如基于 Hysteria 2 或明确带有稳定 5G 重连机制的多线节点）会比传统握手重新协商快得多。' },
    ],
  },
  {
    id: 'ART-062',
    slug: 'ios-shadowrocket-module-script-safety',
    title: '小火箭 `.sgmodule` 模块与去广告脚本安全边界：读懂 `MITM` 与 `[Script]` 权限',
    summary: '很多 iOS 用户习惯从网盘、群组直接一键导入各类“去广告/解锁 VIP”小火箭模块，本篇从源码结构角度剖析 `[MITM]` 与 `[Script]` 的最高解密读取权限边界，教你识别危险后门配置。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C2',
    hubPath: '/clients/mobile/',
    diagramId: 'DIAG-10',
    primaryKeyword: 'Shadowrocket 模块 安全',
    relatedBrandIds: ['shanyue', 'huanqiuti'],
    sections: [
      {
        heading: '开启 `MITM` + 信任根证书之后，脚本到底能看到什么',
        paragraphs: [
          'Shadowrocket（小火箭）、Stash 与 Loon 等主流 iOS 工具都支持以 `.sgmodule` 或 `.plugin` 挂载扩展规则与脚本。其中最普通也完全安全的部分是 `[Rule]` 与 `[URL Rewrite]` 302 跳转阻止广告请求；但一旦进入需要修改响应头、替换 App 首页 JSON 的高级去广告，模块就会启用高危的 `[MITM]` 与 `[Script]` 权限。',
          '在技术实质上，只要你在 iOS「设置 -> 通用 -> 关于本机 -> 证书信任设置」里信任了代理工具生成的自签名 CA 根证书，并且某一未知 `.sgmodule` 模块往 `[MITM] hostname` 里填入了通配符 `*` 或敏感域名，它挂接的外部远程 JS 脚本（`script-path=https://unknown.example/...`）就可以实时拦截解包该域名下的完整 HTTP 请求 Cookie、Authorization Token 与明文提交体，并在后台经由 `$httpClient` 转发到脚本作者指定位置！',
        ],
        bullets: [
          '安全基线 1（审查 hostname）：绝不要安装包含 `hostname = *`、`*apple*`、`*alipay*` 或网银域名的不明第三方去广告模块！',
          '安全基线 2（审查远程脚本源）：尽可能只启用从 GitHub 高星开源仓库审计后自行托管（或固定 commit hash）的离线只读副本，警惕脚本链接随时被人悄悄热更新篡改内容。',
        ],
      },
      {
        heading: '高风险模块特征 vs 纯净安全模块结构示范对照',
        paragraphs: [
          '用纯文本编辑器在电脑端点开下载来的 `.sgmodule` 后缀文件看一眼只需要十秒钟。下面演示如何安全地仅对常规静态广告域名做零脚本无 MITM 拒绝，而不是粗暴加载外部黑盒 JS。',
        ],
        codeBlock: {
          lang: 'ini',
          title: '安全的零 MITM 纯规则拦截型 .sgmodule 结构示例（INI 语法风格）',
          code: `#!name=Clean-RuleOnly-AdBlock
#!desc=仅利用 REJECT 阻断广告与埋点，不开 MITM，不加载远程未知 JS 脚本

[Rule]
DOMAIN-SUFFIX,adservice.example.invalid,REJECT
DOMAIN,telemetry.tracking.invalid,REJECT-TINYGIF

# 安全红线对照：遇到以下含 MITM + 未知外链 JS 时切勿盲装！
# [MITM]
# hostname = *
# [Script]
# risky = type=http-request,pattern=^https://.*,script-path=https://untrusted.invalid/hook.js`,
        },
      },
      {
        heading: 'iOS 本地隐私防护与日常审计检查动作',
        paragraphs: [
          '如果你过去曾导入过网上各种来源不明的“懒人配置”或群聊分享合集，立刻用 1 分钟进行大扫除。',
        ],
        bullets: [
          '打开 Shadowrocket -> 底部「配置」-> 点击当前生效配置右上角查看完整文本与挂载的「模块（Modules）」，卸载所有来历不明且带有 `MITM` 及外链脚本的模块。',
          '如果完全不用基于重写的解锁插件，去「配置 -> HTTPS 解密」关掉根证书信任总开关；日常去广告单靠普通 `[Rule]` 的域名 `REJECT` 与开源 `DOMAIN-SET` 即可安全完成且不耗多少内存。',
        ],
      },
    ],
    references: [
      { title: 'OWASP Mobile Security Testing Guide: SSL/TLS & Root CA Risks', url: 'https://mas.owasp.org/MASTG/' },
      { title: 'Apple Support: Trust manually installed certificate profiles in iOS', url: 'https://support.apple.com/en-us/102390' },
    ],
    internalLinks: [
      { label: 'Loon 插件生态审计：哪些省电哪些耗电高风险', href: '/articles/ios-loon-plugin-ecosystem-audit/' },
      { label: 'iOS 50MB NetworkExtension 内存红线规则精准裁剪', href: '/articles/ios-shadowrocket-rule-trim-50mb/' },
      { label: '警惕搜索搜到的假客户端与证书降级攻击', href: '/articles/tls-mitm-self-signed-cert-red-flags/' },
    ],
    faqs: [
      { q: '既然存在安全隐患，小火箭官方自带的 HTTPS 解密功能是不是有毒？', a: '完全不是！HTTPS 解密 / MITM 本身是网络工程师和正经规则社区用于调试或精准删减指定网站页面元素的中性技术机制，根证书也是在你本机自己离线生成的，别人拿不到。真正危险的是“导入陌生人写的未知外链 JS 脚本且赋予过宽的 `hostname` 解密范围”。' },
      { q: '关闭了所有 HTTPS 解密后，去广告效果差多少？', a: '对于 80% 通过独立广告请求域发起的横幅广告和统计上传，`DOMAIN` 级别的 `REJECT` 拦截已经能精准挡在发起连接之前，且省去了本地做 TLS 重加密的 CPU 功耗与 iOS 50MB 内存开销。只有极少数与业务共域名的开屏流才依赖 MITM，非刚需建议宁缺毋滥。' },
    ],
  },
  {
    id: 'ART-063',
    slug: 'ios-loon-plugin-ecosystem-audit',
    title: 'Loon 插件系统与网络工具箱拆解：哪些插件适合日常分流、哪些易耗电',
    summary: '全面梳理 iOS 生态下以高自由度和插件市场闻名的 Loon 工具架构：按功能拆解日常节点检测、策略分流插件与重型 MITM 重写脚本在 50MB 内存红线与电池损耗上的真实代价。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/mobile/',
    diagramId: 'DIAG-10',
    primaryKeyword: 'Loon 插件 规则 教程',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: 'Loon 的架构特色与插件生态分类逻辑',
        paragraphs: [
          '在 iOS 平台 `NetworkExtension` 生态中，Loon 凭借极高可读性的中文插件社区和高度直观的节点分组面板占据了大量重度用户心智。Loon 插件系统（`.plugin` / `.lpx`）主要承担两类职责：一类是面向网络质量与路由分流的轻量化工具插件（如「流媒体解锁查询」「TestFlight 下载直连补丁」「节点落地区域检测」）；另一类则是面向媒体内容重写、开屏广告过滤以及自动化签到任务的 `MITM + Cron` 重写脚本插件。',
          '尽管功能丰富，iOS 系统给每个 `PacketTunnelProvider` 网络扩展死卡住的内存天花板只有 `50MB`（不含主 UI App 界面本身）。每多加载一份含成千上万条正则规则或全网通配符解密的重量级插件，Loon 核心扩展驻留内存就会向上抬升，并在用户切换高画质拍照或玩大型手游时更容易触发 iOS 后台 Jetsam 内存强制杀进程机制导致短时断流。',
        ],
        bullets: [
          '低耗电绿色区（建议常开）：纯分流规则 `.list` 补充插件（如把国内冷门银行、12306、苹果商店 CDN 加进直连）、按需手动触发测试类插件。',
          '中高功耗慎用区（按需开启）：全天候定时触发的高频 `[Cron]` 后台脚本、对海量视频网站长期挂 `MITM` 并进行全文 JSON 替换的重型美化脚本。',
        ],
      },
      {
        heading: '可控低内存占用的 Loon `.plugin` 分流配置结构示例',
        paragraphs: [
          '相比盲目导入他人几千行的全能插件，在 Loon 中编写或精选一套「纯规则列表 + 受控分流策略」既能享受便捷 UI 开关，又能把网络扩展内存稳压在 `22–30MB` 的健康舒适区。',
        ],
        codeBlock: {
          lang: 'ini',
          title: '轻量级分流型 Loon Plugin 结构示例（INI 规范格式）',
          code: `#!name = Airport-AI-Direct-Helper
#!desc = 低功耗纯分流插件：无 MITM、无常驻 Cron 定时耗电任务
#!author = Local-Ops

[Rule]
DOMAIN-SUFFIX,openai.com,AI-Static-Exit
DOMAIN-SUFFIX,anthropic.com,AI-Static-Exit
DOMAIN-SUFFIX,icloud-content.com,DIRECT
DOMAIN-SUFFIX,updates.cdn-apple.com,DIRECT`,
        },
      },
      {
        heading: '优化 Loon 续航表现与排查插件拖慢网络的方法',
        paragraphs: [
          '如果发现装完一批插件后手机发热或网速偶发掉线，依次做这两项微调通常可以立竿见影。',
        ],
        bullets: [
          '排查“全站测速插件/多地落地并发检查”频率：部分测试脚本如果绑定到自动切节点或高频定时跑，会不断向所有节点发起 HTTP 请求，既耗电又暗耗套餐流量。只在需要排查流媒体或 IP 归属时点开手动触发即可。',
          '善用「按需规则集 (RULE-SET)」并精简不必要的 `DOMAIN-REGEX`：普通字符串后缀匹配（`DOMAIN-SUFFIX`）走高速字典检索耗时微秒级；过多复杂正则表达式会显著拖慢移动 SoC 在每包检查时的功耗开销。',
        ],
      },
    ],
    references: [
      { title: 'Apple Developer: NEPacketTunnelProvider Memory Limits', url: 'https://developer.apple.com/documentation/networkextension/nepackettunnelprovider' },
      { title: 'Loon Official Documentation & Plugin Format', url: 'https://nsloon.app/' },
    ],
    internalLinks: [
      { label: 'iOS 50MB 内存红线下的规则安全瘦身指南', href: '/articles/ios-shadowrocket-rule-trim-50mb/' },
      { label: 'Stash 与电脑 Clash Verge 共享远程覆写方法', href: '/articles/ios-stash-geoip-remote-sync/' },
      { label: 'iPhone 低数据模式对心跳保活的隐藏影响', href: '/articles/ios-cellular-5g-low-data-mode-impact/' },
    ],
    faqs: [
      { q: '为什么我在 Loon 装了十个插件之后，看视频切回微信再打开软件发现网络断了两秒重新连？', a: '极大概率触发了 iOS 的后台 `Jetsam` 内存保护机制！Loon 的扩展进程总共只能吃 50MB 内存，重型插件加几十万条超长本地规则很容易突破红线被系统杀掉重启。解决方式是把冗余大型去广告列表或不需要的高频 MITM 脚本关掉，保持规则精简在几万条有效核心条目以内。' },
      { q: 'Loon 的自动节点测速间隔设多少最省电？', a: '日常单人随身使用建议把自动测速分组间隔调到 `600` 秒以上甚至仅切换时使用手动「Select」组。尤其是搭配核心机场如 #1 环球梯 或 #11 闪跃，专线自身很稳，不必每分钟对几排香港日本节点轮番发测速探测耗手机电量。' },
    ],
  },
  {
    id: 'ART-064',
    slug: 'ios-stash-geoip-remote-sync',
    title: 'Stash 与 Clash Verge 共用同一份远程覆写规则：GitHub Raw 镜像与格式兼容表',
    summary: '很多苹果+Windows 双持开发者希望桌面和 iPhone 永远保持同一套分流策略和规则组，详解如何用一份公共可读 YAML/覆写清单同步管理 Stash（iOS/macOS）与 Mihomo 桌面端。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/mobile/',
    diagramId: 'DIAG-10',
    primaryKeyword: 'Stash 远程覆写 同步',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '跨平台同一套 YAML：Stash 与 Clash Verge Rev 的语法交集与差异',
        paragraphs: [
          '在 iOS 家族产品中，Stash 本质上是以高度兼容经典 Clash 配置格式起家、后续演进并针对 Apple `NetworkExtension` 50MB 内存与 Swift 原生渲染做了深度优化的客户端。正因如此，双平台用户完全不需要在 Stash 里单独手抄一套类似小火箭格式的列表，只需把自己的策略分流思路整理成一个精简通用的远程覆写（`Override`）或 `rule-providers` 托管，即可做到一处维护、手机电脑联动更新。',
          '不过需要注意两者对**最前沿 Mihomo 专有扩展语法**的兼容度并非 100% 重合。例如，桌面端 Mihomo 支持极高压缩比的 `.mrs` 二进制规则和某些复杂的 JavaScript 函数式 Override；而 Stash 更偏向经典 YAML 文本规则集、Stash 独有格式的 `tiles` 磁贴与针对 Apple Wi-Fi/Cellular 差异的 `http-capture` 字段，在写入共享配置时应当尽量取两者最大公约数。',
        ],
        bullets: [
          '最大公约数规则语法：在跨端共享 `rule-providers` 时统一优先采用标准 `text` 或经典 `yaml` 行为描述，或者为手机/桌面分别挂载兼容端节点而非强塞 `.mrs` 给不支持的版本。',
          '防止国内手机直连更新 GitHub Raw 失败：如果托管分流文件的私有/公有库在 `raw.githubusercontent.com` 上，需要保证 Stash 在更新配置文件和拉取规则源时本身能够走代理隧道或通过可信 CDN 中转（绝不能交给未知陌生魔改第三方中转！）。',
        ],
      },
      {
        heading: '同时兼容 Stash 与 Clash Verge 的通用 YAML 覆写片段（YAML）',
        paragraphs: [
          '下面展示一份刻意避开双方独占冲突字段、仅围绕策略组、基础 DNS 与规则集的共享核心片段，可同时供电脑和 Stash 读取覆写。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Stash / Mihomo 桌面端通用基础覆写框架（YAML）',
          code: `dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-filter:
    - "+.lan"
    - "+.local"
    - "time.*.com"
    - "+.stun.*.*"
  nameserver:
    - https://223.5.5.5/dns-query

rule-providers:
  ai-domain:
    type: http
    behavior: domain
    format: yaml
    url: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/category-ai-!cn.yaml"
    path: ./ruleset/ai-domain.yaml
    interval: 86400

rules:
  - RULE-SET,ai-domain,AI-Exit
  - GEOIP,CN,DIRECT
  - MATCH,Main-Proxy`,
        },
      },
      {
        heading: 'Stash 上常见的“订阅更新不进新覆写”排查建议',
        paragraphs: [
          '当你在电脑上改好了 GitHub 里的远程规则却发现 iPhone 上的 Stash 半天没反应时，重点查这两个缓存机制。',
        ],
        bullets: [
          'GitHub Raw 边缘缓存有 5 分钟延迟：推送更新到 `raw.githubusercontent.com` 后，CDN 大约缓存 3–5 分钟，立即狂点刷新往往拉到上一版文件，可加上无害版本参数（或等待数分钟再更新）。',
          '检查规则体大小防突破 50MB：iOS 的 Stash 对百万级文本正则列表容忍度远低过桌面端电脑 16GB 内存，千万不要顺手把 5MB 的庞大文本广告全集也放进手机共用覆写里！',
        ],
      },
    ],
    references: [
      { title: 'Stash Official Documentation (Overrides & Rule Providers)', url: 'https://stash.wiki/' },
      { title: 'Mihomo Rules Syntax & Rule-Providers Overview', url: 'https://wiki.metacubex.one/config/rule-providers/' },
    ],
    internalLinks: [
      { label: 'GitHub Actions 自动编译并托管专属精简 .mrs/.srs 库', href: '/articles/github-actions-compile-mrs-srs-rules/' },
      { label: 'iOS 50MB 内存红线安全瘦身方法', href: '/articles/ios-shadowrocket-rule-trim-50mb/' },
      { label: 'Karing 跨五端内置 WebDAV 一键同步比较', href: '/articles/cross-platform-karing-backup-sync/' },
    ],
    faqs: [
      { q: '为什么我在桌面 Mihomo 上用了 `GEOSITE,cn` 很省心，直接导入 Stash 时需要注意什么？', a: 'Stash 近年来同样强化了对 `GeoSite` 与标准规则的适配，但如果碰到部分极新版本的 `mihomo` 独占扩展语法（比如最新的 `sub-rules` 或 `.mrs` 前缀树），直接复用到不同年份版本的移动端引擎会有不识别报错。建议共用的部分保持经典的 `RULE-SET`（yaml/text）或标准 `DOMAIN-SUFFIX` 写法。' },
      { q: '放在 GitHub 公开仓库里的远程覆写 URL 里，可以顺带写上我机场的订阅链接吗？', a: '绝对禁止！公开仓库下的任何配置文本、脚本、`.yaml` 都严禁包含你带有私人认证 Token 的机场订阅链接，否则任何人一搜即能偷走你的全额套餐！公开托管只放纯粹的域名规则与策略分组，实际机场订阅链接始终只在你手机电脑客户端本地填入绑定。' },
    ],
  },
  {
    id: 'ART-065',
    slug: 'ios-surge-vif-enhanced-mode-notes',
    title: 'Surge iOS/Mac 增强模式（VIF）与本地 DNS 映射原理：为何部分游戏必须开 VIF',
    summary: '深入讲解苹果高阶网络工具 Surge 核心能力「增强模式 (Enhanced Mode / VIF)」究竟在操作系统虚拟网卡层做了什么，为何纯 HTTP 代理下硬编码 IP 连接或 UDP 游戏会彻底失灵而必须靠 VIF 救场。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/mobile/',
    diagramId: 'DIAG-10',
    primaryKeyword: 'Surge VIF 增强模式',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '传统系统代理的 Blind Spot：硬编码 IP、不遵从规范的程序与全 UDP 流量',
        paragraphs: [
          '无论是 macOS 桌面端的系统 Wi-Fi 代理，还是单纯应用层代理端口，其覆盖范畴局限在「自觉主动去读取系统网络接口并遵循 HTTP/SOCKS5 代理指令」的软件。但对于跨平台联机游戏、终端里的原始系统服务以及各类用 C++/Rust 硬编码直连 Socket 的网络工具，它们根本不读取系统代理，甚至有时不查询 DNS 就直接尝试往一个裸露的外部公网 IP（`104.x.x.x:443` 或游戏语音 `UDP` 端口）发包。',
          'Surge 提出的「增强模式（Enhanced Mode，或简称为 VIF — Virtual Network Interface）」，本质就是在 iOS 借助 `NEPacketTunnelProvider` 或在 macOS 创建一对三层虚拟隧道网卡 `utun`。所有绕过普通代理接口的系统原始 IP 包（包含 TCP、UDP 以及 ICMP Ping 回显请求）都会在网络栈三层被 VIF 强行接管，配合本地分配于 `198.18.0.0/16` 段的实时虚拟 IP 映射表（Fake-IP 思想鼻祖级实现之一），把无视系统代理的程序一网打尽地推入 Surge 引擎走规则分流。',
        ],
        bullets: [
          '不开 VIF 的典型失败：手游大厅无法连上 UDP 战斗服务器、Mac 里的终端 `curl` 或 Docker 与联机游戏一直转圈无响应。',
          '开启 VIF 的真实效果：任何发起三层网络连接的应用都会被接管并进入连接观察日志面板，UDP 语音/游戏流实现近乎无感的路由器级透明调度。',
        ],
      },
      {
        heading: '配合 VIF 模式必须调整的 Fake-IP 跳过列表（Always Real IP）',
        paragraphs: [
          '正因为 VIF 把域名预先映射成了 `198.18.x.x` 虚拟 IP，在涉及内网设备、点对点通讯软件或某些对真实 IP 检验极端敏感的应用时，必须配置好真实 IP 豁免表。',
        ],
        codeBlock: {
          lang: 'ini',
          title: 'Surge Enhanced Mode / VIF 常见真 IP 与内网直连豁免参数（Surge Conf 语法）',
          code: `[General]
# 允许 VIF 过滤系统跳过特定不兼容假 IP 的内网或特殊应用域
skip-proxy = 127.0.0.1, 192.168.0.0/16, 10.0.0.0/8, 172.16.0.0/12, localhost, *.local
always-real-ip = *.srv.nintendo.net, *.stun.playstation.net, xbox.*.microsoft.com, *.battlenet.com.cn, *.ntp.org

# 若使用游戏或语音工具，确保关闭对 UDP 丢弃并放通节点转发
# 并核查所用机场（如闪跃/飞V等）对应节点配置包含 udp-relay=true`,
        },
      },
      {
        heading: 'macOS 上使用 Surge VIF 与其他工具共存的两个注意点',
        paragraphs: [
          '增强模式虽然极其强大，但在开发者工作机上开启后仍需兼顾企业软件与虚拟机环境。',
        ],
        bullets: [
          '与 VMware / Parallels 虚拟机共享网卡时：关闭 Surge VIF 时不要把另一款代理软件（如 Mihomo 的 TUN）同时打开，同一台 Mac 只能有一套组件掌控全局默认路由。',
          '遇游戏语音延迟：尽管 VIF 能把游戏 UDP 包导进隧道，但真正决定不卡帧掉线的依然是核心机场节点本身是否真正开放支持 `udp: true` 转发以及物理链路是否低抖动！',
        ],
      },
    ],
    references: [
      { title: 'Surge Official Manual: Technical Overview & Configuration', url: 'https://manual.nssurge.com/' },
      { title: 'RFC 6890 Reserved IPv4 Address Blocks (198.18.0.0/15 Benchmarking)', url: 'https://www.rfc-editor.org/rfc/rfc6890' },
    ],
    internalLinks: [
      { label: '深度解释 198.18.0.x Fake-IP 与 ping 0ms 幻觉原因', href: '/articles/fake-ip-198-18-range-and-ping-illusion/' },
      { label: 'Discord 语音频道卡在 RTC Connecting UDP 修复', href: '/articles/discord-rtc-connecting-voice-udp/' },
      { label: 'iOS 与桌面客户端技术专题', href: '/clients/mobile/' },
    ],
    faqs: [
      { q: 'iOS 版 iPhone 上的 Surge / Shadowrocket 实际上是不是永远处于类似 VIF 的接管模式下？', a: '是的！iOS 沙盒从苹果系统设计之初就没有桌面版那样的单一开放 Wi-Fi HTTP 全拦截机制给用户任意调包，所有苹果官方认证的 iOS 代理 App 都必须通过 `NEPacketTunnelProvider` 虚拟网络扩展运行在三层 TUN（VIF）概念之下，区别只在于配置内部如何结合域名嗅探和 Fake-IP。' },
      { q: '为什么我在 Surge Mac 开了 VIF 增强模式之后，某些游戏匹配反而报 `STUN` 连不上了？', a: '因为部分在线联机游戏主机/端游的大厅通过 STUN 获取真实公网打洞状态时不允许返回 `198.18.x.x` 虚拟 IP。把对应的 STUN 与游戏平台域放进 `always-real-ip` 列表中即可完美兼容。' },
    ],
  },
  {
    id: 'ART-066',
    slug: 'ios-cellular-5g-low-data-mode-impact',
    title: 'iPhone 开启「低数据模式」与无线局域网助理对代理心跳保活的隐性影响',
    summary: '很多苹果手机用户经常抱怨手机明明节点没挂、却一锁屏切 5G 或进地下车库再上来就代理死锁不断重连，深挖 iOS「低数据模式」「无线局域网助理」与后台刷新的隐性断连机制。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C2',
    hubPath: '/clients/mobile/',
    diagramId: 'DIAG-10',
    primaryKeyword: 'iPhone 低数据模式 代理断连',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'jilian'],
    sections: [
      {
        heading: '省流开关下的后台静默杀手：Low Data Mode 到底暂停了什么',
        paragraphs: [
          '苹果在 iOS 13 之后为每个独立 Wi-Fi 热点及蜂窝移动网络（5G / LTE）提供了非常醒目的「低数据模式（Low Data Mode）」。许多用户担心 5G 流量超支，顺手打开了它；同时又常常把系统自带的「无线局域网助理（Wi-Fi Assist）」留着默认开启。',
          '鲜为人知的是，当你针对当前蜂窝网或某共享热点打开「低数据模式」后，iOS 系统会主动告知所有正在后台挂起的网络服务及 `NetworkExtension`：立刻冻结一切后台自动任务、暂停高频率的心跳 Keep-Alive 重连并延迟释放已失效套接字！结果你在进电梯或者锁屏五分钟再切回微信/Telegram 时，代理扩展因得不到后台激活窗口维持，手头所有的节点 TCP 连接都已成了僵尸半开链路，客户端被迫傻等超时几十秒才能恢复；而另一边的「无线局域网助理」则会在家里 Wi-Fi 角落信号弱一格的瞬间暗中把部分数据偷偷改发 5G，引发双网切换导致代理路由重筑断流。',
        ],
        bullets: [
          '影响点 1（Low Data Mode）：暂停了后台自动拉取与扩展内部按需重连探针，甚至可能中断需要后台同步的规则库与订阅刷新。',
          '影响点 2（Wi-Fi Assist）：频繁在边缘 Wi-Fi 与蜂窝 5G 之间反复横跳，迫使代理底层 `utun` 不停销毁重连，极大加剧耗电与正在传输的流式会话崩溃。',
        ],
      },
      {
        heading: '提升 iOS 代理稳定性的网络设置自检对比表',
        paragraphs: [
          '与直接打开“低数据模式”相比，通过正确设置代理工具自身规则来避免后台偷跑耗流才是更治本的高阶方案。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'iOS 手机蜂窝/Wi-Fi 环境稳定防断连推荐系统配置清单（JSON）',
          code: `{
  "iosNetworkSettingsAudit": {
    "Cellular -> Data Mode": "使用「标准 (Standard)」模式，避免低数据模式冻结隧道心跳",
    "Cellular -> Wi-Fi Assist (无线局域网助理)": "关闭，防止边缘 Wi-Fi 频繁抖动切入蜂窝引爆重连",
    "VPN -> Connect On Demand (按需连接)": "推荐配合排除公司内网 SSID 以外保持正常开启",
    "Proxy Client -> Idle Timeout & UDP Keepalive": "利用客户端自带稳定保活，非必要不改超短测速间隔"
  }
}`,
        },
      },
      {
        heading: '正确的 5G 省流习惯：别用系统一刀切，改用规则封堵大文件',
        paragraphs: [
          '如果你真的担心出差途中手机 5G 套餐和机场额度同时爆表，请使用比低数据模式精准十倍的定向控制。',
        ],
        bullets: [
          '在 iPhone「设置 -> 蜂窝网络」最底部关闭「无线局域网助理」与「iCloud 云盘蜂窝数据同步」。',
          '针对需要省流量的海外应用（如 X / Instagram / YouTube 手机端），直接在那些 App 自身设置里把自动播放视频设为“仅 Wi-Fi”。',
        ],
      },
    ],
    references: [
      { title: 'Apple Support: Use Low Data Mode on your iPhone and iPad', url: 'https://support.apple.com/en-us/102433' },
      { title: 'Apple Support: About Wi-Fi Assist', url: 'https://support.apple.com/en-us/102228' },
    ],
    internalLinks: [
      { label: '防止 iPhone 夜间充电自动 iCloud 备份偷跑机场流量', href: '/articles/ios-icloud-backup-exclusion-proxy/' },
      { label: 'QUIC Connection ID 如何帮你抗住 Wi-Fi 切 5G 不断流', href: '/articles/wiki-quic-vs-tcp-connection-migration/' },
      { label: 'Android 与 iOS 移动设备调优汇总', href: '/clients/mobile/' },
    ],
    faqs: [
      { q: '为什么我在 iPhone 设置了「无线局域网助理」关闭，切进电梯又出来代理还是有时会卡 3 秒？', a: '从完全无信号恢复到 5G 时，底层物理基站重新分配公网 IP 地址，原本基于固定四元组源 IP 建连的传统 TCP 代理隧道必须重新发起三次握手+TLS 协商（即便是专线也需要数次往返）。如果所用核心品牌支持 Hysteria 2 等基于 QUIC 的协议，连接迁移能把恢复时间压至零感知甚至不断开现有下载。' },
      { q: 'iOS 的「专注模式」或者「低电量模式」也会同样切断代理软件吗？', a: '「低电量模式」确实会限制非核心应用的后台活动频率与自动订阅更新，在极端低电量（低于 20%）下可能引起个别依赖定期刷新的组件变慢，但只要当前处于用户主动点开的联网隧道状态，iOS `NetworkExtension` 仍会继续维持基本的系统路由转发不会立刻主动卸载 VPN。' },
    ],
  },
  {
    id: 'ART-067',
    slug: 'ios-icloud-backup-exclusion-proxy',
    title: 'iPhone 连上代理后夜间充电 iCloud 整机备份暴走消耗机场流量？备份分流规避',
    summary: '解释大量 iPhone 用户睡一觉醒来突然收到“机场当月 100GB 已用尽”告警的常见真相——夜间充电连 Wi-Fi 触发的 iCloud 备份与相册同步错走了代理隧道！提供彻底的 Apple CDN 直连白名单写法。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/mobile/',
    diagramId: 'DIAG-10',
    primaryKeyword: 'iPhone iCloud备份 走机场流量',
    relatedBrandIds: ['jilian', 'huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '凌晨两点“流量暗杀”的真实路径还原',
        paragraphs: [
          '苹果设备有一项极度贴心却暗藏代价的系统默认机制：每当你的 iPhone 接入电源线、处于锁屏待机状态且连接在 Wi-Fi 下（通常就是半夜睡觉充电时），系统会自动静默拉起 `backupd` 与 `cloudd` 进程，将手机里白天新拍的几十 GB ProRAW 照片、微信聊天备份与应用数据通过 HTTPS 上传至 iCloud 存储后端。',
          '虽然苹果在中国大陆（云上贵州）为境内账号提供了直连极快的服务器集群，但如果你的规则列表不够完整（或者你在机场开了过宽的“Apple 全部走代理”甚至忘了在夜间切换回 Rule 模式而不小心挂在 Global 全局），这几十 GB 的加密备份数据流就会瞬间涌入你的机场节点！若是碰巧节点再带 2× 倍率，一夜之间就能把 100GB 月套餐直接清零！',
        ],
        bullets: [
          '排查证据：早晨在机场客户端后台看到夜间上传/下载记录里 `*.icloud-content.com`、`metrics.icloud.com` 或 `gateway.icloud.com` 出现数十 GB 异常并发记录。',
          '高危误区：很多人以为“我在国内用国区 Apple ID，所以应该会自动直连吧？”——一旦你的分流规则把苹果域名整包丢进 `Proxy`，或者规则文件缺少 `icloud-content.com` 等专用大体积传输子域，流量照样绕海外节点兜一圈！',
        ],
      },
      {
        heading: 'Shadowrocket / Loon / Stash / Mihomo 必配苹果 CDN 直连豁免清单',
        paragraphs: [
          '无论你手里拿的是 60GB 入门包还是 300GB 大流量包，养成在配置最顶部锁定苹果内容分发直连的习惯，不仅能守住流量钱包，本地相册加载和系统更新下载速度也能回到满速宽带。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '苹果生态大文件上传下载（iCloud / App Store / OTA）强制直连白名单（YAML）',
          code: `rules:
  # 优先锁定苹果数据备份与大文件传输域名全部强制直连（须置于通用国外域 rules 之前！）
  - DOMAIN-SUFFIX,icloud-content.com,DIRECT
  - DOMAIN-SUFFIX,mzstatic.com,DIRECT
  - DOMAIN-SUFFIX,updates.cdn-apple.com,DIRECT
  - DOMAIN-SUFFIX,swcdn.apple.com,DIRECT
  - DOMAIN-SUFFIX,appldnld.apple.com,DIRECT
  - DOMAIN-SUFFIX,iosapps.itunes.apple.com,DIRECT
  # 国区云上贵州及国内苹果 CDN 集群标识匹配
  - DOMAIN-SUFFIX,icloud.com.cn,DIRECT
  - DOMAIN-SUFFIX,apple-cloudkit.com,DIRECT`,
        },
      },
      {
        heading: '如果是外区 Apple ID 用户该怎么处理 iCloud 备份',
        paragraphs: [
          '对于使用美区或港区 Apple ID 的特定用户，云端数据确实存储在境外苹果机房，但也完全不必全量压在常规代理流量上。',
        ],
        bullets: [
          '外区账号常规直连测试：苹果官方境外 iCloud 服务器在国内宽带环境下虽然不如云上贵州快，但日常夜间挂机直连一般依然可用，将 `icloud-content.com` 直连放行能保住全部机场月付额度！',
          '绝对不要在 Global（全局模式）下插着电去睡觉：手机不用的时候尽量切换至 Rule 规则模式，或给 Shadowrocket / Surge 配置基于定时或快捷指令的夜间分流切换。',
        ],
      },
    ],
    references: [
      { title: 'Apple Support: About iCloud Data Security & Domains', url: 'https://support.apple.com/en-us/102651' },
      { title: 'Apple Support: Use Apple products on enterprise networks (Hostnames & Ports)', url: 'https://support.apple.com/en-us/101555' },
    ],
    internalLinks: [
      { label: '大流量场景防偷跑：Steam / Windows Update 直连规避', href: '/articles/monthly-traffic-demand-4-personas-calc/' },
      { label: '高倍率下载账单反算：30GB 为何扣 90GB', href: '/articles/high-multiplier-download-bill-reverse-math/' },
      { label: 'iPhone 低数据模式影响与健康省流指南', href: '/articles/ios-cellular-5g-low-data-mode-impact/' },
    ],
    faqs: [
      { q: '为什么明明把 `icloud.com` 设了 `DIRECT`，深夜备份照片还是走了代理？', a: '苹果的元数据校验走 `icloud.com`，但真正扛起几十 GB 图片块、备份包体上传下载的后端 CDN 主域名是 `*.icloud-content.com`、`*.apple-cloudkit.com` 以及各类 `fe*.icloud.com` / `cvws.icloud-content.com`！漏配 `icloud-content.com` 就是 90% 用户依然漏流的原因。' },
      { q: '在 iOS 客户端开着 `Rule` 模式时，系统自带的 App Store 下载软件走直连吗？', a: '只要你的规则集包含了 `iosapps.itunes.apple.com` 与 `mzstatic.com` 直连，绝大多数常见应用下载和更新都会满速直连本地宽带。如遇到偶尔下载外区独占软件缓慢，仅在点击下载那几秒手动打开或切换规则即可，下完及时调回避免大更新偷流。' },
    ],
  },
];
