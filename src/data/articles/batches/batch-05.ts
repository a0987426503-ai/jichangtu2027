import type { PillarArticle } from '../pillars-part1';

export const BATCH_05_ARTICLES: PillarArticle[] = [
  {
    id: 'ART-068',
    slug: 'cross-platform-karing-backup-sync',
    title: 'Karing 跨五端配置同步实战：WebDAV 加密备份与 sing-box 内核统一规则集',
    summary: '详述如何在 Windows、macOS、Linux、iOS 和 Android 五大终端借助开源多端客户端 Karing 及私有 WebDAV 服务器实现分流规则、节点选组与偏好配置的端到端安全同步。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/mobile/',
    diagramId: 'DIAG-09',
    primaryKeyword: 'Karing 多端同步 WebDAV',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'langwang'],
    sections: [
      {
        heading: '为什么传统机场用户换台新设备就要重新配一小时规则',
        paragraphs: [
          '绝大多数人手头往往混用着不同技术栈的客户端：台式机跑 Clash Verge Rev（Mihomo 内核），出差带着 iPhone 用小火箭，备机 Android 装 v2rayNG。三个阵营的配置格式、规则写法与策略分组各自互不兼容，每次新增一条固定 AI 策略规则或排除一个新内网域，都要在三四台设备上依次手工翻找编辑。',
          'Karing 的核心设计思路是用一套跨平台 Flutter 界面底层封装单一统一的 `sing-box` 内核覆盖五大常见系统，并在设置内建 WebDAV 增量备份与恢复通道。配合坚果云、群晖 NAS 或本地自建轻量 Caddy WebDAV 服务，你就能在一处调整规则组，其余四台终端一键拉取完成同步——并且因为使用 sing-box `.srs` 规则集，iOS 50MB 内存约束也能轻松达标。',
        ],
        bullets: [
          '内核一致性红利：全平台共享同一套 `sing-box` 路由判断树，消除了在电脑测试生效而在手机换核心突然失效的差异。',
          'WebDAV 安全原则：强烈建议使用带 HTTPS 加密的自托管私有 WebDAV（如群晖/fnOS 内网或 Caddy+BasicAuth）或开启 Karing 备份文件密码口令，避免敏感机场订阅链接明文暴露在公共网盘。',
        ],
      },
      {
        heading: 'Karing 对接 NAS/Caddy WebDAV 的最小安全同步配置',
        paragraphs: [
          '如果你家里已经有运行群晖、飞牛 fnOS 或 Docker 的本地小主机，自己拉一个轻量单容器 WebDAV 并绑定高强随机密码，是零云盘泄露风险的同步底座。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '本地家庭服务器快速部署加密 WebDAV 服务供 Karing 同步使用（Docker Compose YAML）',
          code: `services:
  karing-webdav:
    image: hacdias/webdav:latest
    container_name: karing-webdav
    restart: unless-stopped
    ports:
      - "127.0.0.1:6065:6065"
    volumes:
      - ./webdav-data:/data
      - ./config.yaml:/config.yaml:ro`,
        },
      },
      {
        heading: '跨端同步中常见冲突与恢复注意事项',
        paragraphs: [
          '全端共享同一份配置快照虽然便利，但各操作系统的网卡与分应用逻辑仍存有本地差异，同步覆盖时需留意以下两点。',
        ],
        bullets: [
          '备份还原默认包含机场订阅链接（Profile）以及规则开关：跨电脑还原至手机后，建议手工复查一遍 Android 端的「分应用绕过列表」（因为桌面端没有安卓包名）。',
          '防止老旧版本反向覆盖新版：当在主电脑端调整完成新规则后立刻点「上传覆盖到 WebDAV」，然后在新设备上点击「下载并覆盖本地」，切忌两台机器改完各自点击上传造成版本互盖。',
        ],
      },
    ],
    references: [
      { title: 'Karing Official Cross-Platform Client Documentation', url: 'https://karing.app/en/' },
      { title: 'RFC 4918 HTTP Extensions for Web Distributed Authoring (WebDAV)', url: 'https://www.rfc-editor.org/rfc/rfc4918' },
    ],
    internalLinks: [
      { label: '三大现代 Windows 客户端架构与内存横向评估', href: '/articles/windows-flclash-vs-sparkle-vs-karing/' },
      { label: 'Stash 与 Clash Verge 跨端 YAML 覆写同步写法', href: '/articles/ios-stash-geoip-remote-sync/' },
      { label: '群晖 DSM 7.2 走旁路由后外网 DDNS 与反代修复', href: '/articles/synology-dsm7-ddns-reverse-proxy-conflict/' },
    ],
    faqs: [
      { q: '使用第三方免费网盘提供的 WebDAV 给 Karing 同步安全吗？', a: '因为全备份档案内部可能包含你的机场原订阅链接（内含账户消费认证 Token）与自定义规则，如果一定要借用公网第三方网盘的 WebDAV，请务必在本地客户端或服务端提前开启端到端密码加密功能；长远看自用 NAS 或内网设备是最理想选择。' },
      { q: 'Karing 能同时导入标准 Clash YAML 订阅和单节点 VLESS 链接吗？', a: '可以，Karing 原生自带转换适配层，可以解析 Clash / Mihomo YAML、v2ray Base64 以及原生 sing-box JSON 订阅并合并进统一的策略组中调度。' },
    ],
  },
  {
    id: 'ART-069',
    slug: 'desktop-client-tray-gpu-memory-tuning',
    title: 'Electron / Tauri 代理客户端（Verge/FlClash）在低配机上的渲染进程内存优化技巧',
    summary: '针对 8GB 内存老款轻薄本或常年开机不关的办公工作站，实操排查并压低 Clash Verge Rev、Mihomo Party 及 FlClash 图形客户端高达数百 MB 的内存驻留与 GPU 渲染占用。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C2',
    hubPath: '/clients/windows/',
    diagramId: 'DIAG-05',
    primaryKeyword: 'Clash Verge 内存占用高 优化',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '占用 400MB 内存的其实不是代理核心，而是隐藏在后台的 WebView 渲染器',
        paragraphs: [
          '打开 Windows 任务管理器或 macOS 活动监视器查看代理客户端内存占用时，很多读者会惊讶地发现：那个转发流量的 `mihomo.exe` 进程明明只占用了 `28MB–45MB`，旁边的 GUI 主界面和 `WebView2` / `Electron Helper` 却长期挂着 `250MB–500MB` 甚至更多内存。',
          '根本原因分为前端界面与内核加载两层：在前端层面，诸如 Mihomo Party 这类基于 Electron（完整内嵌 Chromium）或基于 Tauri WebView2 渲染实时高频滚动的连接日志表格（Connections WebSocket 推送）时，即使你点击“X”关闭窗口最小化到右下角托盘，有些 GUI 为追求秒开仍将整个浏览器渲染实例与 GPU 显存缓存留在后台不释放；在内核层面，如果没开启压缩算法且同时订阅了一堆庞大的冗余规则，Go GC 在未及时回收前同样多占百兆内存。',
        ],
        bullets: [
          '前端渲染省内存法：点击窗口关闭最小化到托盘后开启“静默模式 / 销毁主窗口仅保留核心服务”（Verge Rev 称之为静默启动/关闭销毁 WebView 选项），可瞬间让 GUI 进程降至接近 `0–15MB`！',
          '内核压内存法：在全局覆写启用 `geodata-loader: memconservative` 与二进制 `.mrs` 规则替代百兆纯文本大列表。',
        ],
      },
      {
        heading: '低配桌面机核心内存压缩与日志收敛 YAML 覆写配置',
        paragraphs: [
          '以下几行内核优化参数适用于全部基于 Mihomo 的现代桌面前端，能在 8GB 老笔记本上让后台网络核长年保持低占用不卡顿。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 核心低内存占用调优配置片段（YAML）',
          code: `# 1. 启用保守内存型 GeoData 前缀树加载器，省下约 40-70MB 内存
geodata-loader: memconservative
geodata-mode: true
# 关闭无休止调试日志，降低 GUI 实时前端 WebSocket 消息缓冲压力
log-level: warning
# 如不频繁切线，避免保留超大冗余缓存历史
profile:
  store-selected: true
  store-fake-ip: false`,
        },
      },
      {
        heading: 'Electron / Tauri 客户端额外防显存溢出（GPU 黑屏/卡帧）设置',
        paragraphs: [
          '部分老集显核显机器在使用桌面 GUI 时出现窗口黑屏、拖动掉帧或唤醒后 GPU 占用暴涨，一般两项开关即可消除。',
        ],
        bullets: [
          '开启客户端内置「轻量模式（Lightweight Mode）」：多数现代 UI 如 Clash Verge Rev / Sparkle 均在「设置 -> 界面设置」内置轻量模式，挂机超过设定分钟数后自动摧毁前端渲染窗口，需要切换节点再双击托盘图标毫秒唤起。',
          '禁用或重启硬件加速（Electron 系）：遇到双屏缩放黑屏或显卡驱动不兼容导致的显存泄露时，可通过启动参数 `--disable-gpu` 切回纯软渲（对轻量轻量轻量托盘面板无明显卡顿感）。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo Geodata-Loader Configuration Documentation', url: 'https://wiki.metacubex.one/config/general/' },
      { title: 'Tauri Architecture Overview & WebView Resource Footprint', url: 'https://v2.tauri.app/concept/architecture/' },
    ],
    internalLinks: [
      { label: '深入解析 memconservative 与 .mrs 二进制规则省内存差', href: '/articles/mihomo-geodata-loader-memconservative/' },
      { label: 'macOS 使用 launchd 跑纯无界面后台核心（极致 30MB 方案）', href: '/articles/macos-launchd-user-agent-tun-daemon/' },
      { label: '三大新生代客户端 FlClash / Sparkle / Karing 对比', href: '/articles/windows-flclash-vs-sparkle-vs-karing/' },
    ],
    faqs: [
      { q: '关闭了 GUI 窗口并启用「轻量模式」把渲染界面销毁后，代理会跟着断开吗？', a: '完全不会断开！所有现代代理客户端都采用“界面 UI + 后台 Core 守护进程”解耦架构，轻量模式销毁的只是画图表按钮的前端 WebView 窗口进程，底层负责转发流量的 `mihomo` 核心继续全速在后台服务你的网页和终端。' },
      { q: '为什么我在 Windows 上看任务管理器 `Clash Verge` 的内存一直稳定 30MB，打开面板切节点的一瞬间跳到 180MB？', a: '这正是轻量模式与按需加载的正常工作表现。打开界面点击切换节点需要拉起本地 WebView2 渲染页面，用完关闭窗口数十秒后它会再次自动回收释放内存。' },
    ],
  },
  {
    id: 'ART-070',
    slug: 'client-rollback-and-changelog-check',
    title: '代理客户端版本升级翻车怎么回退？保留旧版安装包与配置备份的标准化目录',
    summary: '讲解自动热更新客户端遇到“新版内核 BUG 断网”“新 UI 崩溃无法启动”时如何毫秒无损降级回退，给出规范的本地离线归档目录设计、配置快照备份命令与更新前必看核查习惯。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C2',
    hubPath: '/clients/windows/',
    diagramId: 'DIAG-05',
    primaryKeyword: 'Clash 客户端 升级失败 回退',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为什么盲目在软件里点「立即升级」可能把正在用的稳定配置一起升级挂掉',
        paragraphs: [
          '开源网络客户端更新极快，有时前一天某个大版本更新调整了底层配置文件架构格式（典型如 sing-box 1.11 迈向 1.12 废弃老 DNS 字段、或者 GUI 修改了默认 `service-mode` 安装目录与服务名），有时则因为打包漏掉 `wintun.dll` 签名或热更新中断，导致用户刚一点完“自动更新并重启”，旧的能用的环境瞬间启动失败且上不了外网——连再打开 GitHub 去翻上一版安装包都已经陷入断网死胡同。',
          '老练运维的日常铁律永远是：升级任何核心工具之前，本地磁盘固定留好“上一版确定稳定能跑通的安装包二进制 + 升级前那一分钟导出的完整可读配置文件夹备份”。一旦新版翻车，无需连外网即可在 60 秒内完成无痛离线回档恢复工作。',
        ],
        bullets: [
          '升级前双核查：读一遍官方 GitHub Releases 里标注的 `Breaking Changes`（破坏性变更），千万不要在准备开重要远程会议前五分钟点“更新并重启”！',
          '版本兼容性：跨大版本降级回退时，不能只覆盖回旧可执行文件，有时新版程序已经往 `%APPDATA%` 写入了旧程序读不懂的新字段 JSON，必须同步拿升级前备份的配置覆盖回去。',
        ],
      },
      {
        heading: '建立跨平台本地安全备份归档目录与 PowerShell 快照脚本',
        paragraphs: [
          '无论使用的是 Clash Verge Rev、Mihomo Party 还是 v2rayN，在非系统盘（如 `D:\\NetArchive\\`）建立如下标准化离线避难目录，并通过一行命令在更新前打包一份配置快照。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: '更新前一键备份核心配置目录（以 Verge Rev 默认配置目录为例，PowerShell）',
          code: `$BackupRoot = "D:\\NetArchive\\ProxyBackups"
$Stamp = Get-Date -Format "yyyyMMdd-HHmm"
$Target = Join-Path $BackupRoot "verge-config-$Stamp"

New-Item -ItemType Directory -Force -Path $Target | Out-Null

# 备份用户态配置目录（不同客户端请对应替换目录，如 %APPDATA%\\mihomo-party）
$Src = Join-Path $env:APPDATA "io.github.clash-verge-rev.clash-verge-rev"
if (Test-Path $Src) {
  Copy-Item -Path "$Src\\*" -Destination $Target -Recurse -Force
  Write-Host "配置快照已完成归档至: $Target"
}`,
        },
      },
      {
        heading: '升级彻底崩坏时的标准四步回退挽救顺序',
        paragraphs: [
          '真遇上了点击新安装包后打开报错、界面白屏或者 TUN 彻底不工作且无法连 GitHub 下载旧版时，严格照顺序操作。',
        ],
        bullets: [
          '第一步（清理残余占用）：先通过任务管理器彻底结束新版挂起的 GUI 与残留 `mihomo`/`sing-box` 进程；若系统代理开启着导致国内都打不开，先在 Windows 网络设置手动关闭代理开关。',
          '第二步（卸载坏服务）：如果安装了系统服务，利用客户端包内自带或服务管理卸载旧残留 Service。',
          '第三步（覆盖恢复快照）：将你的本地归档快照目录中的配置拷回原位置，再双击你提前保存好的“上一个历史稳定版”离线安装器重新覆盖安装。',
          '第四步（关闭自动强更新提示）：在客户端设定取消“启动自动下载热更新”，保持手控版本节奏。',
        ],
      },
    ],
    references: [
      { title: 'Semantic Versioning 2.0.0 Specification (Breaking Changes)', url: 'https://semver.org/' },
      { title: 'sing-box Migration & Deprecation Changelogs', url: 'https://sing-box.sagernet.org/migration/' },
    ],
    internalLinks: [
      { label: '如何校验官方发布包 SHA-256 避免遭遇虚假安装包', href: '/articles/cosign-sigstore-client-supply-chain/' },
      { label: '重装时遭遇 Wintun 驱动幽灵残留清理办法', href: '/articles/windows-wintun-driver-ghost-cleanup/' },
      { label: '三大桌面客户端架构对比与迁移参考', href: '/articles/windows-flclash-vs-sparkle-vs-karing/' },
    ],
    faqs: [
      { q: '为什么我在 Windows 上降级装回旧版代理软件时弹出警告说“不能用低版本覆盖高版本”，必须先卸载吗？', a: '很多 NSIS 或 MSI 安装包为了防止误降级会拦截直接覆盖高版本号。正确流程是先“导出或备份配置目录 -> 在控制面板正常卸载新版本 -> 清空残余服务 -> 还原备份的配置目录 -> 安装保存好的旧版离线安装包”。' },
      { q: '配置目录备份里含着我各家机场订阅链接吗？放在电脑硬盘本地安全吗？', a: '是的，配置文件内直接存着你各家核心机场的完整订阅 Token 与本地日志。备份目录请务必只放在你本人的加密个人磁盘中，切忌随手同步到未加密码的公开云盘分享文件夹中！' },
    ],
  },
  {
    id: 'ART-073',
    slug: 'vlan-isolation-iot-guest-proxy-gateway',
    title: '家庭组网安全拓扑：用 VLAN 隔离智能家居 IoT、访客网络与需要代理的办公区',
    summary: '为全屋智能家庭与 HomeLab 工程师梳理高标准网段架构：通过 802.1Q VLAN 将访客设备、智能家电摄像头、PT 下载 NAS 与需要代理的日常办公网段在网关路由层彻底隔断。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-13',
    primaryKeyword: 'VLAN 隔离 代理网关 拓扑',
    relatedBrandIds: ['shanyue', 'feiv', 'huanqiuti'],
    sections: [
      {
        heading: '把全屋设备全塞在 `192.168.1.0/24` 单一平面的三大隐患',
        paragraphs: [
          '当家里既有需要随时顺滑拉 GitHub 与使用 해외 AI 的开发主机、又有几十个闭源低成本品牌智能插座和监控摄像头，再加上朋友来访临时扫码连 Wi-Fi、以及深夜全速狂奔 PT 的 NAS 时，把几十台设备混在一个单扁平二层广播域里会导致三个灾难性问题。',
          '第一，如果开启旁路由全屋接管，任何不兼容的智能家电（如依赖国内云心跳的米家传感器、海康摄像头）都可能在代理异常时全屋掉线，同时无辜损耗代理计算资源和连接追踪表；第二，访客临时借网如果与主力软路由同一网关，哪怕你做好了禁止入站策略，潜在的风险连接仍可能通过本地网关消耗昂贵的高优先级机场额度；第三，缺乏东西向隔离时，一旦任意物联网固件漏洞被利用，攻击者可直接横向扫描办公 PC 与代理控制台接口。',
        ],
        bullets: [
          'VLAN 10（Trust / Office 主力办公网 `10.10.10.0/24`）：配置指向或集成透明代理网关，走核心高质量 IEPL/IPLC 专线出口，允许访问内网 NAS。',
          'VLAN 20（IoT 智能家居专网 `10.10.20.0/24`）：纯直连出主路由光猫宽带，**绝对不经过任何代理内核**，防火墙禁止其主动访问 VLAN 10。',
          'VLAN 30（Guest 访客网络 `10.10.30.0/24`）：独立限速直连公网，完全隔离于内部所有私网子网与代理端口之外。',
        ],
      },
      {
        heading: 'OpenWrt / 网管交换机配合多子网防火墙分流策略参考',
        paragraphs: [
          '在核心主路由（支持 802.1Q VLAN 的 OpenWrt 或 RouterOS + 网管交换机/支持多 SSID 绑 VLAN 的 AP）上，最直接的工程思路是只在 VLAN 10 接口挂载策略路由或透明代理规则，让其他 VLAN 天然保持纯净物理线路直通。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '多 VLAN 网关代理出口策略逻辑声明（YAML 示意配置）',
          code: `# 在软路由旁接代理内核端针对源子网进行源头防线保护
rules:
  # 哪怕交换机转发发生意外泄漏，在规则最顶部兜底强制 IoT 与 Guest 子网全直连或拒入代理通道
  - SRC-IP-CIDR,10.10.20.0/24,DIRECT
  - SRC-IP-CIDR,10.10.30.0/24,REJECT
  # 仅 Trusted 主力办公网段进入现代规则分流逻辑
  - SRC-IP-CIDR,10.10.10.0/24,Main-Routing-Entry`,
        },
      },
      {
        heading: '保留苹果 HomeKit / AirPlay 跨 VLAN 发现的细节',
        paragraphs: [
          '当你真的把 HomePod / 智能音箱放进 VLAN 20 而手机留在 VLAN 10 时，广播域隔离会默认拦断跨网段 `mDNS` 发现，按如下补齐即可兼顾安全与便捷。',
        ],
        bullets: [
          '部署 Avahi mDNS Reflector（或 OpenWrt `umdns` 跨接口中继）：仅放通 UDP 5353 发现报文在 Trust 与 IoT 之间有限反射，而不开放整个双向互访网段。',
          '在防火墙设置允许 Trust(10) -> IoT(20) 新建连接放行，而 IoT(20) -> Trust(10) 仅允许 `ESTABLISHED,RELATED` 回包通过。',
        ],
      },
    ],
    references: [
      { title: 'OpenWrt VLAN Configuration & DSA Switch Architecture', url: 'https://openwrt.org/docs/guide-user/network/vlan/switch_configuration' },
      { title: 'IEEE 802.1Q Virtual LAN Standard Overview', url: 'https://standards.ieee.org/ieee/802.1Q/10323/' },
    ],
    internalLinks: [
      { label: '一个路由器开双 Wi-Fi：主网直连与副网全屋出国', href: '/articles/openwrt-multi-vlan-per-ssid-proxy/' },
      { label: '米家涂鸦智能设备走旁路由莫名离线排查', href: '/articles/smart-home-xiaomi-tuya-direct-rules/' },
      { label: 'Apple TV HomeKit mDNS 5353 失效修复', href: '/articles/apple-tv-homepod-thread-mdns-bypass/' },
    ],
    faqs: [
      { q: '家里只有光猫和普通不支持 VLAN 的家用无线路由器，也能做到手机和智能家电分开吗？', a: '如果没有网管交换机或支持多 SSID VLAN 的 AP 硬件，无法做硬二层物理 VLAN 隔离；最接近的低成本替代做法是通过 OpenWrt DHCP 的 MAC 静态绑定配合不同的 `tag` 下发网关（即「Option 3/6 局部走旁路由」），让需要代理的电脑手机网关指旁路由，其余默认指回普通直连主路由。' },
      { q: '在 OpenWrt 上启用 VLAN 拆分之后，透明代理性能会掉速吗？', a: '802.1Q VLAN Tag 处理在现代 Linux 内核与千兆以太网口上仅占用可忽略的几个 CPU 时钟周期，绝大部分性能瓶颈还是源自代理流量自身的 AES/ChaCha20 加解密；只要软路由开启合理核心配置，千兆满载跑 VLAN 毫无压力。' },
    ],
  },
  {
    id: 'ART-074',
    slug: 'mikrotik-routeros-container-mihomo',
    title: 'MikroTik RouterOS v7 原生 Container 部署 Mihomo/sing-box 与策略路由实战',
    summary: '面向 RB5009 / CCR / x86 CHR 等 MikroTik RouterOS v7 用户，利用原生 `container` 包配合独立 `veth` 接口、Mangle 打标与 Routing Rule 部署零额外硬件的高稳透明代理网关。',
    updatedAt: '2026-12-10',
    readingMinutes: 8,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-31',
    primaryKeyword: 'RouterOS 容器 Mihomo',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'langwang'],
    sections: [
      {
        heading: 'RouterOS v7 原生容器架构：为什么能直接替代额外挂一台旁路由盒子',
        paragraphs: [
          '长期以来使用 MikroTik RouterOS (ROS) 作为核心硬路由的工程师在需要透明代理时往往不得不在旁边多挂一台物理 Linux 或 OpenWrt 旁路由盒子来跑内核，既多耗一份电源又引入旁路非对称链路复杂性。自 RouterOS v7.4+ 引入正式的 OCI `container` 功能后，只要路由器芯片属于 ARM/ARM64/x86 架构且闪存/外置 USB 空间充足（典型如热门高性价比 RB5009），就能在 RouterOS 内部直接拉起一个只有十几 MB 体积的 `mihomo` 或 `sing-box` 容器！',
          '配合我们上方图 `DIAG-31` 所示的两层隔离逻辑，成功运行 RouterOS 容器的关键在于**绝不能让容器自身的出站加密流量再次跌入路由器抓包打标的环路**。因此必须新建一个与现有内网 `bridge-lan` 逻辑解耦的独立子网 `veth-proxy` 接口（如 `172.18.0.2/24`），并利用独立的路由表（Routing Table）加 Mangle 防火墙列表精准导流需要出国的流量包！',
        ],
        bullets: [
          '前置前提条件：必须在 MikroTik 官网额外下载对应架构的 `container.npk` 扩展包上传启用，且需通过 `/system/device-mode/update container=yes` 按说明书物理断电或确认按钮激活容器运行权限。',
          '防写穿闪存铁律：极度不建议把经常拉取大型 `.mrs` 规则库的容器持久层直接挂载在小容量路由器板载 NAND Flash！外插一个 USB 3.0 U 盘或高耐久 SSD 格式化为 ext4 并挂载至 `/usb1/` 才是长期运维规范。',
        ],
      },
      {
        heading: 'RouterOS v7 `veth` 与独立策略路由表 CLI 核心步骤',
        paragraphs: [
          '创建容器网口与专有路由表的标准 RouterOS 命令行指令如下，务必先建独立 `veth` 与独立转发表再启动内部 TUN/TPROXY 守护内核。',
        ],
        codeBlock: {
          lang: 'text',
          title: 'RouterOS v7 创建独立 veth-proxy 桥接、IP 与策略路由表 CLI 示例',
          code: `# 1. 为代理容器分配单独的虚拟以太网口及子网，彻底避开主 LAN 广播
/interface/veth/add name=veth-proxy address=172.18.0.2/24 gateway=172.18.0.1
/interface/bridge/add name=bridge-proxy
/interface/bridge/port/add bridge=bridge-proxy interface=veth-proxy
/ip/address/add address=172.18.0.1/24 interface=bridge-proxy

# 2. 创建一条专指向容器内部 TUN/TPROXY 网关地址的独立路由表
/routing/table/add name=to-proxy fib
/ip/route/add dst-address=0.0.0.0/0 gateway=172.18.0.2 routing-table=to-proxy

# 3. 务必给容器出口到外网设置 NAT 伪装，否则容器连不上你核心机场国内入口！
/ip/firewall/nat/add chain=srcnat src-address=172.18.0.0/24 action=masquerade

# 4. 规则防环：容器自己发往外部的机场连接（源 IP 为 172.18.0.2）永远走 main 主表，绝对不可重新导回 to-proxy！`,
        },
      },
      {
        heading: '容器内 Mihomo 核心的精简运行配置注意点',
        paragraphs: [
          '在容器内部挂载的 `config.yaml` 与普通旁路由类似，但要留意两点以保障高稳定性与极速响应。',
        ],
        bullets: [
          '利用 `ip/firewall/address-list` + `mangle prerouting` 仅把非国内大白名单（或者利用内网指定的某几台开发者 PC IP / 特定需要代理的外部网段）打上 `routing-mark=to-proxy`，既把海量 P2P 与国内视频流全部在 ROS 硬件直通线速放过（支持 FastTrack 加速不受影响！），又确保代理容器 CPU 占用压至最低。',
          '容器 DNS 分流对齐：可以通过 ROS `/ip/dns` 静态转发或 Mangle 对需要分流设备的 53 查询转发至 `172.18.0.2`，配合容器内部的 `fake-ip` 防污染防泄漏。',
        ],
      },
    ],
    references: [
      { title: 'MikroTik Documentation Manual: RouterOS v7 Reference Portal', url: 'https://manual.mikrotik.com/' },
      { title: 'Linux Kernel Docs: Virtual Ethernet (veth) & Routing Tables', url: 'https://docs.kernel.org/networking/vrf.html' },
    ],
    internalLinks: [
      { label: 'PVE LXC 部署 sing-box 轻量独立网关对比参考', href: '/articles/pve-lxc-sing-box-lightweight-gateway/' },
      { label: '家庭多 VLAN 隔离与策略路由设计规范', href: '/articles/vlan-isolation-iot-guest-proxy-gateway/' },
      { label: '软路由与 HomeLab 拓扑方案汇总', href: '/clients/openwrt/' },
    ],
    faqs: [
      { q: '为什么我在 RouterOS 开了 `FastTrack Connection` 之后，明明配了 Mangle 标记却发现部分设备流量不走容器？', a: '这是一个经典的 ROS 机制特性！RouterOS 默认的 `fasttrack-connection` 防火墙规则会直接让已建立连接的包跳过包含 Mangle 标记在内的慢速包检视流，导致带有路由标记的流失去选表机会。解决方法是在你的默认 `fasttrack` 规则条件上加上反向限制，或仅对不需打标的国内主线连接启用 FastTrack，让打 `to-proxy` 标记的连接避开 FastTrack 即可。' },
      { q: '我的老款 MikroTik hEX (MMIPS 架构) 支持原生跑 Container 容器吗？', a: '非常遗憾，截至目前 MikroTik Container 仅正式支持 ARM、ARM64 以及 x86 (CHR/PC) 架构！像采用 MIPS/MMIPS CPU 且仅有 16MB 闪存的传统老 hEX 无法在机内直接运行容器，仍需外挂一台百元 R2S 或 N100 小主机做旁路由，或直接换上 RB5009 一步到位。' },
    ],
  },
  {
    id: 'ART-075',
    slug: 'synology-dsm7-ddns-reverse-proxy-conflict',
    title: '群晖 DSM 7.2 走软路由网关后外网 DDNS 与 Lucky/FRP 穿透失效？非对称回程修复',
    summary: '深度解剖“给群晖 NAS 把网关改成 OpenWrt 旁路由后，家里局域网能提速下载 Docker，却导致公司外网连不上家中 DDNS 域名与反代端口”的典型非对称路由死局与三步解法。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-14',
    primaryKeyword: '群晖 走旁路由 DDNS 打不开',
    relatedBrandIds: ['feiv', 'huanqiuti'],
    sections: [
      {
        heading: '进门走主路由、出门拐进旁路由：为什么外网连接卡在 SYN-ACK',
        paragraphs: [
          '当你的宽带在家里接了一台拨号主路由（例如光猫/爱快 `192.168.1.1`），并做了一个端口映射把公网 `443` 或 `5001` 转发给局域网里一台群晖 NAS (`192.168.1.10`)；随后为了方便群晖拉 GitHub 和 Docker 镜像，你在群晖「网络设置」里把默认网关直接手工改填成了旁路由 OpenWrt (`192.168.1.2`)——外网穿透瞬间就挂了！',
          '数据流向瞬间扭曲成一个非对称死结：外部手机用 5G 流量请求你的家庭公网 DDNS -> 宽带主路由（`1.1`）接收转发包送给群晖（`1.10`）；群晖响应的 `SYN-ACK` 回包一看目的地址是公网手机 IP，便严格查自身默认网关，直接甩给了**旁路由**（`1.2`）！而旁路由要么在代理防火墙眼里把这记莫名其妙没经过自己的半开回包直接 `INVALID` 丢弃，要么即使经透明代理或转发回主路由再发出去，源地址转换状态对不上，外部手机端死活收不到合法三次握手回包，直接连接超时。',
        ],
        bullets: [
          '典型现象一：本地内网一切秒开，甚至 NAS 本机跑 `curl github.com` 飞快，但只要切换到 5G 公网 DDNS、IPv6 公网直连或者 Lucky/FRP 内网穿透全盘卡死。',
          '典型现象二：在旁路由启用了「SYN-FLOOD / 严格状态检测」或使用了与主路由不一致的 NAT Masquerade 规则。',
        ],
      },
      {
        heading: '三大工程根治方案对比与最优建议（含代理环境变量方案）',
        paragraphs: [
          '与其硬掰复杂易出错的非对称网桥路由，把群晖自身的入网网关交还给负责宽带与端口转发的主路由（`192.168.1.1`），而仅在“需要拉外部源的应用层面”让它连接旁路由提供的代理端口，是目前家庭 NAS 运维最稳零事故的做法！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '最稳方案：群晖默认网关改回主路由 1.1，仅用 DSM 控制面板代理与 Docker HTTP 代理走旁路由 1.2（YAML）',
          code: `# 在群晖 Container Manager / Docker 中仅为需要出国拉镜像的守护进程写入代理：
# /etc/systemd/system/pkg-ContainerManager-dockerd.service.d/http-proxy.conf (DSM 7.2+)
# 效果：DDNS 公网接入与端口回包走 192.168.1.1 线速无阻；仅容器拉镜像经 192.168.1.2:7897 出站
nas_network_role:
  gateway_ipv4: "192.168.1.1"
  ddns_and_port_forward_path: "MainRouter (Symmetric 1:1)"
  dsm_control_panel_proxy: "http://192.168.1.2:7897"
  container_pull_proxy: "http://192.168.1.2:7897"`,
        },
      },
      {
        heading: '若非要把群晖全流量网关留在旁路由，如何在旁路由补救非对称回程',
        paragraphs: [
          '假如你的网络架构强绑定所有终端（包括 NAS）都必须让默认网关指着旁路由，那就必须从路由表源头上消除不同口进出或者放开状态限制。',
        ],
        bullets: [
          '彻底消除旁路分叉：不要在主路由做端口映射直接穿进 `1.10`，改把主路由外部入站端口先映射给旁路由 `1.2`，再在旁路由做二次端口转发给群晖 `1.10`，强迫进出都只过旁路由这一道门，对称路径恢复即通！',
          '检查群晖后台「控制面板 -> 安全性 -> 开启多网关兼容（启用多网关/IPv4 路由回复检查）」或在防火墙核对是否屏蔽了跨网段内网返包。',
        ],
      },
    ],
    references: [
      { title: 'Synology Knowledge Center: DSM Network & Proxy Settings', url: 'https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_network_general' },
      { title: 'Linux Kernel Routing & Asymmetric Path Issues (rp_filter)', url: 'https://www.kernel.org/doc/html/latest/networking/ip-sysctl.html' },
    ],
    internalLinks: [
      { label: '国产飞牛 fnOS Docker 代理与 PT 下载隔离教程', href: '/articles/fnnas-fnos-docker-proxy-and-pt-bypass/' },
      { label: 'Unraid macvlan (br0) 容器走旁路由互通修复', href: '/articles/unraid-docker-br0-macvlan-gateway-fix/' },
      { label: 'OpenWrt 单臂旁路由零环路架构剖析', href: '/articles/openwrt-bypass-gateway-dhcp-option-3-6/' },
    ],
    faqs: [
      { q: '为什么群晖的默认网关改回主路由 `192.168.1.1`，只在控制面板里填「代理服务器 `192.168.1.2:7897`」，就能一边用 DDNS 一边顺畅刮削电影海报？', a: '因为填入控制面板系统代理后，DSM 系统升级、套件中心以及调用该代理栈的套件（如 Video Station/TMDB 查询）都会在应用层主动把请求发往 `1.2:7897` 出海；同时入站的外网 WebDAV、Photo 备份以及 DDNS 更新包全部沿着主路由 `1.1` 原路进原路出，完全杜绝了内核非对称丢包！' },
      { q: '那在群晖里用 Cloudflare Tunnel / Tailscale 做穿透也会因为改了旁路由网关掉线吗？', a: 'Cloudflare Tunnel 和 Tailscale 属于 NAS 主动对外建立加密出站隧道（Outbound Tunnel），即使网关在旁路由通常也能建连——但如果在旁路由分流不小心把 Tailscale 中继 DERP 或 Cloudflare 流量绕了远路甚至走慢线路，外网访问 NAS 传输文件延迟会急剧上升且白白消耗机场包月额度，因此强烈建议对这类内网穿透服务端域名保留 `DIRECT`。' },
    ],
  },
  {
    id: 'ART-076',
    slug: 'fnnas-fnos-docker-proxy-and-pt-bypass',
    title: '国产飞牛 fnOS 实战：容器镜像走代理加速与影视刮削直连/PT 流量彻底隔离',
    summary: '针对国产热门 NAS 系统飞牛 fnOS，演示如何让底层 Docker 拉取海外镜像和影视刮削器（TMDB/TVDB）走旁路由专线高速响应，同时死死锁住 qBittorrent / Transmission PT 上传下载流量不入机场隧道。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-14',
    primaryKeyword: '飞牛 fnOS 代理 分流',
    relatedBrandIds: ['feiv', 'shanyue', 'langwang'],
    sections: [
      {
        heading: 'NAS 用户同时开代理与跑 PT 下载的两大灾难隐患',
        paragraphs: [
          '飞牛私有云（fnOS）凭借原生的 Docker Compose 支持、极易上手的「飞牛影视（带自动刮削海报墙）」以及超轻硬件要求成为近期 HomeLab 家庭存储高频系统。随着用户把所有 Docker 镜像拉取和 TMDB 影视元数据刮削挂载到家庭旁路由出口后，最容易疏忽且后果严重的问题接踵而至：',
          '如果直接在 fnOS 网络接口把整台机器的默认网关直接指向开了全流量透明代理的旁路由，第一灾难是 **PT/BT 流量暴走偷跑机场套餐**：大量国内或海外做种 Peer 节点一旦经过纯 UDP/TCP 规则漏网进机场隧道，几个小时就能把 150GB 月度专线刷爆甚至因 P2P 滥用触发机场账号封控限制；第二灾难是 **国内宽带直连 PT 端口打洞被阻断**，做种上传速率瞬间归零、连接性变红甚至连带触发 PT 站点多 IP 异常警告！',
        ],
        bullets: [
          '最清晰安全的隔离哲学：fnOS 系统本身默认网关仍稳稳留在直连主路由（保住全速对称传输、公网 IPv6 直连 PT 做种以及内网穿透穿透能力）；**只有明确需要翻越的 Docker 守护进程拉取和影视刮削/特定应用容器，在各自配置里显式指向旁路由 HTTP 代理端口！**',
          '万一已将整机指过旁路由：必须在旁路由规则层彻底按高端口/容器源 IP/域名做死硬直连剥离。',
        ],
      },
      {
        heading: '飞牛 fnOS 下最干净的 Docker Daemon 独立代理 + PT 零干扰配置',
        paragraphs: [
          '由于 fnOS 底层基于标准 Debian，你可以直接利用系统控制面板里的 Docker 代理开关，或者精确编辑标准 `docker.service` drop-in，只加速镜像拉取，绝不波及正在跑着的 qBittorrent/Transmission 数据流。',
        ],
        codeBlock: {
          lang: 'ini',
          title: '/etc/systemd/system/docker.service.d/http-proxy.conf 精准加速拉取镜像而不污染容器内网',
          code: `[Service]
# 仅让 dockerd 守护进程拉取 ghcr.io / docker.io 镜像走局域网旁路由代理 (例: 192.168.1.2:7897)
Environment="HTTP_PROXY=http://192.168.1.2:7897"
Environment="HTTPS_PROXY=http://192.168.1.2:7897"
Environment="NO_PROXY=localhost,127.0.0.1,192.168.0.0/16,10.0.0.0/8,.corp,.local"`,
        },
      },
      {
        heading: '影视刮削器（TMDB）与 qBittorrent 隔离实战要点',
        paragraphs: [
          '当你的 qBittorrent 容器运行在 `host` 网络模式且宿主机默认网关在主路由时，它发往外网的所有 P2P 连接完全绕开旁路由直接从光猫宽带高速出去；而你若只需要某个刮削应用（如 MoviePilot / 飞牛影视 TMDB 请求）穿过代理，按如下方式隔离。',
        ],
        bullets: [
          '应用级显式填代理：在 MoviePilot、Sonarr、Jellyfin 等需要刮削的软件界面「网络/代理设置」里单独填写 `http://192.168.1.2:7897`，而让 qBittorrent/Transmission 容器代理输入框严格保持空白，彻底断开联系。',
          '如已在旁路由开全局透明接管整个 fnOS IP：请务必在 OpenWrt 旁路由防火墙或 Mihomo 配置中把你 PT 软件使用的特定监听端口（如 51413/45678）源端口全部设为 `DIRECT` 甚至在防火墙层直接 `RETURN` 不进透明劫持链！',
        ],
      },
    ],
    references: [
      { title: 'Docker Docs: Configure the Docker Daemon to use a Proxy Server', url: 'https://docs.docker.com/engine/daemon/proxy/' },
      { title: 'Linux Netfilter Prerouting Bypass for Specific Source Ports', url: 'https://wiki.nftables.org/' },
    ],
    internalLinks: [
      { label: '群晖 DSM 7.2 走旁路由后 DDNS 失效非对称修复', href: '/articles/synology-dsm7-ddns-reverse-proxy-conflict/' },
      { label: 'OpenWrt 多设备 P2P 导致 nf_conntrack 溢出的修复', href: '/articles/openwrt-conntrack-table-exhaustion-fix/' },
      { label: '飞V (#10) 大流量与家庭高负载备选档案', href: '/atlas/feiv/' },
    ],
    faqs: [
      { q: '改完 `/etc/systemd/system/docker.service.d/http-proxy.conf` 之后，为什么原本跑着的下载器容器流量也走代理了？', a: '放心！`dockerd` 的 systemd proxy 环境变量仅管后台拉取镜像（`docker pull`）动作，**不会**自动注入到你用 Docker Compose 运行起来的容器内部去（给容器内注入进程变量的是另一项 `~/.docker/config.json` 里的 `proxies` 字段）。所以只配 `docker.service.d` 不会影响到 qBittorrent！' },
      { q: '如果我的飞牛 NAS 上有些容器已经跑着，只想单独让飞牛原生桌面「飞牛影视」能顺利刮削出 TMDB 封面该怎么弄？', a: '最简单低侵扰的做法是在飞牛控制面板开启系统代理或把特定容器的环境变量设为旁路由代理，同时如果你使用 OpenWrt 旁路由全局分流且不想整机网关指向旁路由，可以用 `hosts` 或单域代理中继专门对接 `api.themoviedb.org`、`image.tmdb.org`，做到刮削秒出而 BT/PT 连看都不看代理一眼。' },
    ],
  },
  {
    id: 'ART-077',
    slug: 'unraid-docker-br0-macvlan-gateway-fix',
    title: 'Unraid 下自定义 `br0` (macvlan) 容器走旁路由网关无法互通宿主机修复方案',
    summary: '解决 HomeLab 玩家在 Unraid 部署带独立内网 IP 的容器（如定制 HomeAssistant、OpenWrt 虚机或旁路由上的容器应用走 `br0` macvlan 网络模式）时容器与宿主机本身莫名无法 Ping 通的 Linux 内核隔离开关。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-14',
    primaryKeyword: 'Unraid macvlan 旁路由',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: 'Linux 内核 macvlan 安全隔离铁律：为什么它天生不准找宿主机说话',
        paragraphs: [
          '玩过 Unraid 的用户都非常喜欢给重要 Docker 容器选择 `Custom: br0` 网络模式并分配一个像局域网实体机器一样的独立内网 IP（例如 Unraid 宿主机本身在 `192.168.1.50`，内部一个容器独立拿了 `192.168.1.51`，或者直接在 Unraid 里用 macvlan 起了一个虚拟代理容器当旁路由 `192.168.1.2`）。',
          '然而不少工程师一按这种方式布网就栽了大跟头：家里其他手机、台式机全部能正常连接该 `192.168.1.2` 容器网关翻墙，唯独 **Unraid 宿主机自己或同样跑在 `bridge` 模式下想访问它的其它容器死活 Ping 不通也连不上**！这是因为 Linux 内核底层的 `macvlan` 驱动出于二层端口安全机制，**明确禁止同一张物理网卡绑定的虚拟 macvlan 子接口与父宿主机物理网卡之间直接交互通讯**。',
        ],
        bullets: [
          '典型故障 1：Unraid 上装了基于 `br0` 的容器旁路由，接着在 Unraid 宿主机网络把自身网关改成它后，整台 Unraid 直接彻底瘫痪断网。',
          '典型故障 2：外人都能靠容器代理连外网，Unraid 商店与社区插件中心依然全红超时。',
        ],
      },
      {
        heading: '启用“Host access to custom networks”或切换至 ipvlan',
        paragraphs: [
          '值得庆幸的是，自 Unraid 6.10/6.12 现代版本起，官方已经在 Docker 引擎设置面板直接内置了一键开关注解“允许宿主机访问自定义网络（原理是在内核上自动创建一条本地 shim 辅助路由桥接口，或者选择无该隔离的 `ipvlan` 网络驱动）”。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '核对 Unraid宿主机与自定义 br0 容器互通所需的底层网卡配置逻辑（Bash 排查命令）',
          code: `# 1. 停止阵列中 Docker 服务后（在 Unraid WebUI: Settings -> Docker 检查）
#    需将 "Host access to custom networks" 设为 Enabled
#    并将 Docker custom network type 在遇到 macvlan 内核崩溃报错(Call Trace)时首选切换为 ipvlan

# 2. 在 Unraid SSH 终端验证是否存在用于打通宿主机和 br0 容器通信的 shim 桥接路由（开启后可见 vhost/shim-br0）
ip link show type macvlan
ip route show table all | grep -E "192\.168\.|shim-br0"`,
        },
      },
      {
        heading: '在 Unraid 上托管代理网关容器更推荐的安全架构选择',
        paragraphs: [
          '虽然靠 `Host access` 或 `ipvlan` 能打通宿主机互联，但把旁路由网关和 Unraid 其他服务直接混装在同一个宿主机 Docker 里仍有潜在风险与排查注意事项。',
        ],
        bullets: [
          'KVM 独立虚拟机替代容器 `br0`：在 Unraid 内使用极低消耗的 Debian LXC/KVM 虚拟机（占用 256MB 内存）跑 Mihomo/OpenWrt 并走单独网桥或直通口，哪怕未来停掉 Docker 阵列或维护插件盘，全屋网络也一毫秒不中断！',
          '切换 `ipvlan` 规避旧版内核死机问题：如果同时使用多端口网关及高频无线路由器转发，早年版本 Linux macvlan 有较高概率引发 kernel panic 死机，Unraid 6.12+ 选择 `ipvlan` 往往更稳定。',
        ],
      },
    ],
    references: [
      { title: 'Unraid Docs: Docker Custom Networks (macvlan vs ipvlan & Host Access)', url: 'https://docs.unraid.net/unraid-os/manual/docker-management/' },
      { title: 'Docker Docs: Use IPvlan Networks vs Macvlan', url: 'https://docs.docker.com/engine/network/drivers/ipvlan/' },
    ],
    internalLinks: [
      { label: '在 PVE LXC 中搭建零开销透明代理网关教程', href: '/articles/pve-lxc-sing-box-lightweight-gateway/' },
      { label: '飞牛 fnOS Docker 拉镜像代理与 PT 彻底隔离', href: '/articles/fnnas-fnos-docker-proxy-and-pt-bypass/' },
      { label: '软路由与 HomeLab 拓扑方案中心', href: '/clients/openwrt/' },
    ],
    faqs: [
      { q: '把 Unraid Docker 网络模式从 macvlan 切成 ipvlan 后，我的路由器后台还能给这个容器单独分配不同 MAC 地址固定静态 IP 吗？', a: '不能像 macvlan 那样给每个容器生成独立虚构的 MAC 地址。在 ipvlan L2 模式下，容器共享宿主机同一张物理网卡的 MAC 地址而拥有各自独立的 IP；所以记得去路由器 DHCP 绑定表清理旧的 MAC-IP 记录，直接在容器模板指定固定静态 IP 即可避免 IP 冲突。' },
      { q: '为什么我在 Unraid 开了 `Host access to custom networks` 后，手机通过外网连家里还是打不开走 `br0` 的反代容器？', a: '先检查该 `br0` 容器本身的默认网关以及 Unraid 宿主机自身是不是都指到了同一个支持回环与端口转发的主路由；如果把一个指在 `192.168.1.1`、另一个指到 `192.168.1.2` 旁路由上，依然会触发非对称回程丢包。' },
    ],
  },
  {
    id: 'ART-078',
    slug: 'openwrt-2410-apk-package-openclash-deps',
    title: 'OpenWrt 24.10+ 换用 `apk` 包管理器后安装 OpenClash / HomeProxy 依赖报错解决',
    summary: 'OpenWrt 从主线 24.10/Snapshot 逐步从沿用多年的 `opkg` 迁移到 Alpine 的 `apk` 包管理器，详述随之而来的 `.ipk` 无法直装、防火墙依赖变更与常见脚本 404 的最新适配方法。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-11',
    primaryKeyword: 'OpenWrt 24.10 apk OpenClash',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '告别 `opkg install`：OpenWrt 24.10 与 25.x 快照版本的包生态分水岭',
        paragraphs: [
          '长期习惯照着老博客抄 `opkg update && opkg install luci-app-openclash` 的软路由用户，在刷入 OpenWrt 最新 Snapshot 或迈向基于 `apk`（Alpine Package Keeper）的 24.10/新版分支时经常直接蒙圈：终端输出 `opkg: command not found`，即使去第三方 Release 界面下载来经典的 `.ipk` 插件手动上传也死活装不上！',
          'OpenWrt 社区将软件包底座彻底从老旧缺乏强签名与复杂依赖解析的 `opkg` 切换到了现代 `.apk` 格式，不仅文件后缀格式不同，连仓库索引签名验证与底层防火墙核心依赖也随之进化（全面基于 `firewall4 / nftables` 且完全剔除旧版 `iptables-legacy` 兼容层包）。因此，在 `apk` 分支下安装各类代理插件必须选用适配了 `.apk` 构建链路的新版本源，或采用原生打包进固件的方式。',
        ],
        bullets: [
          '包管理器判定第一步：在 SSH 终端先运行 `which apk opkg` 弄清当前固件处于过渡兼容期（`24.10` 正式发行版多仍留存 `opkg`）还是已经切入纯 `apk` 主线快照版。',
          '禁止把 `.ipk` 强解压塞进系统：暴力拆解不匹配的旧脚本不仅依赖缺失（如缺 `kmod-nft-tproxy` 或旧版 `iptables` 包名失效），极易弄坏 `overlay` 分区包数据库。',
        ],
      },
      {
        heading: '在 `apk` 版 OpenWrt 上安装必备内核模块（nftables TPROXY / TUN）',
        paragraphs: [
          '当你在新版 `apk` 分支搭建 HomeProxy、Nikki 或新版 OpenClash 环境时，核心前置系统依赖需要改用以下标准的 `apk` 命令查询和补齐。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'OpenWrt 新版 apk 包管理器下安装代理透明拦截必备底层依赖（Bash/Ash）',
          code: `# 1. 刷新仓库缓存（等效旧版 opkg update）
apk update

# 2. 安装 TUN 虚拟网卡模块、nftables TPROXY 与完整版 curl / ca-bundle 依赖
apk add kmod-tun kmod-nft-tproxy nftables curl ca-bundle ip-full

# 3. 安装本地自定义第三方提供的 .apk 插件包（需附带 --allow-untrusted 若无公钥签名）
# apk add --allow-untrusted ./luci-app-nikki_*.apk`,
        },
      },
      {
        heading: '如果插件还没推出原生 `.apk` 安装包怎么稳妥过渡',
        paragraphs: [
          '当某款冷门界面尚未跟进上游 `.apk` 打包生态时，不必死磕强制拆包，有两条稳妥的平替路线。',
        ],
        bullets: [
          '优先选用官方仓库内置集成或已有完整 `.apk` CI 产物的现代原生插件：例如直接原生基于 `firewall4 / nftables` 的 **HomeProxy**（sing-box 内核）或积极跟进新包生态的 **Nikki**（Mihomo 内核）。',
          '稳定生产机建议停留于 `OpenWrt 24.10` 或 `23.05` Release 发行分支：非开发测试机器不要盲目追随每日主线 `Snapshot`，稳定 Release 分支对现成插件兼容与文档齐全度最为省心。',
        ],
      },
    ],
    references: [
      { title: 'OpenWrt Wiki: Package Management & Transition from opkg to apk', url: 'https://openwrt.org/docs/guide-user/additional-software/opkg' },
      { title: 'OpenWrt 24.10 Release Notes & nftables firewall4', url: 'https://openwrt.org/releases/24.10/notes-24.10.0' },
    ],
    internalLinks: [
      { label: 'OpenWrt 原生 nftables 插件 HomeProxy 排障表命令', href: '/articles/openwrt-homeproxy-nftables-outbound-set/' },
      { label: '轻量级原生 Mihomo 插件 Nikki 上手实战', href: '/articles/openwrt-nikki-mihomo-plugin-guide/' },
      { label: 'OpenWrt 跨版本升级保留插件与配置文件指南', href: '/articles/openwrt-backup-sysupgrade-preserve-list/' },
    ],
    faqs: [
      { q: '为什么我在网上下的 `OpenWrt 24.10` 官方稳定镜像里敲 `apk` 提示没有这个命令，用的还是 `opkg`？', a: '是的！OpenWrt 24.10 稳定版发布前社区决定在 24.10.x 系列最后一次保留 `opkg` 以确保千万老固件平滑过渡，而把全面切换至 `apk` 放在了紧随其后的主线 Snapshot（25.x / 下一代主分支）以及部分提前切换的定制第三方源码固件中。先输入 `which apk` 看下再敲命令就能对上号。' },
      { q: '我在跑基于 `nftables`（fw4）的固件，老教程说装 `iptables-mod-tproxy` 提示找不到怎么办？', a: 'OpenWrt 22.03 以后早已经抛弃 `iptables` 转向纯内核态的 `nftables (fw4)` 架构！现代固件对应的 TPROXY 内核依赖叫 `kmod-nft-tproxy`，再也不要往现代 OpenWrt 里硬塞旧版 `iptables-zz-legacy` 引起防火墙双套规则撞车了。' },
    ],
  },
  {
    id: 'ART-079',
    slug: 'openwrt-ipv6-pd-dynamic-nftables-reload',
    title: '宽带公网 IPv6 PD 前缀每 24 小时变动导致代理规则失效？`hotplug.d` 自动刷新脚本',
    summary: '很多家庭开启双栈宽带后每天晚上或隔几天动态重拨都会分配一组全新的公网 IPv6 `/60` 或 `/64` 前缀，一旦本地防火墙绕过名单只写了开机静态旧前缀，第二天立刻引发半截直连断流或规则失效，提供 `hotplug.d` 监听刷新方案。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-27',
    primaryKeyword: 'OpenWrt IPv6 PD 变动 代理',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'langwang'],
    sections: [
      {
        heading: '动态 `/60` PD 前缀下的静态豁免失灵：为什么昨晚还正常今早全漏了',
        paragraphs: [
          '国内三大运营商（电信/联通/移动）家庭宽带虽普遍配发了原生的公网 IPv6 地址段（通常拨号分配一个 `/60` 或 `/64` 长度前缀），但绝大多数地区家用宽带**每隔 24 至 72 小时重新拨号或租期刷新时，这段公网 IPv6 前缀就会彻底更换成一组全新十六进制字符**。',
          '问题就发生在路由器启用透明代理且开启 IPv6 分流接管之时：如果你在软路由插件（或手动防火墙规则集）里把家庭内网直连白名单写成了静态死前缀，或者代理核心只在开机第一分钟抓了一次当时生效的 LAN/WAN6 网卡 IPv6 地址加入跳过直连列表，第二天凌晨运营商更换了新前缀后，家庭内网设备拿到全新公网 v6 地址继续回访内部主机，透明劫持却依然只认识昨天的旧前缀！结果要么内网直连设备之间互访莫名拐走海外隧道，要么新获得的公网 IPv6 干脆引发回环死锁。',
        ],
        bullets: [
          '诊断判断依据：执行 `ip -6 addr show dev br-lan` 对比当前前缀，再去核查代理防火墙集合（`nft list set ...`）中白名单记录是否还停在昨天的老前缀。',
          '治本工程手段：挂接 OpenWrt 原生事件框架 `/etc/hotplug.d/iface/`，只要 `wan6` 接口产生 `ifup` 或 `ifupdate`（前缀租期更新）动作，全自动重写动态集合或平滑重载代理防火墙表！',
        ],
      },
      {
        heading: 'OpenWrt `hotplug.d/iface` 监听 IPv6 PD 更新联动重置脚本',
        paragraphs: [
          '通过下面的标准 OpenWrt 触发脚本，每当宽带重新配发新 `IPv6 PD`（`ACTION=ifupdate` 或 `ifup`）时，系统自动抽取出最新 `lan` 口前缀并刷新相应的 `nftables` 绕过集合（或触发插件安全重载）。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '/etc/hotplug.d/iface/95-proxy-ipv6-pd-sync（OpenWrt Ash/Shell 脚本）',
          code: `#!/bin/sh
# 仅监听 wan6 接口上线或 DHCPv6 PD 前缀变更更新事件
[ "$INTERFACE" = "wan6" ] || exit 0
[ "$ACTION" = "ifup" ] || [ "$ACTION" = "ifupdate" ] || exit 0

logger -t proxy-v6-sync "Detected wan6 $ACTION, refreshing IPv6 local prefix bypass..."

# 提取当前 br-lan 全局单播 IPv6 前缀 (示例假设刷新至指定 nftables 集合)
LAN_V6_PREFIX=$(ip -6 route show dev br-lan proto static 2>/dev/null | awk 'NR==1{print $1}')

# 可按实际使用插件选择安全轻量刷新防火墙表（例如针对 HomeProxy/PassWall/自定义 nft 集合）
if [ -n "$LAN_V6_PREFIX" ] && command -v nft >/dev/null 2>&1; then
  # 举例：向自定义白名单集合先清空再填入最新动态前缀
  nft flush set inet fw4 local_v6_bypass 2>/dev/null || true
  nft add element inet fw4 local_v6_bypass "{ $LAN_V6_PREFIX }" 2>/dev/null || true
fi`,
        },
      },
      {
        heading: '如果所用机场本身不支持 IPv6 出口该怎么简化',
        paragraphs: [
          '上面方案主要服务于既用原生公网 IPv6（做 PT、家宽直连访问）又同时用代理加速海外网络的极客家庭；如果你的核心需求极其简单且不想折腾动态前缀变动，其实还有更省心的降维处理。',
        ],
        bullets: [
          '分流剥离建议：针对无 IPv6 落地出口的核心机场节点，请在透明代理 DNS 端开启「禁止返回海外域名 AAAA 记录」，仅把国内站点放行原生 IPv6 通道直连，海外流量全数稳稳走回高兼容性的 IPv4 专线隧道——从此再也不用担心外网 IPv6 漏流，哪怕动态前缀变一百次也只影响直连侧而毫不干扰代理侧。',
        ],
      },
    ],
    references: [
      { title: 'OpenWrt Documentation: Hotplug Event System (/etc/hotplug.d)', url: 'https://openwrt.org/docs/guide-user/base-system/hotplug' },
      { title: 'RFC 8415 DHCP for IPv6 (Prefix Delegation)', url: 'https://www.rfc-editor.org/rfc/rfc8415' },
    ],
    internalLinks: [
      { label: '节点无 IPv6 时精确拦截海外 AAAA 解析不漏流', href: '/articles/ipv6-aaaa-filter-vs-dual-stack-dns/' },
      { label: 'HomeProxy 原生 nftables 链与集合排障命令', href: '/articles/openwrt-homeproxy-nftables-outbound-set/' },
      { label: 'OpenWrt 软路由工程专题入口', href: '/clients/openwrt/' },
    ],
    faqs: [
      { q: '既然 IPv6 动态变化这么麻烦，直接把整个 OpenWrt 路由器的 IPv6 功能全关闭一了百了安全吗？', a: '直接一刀切关掉 IPv6 虽然看似简单，但会让你损失部分支持原生公网直连的高校/PT 资源以及部分移动宽带优质直连通道，且现代家庭监控/远程回家组网在越来越严的 CGNAT 下往往就指望公网 IPv6 打洞直连。用脚本刷新本地旁通规则或仅对代理 DNS 过滤海外 AAAA 是两全其美的最佳工业方案。' },
      { q: '为什么我在 `/etc/hotplug.d/iface/` 放了脚本并加上了执行权限，重拨却没触发？', a: '确认脚本内首行 `[ "$INTERFACE" = "wan6" ]` 里的接口名字和你的路由器实际网络设置名字完全一致！不少单线双拨或多拨固件的 IPv6 逻辑接口名并不叫 `wan6` 而可能叫 `wan_6` 或 `wan1_6`，在 `ubus call network.interface dump` 中可一眼核实准确接口名称。' },
    ],
  },
  {
    id: 'ART-080',
    slug: 'openwrt-bypass-gateway-dhcp-option-3-6',
    title: '用 DHCP Option 3/6 精细下发旁路由网关：只让指定手机电脑走软路由而不改全局',
    summary: '告别修改全屋所有设备默认网关的高风险操作！演示如何利用主路由 OpenWrt/dnsmasq 的 `dhcp-option` 与 MAC 静态分配分组，仅让选定的几台开发电脑和手机自动拿旁路由网关。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-11',
    primaryKeyword: 'DHCP Option 3 6 旁路由',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '全屋统改旁路由网关带来的家庭运维焦虑',
        paragraphs: [
          '相信不少在客厅折腾过单臂旁路由的工程师都吃过“一改全挂”的苦头：明明只想让自己的办公笔记本、iPad 和电视盒走软路由分流，按照网上大众教程把主路由器的全局 DHCP 网关改成了旁路由地址；结果哪天自己下班或者折腾升级重刷软路由系统重启了两分钟，全屋老人的手机、媳妇刷剧的电脑以及扫地机器人同时原地断网，家庭口碑瞬间清零！',
          '解决这类家庭矛盾的最优雅网络技术并不在旁路由里，而是早就写在每一台路由器底层 `dnsmasq` 里的原生 DHCP 标配标准——**基于 MAC 标签的分组选项（DHCP Tag + Option 3 网关 / Option 6 DNS）**！你完全可以保持主路由默认下发稳定不变的直连网关（`192.168.1.1`），只对贴上 `proxy_devices` 标签的那三四台指定 MAC 设备派发旁路由 IP（`192.168.1.2`）作为它们的网关和 DNS。',
        ],
        bullets: [
          '默认安全网（Default Group）：家里访客Wi-Fi、监控、智能家居与父母手机永远拿稳稳的直连主路由网关，就算把旁路由电源线拔掉他们一秒都不掉网！',
          '自动化无感接管：你选中的 MacBook、开发 Linux 机与 Apple TV 连上家里 Wi-Fi 即刻自动拿好 `192.168.1.2` 透明出国，不需要逐台进高设置手抄固定 IP，带去公司连公司 Wi-Fi 也不用改回自动 DHCP。',
        ],
      },
      {
        heading: 'OpenWrt `/etc/config/dhcp` 按设备 MAC 定向派发旁路由网关写法',
        paragraphs: [
          '如果家中主路由也是 OpenWrt（哪怕是性能极小的普通硬路由只负责拨号和 DHCP），下面几行配置就能零性能消耗地实现设备级精细下发。',
        ],
        codeBlock: {
          lang: 'ini',
          title: 'OpenWrt /etc/config/dhcp 配置标签分组派发 Option 3 & Option 6（UCI 格式）',
          code: `# 1. 在全局文件定义一个专用的 DHCP 标签组 "proxygroup"，指向旁路由 192.168.1.2
config tag 'proxygroup'
    list dhcp_option '3,192.168.1.2'
    list dhcp_option '6,192.168.1.2'

# 2. 为需要无缝走旁路由的特定机器静态绑定 MAC 并贴上 tag 'proxygroup'
#    其余未贴标签的全屋所有设备，统统默认下发主路由自身直连网关 192.168.1.1！
config host
    option name 'Work-MacBook-Pro'
    option mac 'AA:BB:CC:DD:EE:01'
    option ip '192.168.1.101'
    option tag 'proxygroup'

config host
    option name 'LivingRoom-AppleTV'
    option mac 'AA:BB:CC:DD:EE:02'
    option ip '192.168.1.102'
    option tag 'proxygroup'`,
        },
      },
      {
        heading: '手机随机 MAC 导致标签失效的提醒与检查动作',
        paragraphs: [
          '配置生效后，在目标手机上断一次 Wi-Fi 重连，接着进系统设置核实“路由器（网关）”和“DNS”是不是已经自动显示为 `192.168.1.2`。如果没生效，九成被一个现代隐私功能撞上了。',
        ],
        bullets: [
          '关闭针对自家 Wi-Fi 的“私有无线局域网地址 / 随机 MAC”：现代 iOS 18+ 与 Android 默认会在每个 SSID 下生成随机化 MAC，导致路由器不认得你原本写死的 `AA:BB:CC:...` 标签。对自家信任的家庭 Wi-Fi 切回“使用固定设备 MAC”即可永久匹配成功！',
          '切记不要在主路由全局开启冲突网关：确认普通 `lan` 接口的 DHCP Option 里没残留全局指向 `1.2` 的旧设置。',
        ],
      },
    ],
    references: [
      { title: 'OpenWrt Wiki: DHCP and DNS Configuration (/etc/config/dhcp)', url: 'https://openwrt.org/docs/guide-user/base-system/dhcp_configuration' },
      { title: 'RFC 2132 DHCP Options (Option 3 Router & Option 6 DNS)', url: 'https://www.rfc-editor.org/rfc/rfc2132' },
    ],
    internalLinks: [
      { label: '家庭多 VLAN 隔离（办公/IoT/访客）高阶方案', href: '/articles/vlan-isolation-iot-guest-proxy-gateway/' },
      { label: '爱快 iKuai 主路由 + OpenWrt 旁路由完整组合拓扑', href: '/articles/esxi-ikuai-openwrt-dual-softrouter/' },
      { label: '如何给家庭智能家居设备全直连规避掉线', href: '/articles/smart-home-xiaomi-tuya-direct-rules/' },
    ],
    faqs: [
      { q: '我家主路由是普通小米/华硕/爱快官方固件而不是 OpenWrt，能下发这种单独指定 MAC 设备的 Option 3/6 吗？', a: '爱快 iKuai 原生支持在“DHCP 服务端 -> 静态分配”或分组选项中自定义网关与 DNS；绝大多数普通硬路由（如小米原厂）界面只提供全局单个 DHCP 网关框。如果主路由不支持按 MAC 下发 Option 3/6，可以关掉主路由自身的 DHCP 服务器，把整个局域网 DHCP 派发权（仅管分配地址不接管全局流）交由那台 OpenWrt 旁路由以相同 UCI 标签配置负责即可！' },
      { q: '为什么 DHCP Option 3 和 Option 6 必须成对同时指定给 `192.168.1.2`？', a: 'Option 3 代表默认网关（Router），Option 6 代表 DNS 服务器。如果你只改了网关却漏改 DNS，设备依然向直连主路由查询污染域名，或者拿回真 IP 后与旁路由的 Fake-IP 解析脱节，导致无法分流和卡顿；成对同步指向才能实现完美透明接管。' },
    ],
  },
  {
    id: 'ART-081',
    slug: 'openwrt-upnp-stun-gaming-console-border',
    title: 'OpenWrt 软路由下开启 UPnP 与游戏主机（PS5/Switch）走代理的 NAT 端口映射边界',
    summary: '解释为什么 Switch、PS5 或 Xbox 接入跑着透明代理的 OpenWrt 软路由后联机依然提示 NAT D 或匹配超时，讲透 UPnP IGD 映射规则、Full-Cone NAT 内核条件与仅游戏验证走代理的端口切割术。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-11',
    primaryKeyword: 'OpenWrt UPnP 游戏代理 NAT',
    relatedBrandIds: ['feiv', 'langwang', 'huanqiuti'],
    sections: [
      {
        heading: '游戏机跨区下载 vs P2P 联机：走机场透明代理的两个截然不同需求',
        paragraphs: [
          '家用主机玩家最常见的困扰是：连国内裸网下载 Switch/PS5 港服更新只有几百 KB/s 甚至报错连不上商店，可是一旦在软路由把整台主机的流量全塞进代理节点，虽然下载跑满了，进去《喷射战士》或《马里奥赛车》联机对局却立刻报 `NAT Type D` 匹配超时掉线！',
          '根源在于游戏商店下载与账号验证使用的是标准 HTTPS TCP（极度适配 IEPL/IPLC 代理），但真正进入对局大厅打通的 P2P 实时对战数据包走的是**动态高端口随机 UDP 打洞（STUN + UPnP IGD 自动向家用光猫/主路由申请端口转发）**。而普通机场节点大多是单向中转转发或者受限于端口映射机制（不支持向外部未知玩家反向主动回传任意高端口入站 UDP），一旦联机包强行绕进常规机场节点，对外呈现出的几乎等同于最严苛的 Symmetric NAT。',
        ],
        bullets: [
          '最佳主机策略分层：游戏机商店域名（`eshop` / `playstation.net` 下载段）、系统登录走核心专线代理；或者给主机指定走单独支持高兼容 Full-Cone UDP 的专属低抖动节点；而在只有普通机场时，将高并发 P2P 战斗 UDP 与国内/近海主机互联按端口和策略放回物理直连打洞通道！',
          '光猫桥接的前提：如果家里前面光猫还在跑路由模式（未改成 Bridge 桥接由你的主软路由亲自拨号），即便 OpenWrt 里开了十遍 UPnP，光猫外层还是处于多层 NAT 之后，永远拿不到真正开放的 NAT A/Type 1–2！',
        ],
      },
      {
        heading: 'OpenWrt 安装现代化 `miniupnpd-nftables` 并约束主机安全网段',
        paragraphs: [
          '针对处于 OpenWrt 22.03/23.05/24.10 `nftables (fw4)` 环境且负责主拨号的路由器，必须选用配套的 `miniupnpd-nftables` 而非旧版 `iptables` 包，同时只对游戏主机所在的明确小网段开放 UPnP，防止局域网下载软件无限占光端口。',
        ],
        codeBlock: {
          lang: 'ini',
          title: 'OpenWrt /etc/config/upnpd 限定仅游戏主机静态 IP 合法申请端口映射（UCI）',
          code: `config upnpd 'config'
    option enabled '1'
    option enable_natpmp '1'
    option enable_upnp '1'
    option secure_mode '1'
    option igdv1 '1'
    option uuid 'a1b2c3d4-0000-4000-8000-112233445566'

# 仅允许已绑定固定内网 IP 的 PS5 (.120) 与 Switch (.121) 申请 1024-65535 映射
config perm_rule
    option action 'allow'
    option ext_ports '1024-65535'
    option int_addr '192.168.1.120/31'
    option int_ports '1024-65535'
    option comment 'Allow PS5 and Switch Only'

config perm_rule
    option action 'deny'
    option ext_ports '0-65535'
    option int_addr '0.0.0.0/0'
    option int_ports '0-65535'`,
        },
      },
      {
        heading: '如果主机必须全程通过 Mihomo/sing-box 透明代理的联机调优点',
        paragraphs: [
          '对于极少数确实不挂外区隧道就彻底锁死无法接入对战大区的外服游戏（或者宽带自身处于极度受限运营商 CGNAT 下全靠节点出站），软路由侧至少需检查并核对三项参数。',
        ],
        bullets: [
          '强制开齐核心 `udp: true` 与系统 Full-Cone 相关选项（视内核以及所使用的机场节点服务器自身防火墙策略支持情况而定）。',
          '切勿启用主动切换自动选节点分组：对主机固定指定 `select` 单一稳妥日本/香港低延迟直连型节点，防止正在对战中途 `url-test` 因为瞬时抖动 10ms 切换出口 IP 直接导致游戏掉线被判消极比赛！',
        ],
      },
    ],
    references: [
      { title: 'OpenWrt Wiki: UPnP / MiniUPnPd Configuration', url: 'https://openwrt.org/docs/guide-user/firewall/upnp/upnp' },
      { title: 'RFC 5389 Session Traversal Utilities for NAT (STUN)', url: 'https://www.rfc-editor.org/rfc/rfc5389' },
    ],
    internalLinks: [
      { label: '图解百科：Full-Cone vs Symmetric NAT 联机原理', href: '/articles/wiki-nat-four-types-stun-punching/' },
      { label: 'Windows Xbox App Teredo 与下载流量分流规避', href: '/articles/windows-xbox-app-teredo-ipv6-tunnel/' },
      { label: '防止 OpenWrt Flow Offloading 绕过透明代理失效', href: '/articles/openwrt-hardware-flow-offloading-vs-tproxy/' },
    ],
    faqs: [
      { q: '为什么我在 OpenWrt 启用了 `miniupnpd` 且配置了 `igdv1=1`，Switch 测试连接还是显示 NAT D？', a: '通常卡在两个最常见地方：第一是家里路由器前面还有一层光猫在负责拨号处于 Double NAT，光猫完全挡住了外部打洞包；第二是你的手机或机场节点目前正在强行接管着 Switch 所有的 UDP 流量，把机场代理规则对 Switch 设成仅在商店域名生效或检查上游宽带是否为原生公网 IP（如广电/移动大内网常被运营商自身设为严格 NAT）。' },
      { q: '`miniupnpd` 配置里打开 `igdv1=1` 有什么特别用处？', a: '微软 Xbox 与部分任天堂早中期主机的系统网络栈对更新一版的 UPnP IGDv2 存在协议协商兼容性瑕疵，导致无法成功自动映射端口；开启 `igdv1=1` 向后兼容经典第一代标准是国内外主机玩家社区多年沉淀下来的必开开关。' },
    ],
  },
  {
    id: 'ART-082',
    slug: 'openwrt-hardware-flow-offloading-vs-tproxy',
    title: '为什么开启「软件/硬件流量加速 (Flow Offloading)」后软路由透明代理失效？底层原因',
    summary: '深入分析 Linux Netfilter `Flowtable` 加速机制为什么会直接绕过 `nftables/iptables` 的 TPROXY 与 PREROUTING 重定向链，造成启用硬件/软件加速后部分代理连接完全瘫痪或失控泄漏。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-11',
    primaryKeyword: 'OpenWrt Flow Offloading 代理',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: 'Flow Offloading 提速的真相：把后续数据包彻底踢出完整内核防火墙过滤栈',
        paragraphs: [
          '在 OpenWrt 「网络 -> 防火墙 -> 常规设置」页面里有一个非常诱人的性能选项：「软件流量分载（Software Flow Offloading）」以及针对 MT798x / 高通等特定芯片平台的「硬件流量分载（Hardware Flow Offloading）」。不少小白一听说能把千兆转发 CPU 占用从 60% 降到 5% 就立刻顺手勾选保存，结果下一秒全屋透明代理突然怪病频发——要么网页打开一半断流、要么部分设备完全直连失效走不进代理内核！',
          '在技术机理上，Linux `nf_flowtable` 工作原理是：**一条网络连接在完成初始建连的前几个包之后，内核就将该五元组流信息放进快速查表通道，后续的所有数据包完全跳过繁重的 Netfilter Hook 链（包含 `prerouting`、`TPROXY` 打标、`REDIRECT` 与复杂规则匹配）直接从入口网卡硬甩到出口网卡**！正因如此，依赖 `nftables prerouting` 持续接管并送往用户态 proxy 套接字的透明代理，尤其是 TPROXY 与需要动态嗅探/多跳转发的规则流量，一旦中途被扔进 Flowtable 快速路，数据直接绕过代理引擎原地丢失或错发！',
        ],
        bullets: [
          '与常见插件冲突现状：OpenClash、PassWall 2、HomeProxy 与 Nikki 官方维基几乎全部明文警告建议在运行全透明代理期间**关闭硬件流量分载**，部分架构也明确不建议开启软件分载。',
          '何时才有机会共存：仅有在明确由自定义 `nftables` 规则把**需要代理的目标连接早早屏蔽于 `flow offload` 条件之外**（仅允许确认走 `DIRECT` 国内宽带的普通连接进入 Fast Path），才能既安全透明分流又享受到直连加速。',
        ],
      },
      {
        heading: '核查 OpenWrt 固件当前 Flow Offloading 状态与精准规避思路',
        paragraphs: [
          '通过 SSH 登录 OpenWrt 一秒就能看清你的 `firewall4` 到底有没有挂上 `flowtable` 劫持链。修改配置前建议先备份原防火墙文件（`cp /etc/config/firewall /etc/config/firewall.bak`）；若需回滚只需 `uci set firewall.@defaults[0].flow_offloading=1 && uci revert/commit` 或还原 `.bak` 文件并执行 `/etc/init.d/firewall restart`。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '查看 OpenWrt fw4 是否激活 flow_offload 导致绕过透明代理（Bash/Ash）',
          code: `# 1. 查询当前系统防火墙配置文件中的 flow_offloading 与 flow_offloading_hw 开关
uci show firewall | grep -E "flow_offloading"

# 2. 在实时生效的 nftables 表内搜索是否注入了 flow add 快捷分流规则
nft list ruleset | grep -i "flow"

# 3. 如果出现意外绕过分流：立即通过 UCI 禁用加速分载并平滑重载防火墙验证是否恢复
# uci set firewall.@defaults[0].flow_offloading='0'
# uci set firewall.@defaults[0].flow_offloading_hw='0'
# uci commit firewall && /etc/init.d/firewall restart`,
        },
      },
      {
        heading: '不依靠暴力 Flow Offloading，如何真正释放软路由高带宽吞吐',
        paragraphs: [
          '关闭硬件分载担心千兆跑不满？只要硬件与核心参数搭对，纯标准内核转发依然极具效率。',
        ],
        bullets: [
          '选用 TUN 或高性能 `TPROXY`（避开效率较低的 REDIRECT+TCP-only 老路线），并确保在 ARM64（如 R5S/R6S/MT7986）与 x86 上跑的代理核心完整支持硬件 AES 指令集或高速 ChaCha20 套件。',
          '把海量纯直连国内流量尽早在 IP/端口级别（例如直连组、PT 端口）通过简单快速匹配的集合直接放过，不让毫无必要的几百兆本地流量白白进用户态代理内核再吐出来。',
        ],
      },
    ],
    references: [
      { title: 'Linux Kernel Docs: Netfilter Flowtable Infrastructure', url: 'https://docs.kernel.org/networking/nf_flowtable.html' },
      { title: 'OpenWrt Forum & Docs: Software/Hardware Flow Offloading Behavior', url: 'https://openwrt.org/docs/guide-user/firewall/firewall_configuration' },
    ],
    internalLinks: [
      { label: 'HomeProxy 原生 nftables 链结构与分流集合排查', href: '/articles/openwrt-homeproxy-nftables-outbound-set/' },
      { label: 'AES-GCM vs ChaCha20 硬件指令集对软路由速度影响', href: '/articles/wiki-cipher-aes-gcm-vs-chacha20/' },
      { label: 'NanoPi R5S / R6S ARM64 硬件网卡绑核调优', href: '/articles/raspberry-pi-cm4-arm64-proxy-gateway/' },
    ],
    faqs: [
      { q: '我开启了软件流量分载（Software Flow Offloading）运行了一周好像也能翻墙，是不是说明没影响？', a: '这往往只是“表面看似能通的假象”！部分客户端或仅靠 `tun` 虚拟网卡运行、或者是第一个控制包已经建连到了内部监听端口才被标记，但一旦碰上需要嗅探 TLS SNI、UDP 会话重映射、或者某些老旧规则混合接管，随时会出现个别网站加载半截断开或国内直连流量错发，关闭分载排查是解决疑难杂症的第一优先操作。' },
      { q: '某些厂商基于 MTK 芯片硬改的固件宣传自己“打补丁解决了 HWNAT 与科学插件冲突”，可信吗？', a: '部分深度魔改厂商固件（如针对特定 MT7981/7986 路由器定制的封闭驱动）确实尝试在内核级打了标记绕过补丁（只放通未打 `fwmark` 的包走 HWNAT）；但对于使用纯原生开源 OpenWrt 固件和标准内核的人而言，除非核实到清晰可检验的 `mark` 排除链，老老实实保持常规内核转发更省去九成莫名断流排查时间。' },
    ],
  },
  {
    id: 'ART-083',
    slug: 'openwrt-passwall2-xray-singbox-hybrid',
    title: 'PassWall 2 规则分流引擎深度教程：Shunt 分流节点、DNS 远程分流与备用切换',
    summary: '很多用户误把 PassWall 2 当成简单老 PassWall 的升级外观，实则它彻底丢弃旧黑白名单开关，转向彻底现代化的单引擎 `Shunt` 多分流节点架构。本篇带你从底层理清 Shunt 分流、DNS 分段与自动备援切换。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C3',
    hubPath: '/clients/openwrt/',
    diagramId: 'DIAG-11',
    primaryKeyword: 'PassWall2 分流配置教程',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren', 'feiv'],
    sections: [
      {
        heading: '理解 PassWall 2 的范式转变：一切流量皆由一个虚拟「Shunt 分流总控节点」调度',
        paragraphs: [
          '如果你还记得早年初代 PassWall 界面里让人眼花缭乱的“中国列表以外”“GFW 列表”“大陆白名单”“TCP 节点单独选、UDP 节点另选”等数十个下拉框，PassWall 2 最大的架构革新就是把它们统统化繁为简——引入原生对标 Xray-core / sing-box 路由规则引擎的单一中枢，称为 **「分流总节点（Shunt Node）」**。',
          '在这种设计下，你的路由器底层只运行单一实例的总分流引擎：它内部预先设定好诸如 `Direct（直连规则：中国域名/IP）`、`AI-Rule（固定美日节点：OpenAI/Claude）`、`Netflix-HK（固定解锁组）` 与 `Default（默认代理规则：国外兜底主力节点，如 #1 环球梯或 #11 闪跃）` 多个规则槽位！每个规则槽位可以直接绑定独立的物理节点，甚至指向一套内置自动故障转移（Auto-Switch 备线切换）子组。',
        ],
        bullets: [
          '架构零反复折腾：无需再纠结“全局模式”和“绕过模式”哪个更快，只要选定“分流总节点”，一切全部交由内置的高速二进制 `.dat/.srs` 规则数组微秒判定。',
          '双机场热备无缝契合：在 `Default` 槽位指向你主力月付套餐（含自动测速备选列表），一旦全部主力超时还能切入备用的不限时节点（如 #9 隐形人 / #10 飞V），彻底消除全家断网危机。',
        ],
      },
      {
        heading: 'PassWall 2 Xray/sing-box 核心背后的逻辑分流规则对照示例',
        paragraphs: [
          '不管在界面上拖勾选框，背后最终在 `/tmp/etc/passwall2/` 渲染生成的正是标准的 Shunt 分流路由结构。以下配置直观演示如何让 OpenAI、流媒体与国内网银在 PassWall 2 分流组里互不打架。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'PassWall 2 Shunt 分流规则在底层 JSON 里的流转逻辑映射（JSON）',
          code: `{
  "routing": {
    "domainStrategy": "IPIfNonMatch",
    "rules": [
      { "type": "field", "domain": ["geosite:private", "geosite:cn"], "outboundTag": "direct" },
      { "type": "field", "ip": ["geoip:private", "geoip:cn"], "outboundTag": "direct" },
      { "type": "field", "domain": ["geosite:openai", "geosite:anthropic"], "outboundTag": "shunt_ai_us_jp" },
      { "type": "field", "domain": ["geosite:netflix", "geosite:youtube"], "outboundTag": "shunt_media_hk_sg" },
      { "type": "field", "network": "tcp,udp", "outboundTag": "shunt_default_main" }
    ]
  }
}`,
        },
      },
      {
        heading: 'PassWall 2 高频排错检查：DNS 分流配置与 `chinadns-ng` 配合',
        paragraphs: [
          '新手上手 PassWall 2 最常碰见的问题并非节点不通，而是 DNS 设成全走代理导致国内网页解析变慢或拿不到本地就近 CDN。',
        ],
        bullets: [
          '检查「DNS -> 过滤模式」：建议选用 **DoH / UDP 搭配直连分流（ChinaDNS-NG 模式）**，国内域名直接发往 `223.5.5.5` / 本地运营商加速，海外或未命中列表域名才交由远端代理加密解析（Remote DNS），千万别用默认未拆分的一锅端远端 DNS！',
          '开启规则定期自动更新：进入「规则管理 -> 规则更新」，设置每周定期刷新一次 `geoip` 与 `geosite` 数据包（记得路由器空间要够大，小闪存机型务必注意存放 `/tmp`！）。',
        ],
      },
    ],
    references: [
      { title: 'PassWall 2 OpenWrt Plugin Official Repository', url: 'https://github.com/Openwrt-Passwall/openwrt-passwall2' },
      { title: 'Xray-core Routing & Balancers Manual', url: 'https://xtls.github.io/config/routing.html' },
    ],
    internalLinks: [
      { label: 'PassWall 2 最佳搭档 ChinaDNS-NG 工作原理解密', href: '/articles/openwrt-chinadns-ng-upstream-group/' },
      { label: 'HomeProxy 原生 nftables 架构对比与排错命令', href: '/articles/openwrt-homeproxy-nftables-outbound-set/' },
      { label: '保护路由闪存：把缓存日志挂入 /tmp 内存盘', href: '/articles/openwrt-ram-overlayfs-flash-protection/' },
    ],
    faqs: [
      { q: '硬路由只有 16MB 或 32MB 剩余可用空间，还能安装 PassWall 2 吗？', a: '非常吃力，不建议硬塞！因为 PassWall 2 必须自带体积动辄 15–25MB 的完整版 `Xray-core` 或 `sing-box` 二进制核心加上全量 `geoip.dat` + `geosite.dat` 才能跑出完整分流能力。超小闪存老硬路由更适合安装初代轻量版本或直接把重负荷交给外挂百元级 ARM64 小盒子。' },
      { q: '为什么我在 PassWall 2 的 Shunt 分流槽位里绑定了一个机场的节点，结果打开它把国内网站也拉去绕了一圈？', a: '核查你的“分流规则 -> 默认直连（Direct）”这一栏里是不是被人为删空了、或者规则文件还没有成功下载（可以在「规则管理」看看 `geoip.dat` / `geosite.dat` 体积是不是 0KB）。只要正确下载规则且保持“中国域名/中国 IP”绑定到 `直连`，就会严丝合缝精准避让国内站。' },
    ],
  },
];
