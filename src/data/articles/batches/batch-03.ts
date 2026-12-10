import type { PillarArticle } from '../pillars-part1';

export const BATCH_03_ARTICLES: PillarArticle[] = [
  {
    id: 'ART-036',
    slug: 'windows-winhttp-netsh-reset-service',
    title: 'Windows 系统服务（Windows Update/时间同步）走 `WinHTTP` 代理的导入与清空',
    summary: '讲清楚 WinINet（桌面系统代理）与 WinHTTP（底层系统服务）在 Windows 中的本质隔离，提供 `netsh winhttp` 导入、定向排除与一键清空的精准诊断命令。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C2',
    hubPath: '/clients/windows/',
    diagramId: 'DIAG-05',
    primaryKeyword: 'netsh winhttp set proxy',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为什么改了“Windows 系统代理”，后台系统服务依然无视它',
        paragraphs: [
          '在 Windows 体系里存在两套各自维护的配置注册表分支：`WinINet` 供交互式用户态应用（Chrome、Edge、微信、桌面软件）使用，这也是你在代理软件里点击「系统代理」开关时自动改写的那一层；而 `WinHTTP` 则是为无用户界面的系统级服务（Windows Update、BITS 后台智能传输、Microsoft Defender 定义更新、部分企业身份验证组件）设计的底层栈。',
          '因此，在没有启用 TUN 虚拟网卡的情况下，系统服务不会理会你在控制面板或客户端开关打开的 `127.0.0.1:7897`。更常见的一种故障是：某款旧软件悄悄写入了失效的 `WinHTTP` 代理记录并遗忘清理，即使关闭桌面客户端，Windows 商店与时钟校时依旧全盘报错 `0x80072EE7`。',
        ],
        bullets: [
          'WinINet 作用域：跟随当前登录桌面用户注册表，客户端开关一关即还原。',
          'WinHTTP 作用域：全局机器级独立保存，不受客户端退出影响，必须显式用 `netsh winhttp reset proxy` 清除。',
        ],
      },
      {
        heading: 'WinHTTP 查询、从 IE 导入与重置标准命令集',
        paragraphs: [
          '操作 WinHTTP 必须使用管理员权限运行 PowerShell 或 CMD。以下命令可用于日常状态自检、临时让系统更新走本地代理，以及排错清空。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: '管理员 PowerShell 管理 Windows WinHTTP 代理配置',
          code: `# 1. 查看当前 WinHTTP 代理状态（健康直连状态应输出 Direct access (no proxy server)）
netsh winhttp show proxy

# 2. 若桌面系统代理已开启且确实需要让系统服务借道（如拉取特定系统组件）
netsh winhttp import proxy source=ie

# 3. 或者手动精准指定且跳过本地内网段
netsh winhttp set proxy proxy-server="127.0.0.1:7897" bypass-list="localhost;127.0.0.1;192.168.*;10.*"

# 4. 故障排查结束或退出代理软件前，务必复位为直连
netsh winhttp reset proxy`,
        },
      },
      {
        heading: 'Windows Update 走直连 vs 走代理的流量取舍',
        paragraphs: [
          '在日常家庭宽带下，并不建议长期把 WinHTTP 挂在代理上跑系统更新。',
        ],
        bullets: [
          '大体积累积补丁防漏流：Windows 11 每月累积更新动辄 1.5GB–4GB，国内 CDN 下载节点直连可达百兆级，盲目用 `import proxy` 会白白消耗机场包月流量。',
          '遇到 Store 下载 0x80072EFD 时：优先运行 `netsh winhttp show proxy`，九成情况是残留了僵尸 WinHTTP 指向（例如已卸载软件留下的 `127.0.0.1:10809`）。',
        ],
      },
    ],
    references: [
      { title: 'Microsoft Docs: Netsh Contexts & WinHTTP Proxy Commands', url: 'https://learn.microsoft.com/en-us/windows-server/networking/technologies/netsh/netsh-contexts' },
      { title: 'WinINet vs. WinHTTP Architecture Comparison', url: 'https://learn.microsoft.com/en-us/windows/win32/wininet/wininet-vs-winhttp' },
    ],
    internalLinks: [
      { label: '关闭代理后彻底上不了网的 Winsock 恢复', href: '/articles/exit-proxy-lost-internet-winsock-reset/' },
      { label: 'winget 与 scoop 包管理器代理配置', href: '/articles/windows-winget-scoop-choco-proxy-setup/' },
      { label: 'Windows 专题客户端指南目录', href: '/clients/windows/' },
    ],
    faqs: [
      { q: '为什么我在 Windows 设置里关闭了“使用代理服务器”，Microsoft Store 还是提示无网络连接？', a: '因为微软商店底层会参考 WinHTTP 与 UWP 回环豁免状态，而设置界面只改了 WinINet。用管理员终端运行一次 `netsh winhttp reset proxy` 即可立即把 WinHTTP 归零恢复直连。' },
      { q: '开启了客户端的 TUN 模式之后，还需要动 WinHTTP 吗？', a: '不需要，请务必确保 WinHTTP 保持 `Direct access (no proxy server)`！一旦开了 TUN 同时又往 WinHTTP 写了本地端口，可能导致系统服务和代理虚拟网卡之间出现冗余环回或重复计数。' },
    ],
  },
  {
    id: 'ART-037',
    slug: 'windows-portable-usb-proxy-sandbox',
    title: '制作 U 盘免安装便携版代理工具包：配置文件相对路径与退出自动清理脚本',
    summary: '讲解如何在公用机房、临时出差电脑等无安装权限或忌讳留存隐私痕迹的场景，制作基于便携数据目录与退出一键清空系统代理的 U 盘随身工程包。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/windows/',
    diagramId: 'DIAG-05',
    primaryKeyword: '便携版 Clash U盘配置',
    relatedBrandIds: ['jilian', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '常规安装版在临时机器上留痕的三个高危位置',
        paragraphs: [
          '绝大多数用户以为把安装目录删掉就“不留痕迹”，但实际上 Windows 桌面代理客户端在首次运行后会往三个默认路径写入明文敏感数据：`%APPDATA%` 下的配置文件夹（内含机场完整订阅链接 Token、本地规则记录与节点测速历史）、系统注册表 `HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings` 的代理开关值，以及管理员服务模式安装进系统的全局服务注册项。',
          '如果在实验室、网吧或借用同事的电脑上留下未失效的订阅 Token，他人打开该用户目录即可直接拿走你的流量额度。真正的便携化沙盒思路（Portable Mode），是将运行配置强行锚定在 U 盘自身相对路径下，并禁用提权服务，拔盘前通过批处理一键剥离环境变量与系统代理键值。',
        ],
        bullets: [
          '选用单文件/绿色目录友好的客户端：如便携解压版 `Clash Verge Rev`（支持同目录 `.config/PORTABLE` 或命令行数据路径指定）或纯 CLI 单二进制 `mihomo.exe -d .\\data`。',
          '严禁在借用机器安装“系统服务 (Service Mode)”：不要点击需 UAC 提权的 TUN 驱动安装，仅运行用户态本地 HTTP/SOCKS5 代理端口并配合便携浏览器。',
        ],
      },
      {
        heading: '免写入 C 盘的便携启动与退出清理 PowerShell 脚本',
        paragraphs: [
          '使用纯 `mihomo.exe` 核心 + 本地只读 YAML（或便携绿色浏览器直接绑定 `127.0.0.1:7897`），不仅零注册表污染，还能确保关掉命令行窗口即停止一切网络接管。若宿主机原本另有合法企业代理需求，运行脚本修改 `ProxyEnable` 前可先通过 `reg export "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings" proxy-bak.reg` 备份键值以备按需还原。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'U 盘便携沙盒启动及退出清理脚本（start-portable.ps1）',
          code: `$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$DataDir = Join-Path $ScriptDir "runtime-data"

# 只运行单可执行核心，强制所有规则缓存(.mrs/cache.db)均落盘于 U 盘目录内
Start-Process -FilePath (Join-Path $ScriptDir "mihomo-windows-amd64.exe") -ArgumentList "-d \`"$DataDir\`"" -Wait

# 核心关闭退出后，顺手确保注册表系统代理开关彻底归 0，不给宿主机留残余
$RegPath = "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings"
Set-ItemProperty -Path $RegPath -Name ProxyEnable -Value 0
Write-Host "已清理宿主机系统代理状态，可安全弹出 U 盘。"`,
        },
      },
      {
        heading: '搭配便携版浏览器实现真正的“零落地”隔离',
        paragraphs: [
          '如果你连宿主机浏览器里都懒得手动点开系统代理开关，最完美的方案是在同一个 U 盘放一个免安装版 Firefox / Chromium Portable 并通过参数绑定 U 盘内的代理端口。',
        ],
        bullets: [
          '命令行直接附加 `--proxy-server="http://127.0.0.1:7897" --user-data-dir=".\\browser-profile"` 启动独立浏览器会话，宿主机原有微信、系统设置和 Edge 丝毫不受干扰。',
          '安全警戒线：切勿在任何不明公共电脑登录自己的主号面板或保存密码；便携 U 盘最好仅存放如 #7 极连云或 #9 不限时流量包等独立副线订阅。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo Command-Line Flags Reference (-d home dir)', url: 'https://wiki.metacubex.one/startup/' },
      { title: 'Chromium Network Proxy Command-Line Switches', url: 'https://www.chromium.org/developers/design-documents/network-settings/' },
    ],
    internalLinks: [
      { label: '订阅链接泄露紧急重置与止损指南', href: '/articles/subscription-url-exposure-blast-radius/' },
      { label: 'Chrome 多 Profile 配合独立端口工作区隔离', href: '/articles/browser-multi-profile-proxy-isolation/' },
      { label: '为什么不要在公司装有 EDR 的电脑用个人代理', href: '/articles/corporate-edr-endpoint-dlp-boundary/' },
    ],
    faqs: [
      { q: '为什么运行便携版核心时，不能在别人电脑上点开启 TUN？', a: '因为开启 TUN 几乎必然需要写入系统级服务或往 Windows 驱动仓库挂载 `wintun.dll` 虚拟设备，一旦忘记卸载，拔掉 U 盘后宿主机就多出幽灵虚拟网卡或甚至断网。纯用户态 HTTP/SOCKS5 加 `--proxy-server` 启动便携浏览器是零侵扰最佳实践。' },
      { q: 'U 盘上放了订阅链接配置文件，如果 U 盘丢了怎么办？', a: '正因物理 U 盘存在丢失隐患，不要把全主力账户密码存在里面，同时机场面板后台一般都带有“重置订阅链接 (Reset Subscription URL)”按钮，一旦 U 盘遗失立即重制 Token，旧文件瞬间作废。' },
    ],
  },
  {
    id: 'ART-039',
    slug: 'macos-sequoia-local-network-privacy',
    title: 'macOS Sequoia/Tahoe「本地网络」隐私弹窗拦截代理与局域网共享修复',
    summary: '解决升级 macOS Sequoia（15.x）及后续 Tahoe 系统后，终端 SSH 内网主机、Clash/sing-box 局域网共享甚至访问旁路由网关突然报 `No route to host` 的全新权限拦截机制。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/macos/',
    diagramId: 'DIAG-07',
    primaryKeyword: 'macOS 本地网络权限 代理',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: 'macOS 15+ 新引入的 Local Network 沙盒围栏',
        paragraphs: [
          '从 macOS Sequoia (15.0) 开始，苹果把原先仅存在于 iOS/iPadOS 的「本地网络隐私访问控制（Local Network Privacy）」正式强制引入了 Mac 桌面端。只要一个桌面应用或终端进程尝试向 RFC 1918 内网 IP段（`192.168.x.x`、`10.x.x.x`）或 `.local` 组播（mDNS）发起主动探测或监听共享，系统首次都会弹窗询问用户“是否允许该应用查找并连接本地网络上的设备”。',
          '一旦用户在专注编码时随手点错了“不允许（Don\'t Allow）”，或者升级客户端后二进制文件签名发生变化导致系统撤销授权，立刻会出现诡异故障：访问互联网正常，但局域网旁路由管理页打不开、手机连 Mac 共享代理 `Allow LAN` 全拒连接、甚至用 VS Code / iTerm2 连 `192.168.1.x` 软路由全部瞬时报错 `No route to host`！',
        ],
        bullets: [
          '受影响常见组件：Clash Verge Rev、FlClash、Surge、Shadowrocket (Apple Silicon 版)、iTerm2、Warp 以及 OrbStack/Docker。',
          '重点注意二进制更新失效：每次手动替换未公证或临时重签名的 GUI 内核分支时，macOS TCC 数据库的旧权限绑定可能失配。',
        ],
      },
      {
        heading: '终端排查 Local Network 连通性与系统设置复原',
        paragraphs: [
          '出现“公网通、内网全不通”时，先用原生终端对比 `curl` 到本地局域网 IP 是否在内核层即被苹果沙盒直接拒绝（不发 ARP 请求直接返回 EHOSTUNREACH）。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'macOS 本地网络隐私权限拦截诊断与防火墙状态查看（Zsh/Bash）',
          code: `# 1. 测试终端进程本身能否访问内网网关，若瞬间报 No route to host 多为本地网络权限未放行
curl -v --connect-timeout 2 http://192.168.1.1/

# 2. 查看 macOS 应用防火墙是否阻塞入站共享端口 (Allow LAN: 7890)
/usr/libexec/ApplicationFirewall/socketfilterfw --getglobalstate
/usr/libexec/ApplicationFirewall/socketfilterfw --listapps`,
        },
      },
      {
        heading: '完整释放权限的三步标准化路径',
        paragraphs: [
          '在图形设置中逐一打开开关比强改数据库更安全可靠；若开关呈灰色不响应，可用重启刷新守护进程。',
        ],
        bullets: [
          '第一处：打开「系统设置」->「隐私与安全性」->「本地网络（Local Network）」，找到对应的代理客户端（Clash Verge / Surge / Mihomo Party）以及你常用的终端 App（Terminal / iTerm2 / VS Code），确认右侧拨动开关全部开启。',
          '第二处：如果在「Allow LAN」下仍无响应，前往「网络」->「防火墙」确认没有误勾选“阻止所有传入连接”。',
          '第三处：若客户端更新新版本后列表中出现两条同名软件导致权限混乱，关闭开关后彻底退出应用并重启一次 macOS 让系统重建 `networkextension` 与 TCC 映射关系。',
        ],
      },
    ],
    references: [
      { title: 'Apple Developer Technical Note TN3179: Understanding Local Network Privacy', url: 'https://developer.apple.com/documentation/technotes/tn3179-understanding-local-network-privacy' },
      { title: 'Apple Support: Control access to your local network on Mac', url: 'https://support.apple.com/guide/mac-help/control-access-to-your-local-network-mchla4f49138/mac' },
    ],
    internalLinks: [
      { label: 'macOS pfctl 透明代理与系统路由深度指南', href: '/articles/macos-pfctl-transparent-proxy-rules/' },
      { label: 'Mac scutil --dns 解析层次异常排错', href: '/articles/macos-scutil-dns-flush-and-split/' },
      { label: 'Apple Silicon / macOS 代理客户端专题', href: '/clients/macos/' },
    ],
    faqs: [
      { q: '为什么同一台 Mac 上的 Safari 能打开路由器后台 `192.168.1.1`，而 iTerm2 里 curl 却报错 `No route to host`？', a: '因为 macOS 15+ 的本地网络权限是「按 App 独立隔离授信」的！Safari 默认放行，而第三方终端软件（如 iTerm2 / Warp）或你刚装的 Clash 客户端可能被误拒了本地网络访问，需进“隐私与安全性 -> 本地网络”单独打开它们。' },
      { q: '我在“本地网络”里打开了开关，但手机填 Mac 的局域网代理还是超时怎么回事？', a: '除了本地网络隐私和 Allow LAN 开关外，还需检查 macOS 系统“防火墙 -> 选项”是否禁止了 `mihomo` 核心的传入连接，并确认双方处在同一 Wi-Fi 子网（未被路由器的 AP 隔离功能阻隔）。' },
    ],
  },
  {
    id: 'ART-040',
    slug: 'macos-mitmproxy-chain-with-mihomo',
    title: 'macOS 上用 `mitmproxy` + Mihomo 串联抓包调试：排查 App 不走代理的请求域名',
    summary: '为开发者提供在 Mac 上搭建 `应用 -> mitmproxy(8080) -> Mihomo(7897)` 串联抓包通道的标准操作，精准定位桌面或手机 App 到底是哪些冷门子域名触发了直连漏流。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C2',
    hubPath: '/clients/macos/',
    diagramId: 'DIAG-07',
    primaryKeyword: 'macOS mitmproxy Clash 串联',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为什么要把 mitmproxy 串联进 Mihomo 上游而不单跑抓包',
        paragraphs: [
          '当某个新软件出现「部分登录按钮转圈但主页面正常」或「海外 AI 软件莫名提示地区受限」时，直接查看代理客户端的 Connections 连接面板常常只能看到零散的几条已知域，如果该 App 先向某个未识别域名发查询或者悄悄先走了某个校验子域，没有抓明文 URL 根本不知道缺少哪条分流规则。',
          '如果在本地单开 `mitmproxy` 监听 8080，它默认会直接经你的本地宽带直连目标地址，海外域名直接连接超时导致抓不到完整后续流程；只有把 `mitmproxy` 设置为上游级联模式（Upstream Mode：`--mode upstream:http://127.0.0.1:7897`），才能做到一边完整解密 HTTPS 路径排查域名，一边正常通过机场专线出站返回业务响应。',
        ],
        bullets: [
          '流量流向链条：`待测客户端` -> `mitmproxy (127.0.0.1:8080 解包日志)` -> `Mihomo (127.0.0.1:7897 出站)` -> `机场专线`。',
          '证书安全底线：抓包完成测试后，记得第一时间从 macOS 钥匙串撤除（或取消总是信任）`mitmproxy` 根证书，防止日常环境暴露多余 CA 信任。',
        ],
      },
      {
        heading: 'macOS 安装 mitmproxy 并对接 Mihomo 串联调试命令',
        paragraphs: [
          '使用 Homebrew 安装后一条指令即可启动带有 Web 界面（`mitmweb`）的串联网关，直观浏览每一条 HTTP 请求主机和状态码。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '启动 mitmweb 上游级联至本地 Mihomo 7897 端口（Bash）',
          code: `# 1. 若尚未安装 mitmproxy
brew install mitmproxy

# 2. 启动带 Web 控制台的级联抓包 (UI: http://127.0.0.1:8081, Proxy: 8080)
# 注意保证上游 Mihomo 正在监听 127.0.0.1:7897 且工作在 Rule 模式
mitmweb \\
  --listen-host 127.0.0.1 \\
  --listen-port 8080 \\
  --mode upstream:http://127.0.0.1:7897 \\
  --set upstream_cert=true`,
        },
      },
      {
        heading: '识别 SSL Pinning 与清理调试环境变量',
        paragraphs: [
          '并非所有 App 都愿意配合用户态根证书解密；遇到金融类、强安全校验或 Electron 内置 Pinning 的应用时，会看到大量 `Client Handshake failed`。',
        ],
        bullets: [
          '应对证书锁定（Certificate Pinning）：此时无需破解证书，只要利用 `mitmweb` 捕获前 1 秒报出的域名 `CONNECT` 隧道主机名清单，就已经足够把遗漏域名添进 Mihomo `rules`！',
          '清理工作：调试结束后停掉 `mitmweb`，将测试工具的 `HTTP_PROXY` 恢复回原先的 `7897`，防止关闭抓包工具后无法联网。',
        ],
      },
    ],
    references: [
      { title: 'mitmproxy Official Modes of Operation: Upstream Proxy', url: 'https://docs.mitmproxy.org/stable/concepts-modes/#upstream-proxy' },
      { title: 'Apple Support: Trust manually installed certificate profiles', url: 'https://support.apple.com/en-us/102390' },
    ],
    internalLinks: [
      { label: 'macOS launchd 无界面后台守护部署', href: '/articles/macos-launchd-user-agent-tun-daemon/' },
      { label: '为什么绝对不要长期关闭 skip-cert-verify', href: '/articles/tls-mitm-self-signed-cert-red-flags/' },
      { label: 'AI 流式输出卡顿与断点调试排查', href: '/articles/ai-streaming-sse-buffering-timeout/' },
    ],
    faqs: [
      { q: '级联抓包时我把电脑全局系统代理指到 8080 之后，会不会造成 mitmproxy 又连回自己死循环？', a: '不会死循环，只要给 mitmproxy 指定显式的 `--mode upstream:http://127.0.0.1:7897` 且启动终端不要读取外部的 `HTTP_PROXY=127.0.0.1:8080`；更稳妥的做法是系统保持正常，仅对单独要测的终端或命令行挂 `HTTPS_PROXY=http://127.0.0.1:8080`。' },
      { q: '用 mitmproxy 调试手机 App 找不到域名的请求，需要换模式吗？', a: '如果手机 App 压根不遵从系统 Wi-Fi 代理，单靠手机填写 Mac IP:8080 确实抓不到；此时可将 Mac 客户端设为透明路由热点或改用 `adb reverse`（安卓）+ WireGuard 代理模式下捕获底层域名。' },
    ],
  },
  {
    id: 'ART-041',
    slug: 'macos-scutil-dns-flush-and-split',
    title: '看懂 macOS `scutil --dns` 输出结构：定位代理关闭后解析异常与 VPN 残余配置',
    summary: '彻底讲透 macOS 多分辨率器框架下 `scutil --dns` 里的多个 `resolver #N` 分段、Scoped 查询与残留 TUN 域占位，提供一键核验与重置 DNS 缓存的正确步骤。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/macos/',
    diagramId: 'DIAG-07',
    primaryKeyword: 'macOS scutil dns 排查',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: 'macOS 不用传统 `/etc/resolv.conf`，只看 mDNSResponder 与 scutil',
        paragraphs: [
          '从 Linux 迁到 Mac 的工程师最常犯的错误是直接去改 `/etc/resolv.conf`——结果在 macOS 上，`cat /etc/resolv.conf` 注释第一行就明确写着它只是系统自动生成的只读兼容性镜像，真实生效的是由 `configd` 维护、经过 `mDNSResponder` 调度的动态解析树。',
          '查看这套调度全貌的唯一权威命令就是 `scutil --dns`。每次启动带有网络扩展（System Extension / utun）的代理程序，或连入公司 OpenVPN / Tailscale，都会往其中插入高优先级的 `resolver` 条目以及针对特定内网域名后缀的 Split-DNS 分片规则。一旦程序崩溃退出而未正常注消，就会留下死掉的 `nameserver : 198.18.0.2` 导致退出后完全打不开任何网站！',
        ],
        bullets: [
          '解读 `resolver #1`：全局主默认解析器，负责所有常规互联网域名。',
          '解读 `scoped queries (if_index)`：面向特定物理接口（如 `en0` Wi-Fi 或 `utun4` 隧道）独立的下发解析器列表。',
          '解读 `order` 值：数字越小（或域名后缀越具体匹配），匹配顺位越靠前。',
        ],
      },
      {
        heading: '诊断残留 DNS 与完整刷新 macOS DNS 缓存命令',
        paragraphs: [
          '运行下方诊断组合，先排查 `resolver` 链表中有无失效的虚拟接口或假 IP 地址，再刷新缓存使其重连物理网卡 DHCP 分配的正常 DNS。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'macOS scutil 解析排错与刷新 DNS 缓存标准命令（Bash/Zsh）',
          code: `# 1. 提取当前所有生效的 resolver 编号、域名域、出口接口及对应 DNS 服务器 IP
scutil --dns | grep -E "resolver #|domain|nameserver|if_index|order"

# 2. 查看并重置当前 Wi-Fi 接口上的手动静态 DNS（恢复为路由器 DHCP 自动派发）
networksetup -getdnsservers Wi-Fi
# 如显示过期的 198.18.0.2 或 127.0.0.1 可执行清零：
# networksetup -setdnsservers Wi-Fi Empty

# 3. 标准的 macOS 现代化清空 DNS 缓存与重启 mDNSResponder 指令
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder`,
        },
      },
      {
        heading: '公司内网域名与代理 Fake-IP 冲突时的 Split-DNS 观察法',
        paragraphs: [
          '若公司内网 VPN 为 `corp.internal` 下发了一个绑定 `utun5` 的 Split-DNS 解析器，同时你又开了代理内核 Fake-IP，要确保两套不互相劫持。',
        ],
        bullets: [
          '把公司专有域名写入 Mihomo 的 `dns.fake-ip-filter`（如 `"+.corp.internal"`）及分流策略 `DIRECT`。',
          '通过 `dscacheutil -q host -a name intranet.corp.internal` 而非旧式 `nslookup` 测试实际经由 macOS `mDNSResponder` 解析出的真实结果。',
        ],
      },
    ],
    references: [
      { title: 'macOS Manual Page: scutil(8)', url: 'https://ss64.com/mac/scutil.html' },
      { title: 'Apple Technical Support: Flush DNS cache on Mac', url: 'https://support.apple.com/guide/mac-help/mh14127/mac' },
    ],
    internalLinks: [
      { label: 'macOS pfctl 透明代理深度原理解析', href: '/articles/macos-pfctl-transparent-proxy-rules/' },
      { label: '退出代理后全网断联一键复原方案', href: '/articles/exit-proxy-lost-internet-winsock-reset/' },
      { label: 'Fake-IP filter 通配符现代简化写法', href: '/articles/fake-ip-filter-wildcard-and-geosite/' },
    ],
    faqs: [
      { q: '为什么我在 macOS 上已经关掉了代理，但用 `dig google.com` 测试通，浏览器却还是打不开？', a: '因为 `dig` 直接读取静态兼容层查询指定上游，而 Safari/Chrome 等所有正规桌面应用一律走 macOS 的 `mDNSResponder` 和 `scutil --dns` 解析表！如果代理崩溃留下了残余 `198.18.0.2` 在 `Wi-Fi` 高级 DNS 设置里，只有清理 `networksetup -setdnsservers Wi-Fi Empty` 并刷新缓存才能恢复浏览器访问。' },
      { q: '怎么确认某个域名到底是不是在 Fake-IP 生效下被虚拟解析了？', a: '使用 `dscacheutil -q host -a name github.com` 查看系统返回 IP；如果返回的落在 `198.18.x.x` 段，说明已经被代理核心成功拦截托管。' },
    ],
  },
  {
    id: 'ART-042',
    slug: 'macos-launchd-user-agent-tun-daemon',
    title: 'macOS 使用 `launchd` Plist 托管无界面 Mihomo/sing-box 后台服务与日志轮转',
    summary: '适合偏好极简低占用的 Mac 开发者，手把手示范如何不装重型 Electron GUI，直接利用 macOS 原生 `launchd` 系统守护进程安全运行单核心 Mihomo，配齐崩溃自启与日志控制。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C2',
    hubPath: '/clients/macos/',
    diagramId: 'DIAG-07',
    primaryKeyword: 'macOS launchd 运行 sing-box',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '纯核心 + launchd 方案比 Electron 客户端轻在哪',
        paragraphs: [
          '像 Clash Verge Rev 或 Mihomo Party 虽然交互美观，但哪怕最小化在菜单栏，底层渲染框架也常驻 `150MB–350MB` 内存；而在一台常驻开机作为办公主机或 Mac mini 家庭侧网关的设备上，纯 Go 编译的 `mihomo` 或 `sing-box` 二进制核心本身在日常高负载下仅耗费 `25MB–60MB` 内存，且没有任何图形界面崩溃牵连隐患。',
          'macOS 上托管后台守护进程的唯一规范标准不是 `crontab`，而是 `launchd`。需要注意作用域差异：`LaunchAgents`（随当前桌面登录运行，无 root 权限，仅跑用户态 SOCKS/HTTP）适合非 TUN 用法；而要拉起全系统接管 `utun` 虚拟网卡的 TUN 守护服务，必须写入全局权限的 `/Library/LaunchDaemons/`。',
        ],
        bullets: [
          '管理控制替代 UI：配置好核心 `external-controller: 127.0.0.1:9090` 与高强度 `secret`，日常切节点直接在浏览器访问本地或离线托管的 Zashboard / Metacubexd 面板。',
          '日志防膨胀控制：为防止标准输出把系统盘写爆，在配置文件本身设 `log-level: warning` 并在 plist 里重定向至可控临时文件或定期清理路径。',
        ],
      },
      {
        heading: '标准 LaunchDaemons Plist 编写与挂载启用',
        paragraphs: [
          '确保配置文件已事先校验无误，并且二进制位于固定权限受保护的目录（如 `/usr/local/bin/mihomo`），禁止放置于任意可被普通低权脚本写改的下载文件夹。',
        ],
        codeBlock: {
          lang: 'xml',
          title: 'macOS /Library/LaunchDaemons/one.metacubex.mihomo.plist（XML）',
          code: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>one.metacubex.mihomo</string>
  <key>ProgramArguments</key>
  <array>
    <string>/usr/local/bin/mihomo</string>
    <string>-d</string>
    <string>/usr/local/etc/mihomo</string>
  </array>
  <key>RunAtLoad</key>
  <true/>
  <key>KeepAlive</key>
  <true/>
  <key>StandardOutPath</key>
  <string>/tmp/mihomo.stdout.log</string>
  <key>StandardErrorPath</key>
  <string>/tmp/mihomo.stderr.log</string>
</dict>
</plist>`,
        },
      },
      {
        heading: '加载激活与日常维护命令',
        paragraphs: [
          '写完 plist 后必须将所有权严格归属 `root:wheel` 且设为 `644` 权限，否则 `launchctl` 会出于安全拒绝加载该守护服务。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'launchctl 现代化 bootstrap 载入与重启指令（macOS 13+）',
          code: `# 1. 修正权限并首次验证核心配置语法
sudo chown root:wheel /Library/LaunchDaemons/one.metacubex.mihomo.plist
sudo chmod 644 /Library/LaunchDaemons/one.metacubex.mihomo.plist
sudo /usr/local/bin/mihomo -t -d /usr/local/etc/mihomo

# 2. 使用现代 launchctl bootstrap 载入系统域守护任务
sudo launchctl bootstrap system /Library/LaunchDaemons/one.metacubex.mihomo.plist

# 3. 停止卸载命令（先 bootout 再修改或移除）
# sudo launchctl bootout system /Library/LaunchDaemons/one.metacubex.mihomo.plist`,
        },
      },
    ],
    references: [
      { title: 'Apple Developer: Creating Launch Daemons and Agents', url: 'https://developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/CreatingLaunchdJobs.html' },
      { title: 'Mihomo Headless Server Startup Options', url: 'https://wiki.metacubex.one/startup/' },
    ],
    internalLinks: [
      { label: 'macOS 本地网络隐私控制避坑指南', href: '/articles/macos-sequoia-local-network-privacy/' },
      { label: '桌面代理客户端内存与渲染进程优化', href: '/articles/desktop-client-tray-gpu-memory-tuning/' },
      { label: 'external-controller 127.0.0.1 安全锁定演示', href: '/articles/mihomo-secret-api-localhost-binding/' },
    ],
    faqs: [
      { q: '网上老教程用的 `launchctl load -w` 现在还能用吗？', a: '在新版 macOS 上旧版 `load` 和 `unload` 命令已被标记为遗留，苹果官方推荐使用现代域命令 `launchctl bootstrap system <plist路径>` 与 `launchctl bootout system <plist路径>`，权限异常时错误信息也更明确。' },
      { q: '纯后台无 UI 运行，我要怎么更新机场给的新节点列表？', a: '在你的主 `config.yaml` 中直接采用原生 `proxy-providers` 节点订阅提供者写法设置每 12 小时自动后台更新，无需重启守护进程或打开 GUI。' },
    ],
  },
  {
    id: 'ART-043',
    slug: 'macos-xcode-swiftpm-cocoapods-proxy',
    title: 'iOS/Mac 开发者必备：Xcode SPM、CocoaPods 与模拟器网络代理配置全解',
    summary: '梳理 Apple 生态移动端研发最常卡住的三处网络出口——Xcode Swift Package Manager (libgit2)、CocoaPods (Ruby/Git) 与 iOS Simulator 模拟器，提供无需盲开全局的精准方案。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/macos/',
    diagramId: 'DIAG-07',
    primaryKeyword: 'Xcode SwiftPM 代理设置',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为什么开了“Mac 系统代理”，Xcode 拉 Swift 包还是纹丝不动',
        paragraphs: [
          'iOS 工程师最熟悉不过的痛点就是新建项目添加 SPM 依赖后卡死在 `Fetching from https://github.com/...`。究其原因，Xcode 本身作为大型原生 IDE 并不把系统代理自动透传给内置执行拉取动作的底层命令行子进程 `xcodebuild` 与 `git`，同时 Swift Package Manager 使用的仓库拉取机制对 TLS 与环境变量相当敏感。',
          '至于另一套常见基础设施 `CocoaPods`，由于它是基于 Ruby 与系统原生 `git` 运行，除了要让终端继承 `HTTP_PROXY`/`HTTPS_PROXY`，最关键的阻塞点在于 `pod install` 过程中调用的底层 Git 拉取第三方源码库或 CDN specs。而 iOS Simulator 模拟器则表现得像一台桥接 Mac 网络栈的独立进程，在开着规则模式且勾选系统代理时一般会自动复用，但开启特殊调试或抓包工具时需额外留意。',
        ],
        bullets: [
          '彻底无痛法（首选）：直接打开桌面代理软件的 TUN 模式并启用规则模式，Xcode、SPM、Git、CocoaPods 与 iOS 模拟器将全部在网络三层被透明正确分流。',
          '不开 TUN 的轻量定点法：必须同时配置 Git 全局/条件代理，并在终端环境中显式注入变量后再用命令启动 `open /Applications/Xcode.app` 或跑 `xcodebuild`。',
        ],
      },
      {
        heading: 'GitHub 仅定向走代理与终端带环境启动 Xcode 命令',
        paragraphs: [
          '如果你不想让 `git` 连公司国内内网仓库（GitLab / Gitee）也去兜一圈海外代理，Git 原生支持的“仅对特定域生效代理”写法最为优雅安全。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '精准只对 github.com 启用的 Git 代理与 CLI 环境变量注入（Bash/Zsh）',
          code: `# 1. 仅对 GitHub 域名走本地代理（绝不干扰公司内网 Git 推送！）
git config --global http.https://github.com.proxy http://127.0.0.1:7897

# 2. 当需要以纯终端命令解决 SPM 依赖解析超时（不开全局 TUN 场景）
export http_proxy=http://127.0.0.1:7897
export https_proxy=http://127.0.0.1:7897
export ALL_PROXY=socks5h://127.0.0.1:7897
xcodebuild -resolvePackageDependencies -scmProvider system

# 3. 提示：使用 -scmProvider system 可绕过 Xcode 内建 libgit2，强制交给上述系统 git 走代理！`,
        },
      },
      {
        heading: 'CocoaPods 常见卡死错误与排查清单',
        paragraphs: [
          '除了常规 GitHub 拉取失败外，运行 `pod repo update` 或拉取二进制 podspec 也常有小细节困扰。',
        ],
        bullets: [
          '开启系统 git `scmProvider`：在新版 Xcode 设置（或 CLI `-scmProvider system`）让 SPM 复用系统原生 `git` 命令栈，比默认内置 `libgit2` 更兼容复杂 HTTPS 代理和 SSH 密钥配置。',
          'CocoaPods 遇 `LibreSSL SSL_connect`：避免给代理填 `https://` 前缀（绝大多数本地代理客户端监听的是明文 `http://127.0.0.1:7897` 而非 TLS），写错协议前缀就会握手失败。',
        ],
      },
    ],
    references: [
      { title: 'Swift.org: Swift Package Manager Source Control Options', url: 'https://www.swift.org/documentation/package-manager/' },
      { title: 'Git Documentation: git-config http.<url>.proxy', url: 'https://git-scm.com/docs/git-config#Documentation/git-config.txt-httplturlgtproxy' },
    ],
    internalLinks: [
      { label: 'Homebrew 4.x JSON API 拉取超时解决', href: '/articles/macos-homebrew-bottles-api-timeout/' },
      { label: 'macOS 虚拟机（Parallels / UTM）共享代理', href: '/articles/macos-utm-parallels-vm-shared-proxy/' },
      { label: 'git clone LibreSSL 443 错误三步定位', href: '/articles/github-libressl-ssl-connect-443/' },
    ],
    faqs: [
      { q: '配了 `git config --global http.https://github.com.proxy` 之后，为何某些采用 `ssh://git@github.com` 的 SPM 包依然超时？', a: '因为 SPM 库链接如果写的是 `git@github.com:...` 走 SSH 22 端口而非 HTTPS 443，只设 `http.proxy` 管不到 SSH。需要在 `~/.ssh/config` 为 `Host github.com` 加上 `ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p`，或者在 Xcode 设置里强制通过 HTTPS 拉取。' },
      { q: 'iOS Simulator 模拟器的手机浏览器能连国内网但打不开外网怎么办？', a: '如果宿主机开的是常规系统代理而没开 TUN，部分较新版本的 Simulator 对非标准系统代理存在同步延迟；在代理客户端切换开启一次 TUN 模式，或者重开一次模拟器硬件设备即可立竿见影。' },
    ],
  },
  {
    id: 'ART-044',
    slug: 'macos-homebrew-bottles-api-timeout',
    title: 'Homebrew 4.x 新版 JSON API 与 Bottles 拉取超时：区分镜像源与代理分流',
    summary: '解释为什么升级到 Homebrew 4.x 之后经常卡在 `formulae.brew.sh` JSON API 超时、有时切了国内镜像依然混下 ghcr.io 镜像包，给出国内加速与代理协同的最佳实践。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C2',
    hubPath: '/clients/macos/',
    diagramId: 'DIAG-07',
    primaryKeyword: 'Homebrew 4 代理 超时',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: 'Homebrew 4.x 的架构转折：告别全量 Git 克隆，启用 JSON API',
        paragraphs: [
          '在 Homebrew 4.0 及更高版本中，官方彻底废弃了老版本每次 `brew update` 都同步数万条 Ruby 配方文件的 Git 仓库模式，转而默认直接通过 HTTPS 请求 `https://formulae.brew.sh/api/formula.jws.json` 与 GitHub Container Registry (`ghcr.io`) 获取预编译好的二进制包（Bottles）。',
          '这种改动大幅节省了本机几百 MB 的 Git 存储，却也让不少用户陷入新的卡顿迷雾：明明配了某国内镜像站，或者把 `curl` 加了别名，结果 `brew install` 运行时默认会屏蔽大部分杂项环境变量（Homebrew 出于构建纯净环境设计默认只保留特定白名单变量！），且某些第三方的 `tap` 源依然直连 GitHub Raw 文件。',
        ],
        bullets: [
          '白名单过滤真相：`brew` CLI 会清空或无视部分非标准的变量写法，但明确支持标准小/大写的 `ALL_PROXY` / `HTTPS_PROXY` / `HOMEBREW_API_DOMAIN`。',
          '切勿把“国内镜像环境变量”与“全量走海外代理”同时乱混：若已稳定开启高质量专线机场（且规则直连/代理清晰），直接让官方源直取反而避免某些三方镜像同步滞后导致的校验和 SHA-256 不匹配。',
        ],
      },
      {
        heading: '为 Zsh 终端临时/按需挂接 Homebrew 代理与清理命令',
        paragraphs: [
          '如果不希望每次开终端都强制让所有国内指令全走代理，在 `.zshrc` 里加一个快捷函数或者仅在安装大软件包时加上标准变量即可。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Homebrew 4.x 纯净代理执行与镜像冲突核查（Zsh/Bash）',
          code: `# 1. 核对当前是否残留了已经失效或冲突的镜像站变量
env | grep -E "HOMEBREW_|PROXY"

# 2. 推荐：若已有专线机场，直接以标准变量临时拉取官方最新 Bottles（避免镜像不同步）
ALL_PROXY=socks5h://127.0.0.1:7897 HTTPS_PROXY=http://127.0.0.1:7897 brew upgrade

# 3. 排查卡住位置专用：开启详细日志查看究竟停在 api.brew.sh 还是 ghcr.io
HOMEBREW_NO_AUTO_UPDATE=1 brew install --verbose wget`,
        },
      },
      {
        heading: '解决常见卡顿报错（curl 28 超时与 GitHub API 403）',
        paragraphs: [
          '遇到拉取 Cask 安装包报错时，先看具体失败主机名再决定走直连还是代理。',
        ],
        bullets: [
          '遇到 `ghcr.io` 拉取极慢（常见几 KB/s）：检查机场规则集，把 `ghcr.io` 与 `pkg-containers.githubusercontent.com` 确认导向低倍率高速代理组，勿当成国内源直连。',
          '遇到第三方 Cask（如微软/国内软件 dmg）本可在国内百兆下载却缓慢走代理：在本地代理配置给常用国内官网及 CDN 加规则 `DIRECT`，防止抢占机场套餐额。',
        ],
      },
    ],
    references: [
      { title: 'Homebrew Documentation: Environment Variables & API Architecture', url: 'https://docs.brew.sh/Manpage#environment' },
      { title: 'Homebrew 4.x Release Notes & JSON API Change', url: 'https://brew.sh/' },
    ],
    internalLinks: [
      { label: 'Xcode SwiftPM 与终端开发工具代理全解', href: '/articles/macos-xcode-swiftpm-cocoapods-proxy/' },
      { label: '为什么 curl 要用 socks5h 而不是 socks5', href: '/articles/curl-socks5-vs-socks5h-dns-leak/' },
      { label: 'macOS 客户端进阶工程专题', href: '/clients/macos/' },
    ],
    faqs: [
      { q: '我已经在 Mac 代理客户端开了“系统代理”，为什么终端跑 `brew install` 还是直接直连超时？', a: '因为 Terminal/iTerm2 里的 `brew` 与 `curl` 默认并不读取 macOS 图形界面的系统代理！要么打开客户端菜单里的「复制终端代理命令」并粘贴进终端生效后再执行 `brew`，要么直接开启客户端的 TUN 虚拟网卡模式。' },
      { q: '配了国内清华/中科大 Homebrew 镜像后，开着机场代理反而下载慢怎么回事？', a: '典型规则反绕路！你把下载请求发往国内高校镜像服务器，但如果规则库不慎将其归为代理，流量会变成“本地 -> 境外机场节点 -> 再绕回国内大学下载安装包”，速度必然骤降。使用国内镜像时确保对应高校域名走 `DIRECT`，或者走代理时干脆清空镜像变量直连官方源。' },
    ],
  },
  {
    id: 'ART-045',
    slug: 'macos-utm-parallels-vm-shared-proxy',
    title: 'Mac 上 Parallels Desktop / UTM 虚拟机共享宿主机代理：桥接与 NAT 端口转发',
    summary: '清晰比较 macOS 上跑 Windows 11 ARM 或 Ubuntu 虚拟机时，如何借用宿主机上正在运行的 Mihomo 代理：免装软件的 Shared NAT 宿主机 IP 绑定与常见本地防火墙拦截修复。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/macos/',
    diagramId: 'DIAG-07',
    primaryKeyword: 'Parallels UTM 共享代理',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '虚拟机共享 Mac 代理的两种网络拓扑差别',
        paragraphs: [
          '在 Apple Silicon (M1–M4) Mac 上用 Parallels Desktop、VMware Fusion 或开源 UTM 运行 Linux/Windows 虚拟机时，其实完全不必在每台虚拟机里再装一套 Clash 并额外占掉一个客户端在线 IP。宿主机本来就开着高质量代理端口，只需要在虚拟网络栈内打通从 Guest（虚拟机）指向 Host（Mac）的一条安全通道即可。',
          '拓扑上有两派：一是「共享网络 (Shared/NAT 模式)」，Mac 作为虚拟网关通常固定拥有虚拟网卡的 `.1` 或 `.2` 地址（如 UTM QEMU 默认分配网关 `10.0.2.2`，Parallels Shared 模式默认 `10.211.55.2`），虚拟机只要把代理写到该网关 IP 的 `7897` 端口就行；二是「桥接网络 (Bridged)」，虚拟机直接从路由器领取与 Mac 同一网段的 `192.168.x.y` IP，借宿主机在 LAN 上暴露的 `Allow LAN` 入口即可，但此时会受 macOS 15 本地网络权限与物理路由 AP 隔离约束。',
        ],
        bullets: [
          'Shared/NAT 优势：零路由器干扰，Mac 切去星巴克公共 Wi-Fi 时虚拟机无需改 IP 照常联网。',
          '必须开启前提：宿主机 Mac 客户端开启「允许局域网连接 (Allow LAN)」使核心监听 `0.0.0.0:7897`（注意千万不要在不可信公共 Wi-Fi 无规则裸开，请配合 Mac 防火墙或绑具体内网口）。',
        ],
      },
      {
        heading: '在虚拟机内探测宿主机网关 IP 并配置代理测试',
        paragraphs: [
          '不要硬背网段数字，在 Linux 或 Windows 虚拟机内部查询当前默认网关或 DNS 网关就是宿主机通信入口。以下展示 Ubuntu/Debian Guest 内的核验与配置过程。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '在 UTM / Parallels Linux 虚拟机中自动探测网关并挂接宿主机代理（Bash）',
          code: `# 1. 查看虚拟机默认路由网关地址（在 NAT 模式下通常对应 Mac 宿主机侧虚拟网关）
ip route | grep default

# 2. 示例：假设上一步看到 default via 10.211.55.1（Parallels）或 192.168.64.1（UTM Apple Virtualization）
#    先测宿主机 7897 端口连通性（需在 Mac 端开启 Allow LAN 并放行 macOS 防火墙与本地网络权限）
HOST_GW=$(ip route awk '/default/ {print $3; exit}' 2>/dev/null || ip route | awk '/default/{print $3; exit}')
curl -x "http://$HOST_GW:7897" -I https://www.google.com/generate_204`,
        },
      },
      {
        heading: '排查虚拟机死活连不上宿主机 7897 端口的三大卡点',
        paragraphs: [
          '明明宿主机打开了 Allow LAN，虚拟机里 `curl` 却还是超时或被拒绝时，九成九卡在这三处。',
        ],
        bullets: [
          '卡点 1（macOS 客户端只监听 127.0.0.1）：检查配置里 `allow-lan: true` 之外，是否错误写死了 `bind-address: "127.0.0.1"`，若是需改成 `"*"` 或删除该限制。',
          '卡点 2（macOS 应用防火墙静默丢包）：开启了“防火墙 -> 阻止所有传入连接”或未允许 `mihomo` 接收传入连接，即使同一台电脑虚拟桥接包也会被丢弃。',
          '卡点 3（UTM 使用了 Apple Virtualization 默认不开启主机到容器直通代理端口或桥接受 Sequoia Local Network 限制）：优先切至 Shared Network 或确保系统隐私权限中放行了 UTM。',
        ],
      },
    ],
    references: [
      { title: 'UTM Official Documentation: Virtual Machines & Networking Overview', url: 'https://docs.getutm.app/' },
      { title: 'Mihomo Allow-LAN & Bind-Address Docs', url: 'https://wiki.metacubex.one/config/general/' },
    ],
    internalLinks: [
      { label: 'macOS 本地网络隐私弹窗限制修复', href: '/articles/macos-sequoia-local-network-privacy/' },
      { label: 'Linux Podman 无 Root 容器复用宿主机代理', href: '/articles/linux-podman-rootless-host-proxy/' },
      { label: 'Mac 桌面运维专题入口', href: '/clients/macos/' },
    ],
    faqs: [
      { q: 'Mac 上开了 TUN 模式，虚拟机（Shared/NAT 模式）会直接自动翻墙，不用单独设代理吗？', a: '分虚拟化引擎：Parallels Shared 和 VMware NAT 通常会经过宿主机 macOS 的网络协议栈向外转发，开着 TUN 时虚拟机里的普通请求多数能直接被宿主机 TUN 顺带接管（但某些内部 DNS 转发可能需对齐）；而独立桥接模式（Bridged）下虚拟机在网络上相当于另一台独立硬件电脑，必须手动在里面填 Mac IP:7897 或交给上级软路由接管。' },
      { q: '如果我带着 Mac 笔记本去咖啡馆连公共 Wi-Fi，开 `allow-lan: true` 安全吗？', a: '直接全网口开 7897 在公共 Wi-Fi 下确实会让同咖啡厅里的其他人试连你的代理端口消耗你的机场流量！解决方法是在 Mihomo 设置 `authentication` 给代理加账号密码，或把 `bind-address` 限定在仅绑定虚拟机网桥 IP 而非 `*`，或者用完虚拟机立刻关掉 Allow LAN。' },
    ],
  },
  {
    id: 'ART-047',
    slug: 'linux-networkmanager-dispatcher-auto-switch',
    title: 'Linux `NetworkManager` dispatcher 脚本实战：接入公司内网自动切直连、回家开代理',
    summary: '针对在多个办公地点穿梭的 Linux 笔记本工程师，示范如何利用 `NetworkManager` 原生 `dispatcher.d` 钩子按 Wi-Fi SSID 或网段识别公司环境，全自动通过 Mihomo RESTful API 无感切换 Mode 或直连策略组。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C2',
    hubPath: '/clients/linux/',
    diagramId: 'DIAG-08',
    primaryKeyword: 'NetworkManager 代理自动切换',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: 'NetworkManager 事件驱动模型优于手动切配置',
        paragraphs: [
          '不少运维或全栈工程师带着 ThinkPad / Fedora / Ubuntu 笔记本在家庭宽带和公司物理内网之间频繁移动。在家里需要全力开启全局规则或 TUN 分流连接境外学术与开源库；一进公司接上有内网准入认证或自带公司全局出口网关的 Wi-Fi 时，不仅个人规则可能撞上公司内部私有域名段，还容易因为误开双层代理引起内网失联。',
          '现代主流 Linux 桌面发行版（Ubuntu、Fedora、Arch Desktop 等）全部由 `NetworkManager` 接管有线和无线网卡生命周期。只要把脚本放入 `/etc/NetworkManager/dispatcher.d/`，每当接口 `up` / `down` 状态改变，系统会立刻传递接口名 `$1` 与动作 `$2`，让你以零轮询功耗调用本地 Mihomo 控制接口完成模式秒切换。',
        ],
        bullets: [
          '无外部第三方常驻依赖：纯 POSIX Shell 搭配 `nmcli` 和 `curl`，几毫秒触发完成。',
          '结合 Mihomo `external-controller` 安全控制：脚本内通过 `Authorization: Bearer <secret>` 认证，安全修改全局 `mode`（`rule` / `direct`）或关闭外部冲突。',
        ],
      },
      {
        heading: '基于 SSID 判断自动切换 Mihomo 运行模式的脚本实现',
        paragraphs: [
          '创建 `/etc/NetworkManager/dispatcher.d/99-proxy-context-switch`，特别注意目录安全规定：文件所有者必须为 `root`，权限只能为 `0755` 且不可被其它用户写入，否则 `NetworkManager` 出于提权防注入考量会拒绝运行。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '/etc/NetworkManager/dispatcher.d/99-proxy-context-switch 示例脚本（Bash）',
          code: `#!/usr/bin/env bash
set -euo pipefail

IFACE="$1"
ACTION="$2"
API="http://127.0.0.1:9090/configs"
SECRET="replace_with_your_strong_secret"

[[ "$ACTION" == "up" ]] || exit 0

ACTIVE_SSID="$(nmcli -t -f ACTIVE,SSID dev wifi | awk -F: '/^yes:/{print $2; exit}')"

if [[ "$ACTIVE_SSID" == "Corp-Internal-WiFi" ]]; then
  curl -sf -X PATCH "$API" \\
    -H "Authorization: Bearer $SECRET" \\
    -H "Content-Type: application/json" \\
    -d '{"mode":"direct"}' >/dev/null || true
else
  curl -sf -X PATCH "$API" \\
    -H "Authorization: Bearer $SECRET" \\
    -H "Content-Type: application/json" \\
    -d '{"mode":"rule"}' >/dev/null || true
fi`,
        },
      },
      {
        heading: '权限赋予、日志调试与常见问题解决',
        paragraphs: [
          '写完脚本不能立刻以为就会生效，执行下面两行权限命令并通过 systemd 日志检查一次实测触发输出。',
        ],
        bullets: [
          '赋权生效：`sudo chown root:root /etc/NetworkManager/dispatcher.d/99-proxy-context-switch && sudo chmod 755 /etc/NetworkManager/dispatcher.d/99-proxy-context-switch`。',
          '遇脚本无反应：`journalctl -u NetworkManager-dispatcher -n 50 --no-pager` 可查到具体的执行拒绝原因或 `curl` 失败报错码。',
          '有线网卡判定补充：如果公司工位用网线而非 Wi-Fi，可以把 `nmcli` 条件改用检测网关 MAC 或内网公司域名解析返回特征来判定环境。',
        ],
      },
    ],
    references: [
      { title: 'NetworkManager-dispatcher(8) Linux Manual Page', url: 'https://networkmanager.dev/docs/api/latest/NetworkManager-dispatcher.html' },
      { title: 'Mihomo RESTful Controller API Reference', url: 'https://wiki.metacubex.one/api/' },
    ],
    internalLinks: [
      { label: 'Linux cgroup v2 + nftables 精细按进程代理', href: '/articles/linux-cgroup-v2-nftables-process-proxy/' },
      { label: 'Mihomo external-controller 安全本地绑定规范', href: '/articles/mihomo-secret-api-localhost-binding/' },
      { label: 'Linux 系统代理与内核专题', href: '/clients/linux/' },
    ],
    faqs: [
      { q: '切换到 `mode: direct` 后，如果开着 TUN 模式会影响公司内网 DNS 吗？', a: '可能会！如果 company internal DNS 用的是公司私有域后缀，只要保留 `dns.enable: true` 就依然经过 Mihomo Fake-IP 接管；若公司环境完全禁止个人一切接管，最佳实践是在脚本里遇公司 SSID 时直接执行 `systemctl stop mihomo` 彻底释放，回到家或连手机热点再 `systemctl start mihomo`。' },
      { q: '为什么我放进 `dispatcher.d` 之后连接 Wi-Fi 它没有跑起来？', a: '九成原因是脚本未开启可执行权限（`chmod +x`），或者忘记启用调度服务 `sudo systemctl enable --now NetworkManager-dispatcher`。' },
    ],
  },
  {
    id: 'ART-048',
    slug: 'linux-systemd-networkd-tun-mtu',
    title: 'Ubuntu Server 使用 `systemd-networkd` 时保护 Mihomo TUN 网卡不被重置配置',
    summary: '排查 Ubuntu Server 24.04+ 或 Debian 无桌面网关跑代理 TUN 时，为什么过几分钟或执行 `netplan apply` 后虚拟网卡路由/IP/DNS 突然被清空，给出 `.network` 非托管保护文件写法。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/linux/',
    diagramId: 'DIAG-08',
    primaryKeyword: 'systemd-networkd TUN 冲突',
    relatedBrandIds: ['huanqiuti', 'feiv'],
    sections: [
      {
        heading: '无桌面 Linux 服务器中 systemd-networkd 与 Netplan 的隐性抢权',
        paragraphs: [
          '现代 Ubuntu Server 与无桌面 Debian 云/软路由服务器默认由 `systemd-networkd`（底层受 Netplan 管理）统管全机网卡生命周期。与只管配置已知列表网卡不同的是，如果管理员配置了一段宽泛通配的网络规则，或者每次触发 DHCP 续租 / 触发 `networkctl reload` 时，`systemd-networkd` 会依据默认策略接管并重新“清理刷新”一切出现在内核里的新建虚拟接口。',
          '结果就是：代理内核刚用 `ioctl` 建好名叫 `Meta` 或 `tun0` 的三层虚拟设备并挂上默认规则路由，不出几十分钟或下次 DHCP 刷新后，虚拟网卡忽然进入 `configuring` / `unmanaged` 异常状态，IP 地址被剥离、路由条被抹除，全屋旁路由突然全员失联！',
        ],
        bullets: [
          '症状识别：`networkctl status` 显示 TUN 网卡 `Administrative State` 变成了 `configured` 而非正常代理自管的 `unmanaged`。',
          '同步排雷：`systemd-resolved` 占位本地 `127.0.0.53:53` 与代理 DNS 监听冲突，同样是导致服务器透明代理卡死的高频原因。',
        ],
      },
      {
        heading: '编写高于系统默认权重的 Unmanaged 保护配置',
        paragraphs: [
          '在 `/etc/systemd/network/` 下创建一个高顺位（数字更小如 `10-`）的 `.network` 文件，明确宣布任何匹配 `mihomo` / `sing-box` / `utun` 命名规则的接口禁止被 `systemd-networkd` 接管修改。',
        ],
        codeBlock: {
          lang: 'ini',
          title: '/etc/systemd/network/10-ignore-proxy-tun.network（systemd unit）',
          code: `[Match]
Name=Meta mihomo singbox* utun* tun*

[Link]
Unmanaged=yes`,
        },
      },
      {
        heading: '释放 53 端口与加载生效命令',
        paragraphs: [
          '部署好忽略配置并重启 `systemd-networkd` 后，若你想让代理程序（如 Mihomo `dns.listen: 0.0.0.0:53`）独自担任内网网关 DNS 解析器，同时务必取消 `systemd-resolved` 对 53 端口的 Stub 占用。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '应用非托管规则并验证网卡与 53 端口占用状态（Bash）',
          code: `# 1. 重新加载 systemd-networkd 使 Unmanaged 保护规则立即生效
sudo networkctl reload

# 2. 检查 TUN 网卡确认已转为 unmanaged（交还代理核心独立自治）
networkctl list

# 3. 如需运行网关级 53 DNS 服务，在 /etc/systemd/resolved.conf 设 DNSStubListener=no 并检查端口
sudo ss -lntup | grep ':53 '`,
        },
      },
    ],
    references: [
      { title: 'systemd.network(5) Link Section Documentation (Unmanaged=yes)', url: 'https://www.freedesktop.org/software/systemd/man/latest/systemd.network.html' },
      { title: 'Ubuntu Netplan & systemd-networkd Architecture', url: 'https://netplan.readthedocs.io/en/stable/netplan-yaml/' },
    ],
    internalLinks: [
      { label: 'PVE LXC 部署轻量 sing-box 透明网关指南', href: '/articles/pve-lxc-sing-box-lightweight-gateway/' },
      { label: 'Linux 下 Mihomo TPROXY vs REDIRECT vs TUN 对比', href: '/articles/mihomo-tproxy-vs-redirect-vs-tun-linux/' },
      { label: 'Linux 客户端与服务器运维专题', href: '/clients/linux/' },
    ],
    faqs: [
      { q: '为什么我在 `Mihomo` 里把 DNS 设为监听 `:1053` 而不是 `:53`，就不会被 `systemd-resolved` 报错占用？', a: '是的！`systemd-resolved` 默认只霸占本地环回 `127.0.0.53:53`。如果只靠本地 TUN `dns-hijack: any:53` 或 `nftables` 把局域网进站 53 端口 DNAT 转发到 `:1053`，就根本不必去禁用系统自带的 `DNSStubListener`。只有当你要在局域网广播自身 53 端口当 DHCP DNS 服务器时，才需关闭 Stub。' },
      { q: '加了 `Unmanaged=yes` 会影响我自己用 `netplan` 配的物理网卡 `eth0` 上网吗？', a: '完全不会影响，因为 `[Match]` 段精确指定了只有名字叫 `Meta`、`mihomo`、`singbox*` 或 `tun*` 的虚拟设备才跳过托管，`eth0`/`enp3s0` 等物理网口照常受 Netplan 与 DHCP 正常管理。' },
    ],
  },
  {
    id: 'ART-049',
    slug: 'linux-podman-rootless-host-proxy',
    title: '无 Root 权限跑 Podman 容器如何复用宿主机 `127.0.0.1` 代理？`pasta` 网络配置法',
    summary: '拆解 Rootless Podman（无特权守护进程容器）里 `127.0.0.1` 完全无法触达宿主机 7897 代理端口的网络隔离机理，实操最新版 `pasta` 端口打通与 `host.containers.internal` 用法。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/linux/',
    diagramId: 'DIAG-08',
    primaryKeyword: 'Podman rootless 代理',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为什么容器内配 `HTTP_PROXY=127.0.0.1:7897` 必然 Connection Refused',
        paragraphs: [
          '当你在无 Root 权限的普通用户下使用 `podman run` 构建镜像或跑 AI 容器时，每个默认创建的 Podman 容器都运行在自己隔离的 Linux Network Namespace 中。容器里面看到的 `127.0.0.1` 是**容器自身**的环回接口，并不是外面 Linux 宿主机上代理客户端监听的那个 `127.0.0.1:7897`。',
          '从 Podman 5.0+ 开始，Rootless 容器底层默认网络驱动程序已从早年的 `slirp4netns` 全面升级为性能更高的 `pasta`（基于 passt 项目）。相比 Docker 的常规桥接，在无 Root 条件下打通宿主机环回代理有两个安全且优雅的工程做法：一是让 Podman 构建自带指向宿主机的网关别名 `host.containers.internal` 配合宿主机监听内网口；二是用 `pasta` 特有选项或者直通轻量 `--network=host`（仅限纯出站工具容器）。',
        ],
        bullets: [
          '最小安全面解法：在代理软件中不开放面向全网的 `0.0.0.0`，或仅在 `pasta` 中利用宿主机侧虚拟网关地址映射打通单端口。',
          '构建阶段（`podman build`）最易踩坑：必须显式传递 `--build-arg HTTP_PROXY=...` 或利用全局 `containers.conf`，否则即便宿主机终端 export 了代理变量，构建阶段内部 apt/pip 依然直连失败！',
        ],
      },
      {
        heading: '利用 `pasta` 参数与 `containers.conf` 自动注入容器代理',
        paragraphs: [
          '如果你不想每次执行 `podman` 命令都手敲冗长的网络和代理参数，可以直接在用户级配置 `~/.config/containers/containers.conf` 中写好一次性策略。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Podman 5.x Rootless 借助 host.containers.internal 与 pasta 映射访问宿主机代理（Bash）',
          code: `# 方法 A：宿主机代理已允许局域网 (Allow LAN) 时，直接引用 Podman 自动注入的宿主机域名
podman run --rm -it \\
  -e HTTP_PROXY="http://host.containers.internal:7897" \\
  -e HTTPS_PROXY="http://host.containers.internal:7897" \\
  -e NO_PROXY="localhost,127.0.0.1" \\
  docker.io/library/alpine:latest sh -c "apk add curl && curl -I https://github.com"

# 方法 B：如果宿主机只允许 127.0.0.1 不愿开 Allow LAN，用 pasta -T 将宿主机 7897 映射入容器本机回环!
podman run --rm --network="pasta:-T,7897" \\
  -e HTTPS_PROXY="http://127.0.0.1:7897" \\
  docker.io/library/alpine:latest wget -qO- https://api.ipify.org`,
        },
      },
      {
        heading: '持久写入 `containers.conf` 解决所有子容器环境继承',
        paragraphs: [
          '把默认环境变量固化到当前用户 Podman 配置层后，后续开发镜像无需再手工反复声明，同时在 `containers.conf` 里可以顺带写好免代理内网段。',
        ],
        codeBlock: {
          lang: 'ini',
          title: '~/.config/containers/containers.conf 全局环境变量配置（INI/TOML 兼容格式）',
          code: `[engine]
env = [
  "HTTP_PROXY=http://host.containers.internal:7897",
  "HTTPS_PROXY=http://host.containers.internal:7897",
  "NO_PROXY=localhost,127.0.0.1,.corp.local"
]`,
        },
      },
    ],
    references: [
      { title: 'Podman Official Docs: Rootless Networking with Pasta', url: 'https://docs.podman.io/en/latest/markdown/podman-run.1.html' },
      { title: 'passt / pasta Project Architecture', url: 'https://passt.top/passt/about/' },
    ],
    internalLinks: [
      { label: '本地 Kubernetes kind 与 Helm 代理注入', href: '/articles/kubernetes-kind-minikube-helm-proxy/' },
      { label: 'Node.js 22+ 容器中 fetch 不读 HTTPS_PROXY 的解决', href: '/articles/nodejs-undici-env-http-proxy-agent/' },
      { label: 'Linux 网络栈与容器代理专题', href: '/clients/linux/' },
    ],
    faqs: [
      { q: '`pasta:-T,7897` 具体干了什么，需要 Root 权限吗？', a: '完全不需要 Root！`-T`（TCP port forwarding from host to container loopback）是 `pasta` 工具的杀手级功能，它在用户空间将宿主机本地的 TCP 7897 端口安全映射进容器内部的 `127.0.0.1:7897`，既不用打开宿主机的 Allow LAN 暴露局域网，又解决了容器找不到宿主代理的问题。' },
      { q: '为什么 `podman pull` 拉取 Docker Hub 镜像比在容器内跑 `curl` 慢得多？', a: '`podman pull` 动作本身发生在宿主机用户态，读取的是宿主机运行 `podman` 命令时的终端 `HTTPS_PROXY` 或 systemd 服务环境（若使用 podman socket），并不会使用容器内配的变量；如果在终端已经 `export HTTPS_PROXY=http://127.0.0.1:7897`，再敲 `podman pull` 就会直接跑满专线代理。' },
    ],
  },
  {
    id: 'ART-050',
    slug: 'linux-nix-flakes-nix-daemon-proxy',
    title: 'NixOS 与 Nix 包管理器配置代理：`nix-daemon.service` 环境变量注入实战',
    summary: '解释为什么非单一用户模式的 NixOS / 多用户 Nix 安装时，在终端里 export 代理对 `nix build` / `nix flake update` 依然几乎无效，提供准确的 `nix-daemon` systemd drop-in 注入法。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C2',
    hubPath: '/clients/linux/',
    diagramId: 'DIAG-08',
    primaryKeyword: 'NixOS nix-daemon 代理',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: 'Nix 的真实拉取主体：客户端只是传声筒，下载全在 nix-daemon 里',
        paragraphs: [
          '刚入手 NixOS 或在 macOS/Ubuntu 安装多用户版 Nix Flakes 的开发者经常怀疑人生：明明自己 Shell 里配置了完整的 `HTTPS_PROXY`，其他工具飞快，唯独运行 `nixos-rebuild switch`、`nix flake update` 或构建需要拉 GitHub/PyPI 源码的 Derivation 时依旧超时失败。',
          '这源于 Nix 的核心安全隔离架构——所有真正向外部发起缓存拉取（`cache.nixos.org`）及固定输出构建抓取源码的动作，为了确保可复现与防本地污损，全数交给以特权运行的后台服务 `nix-daemon` 亲自执行！你在终端敲入命令时，CLI 只负责把求值请求发送给本地 Unix Domain Socket `/nix/var/nix/daemon-socket/socket`，它根本不把用户当前壳层里的代理环境变量透传给后台构建沙盒。',
        ],
        bullets: [
          '多用户（Multi-user / NixOS）痛点：后台 `nix-daemon` 在 systemd 干净上下文中运行，完全隔离于交互式 Shell 环境。',
          'Flake 评估与下载两阶段分离：有时 GitHub 仓库本身是当前用户前端 CLI 获取元数据（吃 Shell 变量），随后真正的 `fetchurl` 交给 `nix-daemon`（吃 systemd 变量），因此两边都要对齐！',
        ],
      },
      {
        heading: '通过 systemd Drop-in 或 NixOS 声明式配置注入代理',
        paragraphs: [
          '如果你使用的是纯正 NixOS 系统，应直接在 `configuration.nix` 中声明让 `systemd.services.nix-daemon.environment` 持有代理；如果是在 Ubuntu/Fedora 上装的多用户 Nix，则通过标准 systemd override 文件注入。',
        ],
        codeBlock: {
          lang: 'ini',
          title: '非 NixOS 发行版（Ubuntu/Arch/Fedora）上运行 sudo systemctl edit nix-daemon（Systemd Drop-in）',
          code: `[Service]
Environment="HTTP_PROXY=http://127.0.0.1:7897"
Environment="HTTPS_PROXY=http://127.0.0.1:7897"
Environment="NO_PROXY=localhost,127.0.0.1,192.168.0.0/16"`,
        },
      },
      {
        heading: 'NixOS 声明式写法与重启使改动生效',
        paragraphs: [
          '写入 `configuration.nix` 之后需配合一次重建切换。请注意：如果在内网使用了自建二进制缓存（如本地局域网 Cachix/Harmonia 服务器），务必把该内网域名或 IP 加进 `NO_PROXY`。',
        ],
        codeBlock: {
          lang: 'nix',
          title: 'NixOS /etc/nixos/configuration.nix 中声明式给 nix-daemon 注入代理',
          code: `{ config, pkgs, ... }:
{
  systemd.services.nix-daemon.environment = {
    http_proxy = "http://127.0.0.1:7897";
    https_proxy = "http://127.0.0.1:7897";
    all_proxy = "socks5h://127.0.0.1:7897";
    no_proxy = "localhost,127.0.0.1,10.0.0.0/8,192.168.0.0/16";
  };
}`,
        },
      },
    ],
    references: [
      { title: 'NixOS Manual: Nix Daemon & Proxy Options', url: 'https://nixos.org/manual/nixos/stable/' },
      { title: 'Nix Reference Manual: Multi-User Architecture', url: 'https://nix.dev/manual/nix/latest/installation/multi-user' },
    ],
    internalLinks: [
      { label: 'Rust Cargo 与 Go Module 研发依赖代理全解', href: '/articles/rust-cargo-crates-sparse-vs-proxy/' },
      { label: 'Terraform / OpenTofu Registry 拉取代理配置', href: '/articles/terraform-opentofu-provider-registry-proxy/' },
      { label: 'Linux 客户端与容器代理专题', href: '/clients/linux/' },
    ],
    faqs: [
      { q: '为什么我在 `configuration.nix` 里写了 `networking.proxy.default = "http://127.0.0.1:7897"`，还要再单独给 `nix-daemon` 配一遍吗？', a: '如果你是在配好 Mihomo 本机全局代理且保证服务开机先于重建拉包启动的前提下，`networking.proxy.default` 在 NixOS 中会自动向下渗透至多数系统服务环境变量（包含 daemon）；但对只想单独让 `nix-daemon` 走代理而不污染全机所有系统组件、或者用非 NixOS 的 Linux 机器时，精准单独配 `nix-daemon` 更可控、更干净。' },
      { q: 'Nix 缓存镜像拉取如果非常消耗流量，有没有省流技巧？', a: '对于不介意在国内中转的基础官方包，`substituters` 可以按优先顺序加配高校镜像源（在代理端设定高校直连规则 `DIRECT`），同时将国外稀有仓库、`flake.lock` GitHub 源码抓取全部交由高质量专线机场。' },
    ],
  },
  {
    id: 'ART-051',
    slug: 'linux-ssh-proxycommand-nc-socat',
    title: 'Linux `ssh` 通过本地 SOCKS5/HTTP 代理跳板连接海外 Git/VPS：`nc`/`socat` 写法',
    summary: '由于 OpenSSH 客户端原生直接忽视环境变量里的 `HTTP_PROXY` / `HTTPS_PROXY`，本篇精准示范如何编写 `~/.ssh/config` 结合 `nc`（OpenBSD netcat）与 `socat` 走通本地代理连海外 SSH 与 GitHub。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C2',
    hubPath: '/clients/linux/',
    diagramId: 'DIAG-08',
    primaryKeyword: 'SSH ProxyCommand SOCKS5',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为什么配好了终端代理，SSH 连海外机器与 `git@github.com` 依然直连卡死',
        paragraphs: [
          '初学 Linux 网络时最常见的“幻觉”就是以为在终端里敲了 `export ALL_PROXY=...`，随后运行 `ssh root@vps.example.invalid` 或 `git clone git@github.com:foo/bar.git` 就会自动走代理。事实上，OpenSSH (`ssh`) 运行在纯 TCP 22（或自定义）端口交互之上，出于安全历史与协议原因，原生彻底无视任何 `HTTP_PROXY` 或 `SOCKS_PROXY` 环境变量！',
          '要在非 TUN 模式下让原生 `ssh` 穿过本地的 Mihomo / sing-box 混合端口（如 `127.0.0.1:7897`），标准 POSIX 解法就是运用 `~/.ssh/config` 里的 `ProxyCommand`，借助轻量管线工具 `nc`（netcat）或 `socat` 把标准输入输出套接封装成 SOCKS5 或 HTTP CONNECT 请求发给本地代理。',
        ],
        bullets: [
          '远程 DNS 解析保真：`nc` `-x` 与 `socat` 的 `SOCKS5` 参数默认会把目标域名交给代理端远端解析，不会泄漏本机 DNS 或解析成假 IP。',
          '精细域名粒度控制：只在 `Host` 匹配海外 VPS 或 `github.com` 时启用代理跳板，绝不影响日常内网 `192.168.*` 机器免延迟直连。',
        ],
      },
      {
        heading: '通用 `~/.ssh/config` 实战写法（涵盖 `nc` 与 `socat` 双方案）',
        paragraphs: [
          '注意不同 Linux 发行版的 `nc` 实现不一：Debian/Ubuntu 的 `netcat-openbsd` 支持 `-X 5`，而某些极简 Alpine 或老 RHEL `nmap-ncat` 语法不同（需 `--proxy-type socks5`），若遇到版本差异直接选用功能一致且最稳定的 `socat` 即可通用全平台。',
        ],
        codeBlock: {
          lang: 'text',
          title: '~/.ssh/config 精准分流走本地 SOCKS5 代理配置示例',
          code: `# 方案 1：仅针对 GitHub (及走 443 端口 SSH) 启用 OpenBSD nc SOCKS5 跳板
Host github.com
  HostName ssh.github.com
  User git
  Port 443
  ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p

# 方案 2：通用任意发行版，使用 socat 接入本地 SOCKS5 代理连海外主机
Host *.overseas-lab.example
  ProxyCommand socat - SOCKS5:127.0.0.1:%h:%p,socksport=7897

# 注意：确保内网网段匹配不被通配符误伤
Host 192.168.* 10.* *.internal
  ProxyCommand none`,
        },
      },
      {
        heading: '检验工具依赖与故障排查',
        paragraphs: [
          '很多系统默认装的 `nc` 是阉割了代理参数的 `netcat-traditional`，一运行就会提示 `nc: invalid option -- \'X\'`。用以下两行先快速验明工具版本。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '验证本机 nc/socat 是否具备代理隧道能力（Bash）',
          code: `# 验证是否支持 OpenBSD nc 的 -X 协议标记，或安装标准 socat
nc -h 2>&1 | grep -i "socks" || echo "建议改装 netcat-openbsd 或 socat"
which socat || sudo apt-get install -y socat`,
        },
      },
    ],
    references: [
      { title: 'OpenSSH Manual: ssh_config ProxyCommand', url: 'https://man.openbsd.org/ssh_config#ProxyCommand' },
      { title: 'GitHub Docs: Using SSH over the HTTPS port (443)', url: 'https://docs.github.com/en/authentication/troubleshooting-ssh/using-ssh-over-the-https-port' },
    ],
    internalLinks: [
      { label: 'VS Code Remote-SSH 离线服务器中转同步部署', href: '/articles/vscode-remote-ssh-offline-server-sync/' },
      { label: '用 A 组 IEPL 专线机场做前置跳板串联自建 VPS', href: '/articles/mihomo-dialer-proxy-airport-to-vps/' },
      { label: 'Linux 客户端进阶配置大全', href: '/clients/linux/' },
    ],
    faqs: [
      { q: '为什么连 GitHub SSH 建议把 `HostName` 改成 `ssh.github.com` 走 `443` 端口？', a: '因为部分机场核心节点出于防垃圾邮件扫描和防滥用策略，会在出口防火墙限制直出远端 22 端口的流量；而 GitHub 官方特意提供运行在标准 HTTPS 443 端口上的 SSH 网关 `ssh.github.com:443`，绕过所有出口 22 端口封锁。' },
      { q: 'Windows Git Bash 下也能直接用上面这条 `ssh_config` 写法吗？', a: '可以！Windows 自带的 Git for Windows 内部即附带了一套支持 `-X 5` 的 `connect.exe` 工具，写成 `ProxyCommand connect -S 127.0.0.1:7897 %h %p` 即可零安装直接跑通。' },
    ],
  },
];
