import type { PillarArticle } from '../pillars-part1';

export const BATCH_16_ARTICLES: PillarArticle[] = [
  {
    id: 'ART-236',
    slug: 'exit-proxy-lost-internet-winsock-reset',
    title: '关闭代理软件后微信和国内网页也全部断网？Win/Mac/Linux 一键清理系统代理残留',
    summary: '遇到最让人血压飙升的窘境：“刚才退掉代理客户端，或者电脑死机强制关机重启后，现在不光外网打不开，连微信、淘宝和百度全员断网（但 QQ 还能发消息或者 Ping `223.5.5.5` 居然是通的！）”。一文教你秒速清空 **Win/Mac/Linux 僵尸系统代理、残余 TUN 静态 DNS 与 Winsock/Wintun 钩子**！',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-05',
    primaryKeyword: '关掉代理 上不了网 恢复',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为什么软件已经关闭甚至卸载了，系统还把网页往“死掉的 `7890/7897` 门”里送',
        paragraphs: [
          '代理客户端正常工作时，通常会顺手改动操作系统里的两项甚至三项网络全局配置：**1. 系统 HTTP 代理服务器设定（Windows 注册表 `ProxyEnable=1` + `ProxyServer=127.0.0.1:7897`；macOS `networksetup` Wi-Fi Web/Secure Web Proxy）**；**2. 修改物理网卡的 DNS 指向（如某些软件把网卡 DNS 改成虚拟核心提供的 `198.18.0.2` 或 `127.0.0.1`）；3. 挂起全局 TUN 虚拟网卡高优先级默认路由**。',
          '当你在电脑刚开着代理的时候点击强杀进程（Task Manager 强杀）、断电死机重启、或者在没点退出系统代理开关前直接卸载删掉了客户端——软件来不及运行退场恢复函数！于是操作系统傻傻维持着“有事一律先敲 `127.0.0.1:7897`”或者死盯着早已不存在的 `198.18.0.2` 去解析域名——此时连国内网页都在拼命请求一个根本没进程监听的本机端口号，自然瞬间报错 `ERR_PROXY_CONNECTION_FAILED` 全线断网！',
        ],
        bullets: [
          '诊断铁证（出现一条即中招）：QQ 等独立进程或命令行直接 `ping 223.5.5.5` 完全能通，唯独 Chrome/Edge 报错“代理服务器无响应”或微信提示网络异常！',
        ],
      },
      {
        heading: 'Windows / macOS / Linux 三端一分钟彻底洗净系统代理与恢复直连命令集',
        paragraphs: [
          '无需再费劲重开软件或者瞎折腾重启十遍路由器，对应你的系统在终端跑一遍下方命令，两秒恢复干净如初的系统网络。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows 一键撤销僵尸系统代理、复位 WinHTTP、重置网卡 DNS 与 Winsock（管理员 PowerShell）',
          code: `# 1. 立刻关闭 Windows 桌面注册表里的代理开关（等效进 设置->网络->代理 关掉手动代理）
$RegPath = "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings"
Set-ItemProperty -Path $RegPath -Name ProxyEnable -Value 0

# 2. 如果怀疑系统服务或商店也中了残留 WinHTTP 代理，彻底复位清零：
netsh winhttp reset proxy

# 3. 刷新清空残留在系统本地内存里的虚假 198.18.0.x Fake-IP DNS 缓存：
ipconfig /flushdns

# 4. 【仅在以上三步做完依然异常的终极复位杀器】：重置 Winsock 目录（执行后需重启生效）
# netsh winsock reset`,
        },
      },
      {
        heading: 'macOS 与 Linux 用户等价清残余口令及预防习惯',
        paragraphs: [
          '非 Windows 用户遇到同款断网现象时，用这几条原生态命令一样立竿见影。',
        ],
        bullets: [
          'macOS 用户一键复原 Wi-Fi 代理与假 DNS：`networksetup -setwebproxystate Wi-Fi off && networksetup -setsecurewebproxystate Wi-Fi off && networksetup -setsocksfirewallproxystate Wi-Fi off && networksetup -setdnsservers Wi-Fi Empty && sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder`（如插有线网把 `Wi-Fi` 改为你的有线接口名字）。',
          '日常防踩坑黄金习惯：关闭电脑或卸载任意客户端前，**务必先在客户端主面板亲手点击关停「系统代理」与「TUN 模式」开关再点正常退出（Quit）**，或者用系统本身开启「不留代理残留的现代轻模式」绝不直接 Taskkill 强杀正在挂着系统代理的进程！',
        ],
      },
    ],
    references: [
      { title: 'Microsoft Docs: Netsh Winsock & TCP/IP Stack Reset Guide', url: 'https://learn.microsoft.com/en-us/windows-server/networking/technologies/netsh/netsh-contexts' },
      { title: 'macOS Manual: networksetup Command Line Utility', url: 'https://ss64.com/mac/networksetup.html' },
    ],
    internalLinks: [
      { label: '重装代理客户端后发现 Wintun 虚拟驱动残留报错清理', href: '/articles/windows-wintun-driver-ghost-cleanup/' },
      { label: 'macOS scutil --dns 查看残余分片解析器并重置刷新', href: '/articles/macos-scutil-dns-flush-and-split/' },
      { label: 'WinHTTP 系统级代理重置与微软商店恢复通畅指南', href: '/articles/windows-winhttp-netsh-reset-service/' },
    ],
    faqs: [
      { q: '为什么我在 Windows 设置里把「使用代理服务器」的开关拨成了“关”，浏览器立刻能打开百度了，但过一会儿怎么自己又弹回来变成“开”甚至继续断网？', a: '赶紧打开任务管理器看一眼，你的电脑后台或者 Windows 启动项（Task Scheduler / Service）是不是**还藏着另一款代理软件或者之前开启的服务模式（Service Mode）正在偷偷运行**，或者某个浏览器安全插件自己配了每隔 30 秒重新夺回修改注册表的权柄！顺手检查后台进程把多余不用的旧客户端彻底关闭禁用自启即可不再打架。' },
      { q: '为什么我在执行完上面清理系统代理命令后，打开普通网页没问题了，可刚才一直用着 Fake-IP 时的某几个桌面软件（如 Steam 或游戏启动器）提示打不开登录框？', a: '因为那几个软件自己内部缓存了刚才代理开着时拿到的假 IP `198.18.0.x`，光清系统 `ipconfig /flushdns` 它们内存里的旧缓存没丢！将那几个软件完全关闭（托盘彻底退出）再重新启动即可重获真实解析地址正常联网。' },
    ],
  },
  {
    id: 'ART-237',
    slug: 'captive-portal-hotel-wifi-login-trap',
    title: '住酒店或连商场 Wi-Fi 开着 TUN 导致弹不出登录认证页？临时关闭 TUN 认证步骤',
    summary: '出差旅游住酒店或在高铁路上打开手机电脑接入免费 Wi-Fi 时死活刷不出登录弹窗网页：既上不去网、输任何网址也没有反应！本篇聚焦 **Captive Portal 认证阻断机制** 的真实现场快速排险流，教你一分钟顺畅过完验证门户再安全拉起加密隧道。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-30',
    primaryKeyword: '酒店 WiFi 开代理 弹不出认证',
    relatedBrandIds: ['jilian', 'huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '死锁是怎么产生的：新连入的热点被自身常驻 `TUN + Fake-IP` 捂住了眼睛',
        paragraphs: [
          '所有公共场景无线热点的通用流程是：连上 Wi-Fi -> 系统尝试访问一个固定纯明文测试地址（苹果设备查 `captive.apple.com`，Windows 查 `www.msftconnecttest.com`，安卓查 `connectivitycheck.gstatic.com`）-> 路由器拦截这个测试请求，把你重定向推往类似 `http://172.16.0.1/portal` 的认证表单页弹出框让你输手机号验证码或房间姓氏！',
          '如果你出门之前在电脑/手机一直接着电源或者全天候没关 **代理客户端（特别是开了三层接管 TUN 加上 `Fake-IP`）**：Wi-Fi 刚一连上，测试请求先撞上了自家电脑虚拟网卡！代理内核一看这几个网址甚至直接给吞进无底洞或者吐出一个 `198.18.0.x` 假地址想送去根本还没接通公网的机场入口！结果酒店路由器收不到真实请求也吐不出重跳弹窗，电脑右下角一直叹号“无互联网连接”，手足无措。',
        ],
        bullets: [
          '最痛快一招：连新公共热点发现弹不出认证门户时，**第一反应先关停手机/电脑的代理软件开关（包含 VPN/TUN 与系统代理）再点断开重连一次 Wi-Fi**！',
          '万一退掉代理依然弹不出认证页怎么办：记住下文自带的三大“强迫唤醒内网认证门户IP直达命令”，专门治各种装死不弹窗的老旧路由器！',
        ],
      },
      {
        heading: '强制查出当前热点的网关 IP 并人工手动敲开酒店/机场认证页面命令（Bash/PS）',
        paragraphs: [
          '当先关闭代理软件后依然因为浏览器缓存或系统探测延迟没自动弹窗时，直接找出当前 Wi-Fi 给你分配的“默认网关（Default Gateway）”并用明文 HTTP 访问它，几乎每次都能直接揪出认证页！',
        ],
        codeBlock: {
          lang: 'powershell',
          title: '先临时关闭代理后：Windows/Mac 查询热点真实网关手动唤醒认证页面（PowerShell）',
          code: `# 1. Windows PowerShell 查找当前无线网卡实际分到的默认网关 IP
(Get-NetIPConfiguration | Where-Object { $_.NetAdapter.Status -eq 'Up' -and $_.IPv4DefaultGateway }).IPv4DefaultGateway.NextHop

# (macOS / Linux 等价指令：ip route | grep default 或 route -n get default | grep gateway)

# 2. 在浏览器地址栏用纯明文 http:// 敲入上面查出的网关 IP（比如 http://192.168.10.1 或直接访 http://neverssl.com ）
#    用 http://neverssl.com 这类绝不启用 HSTS 强制加密的纯明文测试站，极易触发酒店网关强行 302 弹出认证登录！`,
        },
      },
      {
        heading: '完成认证后再拉起代理防掉线的两个细节',
        paragraphs: [
          '当你顺利输完验证码看到酒店提示“欢迎上网”，也别以为后面高枕无忧。',
        ],
        bullets: [
          '确认已拿到外网通行证再开代理：打开浏览器随便加载一下纯直连国内网页（如百度/知乎）确确实实能通后，再点开你电脑/手机代理客户端的 TUN 与规则开关连接机场（推荐同时确保把酒店热点的内部认证域名和网段保留在 `tun.route-exclude-address` 中，避免部分酒店要求每隔 4 小时点续命心跳时再度卡死！）。',
          '酒店防火墙常见封高端口/UDP 注意：部分严格商旅酒店禁止对外发 UDP 流量（此时 Hysteria 2 连不上！），在酒店使用核心 20 家机场提供的标准 **TCP 443 端口 VLESS / Trojan 专线**往往拥有近乎百分百的穿透兼容性！',
        ],
      },
    ],
    references: [
      { title: 'IETF RFC 8952: Captive Portal Architecture', url: 'https://datatracker.ietf.org/doc/html/rfc8952' },
      { title: 'Apple Support: If you cannot join a captive Wi-Fi network', url: 'https://support.apple.com/en-us/102555' },
    ],
    internalLinks: [
      { label: '在咖啡厅和公共 Wi-Fi 上网的全套安全操作顺序与防 ARP 嗅探要点', href: '/articles/public-wifi-captive-portal-proxy-safety/' },
      { label: '为什么把 captive.apple.com 加进 fake-ip-filter 有助降低冲突率', href: '/articles/public-wifi-captive-portal-proxy-safety/' },
      { label: '如果不仅酒店 Wi-Fi 不通，关了代理后连国内也彻底挂了怎么急救', href: '/articles/exit-proxy-lost-internet-winsock-reset/' },
    ],
    faqs: [
      { q: '为什么我在酒店网页手动敲 `http://baidu.com` 或者 `http://google.com` 都弹不出认证页，上面说敲 `http://neverssl.com` 反而一秒就弹出登录界面了？', a: '这正是因为现代主流大站（百度、谷歌、淘宝、知乎等）统统向浏览器注册了极其严格的 **HSTS（HTTP 严格传输安全列表）**——浏览器哪怕看到你手敲了 `http://`，也会强行自动改写升级成加密的 `https://` 443 端口去访问！而此时还没认证上网的酒店网关如果强行把加密 HTTPS 跳转劫持塞给你它的假认证界面，浏览器就会因为证书彻底对不上直接报错红屏阻止你点进去！只有访问专门为了触发强制门户设计、绝对不开 HTTPS 和 HSTS 的 **`http://neverssl.com`**（或直接输查出来的纯 `http://网关IP`），酒店网关才能干干净净一秒重跳把认证界面送进你的屏幕！' },
      { q: 'iPhone 手机上如果不小心开了 Shadowrocket 里的“按需连接 (Connect On Demand)”导致连酒店 Wi-Fi 每次被强行秒拉起隧道弹不出弹窗，怎么快速设个白名单？', a: '在 Shadowrocket / Surge / Loon 的「按需连接规则」或者本地系统配置中临时把总开关从“按需连接”关掉一次直到认证通过；或者进阶做法是在规则里给酒店常见的公共 SSID 设置“遇到特定不固定未知 Wi-Fi 提示（或先只针对已知安全家庭 SSID 触发自动）”。认证完毕随手再一键打开 VPN 总开关即恢复全部安全加密！' },
    ],
  },
  {
    id: 'ART-238',
    slug: 'travel-overseas-hong-kong-macau-proxy-off',
    title: '出境前往港澳台或海外工作时原机场失效或变慢？境外网络下的客户端切换规则',
    summary: '很多用户平时在国内天天用着专线机场顺滑飞起，结果一坐上飞往香港、东京、新加坡或欧美出差旅游的飞机落地连上当地网络之后：怎么打开原本的机场反而网页慢得要死甚至直接全部连不上断网了？！拆解跨境流量回程国内中转逆向兜圈与“出境直连海外、仅看国内视频回连内地”的反转思路。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-30',
    primaryKeyword: '出国旅游 机场 需要关掉吗',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'feiv'],
    sections: [
      {
        heading: '人在海外却强迫数据包先飞回中国深圳再飞出去：出境后为何立刻变卡甚至失联',
        paragraphs: [
          '想想平时正常工作的物理路径：**核心 20 家商用专线机场的核心使命，是把位于“中国大陆境内”的你的终端，通过国内三线 BGP 入口中转机 + 跨境私网通道送去香港或海外！** 这意味着你配置文件里 99% 节点写着的 `server:` 服务器地址，物理上全都摆在 **中国深圳、广州、上海、北京等国内机房里**，且仅面向中国大陆三网做优化接入！',
          '一旦你本人飞出了中国大陆，身处香港、日本、欧洲或美国酒店，连着当地物理宽带或海外漫游 5G 时：**第一，海外本地网本身访问 Google、YouTube、GitHub、ChatGPT 早就是 100% 完全开放无任何拦截的光速直连了！** 此时你如果依然不关那个本来用来翻墙的机场客户端——你的每一个去 Google 的数据包居然要从纽约飞回中国深圳中转服务器（而且很多国内入站机房为了防海外恶意攻击扫描直接开启了**仅限中国大陆 IP 连入白名单或限流！** 直接把海外漫游 IP 拒之门外或丢包卡爆！），然后再经过香港飞回纽约！速度当然狂降十倍甚至彻底全红掉线！',
        ],
        bullets: [
          '境外上网核心法则：**到了港澳台及海外（使用当地 Wi-Fi 或当地 eSIM/本地卡），日常查谷歌、用 AI、刷 YouTube 一律直接关掉常规国内出国机场客户端（或者直接切换为纯 `Direct` 模式）最快、零耗流量且延迟最低！**',
          '特别防坑提醒：**如果使用的是“中国大陆运营商手机卡开通的国际漫游数据流量包”**！请注意根据国内运营商国际漫游原理，绝大多数国内卡在海外开着原卡漫游流量时，数据通道其实依然通过漫游隧道被送回国内移动/电信网关才出公网——这种特殊“原卡慢游”情况下，你依然处于国内网关管理下且访问海外反倒需要照常开机场；而一旦换上了海外当地买的物理电话卡、eSIM 或连上了海外当地酒店 Wi-Fi，则立刻变为彻底本地直出海外模式！',
        ],
      },
      {
        heading: '身在海外需要看国内版权视频（B站/腾讯/爱奇艺锁大陆）时的配置切换策略',
        paragraphs: [
          '在国外出差/留学期间反而倒过来面临“国内部分视频音乐软件提示仅限中国大陆境内播放”或者想用安全加密保护陌生海外酒店 Wi-Fi 时，该如何正确处理手头工具？',
        ],
        codeBlock: {
          lang: 'json',
          title: '出境前往境外网络环境下的客户端切换判断矩阵（JSON）',
          code: `{
  "overseasScenarioChecklist": [
    {
      "connectionType": "海外当地 Wi-Fi / 购买当地运营商卡 / 当地 eSIM",
      "action": "立即关闭国内出发机场代理或切入 Direct 模式！直接裸连全部海外网站秒开且不浪费 1 字节机场流量！",
      "warning": "仅当部分机场节点若被墙限制海外 IP 接入时，强开原本国内入口必然全红Timeout！"
    },
    {
      "connectionType": "保留国内手机 SIM 卡直接使用三大运营商官方国际数据漫游包",
      "action": "因流量物理归属仍绕回境内核心网出站，保持正常挂上日常专线机场规则照旧工作即可。"
    },
    {
      "connectionType": "出境期间需要解锁国内 B站/网易云/爱奇艺版权剧或接入家中 NAS",
      "action": "不要用普通出国机场（它们不提供‘回中国大陆落地’出口！）应使用家中部署的 Tailscale / WireGuard 回家网关或专营正规合规回国线路产品。"
    }
  ]
}`,
        },
      },
      {
        heading: '港澳台短期旅行时用海外版 ChatGPT/TikTok 等区域合规补充小贴士',
        paragraphs: [
          '特别提醒不少拿着“香港当地 Wi-Fi / 香港本地卡”去香港开会出差的工程师：香港本地宽带虽然没有任何防火墙阻挡 Google/YouTube，却**同样处于 OpenAI / Anthropic / TikTok 官方明文停止服务的区域名单内**！',
        ],
        bullets: [
          '人在香港用当地 Wi-Fi 需要继续使用 Claude/ChatGPT 时：千万别去连国内中转入口的机场节点（在境外可能卡慢或连不上入口），应事先在手头自备一份**纯粹海外直连型节点（即节点配置里不写国内入口 IP、直接连接新加坡/日本/美西直连落地机的节点，或在出发前备一条可信海外节点方案 / 自带漫游回连）**，或者借助前面在家里配好的 WireGuard/Tailscale 跳板再配合稳定地区节点。',
          '出门前最简单保底一件事：提前确认关闭桌面手机端客户端的“断网自动断连锁定（Kill Switch）”，免得到达境外机场连上当地 Wi-Fi 却因为默认防漏开关锁死而不知如何先连网！',
        ],
      },
    ],
    references: [
      { title: 'GSMA: How International Data Roaming Home-Routed Architecture Works', url: 'https://www.gsma.com/' },
      { title: 'Tailscale Documentation: Using Home Exit Node While Traveling', url: 'https://tailscale.com/kb/1103/exit-nodes' },
    ],
    internalLinks: [
      { label: '出国前在家搭建 Tailscale Subnet Router 实现全球回连家里网络', href: '/articles/homelab-tailscale-subnet-router-exit/' },
      { label: 'WireGuard 回家连接家里与国内访问安全切换拓扑指南', href: '/articles/openwrt-wireguard-site-to-site-coexist/' },
      { label: '出差酒店先连认证门户再开安全连接标准顺位', href: '/articles/captive-portal-hotel-wifi-login-trap/' },
    ],
    faqs: [
      { q: '为什么我人在日本东京连着酒店高速 Wi-Fi，用机场里的“日本 01 专线节点”结果比不挂代理居然慢很多，难道不是同城日本对日本应该也很快吗？', a: '因为你看到的名字写着“日本 01”，**实际你客户端配置里填的服务器地址并不是直接落在东京机房的那台终点站，而是机场摆在中国广州或上海的那台境内入口中转服务器！** 你从东京发包必须跨越东海飞去中国广州，再沿着专线费劲飞回日本东京兜了一个巨大浪费的“中国一日游”，不仅多出 80–150ms 无谓路途，许多国内入口机对海外进来的 IP 本来就极其不友好甚至屏蔽！到境外了，果断顺手把出国机场关闭享原生直连体验吧！' },
      { q: '我飞到新加坡长期出差一个月，需要特意去买什么机场用来“翻回国内”看电影吗？', a: '普通出国专线机场提供的全是海外服务器，完全不能帮你“翻回国内”（除非其极罕见地明确专门提供标有“回国线路”的反向国内节点）。如果家里还有正常在跑千兆宽带且安装了软路由，出发前把 **WireGuard / Tailscale 回家组网** 配妥，在外面不仅能看自己家里 NAS 高清片库，需要看某些限制大陆区网页也能通过家里带宽安全优雅回家解决！' },
    ],
  },
  {
    id: 'ART-239',
    slug: 'sudden-portal-unreachable-diagnosis',
    title: '机场面板网址突然打不开时别慌：如何区分域名污染、临时换域与节点服务运行状态',
    summary: '很多用户只要某天随手在浏览器敲开自己常用机场后台首页突然刷不出转圈白屏，瞬间惊慌失措到处问“是不是跑路了？！”。教给你一套极其冷静客观的工科三步核验法：**区分“官网面板展示域名临时更换/污染”与“真正后端节点转发及订阅服务停摆”**，避免白慌焦虑并第一时间安全定位最新官方发布导航渠道。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-30',
    primaryKeyword: '机场官网打不开 怎么判断',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'yinxingren'],
    sections: [
      {
        heading: '技术分离真相：官网网页面板与代理节点隧道运行在完全独立的服务器域上',
        paragraphs: [
          '在现代主流机场系统架构里，你日常浏览器打开用来买套餐、充流量和点订阅链接的那个 **`Web 控制面板站点`（例如 PHP/Node 跑起来的网页入口，域名需要长期面对大量未认证公众点击从而极其容易遭特定地方网管域名污染屏蔽或频繁轮换备用域名）**，和真正跑着流量数据、你每天用客户端连着的 **几十台后端 IEPL/IPLC 代理入口与境外落地机节点**，在物理和网络上是彻底解耦分开部署的！',
          '这就直接导致了一个极其高频、却常吓坏新手的现象：**明明昨天还好好的官网管理域突然直连打不开了，但是你的桌面 Clash / 手机小火箭里的十几个香港日本节点依然绿油油高速跑满看 4K 视频毫发无伤！** 这代表节点转发基础设施本身 `100%` 健康运行，出事的仅仅是供网页访问的那一个公开域名在本地宽带下遇到了域名解析污染、暂时被 CDN 防护盾锁住、或者厂商刚刚例行更换了防屏蔽备用访问域！',
        ],
        bullets: [
          '冷静判断第一信号：**先测手里已存的节点还能不能正常开外网（谷歌 / YouTube）！** 只要已有节点依然畅通，95% 只是官网前端门面域名在本地被屏蔽或换新域名。',
          '切记切换通道试连：如果原本不开代理直连打不开官网，试试**挂着还能正常连的现有机场节点（走 `Rule` 或 `Global` 让官网域名走海外绕过本地干扰解析！）**，绝大多数时候你会惊喜发现官网主页竟然一秒就刷出来了！',
        ],
      },
      {
        heading: '冷静诊断官网无法访问的三步核验流（DNS 对比 + 多网验证 + 发布页跟踪）',
        paragraphs: [
          '哪怕连所有旧节点也恰好碰巧在更新，花两分钟依次做以下三条客观验证也能把真相摸个透。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '冷静鉴别官网不可达是本地 DNS 污染还是源站真正停止服务（Bash）',
          code: `# 1. 核对用本地直连 DNS 与加密安全解析拿到的官网域名解析 IP 是否大相径庭或为虚假 127/保留 IP
nslookup official-portal.example.invalid 223.5.5.5
# 对比通过本地安全通道/海外可信 DoH 查到的真实结果：

# 2. 若已确定官网换域但客户端内原本还留有上次拉取下来的配置缓存，立刻查看里面的两个地方寻找线索：
#    a) 客户端历史订阅自带的 HTTP 头 profile-web-page-url 指向地址！
#    b) 节点清单最开头那两条「官网发布页 / 公告提示节点」名字往往写着最新导航地址或防丢邮箱！`,
        },
      },
      {
        heading: '如何平时做好“永久防失联”备份与避开趁火打劫的假仿冒域',
        paragraphs: [
          '遇到官网失联切忌病急乱投医去百度乱搜，黑产钓鱼站专等你这时候搜品牌名然后挂出假界面骗你重交钱或者偷你密码！',
        ],
        bullets: [
          '留好官方发布的三个正牌失联应急入口：1. 首次成功注册时立刻收藏官方公告页里明确标注的 **永久备用发布导航页面（或防丢失自动回复指定邮箱）**；2. 关注客户端配置文件首次拉取时节点最顶部信息条里的导航域及官方频道链接；3. 借助像本机场图站这样锁定核实并持续对齐正规渠道的可靠中枢通道进入。',
          '如多端全死（既有节点全部超过 48 小时全部无法连、手机 5G 和家里宽带全挂、且官方所有渠道均无维护公告音讯），则立刻停止往该平台任何后续充钱，无缝启动你在异构双机场策略中预备好的备用节点或切换核心榜单其他可靠品牌。',
        ],
      },
    ],
    references: [
      { title: 'RFC 9499 DNS Resolution & Cache Poisoning Overview', url: 'https://www.rfc-editor.org/rfc/rfc9499' },
      { title: '机场图 20 家核心品牌授权通道与档案核对页', url: 'https://jichangtu2027.top/rankings/' },
    ],
    internalLinks: [
      { label: '之前订阅头 profile-web-page-url 里留着的官网地址怎么提取', href: '/articles/subscription-profile-update-interval/' },
      { label: '平时准备一套不限时备线，任何时候遇到单家维护永不失联', href: '/articles/dual-airport-heterogeneous-failover-budget/' },
      { label: '防备搜索引擎打着官网名义的高仿钓鱼诈骗网站', href: '/articles/anti-hijack-fake-clash-seo-sites/' },
    ],
    faqs: [
      { q: '为什么有时候家里宽带打不开官网面板，切换到手机中国移动 5G 流量立刻就打开了，或者反过来？', a: '因为中国各个地区、各家不同运营商（电信 vs 联通 vs 移动）对边缘新域名的阻断与 DNS 缓存污染策略完全步调不一！经常出现某地电信刚挡了某个新域而本地移动或者挂上代理从海外访问完全秒开的情况。先换手机流量试一下，或者挂着代理本身从境外切入打开官网面板更新备用地址，往往十秒解决。' },
      { q: '我连着还能用的机场节点去打开这家机场官网更新订阅网址，怎么还是显示 404 或加载不出来？', a: '看看是不是你本地配置文件里的分流规则把“机场官网域名自己”死死设在了 `DIRECT（强制国内直连）`，导致即使你开着代理，打开官网那一跳居然还在傻傻用你本机国内卡住的宽带硬敲门！在客户端临时点一下 `Global（全局）` 打开官网拿到最新域名后，再切回正常 `Rule` 规则模式即可。' },
    ],
  },
  {
    id: 'ART-240',
    slug: 'wiki-http-socks5-tproxy-tun-layers',
    title: '【图解百科】HTTP、SOCKS5、REDIRECT、TPROXY 与 TUN 在 OSI 模型哪一层工作？',
    summary: '全站图解百科开篇！用一张架构全景和 OSI 七层网络模型视角，彻底分清大家日常整天挂在嘴边却混为一谈的五种本地接入模式——**HTTP Proxy / SOCKS5（应用会话层）** vs **REDIRECT（传输四层 NAT）** vs **TPROXY（内核透明套接字）** vs **TUN（网络三层虚拟网卡）**，看明白为何能力、性能与适用终端各不同。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-08',
    primaryKeyword: 'HTTP SOCKS5 TPROXY TUN 区别',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为什么软件能无视 HTTP 代理，却无论如何逃不出三层 TUN 的手掌心？',
        paragraphs: [
          '现代计算机通信被清晰划分成由高到低的网络协议栈（应用层 L7 -> 会话传输层 L5/L4 -> 网络 IP 层 L3 -> 数据链路层 L2）。代理软件究竟是在你电脑的哪一层伸手“拦截接住你的流量”，决定了它能不能管到终端命令行、联机游戏 UDP、Docker 容器和整个系统！',
          '**1. HTTP Proxy（L7 应用层）**：必须依靠软件自己自觉遵守约定（比如浏览器配置或读取 `HTTPS_PROXY` 环境变量），把普通请求变成 `CONNECT host:443` 礼貌递交给代理，仅管 HTTP/HTTPS 类 TCP，根本不知 UDP 为何物。**2. SOCKS5（L5 会话层）**：比 HTTP 通用一截——无论内层跑数据库协议、SSH 还是支持标准的 UDP ASSOCIATE 都能包裹转发，但**依然是应用层主动配合的“协从式”接入**：只要某软件不写读 SOCKS5 代码（比如游戏或很多原生工具），它完全看不见你开了 `7897`！**3. REDIRECT（L4/L3 端口重定向）**：Linux 防火墙硬扭改写目的端口包为本地监听口，强制接管一切无需应用配合，可惜仅支撑 TCP 且丢原目标信息痛点大；**4. TPROXY（L4 内核级零拷贝透明套接字）**：Linux 防火墙靠 `IP_TRANSPARENT` 完美兼收 TCP + UDP 原生无损直入代理核，路由器性能天花板；**5. TUN（L3 网络 IP 层虚拟网卡）**：直接在操作系统里虚拟出一张标准网卡接管全系统三层 IP/TCP/UDP/ICMP 路由包，兼容性跨越 Win/Mac/Linux/手机全部通吃！',
        ],
        bullets: [
          '按“需要 App 自己配置吗”划分：HTTP & SOCKS5 属于 **显式代理（应用自己得知道代理端口并主动去找代理）**；REDIRECT / TPROXY / TUN 属于 **透明接管（应用以为自己在直接正常连网，底层全部不知不觉由系统或内核路由导进了代理引擎）**！',
          '按“是否能免本地 DNS 泄露直出”划分：HTTP CONNECT 与 `socks5h://` 在明确下发域名时天然不依赖本机先查真 IP；而运行于 L3 IP 层只看得见目标数字 IP 地址的 **TUN / TPROXY**，正因为软件自己发包前早就查完了 DNS 变成了裸 IP，所以必须额外配合 **`Fake-IP` 或 `DNS Hijack 53` + `Sniffer 嗅探`** 才能还原出域名做出精确分流！',
        ],
      },
      {
        heading: '五种本地接入模式 OSI 层级、UDP 支持及优缺点全对照表（JSON）',
        paragraphs: [
          '收藏下表作为工程参考，下次不管部署桌面软件还是调试公司服务器、家用软路由，瞬间知道自己到底该选用哪一层模式接流。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'HTTP / SOCKS5 / REDIRECT / TPROXY / TUN 核心网络层级能力对照总表（JSON）',
          code: `{
  "proxyInboundModes": [
    {
      "mode": "HTTP / HTTPS Proxy",
      "osiLayer": "L7 应用层",
      "udpSupport": false,
      "transparent": false,
      "bestUseCase": "浏览器、开发环境变量 HTTPS_PROXY、局部软件精准口隔离"
    },
    {
      "mode": "SOCKS5",
      "osiLayer": "L5 会话层",
      "udpSupport": "需软件自身实现 UDP Associate",
      "transparent": false,
      "bestUseCase": "Telegram、SSH ProxyCommand、支持 socks5h 的命令行与多协议软件"
    },
    {
      "mode": "REDIRECT (iptables/nftables)",
      "osiLayer": "L3/L4 NAT 重定向",
      "udpSupport": false,
      "transparent": true,
      "bestUseCase": "仅限老旧缺少 TPROXY 内核模块的路由器只转发 TCP 场景"
    },
    {
      "mode": "TPROXY (Linux Native)",
      "osiLayer": "L4 内核透明套接字",
      "udpSupport": true,
      "transparent": true,
      "bestUseCase": "OpenWrt / Linux 软路由追求最高吞吐和最低拷贝损耗的透明网关"
    },
    {
      "mode": "TUN (Wintun / utun)",
      "osiLayer": "L3 网络 IP 虚拟网卡",
      "udpSupport": true,
      "transparent": true,
      "bestUseCase": "Windows/macOS/Android/iOS 全能桌面移动客户端与容器网关接管"
    }
  ]
}`,
        },
      },
      {
        heading: '实务决策一句话口诀',
        paragraphs: [
          '不需要死记硬背协议细节，选型按以下原则九成场景皆是最优解：',
        ],
        bullets: [
          '桌面办公 & 游戏语音：直接用开箱即用的 **`TUN`（搭配精确内网/Docker 排除段）** 配局部隔离专端口 **`HTTP mixed-port`** 给特定工具做多开锁死区！',
          '专职 24 小时 OpenWrt 软路由：首选原生基于 `nftables` 的 **`TPROXY`**（如核心固件不支持相关模块则无缝使用 TUN）。',
        ],
      },
    ],
    references: [
      { title: 'Linux Kernel Docs: TPROXY vs NAT Redirect Architecture', url: 'https://docs.kernel.org/networking/tproxy.html' },
      { title: 'IETF RFC 9110 (HTTP CONNECT) & RFC 1928 (SOCKS5)', url: 'https://www.rfc-editor.org/rfc/rfc1928' },
    ],
    internalLinks: [
      { label: 'Linux 下这三种透明模式实际表现详细对比（redir vs tproxy vs tun）', href: '/articles/mihomo-tproxy-vs-redirect-vs-tun-linux/' },
      { label: 'Windows 下的 WinINet、WinHTTP 与 Wintun 三层结构解析', href: '/articles/windows-winhttp-netsh-reset-service/' },
      { label: '图解百科全书与排查实验室总目录', href: '/troubleshoot/' },
    ],
    faqs: [
      { q: '为什么很多主流桌面客户端提供了一个叫 `mixed-port: 7890` 的设置，它既属于 HTTP 还是属于 SOCKS5？', a: '`mixed-port` 是现代代理内核非常聪明的“双协议自适应混合监听口”！它在同一个端口号 `7890` 上监听来访连接的首个字节：如果看到发过来的是 ASCII 字母（如 `GET` / `CONNECT`），就按标准 **HTTP Proxy** 处理；如果看到首字节是 `0x05` / `0x04`，瞬间切换成标准 **SOCKS5 / SOCKS4** 状态机接管！让你记一个端口就能同时喂给世上所有需要 HTTP 或 SOCKS 的各类程序！' },
      { q: '既然 TUN 工作在更底层的第三层就能管死所有程序，为什么不干脆把全世界的 `mixed-port` HTTP/SOCKS 口全删除，只保留 TUN 模式呢？', a: '因为显式指定端口的 HTTP/SOCKS5 有一个 TUN 永远替代不了的超强工程能力——**精细的单应用多区并发隔离与免改系统全局路由！** 就像前文讲解的“一边挂着主浏览器走香港看视频，另一边单独启动一个带 `--proxy-server=http://127.0.0.1:7891` 的工作区浏览器或者 Playwright 脚本强制锁走美国 7891 口”，以及在不支持系统提权安放 Wintun 驱动的便携或受限账户环境中，纯用户态监听口的灵活性无可替代！' },
    ],
  },
  {
    id: 'ART-241',
    slug: 'wiki-tls-13-sni-alpn-handshake-anatomy',
    title: '【图解百科】一图拆解 TLS 1.3 ClientHello 里的 SNI、ALPN 与扩展字段',
    summary: '每天都在配置规则、写 `sni:`、`alpn: [h2, http/1.1]` 以及设置 `client-fingerprint`，到底一条加密连接敲门的那一瞬间客户端吐出了什么核心报文？一文图文拆解 **TLS 1.3 `ClientHello`** 内部明文结构，彻底弄清为什么说加密前第一帧决定防探测成败与指纹识别边界。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-19',
    primaryKeyword: 'TLS 1.3 SNI ALPN 图解',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '加密通讯确立前唯一“敞开怀抱说话”的一帧：`ClientHello`',
        paragraphs: [
          '虽然我们天天说 HTTPS 和现代 Trojan/VLESS 是端到端高强度加密连接，但请想想一个基础逻辑：服务器与你的设备之前素未谋面，**在彼此还没有利用非对称密钥算法交换算出对称密钥的那最初零点几秒里，双方总得先用彼此都看得懂的明文打声招呼约定暗号吧？**',
          '这一声全明文发出的敲门招呼就是 **`TLS ClientHello`**（除非使用了更前沿的 ECH 把真实内层隐藏加密）。在它不算庞大的一段二进制包中，按顺序整齐放着决定一条代理或网页连接命运的四大明文核心部件：**1. Cipher Suites（你支持的密码套件列表，如 `TLS_AES_128_GCM_SHA256`、`TLS_CHACHA20_POLY1305_SHA256`）**；**2. `SNI` (`server_name` 扩展字段)**——明白写着“请问我要找 `hk-node.example.com` 这台机器拿哪张证书？”（也正是机场多域名共用单一 IP 负载均衡、客户端 Sniffer 嗅探器以及中间防火墙进行关键筛选过滤死死盯着的地方！）；**3. `ALPN` (应用层协议协商，如 `h2`, `http/1.1`, `h3`)**——提前跟服务器说好暗号谈成之后里面准备跑 HTTP/2 还是 HTTP/1.1；**4. `Key Share` (TLS 1.3 核心极速黑科技！)**——不等服务器回话，直接在开场白顺手捎带一段随机 X25519 临时公钥参数过去，让 TLS 1.3 从老旧 TLS 1.2 的 2-RTT 握手直接砍半变成惊艳的 **1-RTT 极速建连**！',
        ],
        bullets: [
          '为什么 TLS 1.3 比 1.2 不仅快一倍而且更隐蔽：在 TLS 1.3 (RFC 8446) 下，除了第一帧 `ClientHello` 与服务器回复的极少控制字段，**甚至连服务器传回来用于证明身份的整本数字证书 (`Server Certificate`) 自身在公网上都已经被彻底加密了！** 外面偷看者根本再也看不到服务端证书里的域名主体！',
          'SNI 与实际证书主体匹配原则：你配置的 `sni:` 必须跟服务器真正藏在内部拿出来的加密证书完全一致（除非用了专门把真站点域名拿来顶包的 `VLESS Reality` 技术！）。',
        ],
      },
      {
        heading: '用 `openssl s_client` 现场亲眼打印观察任意合法 TLS 1.3 站的协商报文信息',
        paragraphs: [
          '无需背诵晦涩字段编号，在你电脑本机终端敲入这句标准只读检查命令，直接把真实 TLS 1.3 握手过程中的 `ALPN`、协议版本、椭圆曲线以及使用的加密套件打印出来一览全貌。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 OpenSSL 检查目标节点支持的 TLS 1.3 / ALPN / Cipher 握手详情（Bash）',
          code: `# 通过本地代理（如需要）或直接测试公开网站展示标准的 TLS 1.3 + ALPN h2 协商详情
echo | openssl s_client -connect cloudflare.com:443 -servername cloudflare.com -alpn h2,http/1.1 2>/dev/null \\
  | grep -E "Protocol|Cipher|ALPN|Server Temp Key|Verify return code"`,
        },
      },
      {
        heading: '从 ClientHello 看懂日常三大配置参数的真正含义',
        paragraphs: [
          '弄明白这张表后，你在以后填写任何机场或自建客户端字段时心里立刻清亮无比：',
        ],
        bullets: [
          '`client-fingerprint: chrome` (uTLS)：就是用软件伪装修改这第一包明文 **`ClientHello` 里的套件排序、扩展先后次序以及 `GREASE` 扰码数值**，使之在统计外观（JA3/JA4）上长得与正版 Chrome 浏览器一模一样！',
          '`alpn: [h2, http/1.1]`：如果某台老式代理或反代服务器只支持传统 HTTP/1.1 而不小心在客户端错死写了仅限 `[h3]`，双方就在这一步当场 ALPN 协商崩盘报错！一般留默认值即可，特殊需求如 TUIC/Hysteria 2 再精确对齐 `h3`。',
        ],
      },
    ],
    references: [
      { title: 'IETF RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3', url: 'https://www.rfc-editor.org/rfc/rfc8446' },
      { title: 'Cloudflare Learning: Keyless & TLS 1.3 1-RTT Handshake Illustrated', url: 'https://www.cloudflare.com/learning/ssl/what-happens-in-a-tls-handshake/' },
    ],
    internalLinks: [
      { label: '同样围绕 ClientHello 做文章的新一代隐藏术：Chrome ECH 内外分离', href: '/articles/chrome-ech-encrypted-client-hello-proxy/' },
      { label: '由这些明文扩展计算出的指纹：JA3 与 JA4 检测实验室对比', href: '/articles/ja3-ja4-tls-fingerprint-detection-lab/' },
      { label: '当握手发生错误弹出 Alert 40/42/48 时的精确定位树', href: '/articles/tls-alert-40-42-48-handshake-tree/' },
    ],
    faqs: [
      { q: '为什么前面说 TLS 1.3 连服务器数字证书都已经加密藏起来了，那怎么现实网络中依然能靠什么辨别我要打开的是哪一个站点？', a: '靠的正是客户端发出去那第一帧的明文 **`SNI` 字段**（当然一旦部署上完整 ECH 连这个 SNI 也加起外层壳藏了进去），再加上紧随其后的 **数据包收发字节流长度模式与目标服务器本身固有的公开 IP 地址**！这也是为什么在严苛网络环境中必须结合专线物理隔离或者 Reality/Vision 这类从底层重塑包特征机制的深层原因。' },
      { q: '如果在手写客户端节点配置的时候漏写了 `alpn`，或者乱加了不支持的 `alpn` 值，常见表现是什么？', a: '在一般正常 VLESS+TLS 或 Trojan 节点下，如果不手写 `alpn`，现代内核客户端通常会按照合理规范默认携带 `h2, http/1.1` 发送过去让服务器挑一个。但如果对接特定对 ALPN 有严格要求的后端（比如某些 WebSocket / HTTPUpgrade 反代强硬指定只认 `http/1.1`，或者基于 QUIC 的 Hysteria 2 / TUIC 只能走 `h3`），强填错 `alpn` 会直接卡在 `TLS Alert` 报错 `no_application_protocol` 断链。不确定的时候以官方下发参数为准切忌盲改。' },
    ],
  },
  {
    id: 'ART-242',
    slug: 'wiki-quic-vs-tcp-connection-migration',
    title: '【图解百科】为什么 QUIC 协议能在 Wi-Fi 切 5G 时保持 Connection ID 不断流',
    summary: '在移动互联网时代，传统的 TCP 协议已经运行了四十多年，面对现代人天天“踏出家门 Wi-Fi 秒变 5G、进地铁又切换基站”的高频网络变动显得极其老态龙钟！用浅显易懂的架构图解讲透 **QUIC (RFC 9000)** 如何把传输栈从 OS 内核搬到用户态，并利用 **`Connection ID`** 与 **独立流多路复用** 一举终结切网重连与跨流队头阻塞两大陈年宿疾。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-21',
    primaryKeyword: 'QUIC 连接迁移 原理',
    relatedBrandIds: ['shanyue', 'huanqiuti'],
    sections: [
      {
        heading: '认识老 TCP 的两把“笨重铁锁”：绑定死物理 IP 地址与全员排队等一个包',
        paragraphs: [
          '设计于 1970 年代固定电话机房时代的 TCP 协议，完全没预料到今天人类拿着手机边走边切网！它死板地使用 **（本地物理 IP + 本地端口 + 远端 IP + 远端端口）** 这四个死硬物理数字作为唯一的身份识别号——只要你手机走出公司大门信号换成 5G 分配了新 IP，服务端就彻底不认识这条老会话，哪怕里面的软件只差最后一个字节没下载完也得被迫全部作废重连！而且哪怕你在一条 TCP 管道上同时跑十个网页，只要第 1 号网页漏了一个数据包没送到，后面早安然无恙到达的 2–10 号网页必须统统干等那一个坏包重传！',
          '**QUIC (RFC 9000，底层封装在灵活的 UDP 之上)** 彻底砸碎了这两把铁锁：**第一，引入独立于网络 IP 的加密标识符 `Connection ID (CID)`**——连接一旦确立，真正代表你会话身份的不是易变的手机 IP，而是包头里携带的随机 `CID`！哪怕你的 IP 从家里光猫换成了外面中国移动 5G 基站，服务器收到带着原有效 `CID` 且合法解密通过的新包后，立刻在几毫秒内自动更新回包路径（即 **Connection Migration 连接迁移**）做到无缝续播！**第二，在用户态内置独立流 (`Stream`) 调度**——网页 A 丢包自己原地单独重传，绝不阻塞旁边网页 B、C 的渲染交付！',
        ],
        bullets: [
          '拥抱用户态极速演化：过去改一点 TCP 特性都要等全世界升级手机和路由器的 Linux 操作系统内核十年；而跑在标准 `UDP` 荷载之上的 QUIC 完全由 App 自己（如 Chrome、Hysteria 2、TUIC）升级演进，发个版本客户端明天就全网用上！',
          '内置强制 TLS 1.3 加密：QUIC 从出生起就没有“明文版本”，把传输握手与 TLS 1.3 融成一步，不仅极其安全，而且顺带令所有中间老路由器无法偷窥和随意干涉其内部传输控制序列号！',
        ],
      },
      {
        heading: '在浏览器及代理传输中观察与检验 HTTP/3 (QUIC) 协议生效状态',
        paragraphs: [
          '无论是直接用现代支持 HTTP/3 的浏览器浏览兼容大站，还是通过 Hysteria 2 / TUIC v5 连接外部线路，用简单终端命令均可亲自验证它走到了现代无阻 QUIC 信道。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用支持 HTTP/3 的新版 curl 验证网站是否返回 Alt-Svc h3 与 QUIC 连接迁移支持特征（Bash）',
          code: `# 查询支持 HTTP/3 的大厂公共网关是否向外宣告 Alt-Svc: h3=":443" QUIC 支持标识
curl -sI --proxy http://127.0.0.1:7897 https://cloudflare.com | grep -i "alt-svc"

# 在代理配置选择协议参考原则：
# -> 移动出行频繁 Wi-Fi/5G 切换环境 + 公网直连丢包多：首选基于 QUIC 的 Hysteria 2 / TUIC v5（前提运营商未封死 UDP！）
# -> 公司学校严禁 UDP 环境 + 稳定桌面宽带专线：首选物理专网 IEPL/IPLC 承载的 VLESS / Trojan TCP 稳态路线`,
        },
      },
      {
        heading: '理性认识 QUIC 在当代现实网络里的软肋（为何至今不能 100% 取代 TCP）',
        paragraphs: [
          '懂技术原理的工程师从不把某个新名词捧为万能神药，懂得它的局限才知道为什么核心机场依然稳抓专网 TCP 与按需补充 QUIC 两条腿走路。',
        ],
        bullets: [
          '运营商与企业防洪墙对高流量 UDP 的天然敌意：过去很多传统防火墙认为“正常浏览上网都用 TCP 443，大流量神秘 UDP 九成是 BT 吸血下载或网络泛洪攻击”！至今部分高校内网与个别省市家用宽带夜间仍旧直接限制或者随机掐死高带宽外部 UDP，导致 QUIC 类协议在受限环境下可能反而断线或强制被降级。',
          '高吞吐下 CPU 软封包开销：由于现代物理网卡硬件几十年的巨型包卸载（TSO/GSO/GRO）全部极致偏向服务于内核态 `TCP`，在千兆高速跑满时用户态基于 UDP 的 QUIC（虽然近两年 Linux UDP GSO 改善极大）消耗的 CPU 资源仍略微高于极简内核级转发的 TCP 专线。',
        ],
      },
    ],
    references: [
      { title: 'IETF RFC 9000: QUIC - A UDP-Based Multiplexed and Secure Transport', url: 'https://www.rfc-editor.org/rfc/rfc9000' },
      { title: 'Cloudflare Learning: What is HTTP/3 & QUIC Connection Migration?', url: 'https://www.cloudflare.com/learning/performance/what-is-http3/' },
    ],
    internalLinks: [
      { label: '深度应用：Hysteria 2 实战如何凭连接迁移做动态端口跳跃防限', href: '/articles/hysteria2-port-hopping-iptables-dnat/' },
      { label: '为什么 iPhone 开了低数据模式会让本来能无缝迁移的隧道重连变慢', href: '/articles/ios-cellular-5g-low-data-mode-impact/' },
      { label: '如果校园/公司网直接封死 UDP 导致 QUIC 失效该如何回退', href: '/articles/dns-doh3-http3-quic-support/' },
    ],
    faqs: [
      { q: '既然 QUIC 能保证 Wi-Fi 切到 5G 不断流，为什么我用微信或者看网页开着 `Rule` 模式从家里出门有时还是略微转一两秒圈？', a: '因为想要让你的电脑或手机真正体验到连接迁移的“不断流”，不仅目标网站自己（如 YouTube APP）用着 QUIC，**连你连向机场服务器的那条外层代理隧道本身也必须运行基于 QUIC 的协议（例如 Hysteria 2 / TUIC），并且客户端手机 App 没有在切换网络瞬间把整个本地 VPN 扩展杀掉重启**！如果你日常用的是常规极其稳定的 VLESS TCP / Trojan 专线，出门 IP 变动一瞬间外层 TCP 必须花费极短零点几秒走完重连建链才算接通——对大多数平时只是偶尔出门的人而言完全可接受。' },
      { q: '在配置 Hysteria 2 或者 TUIC 客户端时，听说需要开大一点系统 UDP 缓冲区（`rmem_max`）才跑得动满速，在桌面 Windows/Mac 电脑需要去改吗？', a: '普通 Windows / macOS 与手机端运行客户端在正常宽带日常使用下不需要手动去改内核缓冲区！只有当你自己在 Linux 软路由或者自建海外 VPS 服务端打算跑几百兆甚至千兆级单线大吞吐的 Hysteria 2 传输时，才需要按照官方指引通过 `sysctl` 适度将 `net.core.rmem_max` 和 `wmem_max` 调高至 `16MB` 左右，避免 Linux 默认过小的 200KB UDP 缓冲池拖垮并发速度。' },
    ],
  },
  {
    id: 'ART-243',
    slug: 'wiki-bgp-autonomous-system-anycast',
    title: '【图解百科】AS 自治系统号、BGP 宣告与 Anycast 任播是如何决定跨国数据包路径的',
    summary: '每天都在听测评说“三线 BGP”、“某运营商 ASN `AS4809`”以及“Cloudflare Anycast 就近边缘节点”，却一直一头雾水不知道数据包在浩瀚互联网中究竟怎样不迷路找对门？用“全球公路网与物流中转站”直觉图解，一次打通互联网路由最核心的 **AS、BGP 与 Anycast 任播** 三大基础概念！',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-23',
    primaryKeyword: 'BGP AS号 Anycast 图解',
    relatedBrandIds: ['langwang', 'feiv', 'huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '把互联网想象成全球跨国物流：AS 是独立邦国，BGP 是各国共享的交警路牌',
        paragraphs: [
          '互联网并不是一台单独的大交换机，它是由地球上超过十万个各自独立的运营商、大型云厂商、大学与超大型企业网络拼贴而成的联邦！每一家拥有独立路由控制权与自持 IP 段的大型独立网络，在互联网编号机构登记时都会领到一个全球独一无二的身份证编号——**自治系统号（ASN，Autonomous System Number，例如中国电信是 `AS4134`，Cloudflare 是 `AS13335`，Google 是 `AS15169`）**。',
          '为了让北京一台电脑发出的包裹能精确跨国送到纽约服务器手里，相邻的各家 `AS` 之间全天候运行着互联网唯一的大动脉指路协议——**边界网关协议 `BGP (Border Gateway Protocol)`**！每个 AS 就像物流站不断向相邻认识的伙伴（Peers / Transit Upstreams）大声宣告：“喂！`203.0.113.0/24` 这块地址归我管，往我这里转，距离只有 1 跳！”——全网路由器把这些宣告汇集成全球路由表。当包裹出发时，沿途路由按规则选“经手最少 AS 商业成本最低的路径”（**注意：商业协议成本优先于物理距离！这正是有些便宜线路跨洲绕飞美国 PEERING 的原因**）！而当 Google (`8.8.8.8`) 或 Cloudflare (`1.1.1.1`) 利用 **`Anycast（任播）`** 魔法时，他们在香港、东京、伦敦和纽约的 300 座机房**同时通过 BGP 向周围喊话宣告同一块 `1.1.1.1` IP 地址归自己**——无论你在地球哪一个城市发出请求，BGP 路由系统自动在当地瞬间把它拐进离你门口最近的那个城市机房接住服务！',
        ],
        bullets: [
          '理解商业 `BGP 三线入口` 价值：一家机场入口机房同时跟电信、联通、移动三大 `AS` 拉了物理对接光缆并做 BGP 宣告——电信用户只走电信 AS 一步直进入口，无需先转去其它运营商慢门绕路！',
          '理解 `Anycast` 与 `Unicast（单播）` 区分：普通 VPS 与固定单台落地机 IP 是全球仅存在于那一座特定机房的 **单播 Unicast**（哪怕绕飞都要去那台机）；而 `1.1.1.1` / `cloudflare` CDN 前面则是全地球几百个城市并行监听同一 IP 的 **任播 Anycast**，速度与体验极度依赖你的落地机在哪座城市进网！',
        ],
      },
      {
        heading: '通过公开网络工具直观查看全球任意目标 IP 的当前 BGP 宣告链路结构',
        paragraphs: [
          '利用我们前文也提到过的工程基础设施工具，你可以像专业 NOC 网络运维一样自己查任何一段地址在全世界到底由谁宣告、挂在哪几家骨干网后面。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '查看 Cloudflare Anycast 节点路由及任意 IP 所属 BGP 宣告与 AS Path 方法（Bash）',
          code: `# 1. 借用 Team Cymru 公开权威 DNS/WHOIS 接口瞬间查出一枚目标 IP 的所属 AS 号与广播前缀网段！
dig +short "1.1.1.1" >/dev/null && whois -h whois.cymru.com " -v 1.0.0.1" 2>/dev/null || echo "可通过 curl https://ipinfo.io/1.1.1.1/org 速查"

# 2. 检验 Anycast 任播威力：分别通过本地直连和经香港/美国节点请求同一 URL 返回的边缘位置对比
curl -s --proxy http://127.0.0.1:7897 https://cloudflare.com/cdn-cgi/trace | grep -E "colo=|loc="`,
        },
      },
      {
        heading: '理解 BGP 以后不再被三大假大空商业名词忽悠',
        paragraphs: [
          '今后在市面上挑选机场或者测试服务器线路时，带入 BGP 思维瞬间免疫各种花哨包装话术。',
        ],
        bullets: [
          '绝不轻易迷信“BGP 一定比单线好、单线一定垃圾”：关键要看这条 BGP 究竟是接入了三网直连高速优化交换（真·多线优质），还是仅仅拉了一堆海外廉价普通混线（俗称垃圾绕路 BGP）；同样，一台纯电信 CN2 GIA 单线对电信用户也是极佳配置，而对于多地区杂网络受众，则真需要高质量三线 BGP 接入的专线入口（如核心 #10 飞V、#14 暮光加速、#15 浪网及优质主力集群）。',
          '不要在没有搞懂路由对称性的情况下轻易改家用主路由静态路由与乱宣布内网 BGP 网段，常规家用遵循干净策略路由即可。',
        ],
      },
    ],
    references: [
      { title: 'RFC 4271: A Border Gateway Protocol 4 (BGP-4)', url: 'https://www.rfc-editor.org/rfc/rfc4271' },
      { title: 'Cloudflare Learning: Anycast vs Unicast & BGP Routing Explained', url: 'https://www.cloudflare.com/learning/cdn/glossary/anycast-network/' },
    ],
    internalLinks: [
      { label: '实操工具教程：结合 bgp.tools 查看节点上游 ASN 归属', href: '/articles/bgp-tools-looking-glass-verify-asn/' },
      { label: '为什么接 Cloudflare Anycast 网站选新加坡或美西有时反比香港快', href: '/articles/cloudfront-cloudflare-anycast-ip-choice/' },
      { label: '在 Mihomo 中直接利用 IP-ASN 编写零误判分流规则', href: '/articles/mihomo-geoip-asn-database-routing/' },
    ],
    faqs: [
      { q: '为什么常看见 Cloudflare 网站在全世界用同一个 `1.1.1.1` / `104.x.x.x` Anycast IP，可我的数据包从上海到美国再回来，为什么半路不会混乱走丢？', a: '虽然世界上几百座城市都同时向外宣告同一个 IP，但是在 BGP 数学路由树收敛后，从某一个特定起点（例如你所连的香港机场机房路由器）出发，通往 `104.x.x.x` 永远有一条唯一的最优最近物理出口到达香港那个 Cloudflare 机房，并且由该机房建立一条本地状态会话去取数据传回给你！只要全球 BGP 路网在几分钟会话内保持平稳未突发震荡路由切漂，这包一去一回就会稳稳粘死在同一座最近的 Anycast 数据中心处理完毕。' },
      { q: '既然全世界的运营商靠 BGP 互相信任宣告网段，有没有可能发生某一家小运营商报错数字把谷歌或淘宝的流量全都吸走弄全网大瘫痪？', a: '有的！这正是互联网史上偶尔震惊全球的大新闻——**BGP 路由劫持（BGP Hijacking / 路由泄露）**！历史上曾多次发生某偏远国运营商失误打错几个数字向外广而告之“全世界的 YouTube 或某大云服务段全归我这转！”，结果半个地球流量瞬间全部涌进该小机房导致全网宕机数小时。为根治这个问题，现代骨干网和顶级机房全面启用并强制检验 **RPKI（路由源授权公钥密码学检验）** 来给每一份 BGP 宣告贴上防伪电子签名，直接拒接无授权假宣告。' },
    ],
  },
  {
    id: 'ART-244',
    slug: 'wiki-nat-four-types-stun-punching',
    title: '【图解百科】Full-Cone、Restricted 与 Symmetric NAT 对代理游戏联机与打洞的影响',
    summary: '玩 PS5/Switch 联机对战或者用 WireGuard/Tailscale 组网打洞时总绕不开令人头晕的 **`NAT1 (Full-Cone)` / `NAT2` / `NAT3` / `NAT4 (Symmetric 对称型)`**！一文用“门卫大爷转发信件”极直观模型图解四类 NAT 端口分配逻辑，彻底弄清为什么遇到 **Symmetric NAT** 时再贵的代理也没法 P2P 穿透！',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-11',
    primaryKeyword: 'Full-Cone Symmetric NAT 区别',
    relatedBrandIds: ['feiv', 'langwang', 'huanqiuti'],
    sections: [
      {
        heading: '一张小区传达室表决：从完全开放门卫（NAT1）到严防死守死板门卫（NAT4）',
        paragraphs: [
          '因为 IPv4 公网地址不够分，我们家里的路由器或者外层的代理隧道必须把内网设备地址（`192.168.1.100:50000`）转化成一个公网入口的 IP 与端口出去。依据路由器门卫大爷对外面回传数据包的放行严谨度（RFC 3489 经典分类），NAT 分成四大等级：',
          '**1. Full-Cone NAT（全锥形 / 主机常称 NAT1 / Open）**：只要你从内网用 `50000` 口朝外面任何 1 个人打声招呼，路由器在公网分配给你一个固定端口 `61000`——紧接着**全世界任何 IP 无论认不认识你，只要往你这个公网 `:61000` 发 UDP 包，大爷统统直接照单收下原样放回你内网机器！** 游戏 P2P 打洞极度丝滑全能！**2. Address-Restricted Cone（地址受限锥 / NAT2）**：必须你先主动敲过对方那个 **IP** 的门，对方才可以往 `:61000` 回信（不限对方用哪个端口回）；**3. Port-Restricted Cone（端口受限锥 / 现代家用路由器与常规 OpenWrt 常见 NAT2/Moderate）**：必须严格匹配你先发过信的那个 **IP + 精确端口号** 才准许回包进门；**4. Symmetric NAT（对称型 NAT / 游戏主机的噩梦 NAT3/4 Strict）**：每次你对着外面**不同的陌生目标 IP** 发包，严苛门卫大爷**每次都重新给你换一个完全不可预测的全新随机公网出口端口号**（敲好友 A 用 `:61001`，去敲 STUN 检测台用 `:61002`）！当好友拿从 STUN 台看来的 `:61002` 来敲你门时，完全撞不上针对他专属开放的那个真实门号，P2P 穿透百分之百失败！',
        ],
        bullets: [
          'STUN 打洞穿透铁律：**两个 Symmetric NAT（或一个 Symmetric 配一个严格受限）彼此永远无法直接点对点 UDP 打洞直连**——被迫回落极其卡顿的中继服务器（TURN / DERP）甚至直接匹配掉线报错！',
          '大部分商业机场属于哪类：由于众多标准多用户中转网关及代理软件本身对 UDP 会话采取了独立映射复用或内核限制，绝大多数普通商业代理出口经过隧道转发出去后实际呈现为 **Port-Restricted 或近似 Symmetric**；唯有在特定原生单跳直连网关开启了 `FullCone NAT` 内核模块（如 OpenWrt 搭配光猫桥接后的原生直连出网、或专门优化支持 Full-Cone 透传的专用节点）才可得稳稳 **NAT1 / NAT2**！',
        ],
      },
      {
        heading: '四型 NAT 穿透能力对照 & 检测本机/代理出口实际 NAT 类型方法（JSON/CLI）',
        paragraphs: [
          '别光靠主机游戏自带的简单文字猜测！在终端或者跨平台测试脚本利用 `STUN` 客户端对比连续问两个不同 STUN 服务器返回的公网映射端口是否变动，三秒精确得出你的出口真实 NAT 等级！',
        ],
        codeBlock: {
          lang: 'json',
          title: 'RFC 3489 四大 NAT 类型映射策略与游戏/组网 P2P 打洞兼容性对照表（JSON）',
          code: `{
  "natTypesMatrix": [
    {
      "type": "Full-Cone NAT (NAT 1)",
      "portReuseAcrossTargets": true,
      "inboundFilter": "无限制 (任意外部 IP+端口 可敲入已打开的公网映射口)",
      "p2pGamingAndWireGuard": "极佳 (Open NAT / 完美打洞与直连)"
    },
    {
      "type": "Address-Restricted Cone (NAT 2)",
      "portReuseAcrossTargets": true,
      "inboundFilter": "仅限曾经发包主动联系过的外部 IP（端口可任意）",
      "p2pGamingAndWireGuard": "良好 (绝大多数游戏显示 Moderate/Open)"
    },
    {
      "type": "Port-Restricted Cone (NAT 2/3)",
      "portReuseAcrossTargets": true,
      "inboundFilter": "仅限曾联系过的外部【精确 IP + 精确端口】回包",
      "p2pGamingAndWireGuard": "尚可 (搭配 STUN 对接另一方 Full-Cone 依然能正常穿透)"
    },
    {
      "type": "Symmetric NAT (NAT 3/4 / Strict)",
      "portReuseAcrossTargets": false,
      "inboundFilter": "每次访问不同外网地址都会分配一个全新的动态源端口！",
      "p2pGamingAndWireGuard": "极差 (常规双向打洞必失败，极易卡死 STRICT/D)"
    }
  ]
}`,
        },
      },
      {
        heading: '提升家里网络与代理环境下游戏/穿透成功率的三大实用动作',
        paragraphs: [
          '知道了 NAT 的门道后，无论是家庭打 PS5 还是自建组网，调对下面三处就能大幅提高绿灯直连率。',
        ],
        bullets: [
          '消除家用光猫“双重 NAT (Double NAT)”：把光猫从默认“路由模式”改为“纯桥接模式（Bridge Mode）”，把 PPPoE 拨号权交还给你自己这台支持完善 UPnP（`miniupnpd`）与防火墙调优的 OpenWrt/华硕/爱快主路由！',
          '为游戏主机联机保留物理直连出战：前面主机专题已反复叮嘱——遇到像《动森》《喷射战士》《马车》或 Xbox 联机严格要求穿透打洞 P2P 的场景，**把下载商店和登录认证走专线机场、把实际的联机 UDP 对战放回物理直连宽带并配上合适 UPnP（甚至运营商提供的公网动态 IPv4/原生公网 IPv6 直连）**，穿透表现永远秒杀强塞进代理多层隧道！',
          'Tailscale / WireGuard 穿透优化：至少保证组网的两台设备中**有一方不是 Symmetric（或具有公网 IPv6 直连）**，就能绕过两头都死卡对称 NAT 造成的 DERP 中继降速！',
        ],
      },
    ],
    references: [
      { title: 'RFC 3489 & RFC 4787: NAT Behavioral Requirements for Unicast UDP', url: 'https://www.rfc-editor.org/rfc/rfc4787' },
      { title: 'Tailscale Blog: How NAT Traversal Works (STUN / Symmetric vs Hard NAT)', url: 'https://tailscale.com/blog/how-nat-traversal-works' },
    ],
    internalLinks: [
      { label: '实战配置：OpenWrt 软路由配合 UPnP 让 PS5/Switch 拿到理想 NAT', href: '/articles/openwrt-upnp-stun-gaming-console-border/' },
      { label: 'Windows Xbox App Teredo 与严格 NAT 处理技巧', href: '/articles/windows-xbox-app-teredo-ipv6-tunnel/' },
      { label: '广电/移动大内网 CGNAT 环境下防端口耗尽优化指南', href: '/articles/cgnat-carrier-grade-nat-port-exhaustion/' },
    ],
    faqs: [
      { q: '为什么我在网上看到有的路由器或者代理核心配置插件（比如专门做游戏的插件或者 OpenWrt 插件里）有一个选项叫“启用 Full-Cone NAT”，开了它我家用宽带是不是就一定变 NAT1 了？', a: '前提是你必须先看清楚你**上级的运营商宽带本身给没给你真公网 IP**！如果你家里主路由已经桥接拨号拿到了货真价实的独立公网 IPv4，那么在路由器开启 `Full-Cone NAT` 确实能把家里主机变成极其理想的 `NAT 1 Open`；反之，如果连光猫或运营商上级局端把你死死塞在一个 **CGNAT 共享大内网（`100.64.x.x`）后面且运营商自己的母局网关本身就是 Symmetric NAT**——那你家里路由器哪怕自己调一万遍 Full-Cone，包送到运营商门口时还是得被运营商母网关扭成严格型！所以先核实宽带公网属性与光猫桥接，再配合路由器优化才有效。' },
      { q: '如果实在只有两头都在最严格的 Symmetric NAT (如移动/广电蜂窝 5G 对公司严格对称内网)，那 Tailscale 和远程联机是不是彻底没救了？', a: '在对称 IPv4 NAT 下纯传统打洞确实很难直连，但仍有两条救命捷径：一是利用两头现在几乎全系普及的 **原生公网 IPv6（IPv6 不再需要 NAT 地址转换，绝大多数只要防火墙打开允许对应入站或双向建立端口直接 P2P 秒穿！）**；二是在 Tailscale 的架构下会自动退回通过离你最近的中继节点（`DERP` Relay，比如香港或东京中继、或者自己在近邻轻量服务器自建一条高带宽低延迟专属 DERP 节点），依然稳稳互联互通永不断线！' },
    ],
  },
  {
    id: 'ART-245',
    slug: 'wiki-dns-recursive-resolver-ttl-edns',
    title: '【图解百科】递归解析、根域迭代、TTL 缓存与 EDNS 在代理分流中如何协同工作',
    summary: '全站 DNS 系列知识的底层理论大总汇！从你浏览器输入一串 `www.github.com` 敲下回车键起，用“问路图谱”完整拆解 DNS 查询里的 **Stub 本地存根 -> Recursive 递归解析器 -> Root 根域 -> TLD 顶级域 -> 权威域迭代**、**TTL 缓存生存时间** 以及决定 CDN 快不快的 **EDNS Client Subnet (ECS)** 全链路工作原理！',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-25',
    primaryKeyword: 'DNS 递归解析 EDNS 图解',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '查一个域名到底经历了什么：一次“从总问询处找向最终户籍村长”的逐级问路',
        paragraphs: [
          '计算机网卡根本看不懂人类习惯记的英文字母，它只认识数字 IP。当你敲开一个没缓存过的新网站地址时，请求在后台跑过一条严密的接力赛：**第一步（本地 Stub 存根与网关缓存）**：Chrome 先查本地内存和 Hosts 文件，找不到就向操作系统或你本地代理核的 **`53` 端口监听（此时它充当你的局部转发/递归解析者）** 发问；**第二步（递归解析器 Recursive Resolver，例如 `223.5.5.5` 或 `1.1.1.1`）**：它如同全能代办员，收到你的单次提问并包办到底！如果它自己几十万核缓存池里刚好保留着未过期的结果，1 毫秒直接吐回给你；',
          '**第三步（从根域开始的迭代问路）**：假如全世界缓存刚好过期或者冷门新域名，递归解析器（代办员）就得自己去叩问全球最顶层的 **13 组逻辑 Root 根域名服务器**（它们不记得具体网址 IP，只指路：“找 `.com` 请去旁边 `.com` TLD 顶级域找吧”） -> 再去问 `.com` TLD 顶级域服务器（再指路：“这个域名的真管家权威名字叫 `ns1.github.com`”） -> 最终找到真主 **`Authoritative` 权威域名服务器** 拿到唯一权威的 IP 记录，同时附带一个 **`TTL` (Time To Live 生存秒数)** 缓存印章，一路拿回来告诉你的电脑并顺便存在路上缓存池里让后面的人在 TTL 秒内不用再重跑一趟！',
        ],
        bullets: [
          '看懂 TTL 对代理故障切换的影响：大型网站为了高可用容灾把 `TTL` 设得很短（常见 `60–300` 秒）；若本地路由器开着极激进的高缓存或乐观缓存强行覆盖 TTL 成一天，虽然响应极快但遇到网站迁移换 IP 时你会被困在过期老地址里半天。',
          '为什么跨国代查会害死国内打开速度（引出 **`EDNS Client Subnet` / ECS**！）：试想若你用北京家宽，却把国内域名 `taobao.com` 丢去让远在美国的海外 DNS 递归代办员去向淘宝权威服务器问路——淘宝权威服务器一看敲门发问的是个美国递归服务器 IP，贴心地就给你吐了一张**美国洛杉矶淘宝机房节点 IP**回来！随后你的电脑拿着这个美国 IP 去下淘宝，速度自然掉回远洋龟速！',
        ],
      },
      {
        heading: '用 `dig +trace` 亲自目睹一次从 Root 根域到底层权威站的真实全链路迭代',
        paragraphs: [
          '在 Linux/macOS 或者通过安装 `bind-tools`/`kdig` 的终端跑一次加 `+trace` 参数的真实追踪，屏幕上自上而下打印的正是整个互联网神经系统分级协同的全景实况。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 kdig 或 dig +trace 实时观测全球根域 -> 顶级域 -> 权威记录迭代步（Bash）',
          code: `# 通过本地安全直连网络跟踪一次完整的域名迭代解析路径 (演示查 example.com)
dig +trace +nodnssec example.com

# 若需对比某支持 ECS 的加密 DoH（如阿里 223.5.5.5）是否对不同子网前缀返回不同就近 CDN：
# kdig +https @223.5.5.5 +subnet=202.96.128.0/24 www.taobao.com`,
        },
      },
      {
        heading: 'EDNS Client Subnet (ECS) 与代理环境下“本地解析 vs 远程落地解析”的最高准则',
        paragraphs: [
          '懂得了递归与 `ECS` 原理后，一切杂乱无章的代理 DNS 设置方案瞬间合二为一变得极其通透：',
        ],
        bullets: [
          '**国内网站（`DIRECT`）必须在本地用支持国内 ECS 传递的安全上游解析（`223.5.5.5` / `119.29.29.29` / SmartDNS）**：这样权威服务器收到的是你所在省份运营商精确网段提示，给你配发同城最快阿里云/腾讯云 CDN IP！',
          '**海外需要代理网站（`Proxy`）切忌传自己的真实国内地理位置去远程问，而是应当直接交由你选中的那个机场远程落地节点自己去当地解析（`Fake-IP` / 远程节点直出问询）**！让位于香港或新加坡的落地服务器自己拿当地最优 IP 建连，才能把两段链路速度双双推到顶峰！',
        ],
      },
    ],
    references: [
      { title: 'IETF RFC 1035: Domain Names Implementation and Specification', url: 'https://www.rfc-editor.org/rfc/rfc1035' },
      { title: 'IETF RFC 7871: Client Subnet in DNS Queries (EDNS0 ECS)', url: 'https://www.rfc-editor.org/rfc/rfc7871' },
    ],
    internalLinks: [
      { label: '实操工具使用：用 kdig 对比 DoH / DoQ / +trace 响应延迟实测', href: '/articles/kdig-dig-trace-doh-doq-latency-test/' },
      { label: 'SmartDNS + Mihomo 如何分工加速国内 ECS 并防海外污染', href: '/articles/smartdns-mihomo-dual-tier-cache-topo/' },
      { label: '如果本地真遇污染或加密死锁：Bootstrap DNS 图解解析', href: '/articles/dns-bootstrap-chicken-egg-deadlock/' },
    ],
    faqs: [
      { q: '听说使用 `EDNS Client Subnet (ECS)` 向外部服务器查询时，会顺便把我自己所在城市宽带 IP 网段传给第三方权威 DNS，这样在代理下安全吗，会不会暴露我人在国内？', a: '你抓住了极核心的隐私界限！对于**走直连访问国内大厂网站（如京东、B站、网盘）**而言，本来你就已经在用家宽 IP 直连着他们访问视频了，传递本地前 24 位国内子网给阿里 DNS (`223.5.5.5`) 帮你调度到省内高速机房天经地义且毫无额外泄露损失！**但是针对必须严密匿名或走代理出国的海外网站**，不仅不应该把你国内本地 IP 当 ECS 传给海外公共 DNS，正规隐私 DNS（例如 Cloudflare `1.1.1.1`）甚至刻意出于隐私考量全局默认绝不发送用户的 `ECS` 地址，而在启用了 **`Fake-IP`** 的情况下更是直接将域名完整交由远端机场服务器去原地安全解析，百分百不暴露你的真实本地宽带位置！' },
      { q: '为什么我在路由器里查 `dig` 的时候有时看到返回了两组完全不同的答案，有的 TTL 是 `5` 秒，有的是 `300` 秒？', a: '除了部分域名采用极短 `TTL` 实现毫秒级故障容灾轮询切服以外，在启用诸如 `MosDNS` 乐观缓存（Lazy Cache）或一些透明拦截模块下吐回给你电脑的本地缓存结果往往带了一个人为截短修改的低 TTL（例如固定返回 `1` 秒或 `5` 秒），用来通知操作系统不要死死把这条 IP 记牢半天、过五秒就再找路由器确认一下最新的调度或模式切换状态，防止用户刚才切了节点电脑却还在用旧缓存死连。' },
    ],
  },
  {
    id: 'ART-246',
    slug: 'wiki-cipher-aes-gcm-vs-chacha20',
    title: '【图解百科】AES-128-GCM 与 ChaCha20-Poly1305 在 x86 AES-NI 与弱 ARM 芯片上的算力差',
    summary: '很多用户配节点或买树莓派/老硬路由时盯着加密套件选择发愁：“选 `aes-128-gcm`、`aes-256-gcm` 还是 `chacha20-ietf-poly1305` 谁更快更省电？”从 CPU 硅片底层硬件指令集 **`AES-NI` / ARMv8 Crypto** 与纯软件向量算术 **ARX 运算** 差异彻底讲清选型标准！',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-11',
    primaryKeyword: 'AES-GCM ChaCha20 性能区别',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '两类工业级 AEAD 对称密码算法的硬件基因宿命分化',
        paragraphs: [
          '现代全系主流安全协议（TLS 1.3、VLESS、Trojan、SS-2022、WireGuard）背后真正干重活把每一个字节变成密文的，主要是两大顶级认证加密算法（AEAD）：**`AES-GCM` 家族（分 128 位和 256 位）** 与 **`ChaCha20-Poly1305`**。在密码学安全性方面两者都极其稳固可靠且抗侧信道能力出色，但它们在不同物理硬件处理器上的速度表现却可以相差高达 `4–8` 倍！',
          '秘密全在于 CPU 芯片里究竟有没有专门蚀刻进去 **AES 专用硬件加速硅电路模块**！**在现代全部主流 x86 桌面处理器（Intel/AMD 携带 `AES-NI` 指令集）、现代 Apple Silicon M1–M4 芯片、最近六七年的手机骁龙/天玑 SoC、以及带完整 `ARMv8 Cryptography Extensions (aes)` 的现代软路由如 NanoPi R5S/R6S/树莓派 5 上**，CPU 靠几条单时钟周期专用硬件指令即可完成整块复杂 AES 矩阵代换，运行 `AES-128-GCM` 单核就能跑出几个 Gbps，发热和耗电量极其惊人地低！**反之，在一些十年前极古老的低端无 AES 指令集的老 ARM 路由器（如经典老 MT7621 / 树莓派 4B BCM2711 未解锁硬件 AES!）或者极其便宜的嵌入式小芯片上面**，硬跑全软件查表计算 AES 不仅龟速掉帧，甚至很容易引发缓存计时旁路隐患；而谷歌精心改良推广的 **`ChaCha20-Poly1305` 纯靠最基础的高效率 32 位整数位加、异或、循环移位（ARX）指令与 NEON 向量运算运行**——完全不依靠任何专用加密硅模块就在极其孱弱的无 AES 老处理器上甩开软算 AES 三五倍速度！',
        ],
        bullets: [
          '为什么 TLS 1.3 默认先选 AES-128-GCM 而非 256：在现代硬件下 `AES-128`（10 轮变换）比 `AES-256`（14 轮变换）明显省约 25%–30% 运算周期且现阶段同样不可攻破，是主流桌面与移动手机的黄金第一顺位！',
          '为什么 WireGuard 直接强制统一仅内置 `ChaCha20-Poly1305`：因为 WireGuard 追求在成千上万种杂牌路由器、物联网板子和电脑上全平台极致简单零差异硬件兼容（免去到处写指令集开关兜底的复杂性）且现代全核并发算 ChaCha20 一样轻松跑满数千兆！',
        ],
      },
      {
        heading: '一秒验证自己电脑、服务器与路由器到底带不带硬件 AES 指令集（Bash/PS）',
        paragraphs: [
          '不要猜测手里那台老路由器芯片支不支持硬件加速，跑两行系统自带命令以及基准吞吐测速一眼看清 `aes` vs `chacha20` 的实际数据差！',
        ],
        codeBlock: {
          lang: 'bash',
          title: '查看 Linux / 软路由硬件 AES 指令支持并直接跑 OpenSSL 单核实测速度对照（Bash）',
          code: `# 1. 核对系统 CPU 是否显式具有硬件级 aesni (x86) 或 aes (ARMv8) 特性标记
grep -m 1 -E "aes|Flags|Features" /proc/cpuinfo

# 2. 用 OpenSSL 自带 benchmark 实测单线程 16KB 块跑加密吞吐差 (一眼辨明本机谁更快！)
openssl speed -evp aes-128-gcm chacha20-poly1305 2>/dev/null | grep -E "^type|aes-128-gcm|chacha20"`,
        },
      },
      {
        heading: '在节点与客户端之间实际选用加解密算法的务实建议',
        paragraphs: [
          '清楚两者的芯片偏向之后，无论是挑选协议还是排查某台老设备跑不满带宽，都可以直击要点。',
        ],
        bullets: [
          '对于手里是近几年的电脑、手机、Mac、x86 软路由及 R5S/R6S：无脑放心选用默认的 **`AES-128-GCM`**（或在 TLS 下允许自动由服务端根据客户端能力协商），延迟更低、大并发下省电稳固！',
          '对于确定无硬件 `aes` 特征的老设备（典型代表就是老款 **树莓派 4B**、低端 MIPS/ARMv7 老式路由器）：优先考虑配用支持 `chacha20-poly1305`（包括 SS-2022 `chacha20`）的路线，否则一旦全速下载老设备单核 CPU 瞬间拉到 100% 导致卡顿丢包；同时尽量把外层不需要的重复嵌套重加密精简到单层最高效率路径！',
        ],
      },
    ],
    references: [
      { title: 'Cloudflare Blog: Do The ChaCha (Why ChaCha20-Poly1305 Matters on Mobile/ARM)', url: 'https://blog.cloudflare.com/do-the-chacha-better-mobile-performance-with-cryptography/' },
      { title: 'IETF RFC 8439: ChaCha20 and Poly1305 for IETF Protocols', url: 'https://www.rfc-editor.org/rfc/rfc8439' },
    ],
    internalLinks: [
      { label: '实测设备案例：树莓派 4B vs NanoPi R5S/R6S 软路由硬件性能实操', href: '/articles/raspberry-pi-cm4-arm64-proxy-gateway/' },
      { label: '如果老硬路由硬件跑满不堪重负：何时改用华硕当主+外挂小旁路盒子', href: '/articles/asus-merlin-clash-merlin-vs-arm-limits/' },
      { label: 'Shadowsocks-2022 为何推荐使用 2022-blake3-aes-128-gcm', href: '/articles/shadowsocks-2022-blake3-replay-window/' },
    ],
    faqs: [
      { q: '看有的教程说“为了安全，AES-256 比 AES-128 更高级防破解”，我在选代理算法时是不是应该无脑死选 256？', a: '没必要产生“数字越大越稳”的安全焦虑！目前全人类已知在可见未来最强大的传统计算集群面前，想要强行暴力破解 `128-bit` 的标准对称密钥同样是不可能完成的宇宙寿命级别任务；而主流 TLS 1.3 几乎默认首推 **`AES-128-GCM`**，因为相比 256-bit 减少了 40% 内部变换轮数、降低了每帧算力热耗，并且配合高速连接会定时更换随机非对称衍生会话密钥，安全性绰绰有余且流畅度最佳！' },
      { q: '为什么明明我笔记本电脑是强力支持硬件 AES-NI 的最新 i7/M3 处理器，在连接部分 VLESS-TLS 节点时客户端还是偶尔显示实际跑起来用了 `ChaCha20-Poly1305`？', a: '因为 TLS 握手阶段究竟最终拍板用 `AES` 还是 `ChaCha20`，**最终决定权在服务器端的优先序列策略或你所用的 uTLS 指纹列表与服务端交集**！有的节点服务器或中转机如果本身处于纯虚拟化老 CPU 无加速宿主机、或者管理员刻意配置服务器优先列表把 `ChaCha20` 摆在了第一顺位以统一照顾广大移动端旧客户，那么服务端就会反选 `ChaCha20`。在高速现代设备上跑 ChaCha20 同样能够轻松达到几百兆乃至上千兆的速度，完全不影响普通日常千兆级以内体验，大可不必纠结。' },
    ],
  },
  {
    id: 'ART-247',
    slug: 'wiki-rule-vs-global-vs-direct-matrix',
    title: '【图解百科】Rule（规则）、Global（全局）与 Direct（直连）在代理内核中的分流矩阵',
    summary: '很多刚接触代理工具的朋友经常疑惑：“软件右上角那三个大按钮 **`Rule (规则)`、`Global (全局)` 与 `Direct (直连)`** 到底在内部改变了什么东西？为什么切到 Global 连打开国内微信支付宝都变慢甚至转圈，切回 Rule 又好了，难道 Global 不是‘全面加速’吗？”用一张逻辑流向矩阵彻底理顺三大基本运行模式！',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-15',
    primaryKeyword: 'Rule Global Direct 区别',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '一念天堂一念绕路：三大运行模式到底怎么改变数据包走向',
        paragraphs: [
          '打开任何主流代理客户端（Clash Verge Rev / FlClash / Stash / Shadowrocket），界面最显眼的模式切换开关总是写着这三项。很多人以为 `Global` 是“最强力全自动高速模式”，殊不知在绝大多数日常情况下它恰恰是卡慢、费流、搞挂国内银行的罪魁祸首！真正内部调度逻辑极其简单明了：',
          '**1. `Rule（规则模式 —— 日常唯一推荐常驻态！）`**：收到电脑发来的每一条连接请求后，代理核耐心按顺序逐行比对配置里面长达上万条的 **`rules:` 分流地图**：看到淘宝、百度、网易云、公司内网与手机银行 (`DIRECT`)，立刻放行直连本地宽带毫发无损全速飞奔；看到广告埋点域 (`REJECT`) 直接原地静音拦断；看到海外学术、GitHub、AI 与视频 (`PROXY/AI-Group`) 才稳稳送上专线机场节点！**2. `Global（全局模式 —— 仅用于特定排错或疑难生僻站！）`**：彻底闭上眼睛**无视掉配置里的全部 `rules:` 分流规则**，把你的**全系统全部请求（哪怕淘宝、支付宝、国内测速站甚至一部分系统更新！）一股脑全装进唯一指定的那个 `GLOBAL` 策略组节点飞到香港/美国绕地球一圈再回国内**！**3. `Direct（直连模式 —— 紧急免关软件临时直出）`**：同样跳过全部分流，所有流量统统直接从本机宽带出站直连（类似暂时把软件逻辑旁路掉而保持服务与端口仍在监听）。',
        ],
        bullets: [
          '切记不要为了图省事全天开着 `Global 全局模式` 睡觉或挂下载：一开全局模式，晚上 iCloud 同步、Windows 更新与国内 B 站 4K 全从你的核心机场走一遍——不光国内体验极卡延迟翻十倍、支付宝银行触发异地安全盾弹窗，连你几十上百 GB 宝贵机场流量也在一夜之间白白燃尽！',
          '为什么在 `Global` 模式下明明选了节点有时候还是打不开网页？新手极常踩的坑就是切了 `Global` 模式后，**却忘了进到代理列表专门点开那个叫做 `GLOBAL` 的大分组选择具体的某个可用节点**（默认有时还指着 `DIRECT` 或失效项）！',
        ],
      },
      {
        heading: '三大核心运行模式与 DNS 分流联动真实行为对照表（JSON）',
        paragraphs: [
          '注意，除了转发路线本身变化之外，模式切换在不同内核里也会牵连到底层的 DNS 解析路径以及 `GLOBAL` 策略组里的选中项目！',
        ],
        codeBlock: {
          lang: 'json',
          title: 'Rule / Global / Direct 三模式底层调度行为与适用场景精确矩阵（JSON）',
          code: `{
  "runningModeMatrix": [
    {
      "mode": "Rule (规则分流)",
      "evaluatesRulesList": true,
      "domesticSites": "按 rules 匹配 DIRECT，走家宽千兆本地直连，0消耗机场流量",
      "overseasSites": "按不同区域策略组 (AI/流媒体/日常) 各自精确发往最优地区专线",
      "recommendedUsage": "99% 日常全天候开机常驻首选"
    },
    {
      "mode": "Global (全局强制)",
      "evaluatesRulesList": false,
      "domesticSites": "无视一切国内直连规则，强制先绕出国再飞回国内！极易慢卡且费流量！",
      "overseasSites": "全部强制挤入唯一名叫 GLOBAL 的总策略组节点出去",
      "recommendedUsage": "仅限极个别冷门未知海外新域名规则遗漏时临时开启 2 分钟验证是否漏网！"
    },
    {
      "mode": "Direct (全局直连)",
      "evaluatesRulesList": false,
      "domesticSites": "直接直连",
      "overseasSites": "直接直连（无法穿过加密代理！）",
      "recommendedUsage": "临时测试本地网络故障或连接公司内网时不卸载软件快速让行"
    }
  ]
}`,
        },
      },
      {
        heading: '遇到某海外新网站打不开，用 `Global` 验证一招找全遗漏域名技巧',
        paragraphs: [
          '虽然不要长期挂着 `Global`，但学会巧妙利用它来做 `A/B 对照测试` 却能帮你一秒锁定故障所在：',
        ],
        bullets: [
          '“Rule 不通 -> 切去 Global 秒开！”：十有八九立刻证明 **机场节点本身极其健康、网络毫无问题，问题百分之百出在你当前使用的分流规则集漏掉了这个冷门新域名**（它刚才在 Rule 下错走直连撞墙了！）。打开后台连接日志看一眼那条新域名并随手补加进覆写规则，立刻切回安全高效的 `Rule` 模式完美解决！',
          '“连切去 Global 也完全打不开！”：则说明已经与规则表无关，故障出自节点宕机、本地端口系统代理没连上、或者系统时间与浏览器内置安全 DNS 冲突，顺着我们的排查树逐层定位即可。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo Modes Specification: Rule / Global / Direct Behavior', url: 'https://wiki.metacubex.one/config/general/#mode' },
      { title: 'Shadowrocket / Stash Routing Modes Documentation', url: 'https://stash.wiki/' },
    ],
    internalLinks: [
      { label: '在 sing-box 原生架构里怎样利用 clash_mode 完美实现这三档切换', href: '/articles/sing-box-clash-mode-compatibility/' },
      { label: '用静态规则检查表查出为什么写好了 Rule 依然静默没按预期走', href: '/articles/yaml-silent-failure-linter-checklist/' },
      { label: '预防开着全局导致夜间 iCloud/系统更新爆掉套餐额度的分流保护', href: '/articles/ios-icloud-backup-exclusion-proxy/' },
    ],
    faqs: [
      { q: '为什么我在用 Shadowrocket (小火箭) 或 Clash 的时候，明明在面板的「节点/代理」下面选了香港节点，切到 `Global` 模式看海外站点反而彻底全断网了？', a: '这是 Clash / Mihomo 系客户端最常见的视觉误解！在 `Rule` 模式下你选节点通常是在自己建的策略组（比如名叫 `Proxy` / `节点选择` 的组里）挑了个香港节点；但当你把顶上的模式开关切到 `Global（全局）` 时，软件直接忽略了 `Proxy` 组，转而去读另外一个平时折叠隐藏或排在顶头的系统自带专门叫 **`GLOBAL`** 的总组——如果你从来没点进去看那个 `GLOBAL` 组，它默认高亮选中的第一个成员常常恰恰是 **`DIRECT`（直连）** 或者某条“剩余流量提示假节点”！点开 `GLOBAL` 组手动选定真实物理节点即秒通！' },
      { q: '为什么有时候明明写着处于 `Rule` 模式，我依然看到客户端流向了内网或者国内网站也出现卡顿？', a: '排查是不是使用了过旧陈年未更新的规则集（导致新兴国内站点没被 `cn` 收录走 `MATCH,Proxy` 兜圈出去了），或者是规则文件里面不慎在最开头混入了宽泛误匹配；同时别忘了检查电脑开启了全局系统 DNS 加密导致 Fake-IP 未截获。' },
    ],
  },
  {
    id: 'ART-248',
    slug: 'wiki-airport-vs-vpn-vs-vps-architecture',
    title: '【图解百科】机场、传统商业 VPN 与自建单台 VPS 在传输路径、并发与维护成本上的图解',
    summary: '很多刚接触跨境网络工具的新手一直傻傻分不清市面上三大流派到底什么关系：“机场”、“海外大牌传统商业 VPN（如常见海外个人隐私保护工具）”与“自己花钱买海外云服务器从零搭一条 VPS 梯子”，今天站在客观技术原理与成本数学账角度对比三者的底层路径、并发适应度及工程运维代价。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-23',
    primaryKeyword: '机场 VPN 自建VPS 对比',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'jilian', 'feiv'],
    sections: [
      {
        heading: '三条截然不同的技术路线：没有完美神器，只有最契合自己精力与预算的解',
        paragraphs: [
          '虽然最终目标都是让电脑访问跨越地域阻碍，但 **商业机场**、**海外传统商业 VPN** 与 **自建单台 VPS 节点** 在架构重心上站在三个完全不同的世界：',
          '**1. 传统海外大牌商业 VPN**：定位核心原本是面向海外本地互联网居民在公共咖啡厅加密防监听、与绕过地域看本地剧的通用隐私隧道（常用 OpenVPN / WireGuard / 自研封闭协议直接把客户端连到境外节点）。由于它们绝大多数缺乏针对中国复杂公网出海口的深度路由抗阻塞与国内专线优化，**从国内家宽直接裸连上去往往握手极难、晚高峰卡成幻灯片或大面积失效**，且缺乏如 Mihomo `.mrs` 那般细腻极速的中外精确分流！**2. 自建单台海外 VPS 节点**：自己去海外云商租一台 $4–$10/月的服务器手写安装 Xray / sing-box（如 VLESS+Reality）。优点是 **独享唯一干净静态 IP、自己全权把控零他人污染风险**；痛点则是**极度受制于跨洋公网路由质量（普通低价机房晚高峰丢包到没法用，买得起真精品双向 CN2 GIA 专线单台年费又极贵且大流量易封超），还要时刻自己运维打安全补丁防端封控！** **3. 专线机场（典型如机场图核心 20 家）**：由专业团队集中重金采购 **国内多线 BGP 入口 + 跨境物理私网专线（IEPL/IPLC）+ 多地域落地集群** 再切分按流量配额出售——个人只花 **¥9.9–¥25/月** 就能稳定享受到高昂的商业物理专线红利与一站式多地区自由瞬切！',
        ],
        bullets: [
          '适用人群速定：**95% 日常科研、AI 编程、流媒体及办公人群直接优选高透明度正规专线机场（如核心 20 家）**，省去折腾运维与天价精品线独享费；',
          '**自建 VPS 最合理定位**：作为安全研究员学习协议实践，或花几美元买一台低风控静态落地机再结合前面 `ART-140/141` 串联进核心专线机场后充当个人独享静态尾跳！',
        ],
      },
      {
        heading: '三大技术路线六维度硬核能力与成本边界对照（JSON）',
        paragraphs: [
          '客观对照真实物理链条特征、多地域灵活度、运维时间投入以及 IP 共享属性，切忌听信偏激阵营单一吹捧。',
        ],
        codeBlock: {
          lang: 'json',
          title: '专线机场 vs 传统商业 VPN vs 自建单台 VPS 全维度客观对比矩阵（JSON）',
          code: `{
  "architectureComparison": [
    {
      "category": "专线机场 (Core 20 等 IEPL/IPLC 服务)",
      "routingPath": "本地 -> 国内BGP多线入口 -> 物理专线绕过公网拥塞 -> 多地落地集群",
      "eveningPeakStability": "极高 (专网保障物理带宽)",
      "regionDiversity": "一次拥有港/台/日/新/美等十多地毫秒无缝切换",
      "monthlyCost": "¥9.9 - ¥44+ (高透明单GB成本约 ¥0.13 - ¥0.20)",
      "ipPrivacyAndRisk": "多人共享出口 IP，严禁用于跨境电商主店铺或恶意自动化滥用"
    },
    {
      "category": "自建单台海外 VPS (VLESS Reality / Hy2)",
      "routingPath": "本地家宽 -> 公网国际出口直连海外机房 (易受163/4837拥塞与主动阻断)",
      "eveningPeakStability": "高度依赖高价CN2 GIA/9929精品或靠Hy2勉强抗丢包，廉价线晚高峰常卡顿",
      "regionDiversity": "每多要一个国家就得再花一份钱买一台新机器并配置一遍",
      "monthlyCost": "$4 - $30+ / 台（若算入时间维护成本更高）",
      "ipPrivacyAndRisk": "极高！完全独享固定出口IP，但需自防系统安全漏洞与IP被墙折腾换区"
    },
    {
      "category": "海外传统商业大牌 VPN",
      "routingPath": "本地直连常规海外公共网关 (协议与特征较易在国内公网环境下被干扰拦截)",
      "eveningPeakStability": "针对境内跨境链路普遍较低、连通成功率波动较大",
      "regionDiversity": "海外极多国家覆盖，但大多缺乏精细针对中文与国内流媒体/App分流规则",
      "monthlyCost": "$3 - $12 / 月（往往需多年预付）",
      "ipPrivacyAndRisk": "大商业品牌合规声明，但同样属于极高频万人共享公共出口池"
    }
  ]
}`,
        },
      },
      {
        heading: '绝佳的混合互补实践：“专线机场作主力底盘 + 不限时包作备线 + 按需自建尾跳”',
        paragraphs: [
          '成熟的工程师根本不会在三者间做情绪化的二选一互相踩踏，而是极其优雅地结合长处搭建多层次混合配置。',
        ],
        bullets: [
          '日常全主力（95% 流量）：交由 核心 #1 环球梯 或 #11 闪跃 这样成熟稳定的 IEPL/IPLC 专线机场担当，省时省心畅享多地域极速稳定响应。',
          '高可靠性冗余底牌（防单站维护）：花一两百元常备一张 #9 隐形人 / #10 飞V 不限时流量包作为安全垫底。',
          '特殊极洁净场景补充（按需）：若有极高敏感账号必须死守“绝无陌生人碰过的唯一私人静态 IP”，利用 `dialer-proxy` / `detour` 让自己的专线机场带着你花小钱租来的普通纯独享小 VPS 安全低延出网，以极低总价换来跨国顶级专线的质量加绝对个人独占静态 IP 的完美体验！',
        ],
      },
    ],
    references: [
      { title: 'RFC 4271 & MEF Private Circuit Architecture vs Public Internet Transit', url: 'https://www.mef.net/resources/technical-specifications/' },
      { title: '机场图核心 20 家专线机场算价与全景图谱目录', url: 'https://jichangtu2027.top/rankings/' },
    ],
    internalLinks: [
      { label: '手把手教学“机场主力 + 自建干净 VPS 落地”混合串联写法', href: '/articles/mihomo-dialer-proxy-airport-to-vps/' },
      { label: '全面剖析为什么商业专线 IEPL/IPLC 值回几十元月付成本', href: '/articles/iplc-vs-iepl-price-premium-breakdown/' },
      { label: '双机场“主力月付+不限时备线”最稳容灾组合成本实测', href: '/articles/dual-airport-heterogeneous-failover-budget/' },
    ],
    faqs: [
      { q: '自己买台美国或日本的云服务器从零搭个节点，真有那么容易一晚高峰就被阻断 IP 吗？', a: '取决于你选用的网络传输层协议、服务器 IP 历史干净度以及本地运营商时段严厉度！即便采用了目前极强抗探测的 `VLESS + Reality` 或者 `Hysteria 2` 只要不过度无节制乱跑大流量异常端口扫描通常也能正常存续很久；但不可否认的是，普通几十块钱的公网直连机器从物理路线上避不开国内电信 `163` 出海口的晚高峰天然拥塞大堵车（如果为了不堵去买单月就二三十美元以上的双向 CN2 GIA，那么算下来价钱远超直接购买一家成熟稳固的商业专线机场且只能访问那一个孤零零国家地区！）。' },
      { q: '为什么有些海外商业大牌 VPN 软件还带有自带“Kill Switch 一键防断流锁”，那我的 Clash Verge Rev / Mihomo 有同款功能吗？', a: '是的！在核心原理上，`Kill Switch` 无非是在网络断开时借助系统防火墙阻断所有未经隧道发出的连接以免暴露本机真实地址。在开源体系下，桌面客户端开启 `TUN 模式 + strict-route: true` 加上适当防火墙配置就能达成类似严格防泄漏控制——不过对日常普通在国内办公上网用户而言，严格配置了 `Fake-IP` + 合理 `DNS` 与完整 `TUN` 且正常分流直连国内软件，就已经安全好用得多，盲目开强防漏死锁一旦机场短暂维护反而弄死全屋百度微信等正常国内软件。' },
    ],
  },
  {
    id: 'ART-249',
    slug: 'wiki-fake-speedtest-image-forensics',
    title: '【图解百科】怎么识破网上的“伪测速截图”？结合单线程 TTFB、晚高峰曲线与 MTR 理性观察',
    summary: '全网测评界最大的水分灾区就是各种满屏绿油油“800Mbps、1000Mbps 满速跑满 8K 油管！”的漂亮测速长图！机场图严禁编造任何虚假测速图，并用这一篇实战百科带你炼成火眼金睛——拆穿 **空载凌晨本地跑分、多线程刷量遮丑、伪本地环回测速以及不标倍率与时间段** 的四大常见营销水图！',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-30',
    primaryKeyword: '怎么辨别假机场测速图',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '一眼看穿“跑分神图”背后的四大造假与障眼法',
        paragraphs: [
          '当你在某贴吧、论坛或匿名群看到一张五颜六色写着“神级机场！香港跑出 `980Mbps`、延迟 `12ms`”的完美长截图时，在热血冲动掏钱下单前，先拿下面四把技术放大镜照一照它究竟在测什么：',
          '**障眼法一：深夜凌晨 3 点全网空载偷测**——此时全国 99% 人早已关灯睡觉，即使是一台极其廉价且疯狂超售了五千人的公共中转机一样没人抢带宽，凌晨四点当然能跑满你家千兆！**真正定性一条线路生死的唯一有效测试窗口只有“中国时间晚 20:30 – 23:00 高并发拥堵高峰期”！** **障眼法二：只放 16 线程极速峰值、只字不提单线程下载与真实网页首包 `TTFB`**——前面 BDP 科普已经讲过，哪怕是一条丢包抖动且延迟高达 200ms 的烂线，用测速软件强开 16–32 并发连接拼凑总和照样能把数字堆得很好看，但你实际开网页点链接依然要慢吞吞转圈 2 秒！**障眼法三：拿大厂服务器在本地同城回环甚至根本没走代理测出来的直连千兆图移花接木**；**障眼法四：只晒最高跑分，完全隐藏节点后面标着的 `3× / 5×` 扣流倍率以及几天后就被下线的仅此一台“展示样板高配节点”！**',
        ],
        bullets: [
          '机场图为什么坚决不制作伪造测速截图：真实网络速度永远高度受限于用户个人所在省市、运营商（电信/联通/移动）、晚高峰时段与当地光猫路由器硬件能力，任何“写死一张静态漂亮绿条图就宣称全网都能跑 800Mbps”均属不负责任误导！',
          '判断核心实力的真指标清单：**1. 晚 21:00 高峰时间段的 `HTTPS TTFB`（真实端到端首次建连打开网页时间）与抖动稳定性；2. 连续 10 分钟大单文件持续吞吐曲线有没有剧烈归零断崖；3. 公开清晰的套餐计费口径（如 #11 闪跃明示 1× 倍率不限速，以及各家可查单 GB 下限价格）！**',
        ],
      },
      {
        heading: '自己动手做一份绝对诚实客观的 3 项指标观测记录方法（Bash）',
        paragraphs: [
          '买下第 1 个月的试用入门月付（如 ¥9.9–¥24）之后，利用下面三行不掺半分水分的客观命令行观测，三天你就能比任何测评博主更清楚这条线到底适合自己还是不适合。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '晚高峰 21:00 自行实测任何机场当前线路“端到端真实响应与单流持续吞吐”的无水分命令（Bash）',
          code: `# 1. 连续 5 次在晚 21:00 测试完整经过当前节点的真实 HTTPS 网页建立+首字节延时 (TTFB) 与波动方差
for i in 1 2 3 4 5; do
  curl -x http://127.0.0.1:7897 -s -o /dev/null \\
    -w "第\${i}次 -> 状态:%{http_code} | 握手:%{time_appconnect}s | 首字节TTFB:%{time_starttransfer}s\n" \\
    https://www.google.com/generate_204
done

# 2. 借助 Cloudflare 官方小体量单线程测速端点测算真实单流稳定速率 (注意只跑 10MB 省流量!)
curl -x http://127.0.0.1:7897 -o /dev/null -s \\
  -w "10MB单流持续实测平均吞吐速度: %{speed_download} bytes/sec (除以 125000 即为 Mbps)\n" \\
  "https://speed.cloudflare.com/__down?bytes=10000000"`,
        },
      },
      {
        heading: '看到某张“神图”时防忽悠的四句反问 Checklist',
        paragraphs: [
          '养成职业质疑与求证习惯，只需在心里反问下面四个问题，九成水文测评当场露馅。',
        ],
        bullets: [
          '图上标清这组数据是在几点测的（是不是凌晨三点）吗？测试者是哪省哪家宽带、用的专线还是家宽直连？',
          '这组测速跑掉的那几十 GB 测试流量用的是 1× 倍率正常节点，还是某个限速/高倍样板节点？',
          '如果宣传“几块钱一年不限流量都能天天跑 800Mbps”，算算每 Mbps 跨境带宽进货市场底价，商家靠什么做慈善补贴不超售？（违背物理商业定价规律的宣传必藏猫腻！）',
          '为什么不靠单次首月低价试错自己亲自在晚上九点跑几下看真实曲线呢？',
        ],
      },
    ],
    references: [
      { title: 'Cloudflare Speed Test Methodology & Latency / Jitter Metrics', url: 'https://speed.cloudflare.com/' },
      { title: 'Google Web Vitals: Time to First Byte (TTFB) Measurement', url: 'https://web.dev/articles/ttfb' },
    ],
    internalLinks: [
      { label: '配合了解为什么用 Fake-IP 测出 0.1ms 和 TCPing 20ms 都是虚假错觉', href: '/articles/node-delay-urltest-vs-handshake-rtt/' },
      { label: '从单月低价试错到长期留存的 30 天标准化工程验收清单', href: '/articles/quarterly-vs-monthly-renewal-sunk-cost/' },
      { label: '机场图方法论：为什么绝不编造虚假测速跑分数据', href: '/methodology/' },
    ],
    faqs: [
      { q: '为什么我在用上面那个 `curl` 命令测试 10MB 单流下载的时候，算出来的 Mbps 只有 80Mbps，而我开浏览器去测 Speedtest 网页却能跑出 350Mbps？', a: '完美呼应我们前面讲解的 **`BDP 带宽延迟积`** 规律！上面那行 `curl` 故意跑的是**极度严苛的单条 TCP 线程顺序拉取 10MB 文件**，代表你从冷启动开始、单开一窗口直接从远端服务器拖一个文件下来的保底实际单线程流速（高达 80Mbps 单流其实已经能丝滑秒载入一切网页和 4K 单流起播了！）；而浏览器 Speedtest 页面在测速时同时打开了多条并发线甚至持续跑了 15 秒才爬升完 TCP 慢启动窗口。看懂单流实测 + 晚高峰稳定性，比看夸张大数字有用一百倍！' },
      { q: '如果一家机场在测评网或者自己公告上敢明确写出来“某套餐限速、某套餐不限速、某套餐全节点 1× 倍率”，是不是反而更可信？', a: '是的！在任何商业技术领域，敢于像本核心库第 11 名 **闪跃**（直接公开标明 4 档套餐、1× 倍率及对应配额边界）或像核心名录清晰标注 `monthly_reset` 与 `annual_total` / `lifetime_quota` 差异的体系，把边界白纸黑字亮在桌面上，远比那些动辄喊出“1000G 不限速永久无敌”却暗藏高倍率、缩水口径的模糊广告值得尊重得多！' },
    ],
  },
  {
    id: 'ART-250',
    slug: '2027-crossborder-network-stability-blueprint',
    title: '2027 跨境网络工程长效蓝图：从单GB精算、异构备线到开源客户端供应链安全习惯',
    summary: '全站 250 篇深度原创图谱收官总结篇！将前序七大知识集群——**核查锁定的 20 家核心品牌资费精算、客户端三层架构控制、HomeLab 软路由与旁路零污染 DNS、现代代理传输核、安全供应链防毒与自动化运维**——浓缩成一份可按图索骥、受用整个 2027 周期的长效稳健个人网络工程架构蓝图！',
    updatedAt: '2026-12-10',
    readingMinutes: 8,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-01',
    primaryKeyword: '2027 稳定科学上网 长期方案',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'feiv', 'yinxingren', 'jilian', 'guangsuyun'],
    sections: [
      {
        heading: '走出“不停换工具、到处找神药”内耗：一套可复制的长稳五层架构',
        paragraphs: [
          '回顾很多网络爱好者的折腾轨迹，最初往往被困在无限循环的焦虑中：听说某家有神仙低价码就盲冲年付踩坑、搜下载包随便进网页第一条中招修改器、改个规则抄满几百行废代码却发现连国内网和微信通知都卡顿迟滞、遇到故障只会一遍遍卸载重装客户端或重启光猫。',
          '走完这 250 篇系统工程图谱后，你会清晰地意识到：**真正长效稳健的个人跨境网络体验，从不是赌哪一家永远神勇无敌，而是用科学架构消除单点依赖与隐蔽摩擦！** 这套经历工程校验的五层蓝图仅依赖核心透明机制：**第一层【预算与主备精算】**（固定主力高质专线月付/合规高性价年付 + 异构不限时备线容灾，告别高沉没风险与虚假参数）；**第二层【开源纯净客户端供应链】**（仅信任 GitHub Releases 官方原版并验证 SHA-256，结合精简 `.mrs`/`.srs` 二进制规则消除高耗内存）；**第三层【系统代理、TUN 与多端口精确分治】**（普通上网靠精炼 Rules，AI 工具/多账号隔离用 `listeners` 固定唯一地区端口锁死绝不漂移，并彻底防 OAuth `localhost` 与系统 DoH 冲突）；**第四层【双级洁净 DNS 护航】**（国内走安全带 ECS 解析加速，海外用 Fake-IP / 屏蔽无效 AAAA 防泄漏防绕圈）；**第五层【账户卫生与按层排查】**（独立别名与高随机密码、绝不在公司受管终端混装、逢障严格照“六层排查树”自近及远定界恢复）！',
        ],
        bullets: [
          '预算与核心选型回归基准：从门槛最低的 #7 极连云 ¥9.9/60GB 轻量切入，到稳居首选基准线的 #1 环球梯 ¥19/120GB (及 ¥96/60GB 月重置年付)，再到公开 4 档全 1× 倍率透明 IPLC 的 #11 闪跃 (Flicker ¥24 / 年付高配 ¥180 / Leap ¥44)，配合 #9 隐形人 / #10 飞V 不限时包做热备防线——一切定价单 GB 与周期口径在算价器一览透明！',
          '优惠码使用诚实纪律：如 #8 光速云补充录入的 `AMM`（新人注册 8 折）及 12 枚历史资料快照码（如 `HQ66`、`dly88`），始终坚持以官网结算页面真实实付金额回显为唯一准绳，不被夸大承诺迷惑；而对明确无码的 7 家品牌则直接比对公开标准直购定价。',
        ],
      },
      {
        heading: '可直接落地的 2027 长效个人/家庭跨境网络工程总清单（Blueprint JSON）',
        paragraphs: [
          '将这份精炼结构化工程蓝图作为你的桌面网络管理常备 Checklist，每半年检查核对一次，从此告别无意义折腾，把全部宝贵时间投入真正的创造、科研与生活本身！',
        ],
        codeBlock: {
          lang: 'json',
          title: '2027 跨境网络工程五层长效稳定蓝图执行 Checklist（JSON）',
          code: `{
  "blueprint2027": {
    "1_SupplyAndBudget": {
      "primary": "Core 20 专线月付试用 20-30 天验证本地晚高峰契合度后再决定长期周期",
      "failover": "叠加不同线路/协议的不限时流量包 (lifetime_quota)，fallback 配 lazy: true 零偷流"
    },
    "2_SupplyChainAndPrivacy": {
      "clients": "仅使用 GitHub Release 核对过 SHA-256 的 Mihomo (Verge/FlClash/Nikki) 或 sing-box (Karing/HomeProxy)",
      "hygiene": "独立别名邮箱 + 独立强随机密码；external-controller 锁 127.0.0.1 配强 secret；绝不向公网转换站喂明文订阅"
    },
    "3_DNSAndTrafficSplit": {
      "rulesFormat": "优先二进制 .mrs / .srs 规则集 + memconservative",
      "dnsHygiene": "关掉系统与浏览器多余 DoH 冲突；国内安全直连，海外 Fake-IP 并屏蔽无 IPv6 节点的海外 AAAA；防苹果/iCloud 偷流"
    },
    "4_AIAndDevIsolation": {
      "policy": "Claude/ChatGPT/Gemini 严禁放进自动测速漂移池，使用 select 锁死单一支持区；开发工具配齐 NO_PROXY=127.0.0.1,localhost"
    },
    "5_TroubleshootingDiscipline": {
      "method": "遇到异常不重装瞎猜：按 L1时钟网卡 -> L2认证端口 -> L3 DNS -> L4订阅头/UA -> L5内核兼容 -> L6切换备线 3 分钟稳妥定界"
    }
  }
}`,
        },
      },
      {
        heading: '全站四大地铁工程主线图谱索引导览',
        paragraphs: [
          '随着全部 250 篇原创指南与 36 张原创示意图体系正式落地，随时可以根据你当下卡住的具体问题回到对应的主题干线快速精确检阅。',
        ],
        bullets: [
          '「价格与算账（M1 翠绿线）」：回到 `/atlas/`、`/calculator/`、`/coupons/` 与 `/compare/` 核对任何品牌精确口径，绝不买错周期。',
          '「桌面与软路由工程（M2 蓝青线）」：在 `/clients/` 获取全平台系统级深度调试、HomeLab NAS 与 OpenWrt 旁路方案。',
          '「AI 工具链与隐私安全（M3 深紫线）」：在 `/ai/` 与 `/security/` 构建零泄密开发栈与稳固账号隔离防线。',
          '「排障实验室与图解百科（M4 暖橙线）」：在 `/troubleshoot/`、`/diagrams/` 与 `/faq/` 一站查清所有协议底层机制与报错代码！',
        ],
      },
    ],
    references: [
      { title: '机场图全站数据保护方法论与客观透明声明', url: 'https://jichangtu2027.top/methodology/' },
      { title: '机场图 20 家核心品牌总排行榜与算价工作台', url: 'https://jichangtu2027.top/rankings/' },
    ],
    internalLinks: [
      { label: '返回首页交互式「四线地铁拓扑图谱」与坐标选型盘', href: '/' },
      { label: '立即用单 GB 与倍率算价器核算最适合你的主力组合', href: '/calculator/' },
      { label: '查阅全站 36 张原创 SVG 网络原理示意图', href: '/diagrams/' },
    ],
    faqs: [
      { q: '这套 2027 工程蓝图里最关键、普通人明天就能直接上手落地的第一步是什么？', a: '第一步极度简单却能解决 80% 困扰：第一，先从核心名录挑一家符合你月度预算的专线机场（如首选基准 #1 环球梯 ¥19/120GB 或 1× 透明 #11 闪跃 Flicker ¥24/150GB）开一个月实测晚高峰，切记别还没试水就直接冲年付；第二，去官网原仓核实安装新版开源客户端，关闭浏览器里面容易抢 DNS 的安全 DoH 开关、把 AI 相关域名固定进一个不自动切线的 `select` 非香港节点组——仅做这两步，你当下的稳定性、安全度与体感速度就已经胜过绝大多数人！' },
      { q: '如果今后出现其中某个技术客户端升级破坏了老配置，或者机场新增了套餐变价，我在哪里查看最新变动边界？', a: '本站不仅会在 `/changelog/` 和核心方法论专栏持续严谨维护版本规范说明，也鼓励每位用户学会直接用终端 `Subscription-Userinfo` 响应头核实真实账户余量、在结账界面目视核对优惠券实时实付金额、并用官方开源仓库校验哈希与版本迁移日志。独立判断和可验证的方法论，才是永久不失效的工具！' },
    ],
  },
];
