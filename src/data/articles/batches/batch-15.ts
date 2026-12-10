import type { PillarArticle } from '../pillars-part1';

export const BATCH_15_ARTICLES: PillarArticle[] = [
  {
    id: 'ART-219',
    slug: 'git-credential-manager-oauth-proxy',
    title: 'Git Push 弹窗浏览器登录 GitHub 卡死？`git-credential-manager` 代理环境变量检查',
    summary: '很多开发者在配置完 Git 推送代理之后敲下 `git push`，结果弹出认证窗口或者跳转到浏览器授权 OAuth 之后一直转圈报 `failed to sign in` 超时卡死！拆解独立底层进程 **Git Credential Manager (GCM)** 为何与常规 Git 代理配置失联及精准环境变量对齐方式。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'Git Credential Manager 代理',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: 'Git 命令行通了，为什么拉起的弹窗身份验证器 GCM 依然裸连超时',
        paragraphs: [
          '当你在终端只设置了一条针对单个网站域名生效的 `git config --global http.https://github.com.proxy http://127.0.0.1:7897` 后，正常的 `git pull`、`git push` 拉流确实走代理了；但是当它第一次需要获取授权凭证、呼出微软/GitHub 官方内置的跨平台认证器 **Git Credential Manager (GCM)** 弹框或开启浏览器 OAuth 登录流程时，很多人眼睁睁看着认证界面报错 timeout 或无法访问 `github.com/login/oauth`！',
          '这源于 **GCM (`git-credential-manager.exe`) 是一个用 .NET / C# 独立编写运行的子进程**！相比直接调用内置 `libcurl` 的 `git` 主命令，GCM 一方面有自己独立的网络代理检查逻辑（它会读取通用系统代理、`GCM_HTTP_PROXY` 甚至 Windows WinHTTP/WinINet 以及你设置里的 `http.proxy` 键，**却经常在只针对特定路径写 `http.<url>.proxy` 时遗漏匹配、或者在用完浏览器回跳本地 `http://127.0.0.1:<port>/` 回调收尾换取 Token 那一秒，因没有豁免 `NO_PROXY=127.0.0.1,localhost` 撞死在外部代理里面！**）。',
        ],
        bullets: [
          '关键对齐点 1：为 Git 凭证器显式确认开启标准本地系统代理，或在无系统全局开代理时显式在终端赋好 **`HTTPS_PROXY`** 与 **`NO_PROXY="localhost,127.0.0.1"`**！',
          '关键对齐点 2（避开浏览器 OAuth 回调坑）：如果当前网络复杂或者无图形化浏览器，直接利用 `credential.helper` 配合精细权限 **`Fine-grained Personal Access Token (PAT)`** 或配置安全的 SSH 密钥走 `ssh.github.com:443` 认证，可以永久跳过弹窗卡死烦恼！',
        ],
      },
      {
        heading: '校验 GCM 当前实际读取的代理状态与安全配置环境变量示范',
        paragraphs: [
          '使用下面几条标准命令瞬间查明 Git 与 GCM 分别看到了什么配置，并用规范环境变量与回调白名单打通完整 OAuth 登录流程。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '排查 Git 与 Git Credential Manager 真实生效代理及强制授权完成步骤（Bash）',
          code: `# 1. 排查所有层级生效的 Git 代理与凭证帮手配置（注意是否有过期老旧端口残留）
git config --show-origin --get-regexp "http\..*proxy|credential\.helper"

# 2. 启用 GCM 详细网络排错追踪日志再推一次代码，精确看哪一步超时：
GIT_TRACE=1 GCM_TRACE=1 HTTPS_PROXY="http://127.0.0.1:7897" NO_PROXY="localhost,127.0.0.1" git push

# 3. 如果系统弹窗 OAuth 依然卡在本地回调阶段，检查代理客户端及系统“绕过本地地址”设置，
#    或改换在 ~/.ssh/config 配好 ProxyCommand 使用稳定 SSH 密钥认证推送（零 OAuth 弹窗干扰！）`,
        },
      },
      {
        heading: '切换公司内网 GitLab 与个人 GitHub 共存时的防串库凭证隔离提醒',
        paragraphs: [
          '若同一台办公电脑需要同时访问内网自建 Gitea/GitLab（直连不经代理）以及外部 GitHub（走代理），别忘做好以下配置边界。',
        ],
        bullets: [
          '绝对不要在全局粗暴设置无 URL 限定的 `git config --global http.proxy http://127.0.0.1:7897`！全局写死 `http.proxy` 会强迫推送公司内网私有代码仓时绕去境外代理导致 502 失败；坚持严格采用 **`git config --global http.https://github.com.proxy http://127.0.0.1:7897`** 按主机名精准锁定代理作用域！',
          '注意 GCM 本地存储安全：认证成功后的令牌由系统安全凭据管理器（Windows Credential Manager / macOS Keychain）加密托管，切勿用不安全明文 `credential.helper store` 存在公共机明文文件中。',
        ],
      },
    ],
    references: [
      { title: 'Git Credential Manager Official Network & Proxy Configuration Docs', url: 'https://github.com/git-ecosystem/git-credential-manager/blob/main/docs/netconfig.md' },
      { title: 'Git Reference: git-config http.proxy & credential Settings', url: 'https://git-scm.com/docs/git-config' },
    ],
    internalLinks: [
      { label: '同理解决 AI CLI 登录时 http://localhost/callback 卡死问题', href: '/articles/ai-oauth-localhost-callback-bypass/' },
      { label: 'git clone 报 LibreSSL SSL_connect 或 443 超时三步定位', href: '/articles/github-libressl-ssl-connect-443/' },
      { label: '利用 ~/.ssh/config ProxyCommand 直接走 443 推送 GitHub', href: '/articles/linux-ssh-proxycommand-nc-socat/' },
    ],
    faqs: [
      { q: '为什么我在 Windows 终端运行 `git push` 时，浏览器其实已经显示 “Authentication Succeeded! You may close this tab”，可回到终端看依然死卡报错超时？', a: '完美抓住了最后那一毫秒的本地回环拦截现象！当浏览器跳转去 `http://127.0.0.1:<随机口>` 通知终端里的 GCM “已验证成功”时，如果你电脑开着某个不规范把 `127.0.0.1` 也顺手劫持走代理的浏览器代理扩展、或者系统环境变量里忘了填 `NO_PROXY=127.0.0.1,localhost`，GCM 等着收信却被浏览器发到香港去了导致握手超时失败！确保浏览器绕过列表精确豁免 `127.0.0.1` 与 `localhost` 即可瞬间修复。' },
      { q: '为什么我在 `git config` 里配好 `http.https://github.com.proxy`，拉 HTTPS 仓库秒过，推送以前克隆的老仓库却报错无响应？', a: '敲一遍 `git remote -v` 看一眼老仓库的地址是不是写成 **`git@github.com:username/repo.git`** 了！只要是 `git@` 开头的地址走的全是 **SSH 协议（22 端口）**，完全不看你在 `git config` 设置的 `http.proxy`！要么换成 `https://github.com/...` 远端 URL，要么花 30 秒按我们前面的文章给 `~/.ssh/config` 配好 `ssh.github.com:443` + `ProxyCommand` 彻底打通！' },
    ],
  },
  {
    id: 'ART-220',
    slug: 'curl-socks5-vs-socks5h-dns-leak',
    title: '同样用 `curl` 测代理，为什么 `--socks5` 会本地解析漏 DNS 而 `--socks5-hostname` 不会',
    summary: '很多技术人员与运维工程师习惯敲一条 `curl --socks5 127.0.0.1:7897 https://www.google.com` 验证代理通不通，结果发现居然偶尔卡死报解析失败甚至查测漏站点显示漏出了自己本地电信 DNS！从 **SOCKS5 协议地址类型字段 (`ATYP`)** 根本拆解 **`--socks5` / `socks5://` vs `--socks5-hostname` / `socks5h://`** 的致命差别。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C6',
    hubPath: '/security/',
    diagramId: 'DIAG-25',
    primaryKeyword: 'curl socks5 socks5h 区别',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '相差一个字母 `h`，DNS 解析究竟是在自己电脑查还是发往机场落地节点查？',
        paragraphs: [
          '在 RFC 1928 定义的 SOCKS5 协议握手里，客户端告诉代理服务器“我要连哪里”的数据帧头部有个 1 字节的 **`ATYP` (Address Type)** 标记位：`0x01` 代表“后面跟着 4 字节 IPv4 数字地址”，`0x03` 则代表“后面跟着一串还没翻译的纯文本域名字符串（Domain Name）”！',
          '这正是那一个字母 **`h` (`hostname`)** 带来的生死分界：**1. 如果你用的是 `--socks5 127.0.0.1:7897`（或在环境变量/参数里写了不带 h 的 `socks5://127.0.0.1:7897`）**：`curl` 会自己偷偷在本地先调用你本机操作系统默认 DNS（例如未开启 TUN 时直接往你家宽带或路由器的明文 UDP 53）去把 `www.google.com` 解析成 IPv4 数字，**如果国内本地 DNS 给污染返还了一颗假的 404/黑洞 IP，然后 `curl` 就老老实实通过 `ATYP=0x01` 让强大的专线机场去连那个根本不存在的本地假 IP！** 不光彻底漏出了你的浏览查询意图（DNS Leak），连网页都一起打不开！**2. 反之，只要你写成 `--socks5-hostname 127.0.0.1:7897`（或者 `ALL_PROXY=socks5h://127.0.0.1:7897`）**：`curl` 根本不在本地做半次域名解析，而是直接原封不动把 `"www.google.com"` 字符串装在 `ATYP=0x03` 包内通过代理发送，完全由远端或代理核在安全环境查出干净真实 IP 连往目标服务器！',
        ],
        bullets: [
          '绝佳对照记忆法：`socks5://` = 本地查 DNS（危险易污染！）；**`socks5h://`** (及等价 `--socks5-hostname` / `http://` 代理) = **由远端代理负责全部 DNS 解析（100% 零本地 DNS 泄露防污染！）**！',
          '为什么直接写 `http://127.0.0.1:7897` 更稳：标准 HTTP CONNECT 代理协议在设计上本就发给代理 `CONNECT example.com:443`，天生具备“不依赖本地查 IP、交由代理核处理域”的远程解析优势，还省去部分语言不支持 `socksio`/`PySocks` 库的烦恼。',
        ],
      },
      {
        heading: '终端实测验证：`--socks5` 与 `--socks5-hostname` 在本地抓包表现差异',
        paragraphs: [
          '通过运行下面两条带有 `-v` 详细日志的对比命令，在控制台第一行连接日志里就能肉眼亲眼看到解析发生的完全不同位置！',
        ],
        codeBlock: {
          lang: 'bash',
          title: '直观对比 curl --socks5 与 --socks5-hostname (-x socks5h://) 日志与防泄密写法（Bash）',
          code: `# 错误/易触发本地 DNS 污染泄露写法（curl -v 首行会立刻自己发起本机 UDP 53 查找目标 IP！）:
# curl -v --socks5 127.0.0.1:7897 https://www.google.com

# 正确/安全无污染远端解析写法（等价于 -x socks5h://127.0.0.1:7897，日志明确显示不经过本地解析直接交由代理）:
curl -v --socks5-hostname 127.0.0.1:7897 -I https://cp.cloudflare.com/generate_204

# 全局 Shell 环境变量推荐使用标准混合 HTTP 口或显式带 h 的 socks5h:// 写法：
# export ALL_PROXY="socks5h://127.0.0.1:7897"
# export HTTPS_PROXY="http://127.0.0.1:7897"`,
        },
      },
      {
        heading: '其他常见工具软件中隐藏的同款 `socks5` vs `socks5h` 选项排查',
        paragraphs: [
          '不只 `curl` 藏着这颗暗坑，几乎全网支持 SOCKS 代理的工具链里都埋着这个同源开关。',
        ],
        bullets: [
          'Firefox 浏览器手工设置：填完 SOCKS v5 主机和端口之后，下方务必亲自打钩 **「使用 SOCKS v5 时代理 DNS 查询（Proxy DNS when using SOCKS v5）」**——勾上它就是 `socks5h://`，不勾就是默认泄露本地 DNS 的 `socks5://`！',
          '各类命令行工具（`ssh ProxyCommand nc` / `git` / `aria2`）：Git 支持设置 `socks5h://`，OpenBSD `nc -X 5` 默认走远程域名提交 `ATYP=0x03`，均安全无泄露；至于本身不支持 `socks5h` 的早期工具，统统改用混合口标准的 **`http://127.0.0.1:7897`** 省心绝对安全。',
        ],
      },
    ],
    references: [
      { title: 'curl Official Manual: --socks5 vs --socks5-hostname Options', url: 'https://curl.se/docs/manpage.html#--socks5-hostname' },
      { title: 'IETF RFC 1928: SOCKS Protocol Version 5 (ATYP Domain Name 0x03)', url: 'https://www.rfc-editor.org/rfc/rfc1928' },
    ],
    internalLinks: [
      { label: '如何跑一次真正的 DNS Leak Test 看懂到底有没有本地解析漏水', href: '/articles/browser-leak-test-interpret-correctly/' },
      { label: '测试代理真正 TTFB 和 TLS 延时的正确 curl 参数组', href: '/articles/node-delay-urltest-vs-handshake-rtt/' },
      { label: '安全审计与全终端代理隔离总表', href: '/security/' },
    ],
    faqs: [
      { q: '如果我的电脑已经全局打开了代理软件自带的 `TUN 模式` 并开启了 `Fake-IP`，这时我手滑写了 `--socks5` 不带 `h` 还会泄露本地 DNS 吗？', a: '只要你电脑开着带 `dns-hijack: any:53` 与 `Fake-IP` 的 TUN 虚拟网卡，那么即使 `curl --socks5` 试图偷在本地发起 UDP 53 查询，这包查询依然会被本地 TUN 网卡当场截胡返回个假 IP `198.18.0.x` 接着再递进 SOCKS5 代理中由核心还原真域名转发出去——看似勉强保住了不真漏到外部运营商。**但只要哪天你为了省内存关掉了 TUN、或者在 Linux 无 TUN 容器终端跑脚本，`--socks5` 立即当场原形毕露严重泄密或连向假污染 IP 崩溃！** 因此养成永远写 `--socks5-hostname` / `socks5h://`（或直接 `http://`）是一辈子的好习惯！' },
      { q: '我给 Python `pip` 填了 `HTTPS_PROXY="socks5h://127.0.0.1:7897"` 怎么提示我不支持 `socks5h` 或者缺 `PySocks`？', a: '正如前文 Python 篇讲过的，不同语言网络库对 `socks5h://` 解析器实现参差不齐——**当你连接的是本机混合端口（Clash/Mihomo/sing-box 的 `mixed-port: 7897`）时，用最普适标准的 `http://127.0.0.1:7897` 写进 `HTTP_PROXY`/`HTTPS_PROXY`**，不仅天然同样享受由代理远端安全解析域名防本地 DNS 污染的全部特性，而且世上 100% 编程语言全部无需装任何额外库即可一次跑通！' },
    ],
  },
  {
    id: 'ART-222',
    slug: 'tcp-rst-vs-timeout-block-pattern',
    title: '抓包区分 TCP `RST` 秒断与 `SYN Retransmission` 超时：瞬间定位本地阻断 vs 节点宕机',
    summary: '遇到连不上某个节点或者打不开目标网站时，盲目重启软件根本无济于事！学会用轻量抓包（Wireshark / `tcpdump` / `curl -v`）看懂 **瞬时返回 `TCP RST`（Connection Reset）** 与 **死寂重传的 `SYN Retransmission`（Connection Timed Out）** 这两种彻底不同的网络死亡信号，30 秒内一眼认出究竟是服务器关机、端口被拦截还是中间件阻断！',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-29',
    primaryKeyword: 'TCP RST 超时 代理排查',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '网络不说话，但包序列不会撒谎：秒断 (`RST`) vs 死寂重传 (`Timeout`)',
        paragraphs: [
          '当你在终端跑测试连一个入口端口、或通过专线访问某个海外地址时，网络层面只有两个大结局：“立刻拒绝并弹出一句连接被重置（`Connection refused / reset by peer`）”，或者“干等十几秒彻底无回音直到报错超时（`Connection timed out`）”。这两种死法在底层 TCP 握手包里完全对应截然相反的故障成因！',
          '**第一类死法：瞬时发回 `TCP RST`（Reset 复位标志包）**：说明沿途的某台真身设备（**要么是目标服务器自身进程挂掉端口没开直接礼貌拒绝、要么是本地/中间防火墙深包检测识别出特征后直接伪造源 IP 双向同时发出一发带 `RST` 标记位的狙击断流包！**）真实收到了你的问候，并用极快速度（比如甚至早于目标机物理往返 RTT，仅需 `5ms–30ms` 就突然拍过来一根 `RST` 棒槌！）明确一刀掐断了这条连线！**第二类死法：连续数次重复发 `SYN` 却彻底石沉大海（`SYN Retransmission` -> `Timeout`）**：你电脑按 `1s -> 2s -> 4s -> 8s` 的指数退避反复敲门，路上**没有任何一台主机肯哪怕回你一个 `RST` 拒绝包**！这九成表示要么目标节点物理机彻底停机/断网了，要么它的 IP 地址在路由黑洞/安全组丢弃名单里直接静默丢包（Drop），抑或是本地系统代理指向了一个已经关掉的本机端口却触发防火墙静默策略！',
        ],
        bullets: [
          '毫秒级真假抓包分辨法：**如果真正服务器在日本（往返正常物理 RTT 起码 50ms），你本地发出包后短短 8ms 内就收到了带着“日本节点源 IP”发回的 `TCP RST`**——根本没等信号飞到日本就飞回来了，百分之百属于半途局部特征干扰或本地强行阻断！',
          '常见本地端口关闭特征：`curl 127.0.0.1:7897` 瞬间报 `Connection refused` 且发回本地 `RST`，往往只是因为你桌面代理软件压根没运行起来或换了端口！',
        ],
      },
      {
        heading: '使用 `tcpdump` 与 `curl -v` 快速抓取现场握手特征鉴别故障源',
        paragraphs: [
          '不需要成为 Wireshark 协议大师，在 Linux / macOS 终端跑下面极简三行指令即可清楚看到有没有收到 `[R]` (RST) 标志位或是满屏幕反复重发的 `[S]` (SYN)。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 tcpdump 监控具体节点入口 IP 443 握手是遭 RST 秒断还是全丢包超时的诊断指令（Bash）',
          code: `# 1. 监控通向某节点公网 IP (假设 203.0.113.10) 443 端口的所有 TCP 控制标志位
#    [S] = SYN 敲门请求 | [S.] = SYN-ACK 正常回应 | [R] / [R.] = RST 强行重置掐断！
sudo tcpdump -nn -i any "host 203.0.113.10 and port 443"

# 2. 另开一个终端窗口发起简单试探：
curl -v --connect-timeout 5 https://203.0.113.10:443

# 诊断速读指南：
# -> 看到大量连续重复发出 Flags [S] 间隔 1s, 2s, 4s 无任何回音：服务器宕机 / IP 被彻底路由丢弃 / 安全组忘放行端口！
# -> 刚发出 Flags [S] 或刚完成握手发完 ClientHello 紧接突现 Flags [R.]：中间盒特征拦截阻断 / 节点软件未正常启动！`,
        },
      },
      {
        heading: '针对排查出来的两类真实故障各该怎么采取正确挽救动作',
        paragraphs: [
          '查明白属于 `RST` 还是 `Timeout` 之后，马上就能对症下药而不至于瞎折腾改 DNS 或重装系统。',
        ],
        bullets: [
          '确诊属于全网 `SYN Timeout`（全部节点都在重传超时）：先排除是不是自己本地宽带断网/酒店未过认证/系统防火墙禁止了代理客户端出站；若国内网络正常仅连机场入口节点全部超时，立即前往官网确认是不是该域名入口发生了临时维护迁移（立刻点击「更新订阅」拉最新可用入口清单！），或者暂时切往自己备好的异构备用品牌不限时节点度过维护期。',
          '确诊属于在本地发完明文 `ClientHello` 后瞬间 `RST`（多发于直接裸连公网直连未走专线或写错 `SNI` 触发安全设备阻断）：切忌拿着传统无混淆裸连硬撞，改为使用专线型节点或开启合规稳定 `VLESS + Reality` / 现代专线机场。',
        ],
      },
    ],
    references: [
      { title: 'RFC 9293: Transmission Control Protocol (TCP RST & SYN Retransmission)', url: 'https://www.rfc-editor.org/rfc/rfc9293' },
      { title: 'Wireshark Documentation: TCP Analysis Flags (RST vs Retransmission)', url: 'https://www.wireshark.org/docs/wsug_html_chunked/ChAdvTCPAnalysis.html' },
    ],
    internalLinks: [
      { label: '配合了解在 TLS 握手层出现的 Alert 40/42/48 报警代码图谱', href: '/articles/tls-alert-40-42-48-handshake-tree/' },
      { label: '如果确认是客户端或网络整体无反应：六层逐级定位决策树', href: '/articles/six-layer-troubleshooting-decision-tree/' },
      { label: '常见报错代码与排障实验室大全', href: '/troubleshoot/' },
    ],
    faqs: [
      { q: '为什么我在 Windows 用常规命令看不到这么细的 `[S]` `[R]` 标志位？Windows 下有什么轻量平替办法吗？', a: '在 Windows 上面无需硬上命令行 `tcpdump`！最直观免费的图形神器是 **Wireshark**（或者微软内置资源监视器 + PowerShell `Test-NetConnection -Port 443 <IP>` 结合观测瞬间报错 vs 漫长等待返回 `TcpTestSucceeded : False`）。用 Wireshark 过滤条直接键入 `ip.addr == <目标IP> && tcp.flags.reset == 1`，一眼就能看见红色的 RST 报错数据包在哪一毫秒由谁打过来的！' },
      { q: '有时候明明刚刚才完成正常通讯传了几百 KB 数据，突然收到对方发来一个 `RST` 断开，这也是被防火墙阻断了吗？', a: '不一定全是防火墙狙击！如果一个连接已经交互好一阵子甚至传输完成之后才发来 `RST`，在很多实际 HTTP 代理服务器与网关软件（包括 Go/Nginx 在某些异常连接清理关闭或闲置超时踢除未正常收尾的四次挥手时）也会发出合法正常的 `TCP RST` 收尾结束资源释放——分辨的关键看 **`RST` 是发生在你刚敲门/刚发出第一个加密握手请求那一刹那（高度疑似中间阻断或服务端口压根没监听）**，还是发生在空闲良久之后！' },
    ],
  },
  {
    id: 'ART-223',
    slug: 'http-407-502-503-proxy-status-codes',
    title: '终端/浏览器返回 `HTTP 407`、`502 Bad Gateway`、`503` 在代理链路各代表哪一段出问题',
    summary: '在写代码、终端运行 `curl`/`npm` 或者在浏览器打开网页时突然跳出一行白底黑字 **`HTTP 407`**、**`502 Bad Gateway`** 或 **`503 Service Unavailable`**，千万别一律怪机场挂了！精准拆解代理网关架构里这三枚高频 HTTP 状态码各自指示的具体断裂环节与秒级定位办法。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-29',
    primaryKeyword: '代理 502 407 错误码含义',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '三段式代理对话中，谁给你吐出的错误码就证明哪一环在出故障',
        paragraphs: [
          '当你透过本地代理或系统代理连接远端网页时，其实存在三个依次说话的通信环节：**环节 A（你的软件/浏览器 -> 你本地代理核心客户端 `127.0.0.1:7897`）** -> **环节 B（本地核心 -> 机场节点服务器连向最终目标网站源站）** -> **环节 C（目标网站源站自身后端或 CDN）**。',
          '精准识别 **407、502、503** 的本质是看明白谁有资格吐出这个状态码：**1. `HTTP 407 Proxy Authentication Required`** 是由 **【环节 A：你正在连接的那台代理服务器（或公司前置代理）】自己主动发给你的**，直白意思是“你没输代理用户名和密码，或者账号密码错啦，不让你进我的代理隧道！”；**2. `HTTP 502 Bad Gateway`（在代理场景下极为多见）**：当作为网关角色的代理服务器（或目标前面的 Cloudflare CDN / Nginx）收到了你的请求去转交下一跳，**却无法顺利连通机场远端落地节点或无法从最终源站获得合法有效的 HTTP 响应**时，代理自己只好向你汇报 `502 网关异常`！**3. `HTTP 503 Service Unavailable`**：多代表目标服务器或当前被高并发过载限流的节点已达到并发承载上限、正在临时维护或者触发防爬虫保护暂拒接入！',
        ],
        bullets: [
          '`HTTP 407` 速断：百分百查本地客户端/公司内网代理认证配置！看你是不是在 Mihomo `authentication` 配了密码却忘在客户端填入，或者你在公司内网居然误连着要求工号密码验证的公司旧 HTTP 代理端口！',
          '`HTTP 502` 速断（细分两类）：如果是刚点击网页 0.1 秒秒报 502 且连接日志显示根本出不去本地——排查你的机场当前所选单节点是不是宕机失联、UUID 过期或机场订阅需要刷新；如果页面清晰出现 `Cloudflare Error 502 Bad Gateway` 经典带站名界面——说明**你的代理隧道本身极其通畅且已经顺利抵达了海外目标边缘，是人家网站源站自己服务器崩了**！',
        ],
      },
      {
        heading: '结合 `curl -v` 一秒抓清是“本地代理吐的 502”还是“远端网站源站吐的 502/503”',
        paragraphs: [
          '不靠猜！运行一条带 `-v` 的终端测试，观察报错状态码前面究竟有没有出现代理隧道建连成功的 `HTTP/1.1 200 Connection Established` 字样即可一锤定音。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '用 curl -v 精确区分 HTTP 407/502 是本地代理链路断裂还是目标官网故障（Bash）',
          code: `# 通过本地代理口测试访问，紧盯 "CONNECT" 隧道协商阶段与后续真实网站响应头！
curl -v -x http://127.0.0.1:7897 https://www.google.com/generate_204

# 【情况1】还没建通隧道，CONNECT 请求刚发出就收到 407 Proxy Authentication Required -> 代理本身设置了密码未提供！
# 【情况2】CONNECT 刚发出就收到 502 且后面没有任何 TLS 握手过程 -> 你的本地代理连不上远端机场节点(节点挂了/协议错/过期)！
# 【情况3】明明看到了 TLS 握手和 ServerHello，紧接着网页返回 502 / 503 -> 机场全通！纯属对面目标网站自身服务器崩了！`,
        },
      },
      {
        heading: '遇上常见本地代理自报 `502` 与 `503` 的三分钟快速解除路径',
        paragraphs: [
          '确认属于环节 B（本地核心连不上机场节点自身吐出的代理层 502/503）后，按照以下排查顺序立刻就能恢复上网。',
        ],
        bullets: [
          '第一查节点列表切换备线：手动把策略组当前节点切向订阅列表里的另一个地区或者另一家备选机场节点（核心如 #1 环球梯 / #11 闪跃，或你的不限时备用线），立刻检验是不是单节点例行重启。',
          '第二查订阅更新与账户余额期限：如果所有节点全数秒报 502，立即登录官网确认当月流量没有被耗尽归零（注意倍率计算！）或是否不小心到期、并且点击一次「更新订阅」确保没有使用已下架的老 IP 列表。',
          '第三查本地端口与时间校准：`localhost` 端口没填错（例如把本地服务当成其它程序 `7890` 撞车冲突）、并且系统 UTC 时间准确误差小于 30 秒，绝不留隐蔽时间鉴权拒绝。',
        ],
      },
    ],
    references: [
      { title: 'MDN Web Docs: HTTP Status Codes (407, 502 Bad Gateway, 503)', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/502' },
      { title: 'RFC 9110 Section 15.5.8 & 15.6.3 (Proxy Auth & Bad Gateway)', url: 'https://www.rfc-editor.org/rfc/rfc9110' },
    ],
    internalLinks: [
      { label: '抓包层面对比 TCP RST 秒断 vs 超时重传的区别', href: '/articles/tcp-rst-vs-timeout-block-pattern/' },
      { label: '遇到订阅更新报 403 被 Cloudflare WAF 拦截怎么修', href: '/articles/subscription-403-cloudflare-ua-mismatch/' },
      { label: '全面排障实验室：六层故障排查决策树完整指引', href: '/articles/six-layer-troubleshooting-decision-tree/' },
    ],
    faqs: [
      { q: '为什么我在公司明明关掉了个人代理，在命令行跑 `npm` 或 `curl` 的时候还是弹出 `HTTP 407 Proxy Authentication Required`？', a: '因为你所在的企业办公内网本身在电脑全局环境里下发注入了一个强制上网认证的 **公司级企业代理**（例如 `HTTP_PROXY=http://corp-proxy.internal:8080`），而终端的 CLI 工具不像桌面浏览器那样会自动走微软 NTLM/Kerberos 单点登录弹窗，直接赤手空拳连去公司代理就被它回了 `407`！需要在公司规范允许且合规的前提下配置终端对应认证变量、或通过内网安全门户授权。' },
      { q: '浏览某些平时很稳的网页突然偶尔看到 `502 Bad Gateway`，但是刷新一下页面两秒后又自己好了，是我的机场出故障了吗？', a: '如果你打开 Zashboard 监控看那条错误是网站源站返回的（如 Cloudflare 页面写着 `Host Error 502`），那纯属对方网站服务器刚才重启了一下或瞬时拥塞；如果是你选的机场那唯一节点恰好在那一秒正在做短时重启热切换，刷新后切了或核心连接重建也就好了——这恰恰也是推荐在常用分组做好备线切换且保持订阅定时刷新的原因。' },
    ],
  },
  {
    id: 'ART-224',
    slug: 'yaml-silent-failure-linter-checklist',
    title: '配置文件没报错却不按规则分流？YAML 重复 Key、缩进飘移与 DNS 死锁静态检查表',
    summary: '改完一整份配置放进 Clash Verge Rev / Mihomo，软件一点没报错、绿色启动状态好端端运行着——偏偏你自己精心手写的新增策略组与规则完全跟没写一样“静默失效”！彻底排查 **YAML 重复键静默覆写、制表符 Tab 混用缩进错位、条件顺序颠倒遮蔽与 `mihomo -t` 校验盲区**。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-15',
    primaryKeyword: 'Clash YAML 规则不生效检查',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '比语法报错更折磨人的“静默失败 (Silent Failure)”：为什么核心启动了却无视你的规则',
        paragraphs: [
          '如果 YAML 少了个冒号或者缩进彻底垮掉，核心一启动就会弹出大红框报错提醒你哪一行出错，反而十分好修！真正最让人抓耳挠腮的故障是：**明明自己新往配置里面加了十几条 `DOMAIN-SUFFIX` 或者新改了一块 `dns:` 设置，客户端绿灯运行毫无异常提示，可上网一看流量全都照老样子跑偏了——自己刚改的内容仿佛被空气吞掉一般完全没发生作用！**',
          '工程中 90% 的“配置改了但静默失效”元凶均出自四类经典错误：**1. 同一配置文件内存在上下两个重名顶级 Key（如文件第 20 行有 `rules:`、你在第 800 行末尾又顺手粘贴了一整块新的 `rules:`，标准 YAML 反序列化往往不警告直接用后者覆盖抹杀前者、或者有些宽松合并器保留后者而丢前者，让你前面几百条或者你刚写的条目无声消失！）**；**2. 把直连规则错放在泛通配规则（如把 `- DOMAIN-SUFFIX,special.cn,DIRECT` 放在了 `- MATCH,Proxy` 的后面！）**——规则匹配是自上而下 **“首条命中即停 (First Match Wins)”**，排在 `MATCH` 后面的十万条规则永远没有任何机会被执行到！**3. 在图形界面里开启了旧 JS/YAML 覆写脚本 (Override) 把你刚改的原文件悄悄洗回了旧态**！',
        ],
        bullets: [
          '第一警戒：永远用只认两个或四个**纯半角空格 (`Space`)** 缩进，绝不掺杂不可见的 `Tab (\\t)` 字符或中文全角冒号 `：`！',
          '第二警戒：一份 YAML 从头到尾，每个一级关键字（`proxies:`、`proxy-groups:`、`rules:`、`dns:`、`tun:`、`rule-providers:`）**有且只准出现 1 次**！',
        ],
      },
      {
        heading: '十秒扫出 YAML 重复 Key、制表符污染与规则遮蔽的命令行静态审计脚本',
        paragraphs: [
          '光靠 `mihomo -t -f config.yaml` 测试未必能揪出你“在后面不小心把规则放反在 `MATCH` 后”或者在松散模式下的逻辑遮蔽，用下列 Node/Python 或命令行脚本跑一遍静态 Linter 检查才万无一失！',
        ],
        codeBlock: {
          lang: 'bash',
          title: '静态检查 YAML 是否混入 Tab、是否存在重复顶级 Key 以及 MATCH 错置位置（Bash）',
          code: `# 1. 排查整个配置文件是否不小心掺杂了隐蔽的 Tab 制表符与中文全角符号
grep -nP "\t|：|，" config.yaml || echo "✅ 无 Tab 及全角符号污染"

# 2. 检查顶级关键字（以字母开头且顶格贴边带冒号）是否有重复定义覆写风险！
grep -E "^[a-z0-9-]+:" config.yaml | sort | uniq -d

# 3. 查验 MATCH, 兜底规则究竟出现在第几行（必须处于全部 rules 的绝对最末一行！）
grep -n "MATCH," config.yaml

# 4. 配合原版二进制官方合法性检查命令：
mihomo -t -f config.yaml`,
        },
      },
      {
        heading: '规则生效优先次序检查与“客户端 GUI 全局覆写覆盖掉本地手改”的排雷',
        paragraphs: [
          '如果你确认文件语法绝对干净无重复也只有唯一结尾的 `MATCH`，那十有八九踩上了客户端自身的机制：',
        ],
        bullets: [
          '检查是否同时在 Verge/Party 挂了“全局扩展配置 (Global Merge/Script)”：许多用户几年前装过一份带规则的大神覆写脚本挂着忘了关，之后每次手动直接编辑订阅原配置文件时，在加载进内核那一微秒都会被那个全局 Script 再度强行洗掉覆盖回老配置！务必打开对应订阅与全局脚本设置看清最终渲染出来的真实 Runtime 配置原文（多数现代软件支持「查看运行时生效配置 (Runtime Config)」按钮，一切真相直接看最终吐出来的文本！）！',
          '核心自检习惯：**永远去读客户端渲染生成的 `Runtime Config`（最终真正喂给核心跑的那一份合并成品）**，而不是只看你以为自己改过的源订阅文件！',
        ],
      },
    ],
    references: [
      { title: 'YAML 1.2 Specification: Mapping Keys Uniqueness & Indentation', url: 'https://yaml.org/spec/1.2.2/' },
      { title: 'Mihomo Rules Evaluation Order (First Match Wins)', url: 'https://wiki.metacubex.one/config/rules/' },
    ],
    internalLinks: [
      { label: '如果使用 YAML &anchor 锚点合并精简配置的合规语法教程', href: '/articles/clash-yaml-anchor-alias-reuse/' },
      { label: '借助 Zashboard 控制台实时核对每条连接实际命中的具体哪条 Rule', href: '/articles/mihomo-external-ui-zashboard-hotkeys/' },
      { label: '连不上或分流错位的六层从近到远系统排障决策树', href: '/articles/six-layer-troubleshooting-decision-tree/' },
    ],
    faqs: [
      { q: '为什么我把 `DOMAIN-SUFFIX,google.com,AI-Group` 写在了文件末尾的 `MATCH,Proxy` 之前，结果在软件运行时日志里它还是走了另一条路？', a: '遵循“第一命中胜出（First Match Wins）”铁律，赶紧往 **`DOMAIN-SUFFIX,google.com` 的更上面（前面几百行）翻**！极其常见的情况是你在上面早就挂了一个包含 `google.com` 的宽泛 `RULE-SET`（比如某开源海外全局集或去广告集合），流量在走到你自己手写的那行规则**之前就已经提前被上面的集合命中拦截截走**了！自己手写的精细个性化覆写条目务必尽量插在整份 `rules:` 列表的**最顶部第一批位置**才拥有最高一票决定权！' },
      { q: '为什么我在 Windows 用记事本打开修改完 `config.yaml` 保存后，哪怕只有英文几行改错也会导致直接解析出错？', a: '尽量不要使用 Windows 老旧自带记事本处理多编码与换行缩进敏感的配置文件（部分早期系统版会带入 UTF-8 BOM 头字符或者误输入中英文标点）！使用 **VS Code** 或 **Notepad++** 打开保存，配合 YAML 语法高亮扩展插件，不仅全角错误一眼变红高亮提醒，缩进对齐也能靠标尺清清楚楚一眼盯牢。' },
    ],
  },
  {
    id: 'ART-226',
    slug: 'subscription-403-cloudflare-ua-mismatch',
    title: '浏览器能下订阅、客户端更新却报 `403 Forbidden`？User-Agent 伪装与 Cloudflare 拦截修复',
    summary: '遇到极度常见且让人摸不着头脑的报错：“我把机场订阅链接复制到手机电脑 Chrome 浏览器里一点就跳出下载、好端端的；偏偏粘进 Clash/v2ray 客户端一点更新立刻弹出 **`403 Forbidden` / `Request failed with status code 403`**！”全面揭开机场前置 Cloudflare WAF 对 `User-Agent` 过滤拦截机制及合规修复手段。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-30',
    primaryKeyword: '订阅更新 403 User-Agent',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为什么同一串地址浏览器下载通畅，客户端一更新就被挡在门外？',
        paragraphs: [
          '当你在客户端点击「更新订阅」时，程序发送给机场订阅后端接口的 HTTP 请求头里带着的身份证号叫做 **`User-Agent`（UA，例如 `clash-verge/v2.0.0`、`ClashMetaForAndroid/2.11` 或 `curl/8.x`）**；而且如果你当前挂在另一组不稳定的出口 IP、或者把系统配置为直接裸连被 CDN 严防死守的节点，这个请求会迎面撞上机场前面部署着的 **Cloudflare WAF 安全盾或面板防恶意高频爬取策略**！',
          '被报 `HTTP 403 Forbidden` 常见就源自两个瞬间对撞：**第一，机场前置的 Cloudflare 开启了高度敏感的“Bot Fight Mode / 屏蔽自动化脚本与特定旧版 UA 拦截”**——部分老旧或者小众客户端自带的 `Go-http-client/1.1` / `okhttp` 或带有特定过时特征的默认 `User-Agent` 会被 Cloudflare 一把认定成恶意机器采集脚本（Bot）直接返 `403` 或要求通过“五秒盾人机勾选”！（普通浏览器能过是因为浏览器带了完整 JS 执行环境且拥有真浏览器 JA4 TLS 指纹）；**第二，你更新订阅的时候客户端设置成了“不走代理直连更新”或恰巧当前通过了一条被 Cloudflare 列入极高滥用黑名单的公共出口 IP 去拉订阅！**',
        ],
        bullets: [
          '快速辨别真凶：看一眼报错返回的 HTML 前面有没有出现 **`Just a moment...` 或 `Cloudflare Ray ID`**；或者直接观察切换“通过代理更新 vs 直连更新”是否立刻反转成功！',
          '现代主流 UI 的内置解药：绝大多数 2025–2027 年维护客户端（Clash Verge Rev、FlClash、Mihomo Party、Karing）都在「订阅设置」弹出框直接提供了两个极其关键的小开关——**“User-Agent（允许填自定义 UA，如标准 `clash-verge/v2.0` 或模拟通用 `clash`）”** 与 **“更新该订阅时强制通过当前可用代理 / 仅直连”**！',
        ],
      },
      {
        heading: '用 `curl` 实测哪一种 `User-Agent` 顺利拿到节点并消除 403 错误',
        paragraphs: [
          '记住安全测试前提：只在你本人安全本地终端测自己的订阅，验证不同 `User-Agent` 到底是直连过了还是走代理过了。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '通过切换不同客户端标准 User-Agent 探测机场订阅接口是否被 Cloudflare 403 拦截（Bash）',
          code: `# 1. 模拟桌面现代标准主流 UA 测试拉取头状态码（替换本地端口按需测直连或带代理）
curl -sI -A "ClashVerge/2.0.0" "https://panel.example.invalid/subscribe?token=YOUR_TOKEN" | head -n 5

# 2. 若仍吃 403，尝试切换面板常用兼容白名单 UA 标识（例如通用标准 clash.meta / Shadowrocket 标识符）：
curl -sI -A "clash.meta" "https://panel.example.invalid/subscribe?token=YOUR_TOKEN" | head -n 5`,
        },
      },
      {
        heading: '无解情况下（订阅域被彻底加了五秒盾强人机校验）的高效临时绕过工作流',
        paragraphs: [
          '偶尔由于机场近期正在遭遇 DDoS 攻击，管理员被迫临时全局拉高了官方订阅域名的 Cloudflare 防护等级（即任何非真人图形浏览器请求一律返回人机校验 403），此时客户端无论改什么 UA 都拉不下来怎么办？',
        ],
        bullets: [
          '“浏览器先落地下载、客户端本地导入”应急法（最安全零泄露）：既然上面确认了你自己的 Chrome 浏览器能正常打开订阅链接并把配置下到桌面电脑里（说明浏览器有真人类校验与 Cookies 顺利通过了盾！），直接把浏览器里保存下来的完整 YAML 文件改个名字，用客户端的 **「本地导入配置 (Import Local File)」** 一秒拖进软件就能继续畅快使用！千万不要为图省事去把订阅网址交给陌生三方转换站帮拉！',
          '同时检查账户订阅本身的可用有效期：极个别面板在账号彻底过期或订阅地址被风控封禁时，也会一反常态返回 `403` 而非提示错误页，抽一分钟登进官网看一眼账号状态也能避开冤枉排查。',
        ],
      },
    ],
    references: [
      { title: 'Cloudflare WAF Docs: Bot Fight Mode & Custom User-Agent Rules', url: 'https://developers.cloudflare.com/bots/get-started/free/' },
      { title: 'MDN Web Docs: HTTP 403 Forbidden Error Semantics', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403' },
    ],
    internalLinks: [
      { label: '另一例高频报错：导入订阅报 yaml line 1 cannot unmarshal !!str 揭秘', href: '/articles/subscription-404-html-disguised-yaml/' },
      { label: '利用浏览器顺利过了 1020 / 429 Cloudflare 盾的细节对照', href: '/articles/chatgpt-1020-429-cloudflare-loop/' },
      { label: '错误代码排查实验总目录', href: '/troubleshoot/' },
    ],
    faqs: [
      { q: '为什么我在客户端订阅设置把 `User-Agent` 改成了 `Mozilla/5.0 (Windows NT 10.0...) Chrome` 伪装成真浏览器之后，虽然不报 403 却导不进 Clash 节点列表了？', a: '因为大部分机场后端依靠 `User-Agent` 来决定**到底要给发什么格式的文件**！当你伪装发送 `Mozilla/5.0 Chrome` 时，机场后端一看以为是一个人类在浏览器直接点开链接，就给你返回了一份用于兼容网页或 Base64 文本（甚至是一段普通 HTML 网页提示你去软件导入！），Clash YAML 解析器拿着 Base64 或网页一读就当场报错格式不对！正确做法是保持使用面板明确支持并放行的客户端专属标准头（如 `ClashMeta`、`clash-verge` 或在链接后按官网规范加 `&flag=clash` 参数的同时保持合理非垃圾 UA）。' },
      { q: '在客户端更新机场订阅列表时，到底应该开着“直连直接更新”好，还是勾选“通过当前正在使用的代理节点更新”好？', a: '各有用处！当你完全还没上线或原本正连着的旧节点已经全挂掉时，必须走 **直连（配合机场提供给国内可用直连域名的备用订阅域名）** 来救命；相反，如果机场原本的默认订阅主域名已经被国内地方运营商干扰超时、而你手头已经连着可用节点（或者另外一家备用机场节点），勾选客户端的 **“使用系统代理/通过代理更新”** 就能借稳稳的隧道秒速顺利完成刷新且不容易碰上奇葩网络阻断！' },
    ],
  },
  {
    id: 'ART-227',
    slug: 'subscription-404-html-disguised-yaml',
    title: '导入订阅报错 `yaml: unmarshal errors: line 1 cannot unmarshal !!str`？机场域名返回 HTML 排查',
    summary: '所有用 Clash / Mihomo 系桌面客户端或路由器插件的新人老手几乎都遇过这行经典报错天书：`yaml: unmarshal errors: line 1: cannot unmarshal !!str "<!DOCT..." into config.RawConfig`（或者 `line 1: cannot unmarshal !!str "eyJwb3..."`）！两句话看破红尘：你根本没下到 YAML 文件，你收到了一份伪装成订阅的网页 HTML 错误页或 Base64 文本！',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-30',
    primaryKeyword: 'yaml unmarshal errors line 1',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'jilian'],
    sections: [
      {
        heading: '翻译给新手听：YAML 解析器在第 1 行报错 `!!str` 到底在说什么',
        paragraphs: [
          '当 Mihomo 或任意标准 Clash 核心收到一份远程文件准备当作 YAML 解析时，它期待第一行起是一个字典键名（例如 `mixed-port: 7890` 或 `proxies:`）。然而当远程订阅地址吐回来的内容**压根不是一套带有键名的 YAML 字典，而是一整坨纯粹不带结构头的单一长字符串（YAML 称之为 `!!str`）**，解析引擎在读取第一行那一毫秒当场崩盘弹出 `line 1: cannot unmarshal !!str ...`！',
          '根据括号里附带截断出来的开头几个字符，你可以无需找任何人求教、在一秒钟内精确判断究竟发生哪三类经典事故：**情况一：报错预览开头写着 `"<!DOCTYPE html>"` 或 `"<html>"`** ——机场老订阅域名到期更换新域名、被临时封禁重定向或者触发 Cloudflare 防护盾，返回了一整个 404/502 网页 HTML 代码而非配置文件！**情况二：报错预览开头写着 `"eyJ..."`、`dmxlc3..."` 或 `"dHJvam..."`** ——你拿着原本发给 `v2rayN / 小火箭` 的通用 **Base64 纯节点订阅地址** 强行塞进了只吃 Clash YAML 格式的入口（或选错了 User-Agent 令面板吐出了 Base64 字符串）！**情况三：开头直接写着 `"{"error":"token..."}"` 或中文错误提示** ——你的订阅 Token 已经点击重置作废了，面板直接返回了一句 JSON 错误文本！',
        ],
        bullets: [
          '看第一行前六个字符定生死：看到 `<html` / `<!DOC` = 返回网页报错了；看到 `eyJ` / `dmxl` = 拿错格式下成 Base64 了；看到 `{"message"` = Token 失效或账户异常被面板拒了！',
        ],
      },
      {
        heading: '本地一键打开真正下载回来的“罪证文本”核实真实内容方法（Bash）',
        paragraphs: [
          '客户端报错弹窗一般只会截断展示头二十个字。自己去客户端安装数据文件夹找出下载缓存，或者直接在本地终端带上标准 `User-Agent` 拉一遍打印前十行，原委瞬间真相大白！',
        ],
        codeBlock: {
          lang: 'bash',
          title: '查看订阅地址实际上究竟返回了什么原文导致的 line 1 unmarshal 报错（Bash）',
          code: `# 1. 模拟客户端真实 UA 拉取订阅接口前 15 行（安全只读排查，勿将输出完整带有 token 的 URL 公开！）
curl -sL -A "clash-verge/v2.0" "https://panel.example.invalid/subscribe?token=YOUR_TOKEN" | head -n 15

# 2. 对照返回值诊断对策：
# -> 看到 <html>... 404 Not Found / 换域通知：去官网登录复制【最新有效订阅地址】！
# -> 看到 一长串纯英文+数字乱码（Base64）：改用【一键导入 Clash 专属订阅链接】或附加 &flag=clash 参数（依面板规定）！
# -> 看到正常 proxies: / port: 等字样，但报错在后面某行：则可能是某些极特殊字符缺少引号或旧客户端不兼容新字段！`,
        },
      },
      {
        heading: '分别对应三大返回内容的完美修复动作',
        paragraphs: [
          '找对是网页、Base64 还是异常信息之后，按下面对应方式处理一分钟搞定。',
        ],
        bullets: [
          '情况一（机场域名变更/返回 HTML 错误页）：绝对不要重复点击客户端「更新订阅」一万遍！立刻登录你的机场官网（如官方发布导航保留入口）在仪表盘重新复制最新的完整订阅网址覆盖导入。',
          '情况二（误导成了 Base64 文本给 Clash 用）：部分支持自适应多格式的老面板要求必须在复制按钮选择“Clash 订阅”而非“通用订阅”；或者直接使用本身同时兼容 Base64、sing-box 与 Clash YAML 的现代多格式自动适配客户端（如 Karing / FlClash 等）并在本地 Sub-Store 自转。',
          '情况三（Token 重置或欠费封停提示）：回官网登录确认账号状态并拿回重置后最新有效链接。',
        ],
      },
    ],
    references: [
      { title: 'YAML 1.2 Specification: Scalar Tag !!str Parsing', url: 'https://yaml.org/spec/1.2.2/' },
      { title: 'Clash Verge Rev Documentation: Profile Import Errors Troubleshooting', url: 'https://www.clashverge.dev/' },
    ],
    internalLinks: [
      { label: '如果发现订阅链接返回的是 403 Forbidden Cloudflare 拦截怎么破', href: '/articles/subscription-403-cloudflare-ua-mismatch/' },
      { label: '机场官网网址突然打不开怎么分辨真维护还是域名被污染', href: '/articles/sudden-portal-unreachable-diagnosis/' },
      { label: '排查其他各种常见报错的六层诊断决策树', href: '/articles/six-layer-troubleshooting-decision-tree/' },
    ],
    faqs: [
      { q: '为什么昨晚还好好的，今天凌晨软件后台自己悄悄更新完一遍订阅后突然全挂了并弹出 `line 1 cannot unmarshal !!str`？', a: '因为半夜机场做了一次例行**订阅域名更换（防污染切换新域）、域名被临时拦截或遭遇了短暂 Cloudflare 升级验证盾**，导致后台定时任务跑过去拉回了一份“错误 HTML 页面”企图直接覆写掉你本来好端端在用的老配置！好在绝大多数现代桌面客户端（如 Clash Verge Rev / Mihomo Party）在覆盖前都会先做一轮校验（`mihomo -t` 测试不通过就拒不覆盖，原地保护着你昨天的旧有效节点！），只有个别强制不预校验或者首次导入时才会被报错弹停。切回官网看新公告更新地址即可完美复原！' },
      { q: '如果我把机场给的一条本身是 Base64 的订阅链接，粘贴到网上随便搜出来的“在线订阅转换”换成 Clash YAML 就能解决吗？', a: '千万别乱往陌生网上野鸡订阅转换站里喂你的私人订阅！如前面专题所述，把包含你个人账号消费凭据 `token` 的网址交给陌生站点等同于主动送密！如果是纯 Base64 订阅而你的机场面板自身又没提供 Clash 输出口（实际上核心 20 家几乎全完美自适应主流现代客户端），最安全健康的办法是在自己本地用 Docker 起一套仅监听在 `127.0.0.1` 的 **`Sub-Store`** 或直接使用支持多订阅原生混吃的客户端！' },
    ],
  },
  {
    id: 'ART-228',
    slug: 'nodes-only-show-expire-traffic-info',
    title: '更新订阅后节点栏只剩两条“剩余流量/到期时间”提示？订阅失效与节点维护快速判断',
    summary: '在客户界面点完更新，原本整整齐齐几十个香港日本新加坡全都不见了，列表里光秃秃只剩下“剩余流量：0GB”和“距离到期还有：0天”两条假节点（而且一点击连上去当然毫无网速）！详解这一面板特有伪节点通知机制及核查恢复步骤。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-30',
    primaryKeyword: '订阅只剩 剩余流量 节点',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'lingdongyun'],
    sections: [
      {
        heading: '这不是软件坏了，而是面板后端主动发来了一封“物理断流通知信”',
        paragraphs: [
          '当你的代理客户端更新完成，节点选择界面只留下一条“⚡ 剩余流量：0.00 GB”和“📅 套餐已到期 / 请前往官网续费”（有时候甚至伪装成 `server: 127.0.0.1` 或一个根本不存在的占位数），许多初学者不仅纳闷“我节点呢”，甚至还天真地拿测速工具测那两个通知节点发现超时再跑去抱怨软件出了 Bug！',
          '实质上，这是现代几乎所有商业代理计费面板（如 V2Board / Xboard / SSPanel）在检测到当前订阅存在**业务态中止条件**时，为了在客户端 UI 上也能直接醒目通知用户（避免用户只在手机 App 连不上网却懒得开网页看），**刻意清空所有真实代理服务器节点输出，专门伪造一两条仅充当中文状态布告栏的假占位节点塞进返回清单里**！常见触发条件包含四大类：**1. 当月（或总包）流量额度已扣光归零；2. 月付/年付时间周期刚好走完未续费；3. 账号触碰异常并发限制或工单封控处于冻结暂停；4. 极个别情况下全站处于短暂集体大维护调整，或是被老客户端过滤正则把真节点全部自己删光了！**',
        ],
        bullets: [
          '自查核心四项：1. 看“剩余流量”假节点文字显示的数字（是不是刚好到 `0.00GB` 了？小心是否被某个隐藏 3× 倍率节点或后台未直连下载把流量吃光！）；2. 看“到期时间”是否已过期；3. 排查你是不是自己乱写过一条超宽泛 `filter:` 正则误把真实节点全屏蔽了只剩通知节点！',
        ],
      },
      {
        heading: '核查账户真实状态与排查是不是你自己写错覆写正则的检测步骤',
        paragraphs: [
          '如果确信自己刚刚花钱充了值、或者还有几十个 GB 怎么可能节点全没了，花 30 秒按下列步骤验证原始拉取文件与账号余额。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '绕过客户端本地覆写过滤规则直接核实官网订阅服务器到底有没有下发真节点（Bash）',
          code: `# 1. 用 curl 直接抓原始订阅文本并查看节点数目与名称列（排除自己本地客户端写错 exclude-filter 把真节点过滤光！）
curl -sL -A "clash-verge/v2.0" "https://panel.example.invalid/subscribe?token=YOUR_TOKEN" \\
  | grep -E "^  - \{?name:|name:" | head -n 20

# 2. 若上述原始响应确实干干净净只有 2 条“套餐到期/流量耗尽”提示：
#    -> 百分之百是官网账号侧配额/周期/并发封控状态问题，立刻登回官网核对订单与消费明细！
# 3. 若上述原始响应其实含有 30+ 真实香港日本节点，但客户端面板里却只剩 2 条：
#    -> 立即检查并清理你桌面或手机客户端的 Override(覆写/筛选过滤正则) 配置写反了！`,
        },
      },
      {
        heading: '当月还没过半却真的把流量耗光了，切勿盲买高价临时加餐重置包',
        paragraphs: [
          '如果是真的流量消耗超预期导致面板清零仅剩提示，如何补救最省钱理性？',
        ],
        bullets: [
          '核对“重置周期日”：首先确认距离下一次自动月度重置日期（Reset Day）还有几天——很多机场允许购入“重置当月流量包”（往往按月费半价到原价计费极其不划算），如果离重置日只剩 1–3 天，不如平时就留好一张例如 #9 隐形人 / #10 飞V / #12 灵动云的不限时流量包直接无缝切换顶过这几天，省去几十块冤枉重置费！',
          '查明异常偷流元凶：参考本站前文彻底检查一次是否有 Windows 系统更新、Steam 端游、Apple iCloud 夜间备份或 Docker 大镜像误跑在了代理出口上，补好规则再恢复主力线，防止下月重蹈覆辙！',
        ],
      },
    ],
    references: [
      { title: 'Mihomo Proxy-Providers Filter & Exclude-Filter Documentation', url: 'https://wiki.metacubex.one/config/proxy-providers/' },
      { title: '机场图单 GB 算价与不限时备用包对比工具', url: 'https://jichangtu2027.top/calculator/' },
    ],
    internalLinks: [
      { label: '怎样用正则合理剔除“剩余流量/到期时间”占位节点而绝不误删真节点', href: '/articles/android-cmfa-override-meta-module/' },
      { label: '为什么下载了 30GB 模型文件面板却被扣光 90GB：反算倍率账单', href: '/articles/high-multiplier-download-bill-reverse-math/' },
      { label: '搭配购买不限时备用包平替高价月内重置流量包方案', href: '/articles/dual-airport-heterogeneous-failover-budget/' },
    ],
    faqs: [
      { q: '为什么我明明在官网充值买完了新月度套餐（或者刚交完年付），在客户端点更新订阅后节点里怎么还是死死显示“已到期/只剩两条提示”？', a: '这是极其常见的新人面板操作混淆！一是在部分面板上，**如果你原本旧套餐已经到期被彻底销毁，你在商城重新点“新购套餐”可能会在账号下挂出一条全新的订阅、或者需要手动点击一次「重置订阅链接」或去个人中心等待后台 1 分钟结算生效后再点刷新**；二是在未选“续费原订单”却错开第二个待付款草稿时新单未激活；三是客户端存在几十秒 HTTP 缓存或本地写死代理断网更新失败（在旧节点已经失效时勾选“通过代理更新”肯定失败，切回“直连更新”点一下再刷一遍！）。' },
      { q: '如果我的账户正常、也有余量，但是订阅列表前面一直挂着那两条假的信息节点，一不小心切过去选了它导致瞬间断网怎么处理？', a: '正如我们在上面介绍客户端覆写篇 `ART-031` 和 `ART-057` 中提供的清理脚本一样，推荐直接利用 Verge/CMFA/Nikki 现代端的 `exclude-filter: "(?i)(剩余流量|套餐|到期|官网|重置)"` 或 JS Override 把这类仅用于公告看字、完全不能用来连网的假占位条统统剔除出策略组！从此再也不怕系统 `url-test` 或自己点快了误连上去假死。' },
    ],
  },
  {
    id: 'ART-229',
    slug: 'green-ping-but-cannot-open-webpage',
    title: '节点测速全部绿字低延迟，浏览器依然打不开网页？Fake-IP 冲突与代理端口占用核查',
    summary: '最气人也最困惑的一幕莫过于看着客户端里一排绿油油 `45ms`、`60ms` 可用低延迟数字好好的，结果切去浏览器打开任何海外站都永远白屏报 `ERR_CONNECTION_REFUSED` 或 `ERR_PROXY_CONNECTION_FAILED`！精准排查从浏览器到代理端之间断裂的四大核心环节。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-30',
    primaryKeyword: '节点有延迟 打不开网页',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '测速走的是核心内部直接测试，网页走的是操作系统 -> 浏览器 -> 代理通道',
        paragraphs: [
          '当你在客户端界面点击测延迟并看见绿字 `45ms` 时，这仅仅证明了一件事：**“你电脑上运行的代理内核程序（Mihomo / sing-box）自身向外连接到那台机场节点，并且通过那个节点发往测试网址是完全健康的！”**',
          '至于你浏览器里为什么打不开网页，说明你的浏览器压根没能安全把请求送进这个健康的内核入口里！四大高频断点按概率高低排序分别是：**1. 系统代理设置开关根本没打开（或指向了一个错误的旧代理软件端口，例如 Chrome 里安装了旧 SwitchyOmega 插件一直硬指着早已经关掉的 `10809` 而现在运行在 `7897`！）**；**2. 开了系统代理与 TUN 却和 Windows/Chrome 的系统内置 DoH 加密 DNS 打架，导致 Fake-IP 失效或保留缓存了之前被污染的死 IP！**；**3. 本机默认监听端口 `7890/7897` 其实启动失败或被 Hyper-V / 其它软件提前抢占，核心虽然自己能出外网测速却根本没开起本地收流端口**；**4. 规则模式处于 `Direct（直连模式）` 或者全局选节点选进了上面说的占位广告假节点/空组！**',
        ],
        bullets: [
          '三秒定界测试法（最直白验明正身）：打开浏览器或终端直接无视系统设置，敲一句 **`curl -x http://127.0.0.1:7897 -I https://www.google.com`**（换为你软件真实的端口）——如果终端命令一秒打印 `HTTP/2 200`，百分百证实机场和代理核心彻底无罪，问题全出在你浏览器扩展插件或系统代理设置上！',
        ],
      },
      {
        heading: '排查浏览器端口错指、端口死占与 DNS 缓存污染的快速终端核验命令',
        paragraphs: [
          '按从外到内四行终端只读检查跑一遍，任何隐蔽的“有绿字打不开”都在三十秒内原形毕露（注意：以下命令仅作读取排查与清缓存，不改写系统代理；若后续需用命令改回 `ProxyEnable=0`，建议提前用 `reg export "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings" proxy-bak.reg` 备份原值以便随时恢复）。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows 定位有绿延迟却无法打开网页的四步精准终端核查（PowerShell）',
          code: `# 1. 检查本地代理监听端口（例 7897）是否真的在系统里成功监听存在？
Get-NetTCPConnection -LocalPort 7897 -State Listen -ErrorAction SilentlyContinue

# 2. 检查当前 Windows 系统注册表实际生效的系统代理服务器 IP 与端口是否对得上软件端口！
Get-ItemProperty -Path "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings" |
  Select-Object ProxyEnable, ProxyServer

# 3. 若确定端口全对，用 curl 显式指定端口绕开系统代理直检代理内核转发到底通不通
curl.exe -x http://127.0.0.1:7897 -I --connect-timeout 5 https://www.google.com/generate_204

# 4. 清空 Windows 残留污染 DNS 缓存
ipconfig /flushdns`,
        },
      },
      {
        heading: '浏览器插件冲突与客户端策略组错选导致“看似绿字实则不通”的终极检查',
        paragraphs: [
          '如果连上面 `curl.exe -x ...` 居然也超时，而界面上还是绿字，排查重心立即转移到软件内部设置上。',
        ],
        bullets: [
          'Chrome / Edge 插件抢权排查：很多用户几年前装过某个“一键代理切换扩展”（SwitchyOmega / 某免费加速器扩展 / 去广告代理扩展），尽管桌面客户端已经点开系统代理，**浏览器代理拓展依然拥有高于 Windows 系统代理的一票覆写控制权！** 去 `chrome://extensions/` 关掉一切代理控制类与可疑修改网络请求类的插件测试一遍往往立好！',
          '检查是不是选在了 `Direct（直连模式）` 或把策略组 `Main` 手滑指向了 `REJECT` / `DIRECT`：打开客户端主页模式选择器确认处于 **Rule (规则)** 或 **Global (全局)**，并且在代理节点列表确认你真正正在使用的那个顶级总分组（如 `Proxy` / `Select`）亮蓝框选中的是真正的物理节点而非 `DIRECT` 或信息展示假节点！',
        ],
      },
    ],
    references: [
      { title: 'Chromium Issue & Docs: Proxy Resolution Order (Command Line > Extension > System)', url: 'https://www.chromium.org/developers/design-documents/network-settings/' },
      { title: 'Mihomo Inbound Mixed-Port Listening Troubleshooting', url: 'https://wiki.metacubex.one/config/inbound/' },
    ],
    internalLinks: [
      { label: '7890/7897 端口监听失败？可能是 Hyper-V 动态端口保留池占用了！', href: '/articles/port-7890-7897-bind-failed-hyperv/' },
      { label: 'Win11 和安卓 Chrome 安全 DoH 引发 Fake-IP 冲突的关闭指引', href: '/articles/windows-doh-system-native-vs-proxy-tun/' },
      { label: '如果不仅打不开外网，连关了代理后国内都全断网怎么抢救', href: '/articles/exit-proxy-lost-internet-winsock-reset/' },
    ],
    faqs: [
      { q: '为什么我在客户端看节点延迟是绿字 50ms，可刚才测 `curl -x http://127.0.0.1:7897 https://www.google.com` 依然不行，反而是看日志说节点连远端报错呢？', a: '非常关键的细节！检查一下你的客户端测延迟使用的是 **“纯 TCPing（仅仅测国内入口端口连通性）”还是真正的 “HTTPS URL-Test”**！如果某个软件默认用老式 TCPing 测速，即使机场境外落地机早就彻底死机、或者这条跨境专线正在维护断开，国内中转机 443 端口照样每秒礼貌回你一个 `20ms` 绿灯——造成“有绿字延迟却压根连不上任何网页”的最大错觉！在设置把测速测试地址统一改为严格的 `https://cp.cloudflare.com/generate_204` 就能真实反映端到端可用率！' },
      { q: '我把所有插件也关了、端口 `7897` 也是对的、而且 `curl` 也秒通了，唯独 Chrome 浏览器打不开，换成 Edge 却秒开是什么奇葩故障？', a: '检查一下你 Chrome 浏览器的两个角落：1. 前往 `chrome://settings/security` 看是不是开启了 **使用安全 DNS (DoH)** 干扰了 Fake-IP（Edge 里没开所以通）；2. 前往 `chrome://net-internals/#sockets` 点击一次 **Flush socket pools** 并去 `#dns` 点击 **Clear host cache**，清理掉刚才代理还没开好前 Chrome 记死在缓存池里的失败 QUIC/污染状态！' },
    ],
  },
  {
    id: 'ART-230',
    slug: 'port-7890-7897-bind-failed-hyperv',
    title: '客户端启动报错 `listen tcp 127.0.0.1:7890: bind: An attempt was made...`？端口保留排查',
    summary: '每次重启完 Windows 11 电脑打开 Clash Verge Rev / Mihomo / v2rayN 就突然弹出吓人红字错误：`listen tcp 127.0.0.1:7890: bind: An attempt was made to access a socket in a way forbidden by its access permissions`！揭秘 Windows **Hyper-V / WSL2 `winnat` 服务随机霸占高位动态端口保留池** 的冷知识，给出两行查看命令及更换高稳端口方案。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-05',
    primaryKeyword: '7890 端口被占用 Hyper-V',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '电脑上明明没有任何程序占着 `7890`，Windows 为什么死活不让软件绑定？',
        paragraphs: [
          '看到 `An attempt was made to access a socket in a way forbidden by its access permissions` 这串微软经典权限拒绝报错时，90% 的开发者的第一反应是跑去查“是不是开了两遍 Clash？”，结果开任务管理器翻遍进程，没有任何进程正在占用 `7890`（`netstat -ano | findstr 7890` 返回一片空白）！可你哪怕用管理员身份运行代理软件依然被一脚踢出来无法启动监听！',
          '这正是 Windows 10/11 在开启了 **Hyper-V、WSL2、Docker Desktop 或 Windows Sandbox** 之后大名鼎鼎的系统级机制：`winnat`（Windows NAT Driver）服务在每次系统开机启动阶段，为了给虚拟交换机预备转换空间，**会向操作系统申请征用一整批连续几百个 TCP/UDP 动态端口范围作为系统强制保留池（Excluded Port Ranges）**！好巧不巧的是，微软系统默认的动态起始端口常常正好囊括了代理软件习惯扎堆绑定的 `7890–7999`、`1080` 或 `9090` 区间！只要系统把 `7870–7969` 这一整块划进保留区，全天下所有普通软件一尝试绑定 `7890` 即刻报权限拒绝！',
        ],
        bullets: [
          '完美印证特征：昨天还好好的，今天 Windows 更新重启一次开机后忽然全盘报 `forbidden by its access permissions`！',
          '两条干净解决道：**法一（最快捷零侵扰）：直接进客户端设置将本地混合监听端口顺手挪出默认随机保留大区间（例如换到一个常规干净小端口如 `17890` 或 `47890`，避开热区）；法二（彻底修复 Hyper-V 保留段冲突，防止其它本地开发服务如 Vue/React `3000`/`8080` 也遭殃）：用一条管理员指令把 `winnat` 动态起始段重启规避或重设起始范围！**',
        ],
      },
      {
        heading: '一眼抓出现任系统究竟把哪些端口吞进了“禁止绑定保留区”及重启 `winnat` 修复',
        paragraphs: [
          '打开管理员终端跑下面第一行命令，一秒就能看见 `7890` 是不是正正好躺在带星号 `*` 的系统内部保留区间列表里！',
        ],
        codeBlock: {
          lang: 'powershell',
          title: '排查 Windows 系统级 TCP 动态排除保留端口范围与临时重置 winnat（管理员 PowerShell）',
          code: `# 1. 列出系统当前全部被 Hyper-V / winnat 征用的禁止绑定端口段
netsh interface ipv4 show excludedportrange protocol=tcp

# 若在列表里看到包含 7890 或 7897 的范围段（例如 7860 - 7959 * ）即确诊！

# 2. 【临时立即释放技巧】：先暂停 winnat 驱动 -> 马上启动你的代理软件抢占住 7890 -> 再重新启动 winnat！
net stop winnat
# (此时快速重开你的代理客户端或开发端口！)
net start winnat

# 3. 【一劳永逸彻底避坑配置法】：限制 Windows 动态临时分配池只从高位 49152 起跳分配，彻底腾空下方 10000-49000！
#    (注：执行后需配合重启电脑生效；如冲突企业政策则首选直接改软件监听端口如 17897 最省心！)
# netsh int ipv4 set dynamicport tcp start=49152 num=16384`,
        },
      },
      {
        heading: '除 `Hyper-V winnat` 之外，同样可能触发端口绑定失败的另外两项常见原因',
        paragraphs: [
          '如果上面 `show excludedportrange` 查出来完全干干净净没覆盖到 `7890`，就立刻检查以下两个常见原因。',
        ],
        bullets: [
          '双开不同客户端忘记彻底关闭前任：同时安装运行着 Mihomo Party、v2rayN 或旧版 Service 服务（尤其后台开机自启残留了之前那个服务的核心进程 `mihomo.exe` 在跑！），请用 `Get-Process mihomo*,clash*,sing-box*` 查杀残余重开实例即可。',
          '将 `external-controller` 设到了同款重叠冲突口：例如把自身 `mixed-port` 与 `external-controller` 粗心写了一样的端口号，或者与本地刚装的容器端口撞车，修改成互不重叠端口号即可。',
        ],
      },
    ],
    references: [
      { title: 'Microsoft Docs: Windows TCP/IP Excluded Port Ranges & Dynamic Port Allocation', url: 'https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/default-dynamic-port-range-tcpip-chang' },
      { title: 'Docker Desktop / WSL2 Windows Hyper-V Port Reservation Issue Guide', url: 'https://learn.microsoft.com/en-us/windows/wsl/networking' },
    ],
    internalLinks: [
      { label: '同理源于 Hyper-V 的另一冲突：Default Switch 与 TUN 路由器抢夺解决', href: '/articles/win11-hyperv-default-switch-tun-capture/' },
      { label: '卸载清理重装代理软件时遇到 Wintun 虚拟网卡报错清理', href: '/articles/windows-wintun-driver-ghost-cleanup/' },
      { label: '全站错题树：报错代码与排障诊断实验基地', href: '/troubleshoot/' },
    ],
    faqs: [
      { q: '我把代理客户端默认端口从 `7890` 改成 `17897` 避开 Hyper-V 保留段之后，会不会影响节点翻墙网速或者导致订阅失效？', a: '完全零影响！`7890`、`7897` 或 `17897` 只是软件在你这台电脑自己本机身上开给浏览器和终端软件接入的大门端口号，跟机场节点服务器远端的 443 端口没有任何关系！只要你在代理客户端改好新本地端口后记得顺手关开一次「系统代理」按钮让系统更新成新端口（以及在你的开发命令行 `HTTPS_PROXY` 里同步跟着改对端口），全部功能丝滑如初且彻底跟 Hyper-V 永不相撞！' },
      { q: '为什么我在上面运行 `net stop winnat` 提示我无法停止服务或者某些正在跑着的 Docker/WSL 网络断了？', a: '因为停掉 `winnat` 时系统内正在利用该 NAT 引擎的 WSL2 会话或容器虚拟桥接会暂时中断！所以不要在正开着庞大工作环境跑生产容器的时候随意 `net stop winnat`；更加职业干净的做法永远是直接顺手改掉默认冲突的客户端口或者从根源用 `netsh int ipv4 set dynamicport tcp start=49152 num=16384` 让微软系统别再跑到一万以下乱抓保留端口。' },
    ],
  },
  {
    id: 'ART-231',
    slug: 'system-clock-skew-90s-tls-vmess-fix',
    title: '双系统切换或重装后所有节点全红超时？UTC 时钟偏差 8 小时与 NTP 一键校准',
    summary: '刚刚在一台电脑上折腾完 Windows 11 + Ubuntu 双系统切回来、或者老台式机主板扣掉换新了 CMOS 电池，紧接着突然全机场全部几十个节点集体泛红超时一条都连不上！深度剖析现代代理协议（**VMess 90 秒窗口 / Shadowsocks-2022 30 秒窗口 / TLS 证书有效时间窗**）对精准 UTC 时钟的零容忍铁律及双系统时钟根治修复命令。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-29',
    primaryKeyword: '双系统时间差 代理连不上',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '错一分半钟全军覆没：为什么加密协议把“系统精确时间”看作加密生死的基石',
        paragraphs: [
          '如果你还认为“电脑右下角显示慢了 5 分钟或者刚从 Ubuntu 切回 Windows 显示慢了 8 个小时，只影响我看表而已，上网还能影响啥？”，现代密码学协议马上会给你上一课！',
          '为了抵御安全世界最狡猾的**重放攻击（Replay Attack，把旧截获的合法登录包原地重放骗服务器开门）**以及检查 **SSL/TLS 数字证书的有效起止时间**，目前所有主力安全传输体系都将客户端本地实时 **Unix UTC 时间戳** 直接作为了校验凭证的一部分！其中：**VMess 认证规范严格要求本地机器 UTC 时间跟服务器真实时间误差不得超出 ±90 秒（否则服务端直接丢入黑洞静默拒收，客户端傻等至死连报错都没有！）**；前沿的 **Shadowsocks-2022 (`SIP022`) 更加苛刻到仅仅容忍 ±30 秒偏差**；而即便是普通 **VLESS+TLS / Trojan / Hysteria 2**，一旦主板电池耗尽回到 `2018` 年或者跟实际日期差出了几天（例如在证书刚续签第一天遭遇 8 小时前尚未到生效点 `NotBefore` 的倒挂时差），同样一瞬间引发全盘 `Certificate is not yet valid` 握手爆红！',
        ],
        bullets: [
          '最隐蔽双系统坑（整整差 8 小时！）：Linux 默认把主板 BIOS 硬件芯片当成标准 **UTC 零时区** 读取再加 +8 显示北京时间；而 Windows 偏偏顽固地把主板 BIOS 硬件直接读写成 **本地北京时间 (LocalTime)**！只要每次切换完系统又不立刻连接网络自动同步 NTP，Windows 下单看系统真实发出的底层 UTC 时间常常已经整整偏移了 **8 个小时（28800 秒）**，当场打爆所有节点认证！',
        ],
      },
      {
        heading: '一键立刻校对系统时钟（NTP）并彻底统一 Windows + Linux 双系统硬件时钟（CLI）',
        paragraphs: [
          '千万别仅仅只是鼠标拖动系统设置把时间勉强往前拨——手动目视拨钟往往仍有十来秒或正负时区搞反的风险，务必运行官方强制对齐指令，并可顺便修改注册表让 Windows 与 Linux 乖乖共用 UTC 标准！',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows 一键强迫同步 NTP 标准时间戳并统一主板为标准 UTC 时钟（管理员 PowerShell）',
          code: `# 1. 立刻向权威 NTP 时间服务器强制校对当前电脑精确标准时间（需已暂时接通基础国内直连网络）
w32tm /resync /force
# 若提示服务未开启：Start-Service w32time; w32tm /resync /force

# 2. 【双系统用户永久根治补丁】：告诉 Windows 把主板 RTC 硬件芯片也当作标准 UTC（同 Ubuntu/macOS 完全一致！）
reg add "HKEY_LOCAL_MACHINE\\SYSTEM\\CurrentControlSet\\Control\\TimeZoneInformation" /v RealTimeIsUniversal /t REG_DWORD /d 1 /f`,
        },
      },
      {
        heading: '断网与无 NTP 环境下或者主板电池耗尽的急救核查动作',
        paragraphs: [
          '万一恰逢在没有外网的纯离线机器、或者刚刚刷完固件的软路由刚启动还没能向外校时时怎么办？',
        ],
        bullets: [
          '注意代理核心自己发出的 NTP 死锁陷阱：如果你的 OpenWrt 软路由关机断电电池没电重置回 1970/2020 年且开着需要校验准确时间才能连上的加密服务，**路由器就陷入了“没有准确时间连不上代理 -> 连不上代理怎么上网同步时间”的自锁**！解决极其简单——把国内 `ntp.aliyun.com` / `cn.pool.ntp.org` **务必列入直连列表与 `fake-ip-filter`**！让路由器即使完全没连代理、仅凭基础物理国内宽带也能在前 2 秒内先找国内阿里云 NTP 服务器对齐准确时间，然后代理隧道瞬间畅通无阻！',
          '快速人工在线校对参考：平时遇到全军覆没先撇一眼桌面右下角日期年份+分钟，打开百度搜“北京时间”对比差出超过 30 秒立即同步校时！',
        ],
      },
    ],
    references: [
      { title: 'Microsoft Docs: Windows Time Service Tools (w32tm)', url: 'https://learn.microsoft.com/en-us/windows-server/networking/windows-time-service/windows-time-service-tools-and-settings' },
      { title: 'SIP022 Shadowsocks-2022 Unix Timestamp Replay Window (±30s)', url: 'https://github.com/Shadowsocks-NET/shadowsocks-specs/blob/main/2022-1-shadowsocks-2022-edition.md' },
    ],
    internalLinks: [
      { label: '了解 SS-2022 30 秒时间戳防重放机制为何如此严苛', href: '/articles/shadowsocks-2022-blake3-replay-window/' },
      { label: 'TLS 证书 NotBefore / NotAfter 报错在握手错误树的位置', href: '/articles/tls-alert-40-42-48-handshake-tree/' },
      { label: '六层故障排查决策树：第一层即排查时间与网卡状态', href: '/articles/six-layer-troubleshooting-decision-tree/' },
    ],
    faqs: [
      { q: '为什么我在 Windows 系统里改完那个 `RealTimeIsUniversal = 1` 注册表并切回 Ubuntu 再切回来，以后就不容易掉节点了，但 Windows 设置里关闭再开启自动设置时间有时还会显示怪？', a: '因为部分 Windows 10/11 版本自带的时间同步后台服务偶尔会在刚唤醒睡眠时出现短暂的把本地时间又想写回 RTC 的微冲突。按照最佳实践在写入 `RealTimeIsUniversal=1` 后，可以在 Windows 彻底重启一次确保新机制接管完毕，或者更常见无痛办法是只让所有系统开机一律保证启用自动校时（Linux `systemd-timesyncd` + Windows `w32time` 自动联网校时直连 `ntp.aliyun.com`）。只要国内宽带首先联通，十秒内自动校好即可！' },
      { q: '为什么用着 VLESS 协议的专线机场节点，我电脑慢了 5 分钟竟然有时还能勉强连上，而朋友用 SS-2022 慢了一分钟就彻底死了？', a: '因为传统标准 VLESS 与基于标准 TLS 的通信协议本身校验的是服务端的证书有效期区间（一般按月/年计），只要你的系统时间没有偏离跨出一两个月撞上刚刚续期颁发出来的 `NotBefore` 新证书起效点，短几分钟偏差往往不会当场拒绝；而 **SS-2022 (`±30s`)** 与老旧的 **VMess (`±90s`)** 则是在每一包数据身份验证加密算法里硬性嵌入了实时每秒校验的时间窗口防重放，一超几十秒立刻一刀斩断！所以保持全机时钟精确永远是最稳固的基本功。' },
    ],
  },
  {
    id: 'ART-232',
    slug: 'telegram-connecting-mtproto-dc-loop',
    title: 'Telegram 桌面/手机端持续「Connecting...」：关闭残余 MTProto 与强制 TCP 代理设置',
    summary: '在浏览器看 YouTube 和用 AI 全部飞快，偏偏桌面或手机版 **Telegram** 一直顶着个「Connecting...」转圈半小时消息就是发不出去收不到！深度拆解 Telegram 极具特色的纯裸 IP 直连 5 大数据中心 (`DC1–DC5`) 通信方式、历史残余内置失效 MTProto 干扰以及正确的代理接管参数配置。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-30',
    primaryKeyword: 'Telegram 一直 Connecting 修复',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'langwang'],
    sections: [
      {
        heading: '没有域名可嗅探：Telegram 客户端为什么经常绕过普通规则连成“死圈”',
        paragraphs: [
          '和普通网页应用（先查域名拿到假 IP 走代理）完全不同，原生 **Telegram Desktop 与手机端 App 为了极其极致的速度与防止局部域名污染，默认向外部数据中心发包时根本不查 DNS，而是直接往客户端内部早已写死的一组硬编码公网 IPv4/IPv6 地址（`149.154.160.0/20`、`91.108.4.0/22` 等隶属于 `DC1` 至 `DC5` 的纯裸 IP）建立定制加密协议连接（MTProto TCP / HTTP）**！',
          '这就造就了两大让用户极其绝望却非常普遍的转圈现场：**现场一（未开 TUN 仅挂系统代理）：** 桌面版 Telegram 默认不怎么配合某些系统代理（尤其在早先只开启“系统代理”而未去 Telegram 设置里显式启用自定义 SOCKS5/HTTP 代理，或者开启过之前别人分享的早已过期失效的内置 `MTProto Proxy` 按钮没切回禁用！）；**现场二（开启了 TUN 却没写裸 IP / IP-ASN 规则）：** 你的代理规则集里如果偏偏漏掉了 Telegram 这一大段纯裸 IP 网段（特别是漏掉了最新的 IP 段或者因为电脑/手机有残留 `DC` IPv6 地址撞墙！），纯裸 IP 请求不走任何域名规则、直接从本地物理网口裸连 `149.154.x.x` 撞墙超时！',
        ],
        bullets: [
          '首要排查（被绝大多数人遗忘的内部残余设置！）：点开 Telegram 左上角设置里的「连接状态字样（Connecting...）」或者进 **`Settings -> Advanced -> Connection type`**！看看是不是早年在里面存着不知何时填入过几个早已跑路死掉的 **第三方 MTProto 免费代理 / 旧失效端口** 并且开着开关死连它们？立即把内部代理删光或切为正确的本地代理口！',
          '核对 Telegram 专用裸 IP 与 ASN 规则：配合使用我们在 `ART-105` 讲解过的 **`IP-ASN`** 与全量官方 `telegram.mrs` / `IP-CIDR` 段全部导向稳妥专线组！',
        ],
      },
      {
        heading: 'Telegram 在 Mihomo 规则层无漏网全覆盖 + 客户端自身连接模式稳妥设置（YAML）',
        paragraphs: [
          '不管你是用全局 TUN 还是仅仅想开着桌面轻量端口，遵循下方规则把全套 Telegram 各个数据中心（IPv4/IPv6）连同其关联静态域名全部收入低延迟专线之中，从此一秒即连显示 `Connected`。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中完整捕获 Telegram 纯裸 IP 连接（含 ASN 与 CIDR 规则）示范（YAML）',
          code: `rules:
  # 1. 最可靠、免维护 Telegram 全部新增数据中心的黄金策略：基于全球 BGP ASN 编号全网捕获！
  - IP-ASN,62041,Telegram-Group,no-resolve
  - IP-ASN,62014,Telegram-Group,no-resolve
  - IP-ASN,59930,Telegram-Group,no-resolve
  - IP-ASN,44907,Telegram-Group,no-resolve
  # 2. 补充经典常见官方 CIDR 段与网页/短链外域（即使设备没下载 ASN 数据库也能稳兜底！）
  - IP-CIDR,149.154.160.0/20,Telegram-Group,no-resolve
  - IP-CIDR,91.108.4.0/22,Telegram-Group,no-resolve
  - IP-CIDR,91.108.8.0/21,Telegram-Group,no-resolve
  - IP-CIDR,91.108.56.0/22,Telegram-Group,no-resolve
  - DOMAIN-SUFFIX,t.me,Telegram-Group
  - DOMAIN-SUFFIX,telegram.org,Telegram-Group`,
        },
      },
      {
        heading: '如果仍转圈卡在 `Updating...` 或图片转圈下载慢的处理方案',
        paragraphs: [
          '当文本聊天通了却依然发现大群聊里的媒体或界面显示一直转圈更新，调整下面两个内部选项常有奇效。',
        ],
        bullets: [
          '若未启用全系统 TUN（只用桌面 HTTP/SOCKS 口）：进入 Telegram `Settings -> Advanced -> Connection type -> Use custom proxy`，选择 **SOCKS5** 或 **HTTP**，填入 `127.0.0.1` 和你当前客户端的真实混合端口（如 `7897`），彻底清空其余失效历史代理节点（特别提醒：绝对切勿使用来源不明的免费公共 MTProto 节点，不仅极不稳定而且极其容易泄露出你的账号联系频率与元数据！）。',
          '手机端遇 `Updating...` 死锁：确保在手机客户端没有把 Telegram 误放入「分应用代理黑名单（绕过列表）」中！若用苹果 iOS 遇死锁转圈，进 Telegram 设置尝试勾选或切换一次 `TCP / IPv6` 选项并确认没有从机场漏出本地无效 IPv6 请求去连接 `2001:b28:...` 段！',
        ],
      },
    ],
    references: [
      { title: 'Telegram Official CIDR IP Ranges & Data Centers List', url: 'https://core.telegram.org/resources/cidr.txt' },
      { title: 'Mihomo Rules Documentation: IP-ASN & IP-CIDR with no-resolve', url: 'https://wiki.metacubex.one/config/rules/' },
    ],
    internalLinks: [
      { label: '配合学会使用 Mihomo IP-ASN 全网精准锁定 Telegram 数据中心', href: '/articles/mihomo-geoip-asn-database-routing/' },
      { label: '关闭代理后或本地节点全绿却还是无法上网的系统检查', href: '/articles/green-ping-but-cannot-open-webpage/' },
      { label: '如果确认整机和端口异常，看六层排查决策树', href: '/articles/six-layer-troubleshooting-decision-tree/' },
    ],
    faqs: [
      { q: '为什么我在桌面版 Telegram 的 `Connection type` 里已经开启了自定义 `SOCKS5 127.0.0.1:7897`，软件底下也明明连上了，但看一个视频才加载到 20% 突然又掉回 `Connecting`？', a: '注意查看那个“自定义 `SOCKS5`”里的两个小细节：第一，你的桌面代理是不是开着 **`url-test` 频繁切换节点且关闭了长连接容忍**？Telegram 下载大图或频道长视频会建起几条并发较久的 TCP 长连接，切换节点直接切断旧会话就会让界面短时重刷；第二，如果你正在用全局 **TUN 模式**，根本**不需要**再在 Telegram 里面重复填一遍自定义 `127.0.0.1:7897`！在 TUN 模式下保持 Telegram 自己的 Connection type 设为 **`Default (TCP used)`** 让它纯粹靠三层虚拟网卡平滑走路由，比应用内自己重走 SOCKS 端口稳得多！' },
      { q: '如果我用的路由器配置内存极其有限、没空间下载 `GeoLite2-ASN.mmdb` 数据库来跑 `IP-ASN`，怎么保证不漏 Telegram？', a: '没问题！只要去 Telegram 官方直接发布的纯文本列表页面（上面参考文献里的 `core.telegram.org/resources/cidr.txt`，总共才十来个干净的 IPv4 与 IPv6 CIDR 网段）或者订阅维护好的超轻量官方 `telegram.mrs` 二进制规则文件（体积不到几 KB！）塞进你的 `rule-providers` 里照样百分百零漏网！' },
    ],
  },
  {
    id: 'ART-233',
    slug: 'discord-rtc-connecting-voice-udp',
    title: 'Discord 语音频道卡死「RTC Connecting」：开启 TUN 模式与节点 UDP 转发核查',
    summary: '玩海外联机游戏开黑最崩溃瞬间：在 Discord 频道里打字发图秒出，可一脚点进好友语音频道左下角就一直死磕亮黄灯写着 **`RTC Connecting...`** 或永远 **`No Route`** 根本听不到半点声音！一文讲透原因并给出最干净稳健的 **`TUN + UDP 语音分流`** 打通方法。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-21',
    primaryKeyword: 'Discord RTC Connecting 修复',
    relatedBrandIds: ['shanyue', 'feiv', 'huanqiuti'],
    sections: [
      {
        heading: '聊天归 HTTPS，语音归随机高端口 UDP：为什么开系统代理救不了 Discord 语音',
        paragraphs: [
          '和 ChatGPT 实时语音完全如出一辙，**Discord 桌面端虽然是用 Electron 包装出来的网页应用，但它用来建立多人实时语音频道通话与屏幕共享推流的核心语音引擎（WebRTC Native Voice Engine）是一个用 C++ 编写的底层实时传输组件！**',
          '正常文字频道聊几句消息、发一张截图，走的全是常规 TCP `443` 的 HTTPS 与 WebSocket，往往只要开了电脑「系统代理」或者挂个全局就能轻松通过；**可一旦点击“加入语音频道”，C++ 语音引擎必须直接打开本地原始高端口 UDP 套接字去向全球几十个 Discord 语音服务器集群（如 `*.discord.gg` / `*.discord.media` 下的 `50000–65535` 范围内高随机 UDP 端口）发送音频流！** 它根本压根不听、也不支持桌面系统代理里那套标准 HTTP 代理设置——于是立刻在左下角永久卡黄 **`RTC Connecting...` 最终报 `No Route` 失败！**',
        ],
        bullets: [
          '打通 Discord 语音的两条死命令缺一不可：**条件 1：在桌面代理客户端必须真实开启三层 `TUN 模式`（或通过游戏路由器/旁路由的 `TPROXY`/`TUN` 透明接入）；条件 2：选中的机场节点配置内必须开启了 `udp: true` 且该落地服务器防火墙确实允许放行对外大范围 UDP 高端口！**',
          '地区匹配稳态提醒：切勿把语音服务器组放进“每次延迟抖动 5ms 就切一跳节点”的自动组，切一次出口 IP 你的语音频道就断连重进一次！',
        ],
      },
      {
        heading: '在 Mihomo / 软路由下确保 Discord 全系语音与 CDN 域名走同组畅通的规则模板',
        paragraphs: [
          '检查你的节点列表确定开启了 **`udp: true`** 并且本机激活了 **`tun.enable: true`** 后，附上以下规则确保文字域 `discord.com` 与真实语音媒体服务器集群 `discord.media` 同进同出同一颗低延迟稳定线路。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '确保 Discord 语音 RTC 零断连的 TUN 与分流规则参考配置（YAML）',
          code: `tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  dns-hijack:
    - "any:53"

rules:
  # 确保 Discord 主站、图片CDN 与真正承载实时 UDP 语音的 media 服务器全部锁定同一低延迟专线！
  - DOMAIN-SUFFIX,discord.com,Gaming-Voice-Exit
  - DOMAIN-SUFFIX,discord.gg,Gaming-Voice-Exit
  - DOMAIN-SUFFIX,discordapp.com,Gaming-Voice-Exit
  - DOMAIN-SUFFIX,discordapp.net,Gaming-Voice-Exit
  - DOMAIN-SUFFIX,discord.media,Gaming-Voice-Exit`,
        },
      },
      {
        heading: '即使开了 TUN 与 `udp: true` 仍然报错 `No Route` 的三大常见排查处',
        paragraphs: [
          '如果按上面全都弄妥当了还是听不到队友声音，按顺序花三十秒查一遍下面三项真凶，九成瞬间水落石出。',
        ],
        bullets: [
          '查一：确定这个节点本身服务端真能转发 UDP 吗？有些廉价/特殊配置机场订阅里虽然在 YAML 统一写了 `udp: true`，实际上服务器后台防火墙或传输链并未真正开出外向高端口 UDP（或中转机拦截 UDP）！你可以利用一款简单的 STUN UDP 测试工具或者切换核心名录中明确支持且 UDP 稳固的另一区线路（例如在核心 #11 闪跃、#10 飞V 或 #1 环球梯中选择香港/日本/新加坡节点做横向验证！），一旦换了某个地区瞬间秒进 `Voice Connected 绿字`，立刻证实刚才那台机 UDP 转发被限死！',
          '查二：Windows 11 防火墙弹窗之前误点了取消！当开启 TUN 后桌面版 Discord 试图通过虚拟网卡发包，打开「Windows Defender 防火墙 -> 允许应用通过防火墙」确保 `Discord.exe` 在专有和公用网络都被放行！',
          '查三：频道选区本身挂在拥挤地区！如果自己建的小语音频道，点开频道设置把 `Region Override` 从自动乱跳换成 `Hong Kong`、`Japan` 或 `Singapore` 与你的机场节点位置重合一致，声音延迟常可直降至 `40–65ms` 零卡帧！',
        ],
      },
    ],
    references: [
      { title: 'Discord Support: Troubleshooting Voice Connection Errors (RTC Connecting / No Route)', url: 'https://support.discord.com/hc/en-us/articles/360045138471' },
      { title: 'Mihomo TUN Inbound Configuration (mixed stack UDP handling)', url: 'https://wiki.metacubex.one/config/inbound/tun/' },
    ],
    internalLinks: [
      { label: '同样使用 WebRTC UDP 媒体的故障：ChatGPT 实时语音打通方案', href: '/articles/openai-sora-realtime-voice-udp-ports/' },
      { label: '在支持 native 低延迟无阻塞 UDP 的协议上表现（TUIC v5）', href: '/articles/tuic-v5-bbr-congestion-and-quic-stream/' },
      { label: 'Win11 Hyper-V 冲突引发 TUN 无法正常接管的路由修复', href: '/articles/win11-hyperv-default-switch-tun-capture/' },
    ],
    faqs: [
      { q: '为什么我在家里打开 Discord 客户端进语音频道卡 `RTC Connecting`，但我直接用网页版 Chrome 打开 `discord.com` 开了全能规则反而能听见一点点？', a: '因为网页版 Chrome 具备把 WebRTC UDP 尝试降级走 TCP/TURN 或者直接受 Chrome 网络特性保护的机制（虽然如果走了降级延迟波动极大、音质惨不忍睹）；而官方桌面端强硬依赖原生纯高性能 UDP 媒体通道！不要凑合用极卡的网页降级通话，老老实实打开电脑代理客户端的 **TUN 模式** 搭配真实放通 `udp: true` 的机场节点才是享受低延迟开黑的正途。' },
      { q: '我只是个普通学生开着 Discord 语音频道和三个朋友挂机聊天打游戏两小时，大概会吃掉多少机场流量？', a: '普通高清语音通话码率仅约 `64–96 kbps`，算下来一小时语音流量大约才 **`30MB–45MB`**！哪怕整晚挂机语音 4 个小时也才消耗不到 `0.2GB`（除非同时开启 1080P/4K 高帧率实时直播游戏画面分享给队友看，高画质推流屏幕共享每小时消耗才可能接近 1.5GB–3GB）——正常挂语音极其省流！' },
    ],
  },
  {
    id: 'ART-234',
    slug: 'github-libressl-ssl-connect-443',
    title: '`git clone` 报 `LibreSSL SSL_connect: SSL_ERROR_SYSCALL` 或 443 超时三步定位',
    summary: '全网搜索排名长期霸榜的第一大开发者日常崩溃错误：**`fatal: unable to access \'https://github.com/...\': LibreSSL SSL_connect: SSL_ERROR_SYSCALL in connection to github.com:443`**（或者 `OpenSSL SSL_read: Connection was reset`）！用三步法把“没走代理直接撞墙 Reset”、“协议头错填 `https://` 连本地端口”以及“历史残留失效代理港”逐一查清干净解决。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'git LibreSSL SSL_connect 443',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '这行红字报警究竟说明 Git 卡在了哪里？',
        paragraphs: [
          '当你在终端满怀希望地按下 `git clone https://github.com/...` 或者 `git push` 时，屏幕跳出令人绝望的 **`LibreSSL SSL_connect: SSL_ERROR_SYSCALL`（macOS 经典报错）** 或 **`OpenSSL SSL_connect: SSL_ERROR_SYSCALL` / `Recv failure: Connection was reset`（Windows/Linux 经典报错）**，甚至干脆卡几十秒后抛出 `Failed to connect to github.com port 443: Timed out`。',
          '翻译成人话：**Git 底层发起的 `libcurl` 向目标端发出了 TLS 加密握手（ClientHello），但还没来得及完成 SSL 密钥协商，数据包就已经被无情阻断撕毁（重置 RST）或者根本连错了本地代理端口格式！** 九成九触发的原因精确落在以下三点之一：**1. 终端压根就没走你的代理软件（即使开了系统开关，绝大多数终端里的 `git` 并不理会桌面系统代理！直接拿你家宽带裸奔撞向 `github.com:443` 遭到周期性重置）；2. 以前在 `~/.gitconfig` 手欠配了一套早已死掉的老代理端口号（比如还指着两年前卸载的 `1080`），导致本地一直撞错墙；3. 把给 Git 配的代理协议写成了 `https://127.0.0.1:7897` 而非本地实际监听着的明文 `http://127.0.0.1:7897`！**',
        ],
        bullets: [
          '致命细节区分：**`SSL_ERROR_SYSCALL`** 在本地直连时出现代表半路直接遭重置断流；若在确认走代理瞬间立马报 `wrong version number` 甚至秒出错，十有八九是你把本地端口协议头错填成了 **`https://`**！',
        ],
      },
      {
        heading: '三步定位与干净彻底解决 Git 443 SSL 错误的操作指令集（Bash）',
        paragraphs: [
          '按照下列三步一查到底，既保证全 GitHub 仓库拉取如飞，又绝对不弄断公司内网或国内 Gitee 仓直连。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Git clone 报 SSL_ERROR_SYSCALL / 443 超时的三步排查与精准修复（Bash）',
          code: `# 第一步：查出当前到底有没有冲突残留过期的全局代理设置或环境代理！
git config --global --get-regexp "http.*proxy"
env | grep -i proxy

# 第二步：若发现有失效旧全局代理如 127.0.0.1:10809，立刻清理它避免误导：
# git config --global --unset http.proxy
# git config --global --unset https.proxy

# 第三步：最优雅且彻底的定向修复——【仅针对 github.com 域走你当前活跃的本地端口 7897（注意前缀必是 http://！）】
git config --global http.https://github.com.proxy http://127.0.0.1:7897

# 若存在代理服务器间歇网络极微抖动引发巨大仓库拉一半报 HTTP/2 流重置，也可视情况启用稳固的 HTTP/1.1：
# git config --global http.version HTTP/1.1`,
        },
      },
      {
        heading: '万一不想每次换个代理软件改一遍端口、或者拉巨大历史仓依然报错怎么办',
        paragraphs: [
          '面向需要频繁切换环境与拉取数 GB 巨型 Monorepo 的同学，以下两条长期最佳实践非常管用。',
        ],
        bullets: [
          '方案 A（打开桌面核心全流 `TUN` 模式 + 彻底清空 Git 内部写的固定代理口）：如果你桌面习惯常驻开着可靠的 `TUN` 虚拟网卡，就把上面配过的固定 `http.https://github.com.proxy` 删干净让一切回归自动，在三层由系统无感透明接管并按规则直连内网 GitLab、专线拉 GitHub！',
          '方案 B（迁移关键大仓库用 SSH 协议走 443 端口）：大型项目走基于 HTTPS 的浅克隆容易在长传输过程因流缓冲出错；在 `~/.ssh/config` 给 `github.com` 配通 `HostName ssh.github.com` + `Port 443` + `ProxyCommand` 走 SSH 拉取往往对大文件增量更加皮实抗断！',
        ],
      },
    ],
    references: [
      { title: 'Git Reference: git-config HTTP Proxy & SSL Options', url: 'https://git-scm.com/docs/git-config' },
      { title: 'GitHub Docs: Troubleshooting Connectivity & SSH over HTTPS 443', url: 'https://docs.github.com/en/authentication/troubleshooting-ssh/using-ssh-over-the-https-port' },
    ],
    internalLinks: [
      { label: '在 ~/.ssh/config 配好 ProxyCommand 通过本地端口走 SSH 连 GitHub', href: '/articles/linux-ssh-proxycommand-nc-socat/' },
      { label: '解决配置好代理后 Git Push 认证弹窗依然卡死的 GCM 修复指南', href: '/articles/git-credential-manager-oauth-proxy/' },
      { label: '为什么千万不要轻易运行 git config --global http.sslVerify false', href: '/articles/tls-mitm-self-signed-cert-red-flags/' },
    ],
    faqs: [
      { q: '为什么我在网上老博客看见别人说只要运行一句 `git config --global http.sslVerify false` 就再也不报 `SSL_connect` 错误了，这个方法能用吗？', a: '不仅大错特错甚至极其危险！首先，遇到 `LibreSSL SSL_connect: SSL_ERROR_SYSCALL` 绝大部分压根是因为**没走对代理被拦截重置连接，压根没握手成功收到服务器证书**——此时关掉 `http.sslVerify false` 连一点毛用都没有照样报错！其次，全局彻底取消验证开源代码库 TLS 证书等于在任何公共 Wi-Fi 下向中间人打开后门允许别人往你拉取到本地编译的开源源码里偷偷插后门！严禁运行 `sslVerify false`，老实查对代理地址并设好 `http://127.0.0.1:<端口>` 才是真解法。' },
      { q: '我在 `git config` 设置 `http.https://github.com.proxy` 的时候，需要专门再设置一遍 `https.https://github.com.proxy` 吗？', a: '不必多余设置，甚至会误写报错！在 Git 的官方配置规范命名空间里，无论是拉取 `http://` 还是 `https://` 协议的远程仓库，所使用的底层配置段落顶级名**统一都叫 `http.*`**（例如 `http.proxy`、`http.https://github.com.proxy`），`https://github.com` 仅仅是中间作为域名条件路径的字符串。写清 `http.https://github.com.proxy` 这一条即全权生效。' },
    ],
  },
  {
    id: 'ART-235',
    slug: 'chatgpt-1020-429-cloudflare-loop',
    title: 'ChatGPT 频繁弹出 1020 / 429 与人机验证循环？出口 IP 切换、清 Cookie 与 WebSocket 排查',
    summary: '在用 ChatGPT / OpenAI 网页或接口时，明明节点通畅，屏幕却反复给你跳 **Error 1020 Access Denied**、**429 Too Many Requests**、或者无穷无尽点不完的 Cloudflare Turnstile 人机勾选转圈循环！彻底拆解三项原因并给出“选洁净低拥挤节点 + 清孤立凭证 + 防分流分裂”的化解三招。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C7',
    hubPath: '/troubleshoot/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'ChatGPT 1020 429 修复',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '理解三个典型报错：被地域盾挡（1020）、并发池挤爆（429）与状态分裂死循环',
        paragraphs: [
          '在使用 ChatGPT 或其它部署了高强度 Cloudflare WAF 的平台时，三类提示往往对应截然不同的背后信号：**1. `Error 1020: Access Denied`**：这是 Cloudflare 边缘防火墙一条明确的硬规则直接按下了拒绝键——最常见原因为**你当前选用的出口节点恰好落在不被允许的地区（例如香港出口！）、或者该共享 IP 段短时触发了规则组拦截黑名单**；**2. `HTTP 429 Too Many Requests` / “Something went wrong”**：要么是同一时间有太多共享同一出口公网 IP 的其他陌生用户正在狂刷同一个接口把单 IP 限流配额挤爆，要么是你自己的浏览器与本地并发扩展瞬间发了过多重试并发；',
          '**3. 最让人抓狂的“点完人机框勾选 -> 转两圈 -> 弹回再让你点人机框”无限循环**：除了所用出口节点污染过高外，极常见元凶正是 **客户端跨节点分流不一致（会话分裂）**——比如浏览器加载主站 `chatgpt.com` 走了新加坡一号节点，但随后发出的验证资源 `challenges.cloudflare.com` 或媒体静态 `oaistatic.com` 却掉进了香港或自动切换跑去了日本二号节点！当 Cloudflare 验证器发现“刚才是新加坡 IP 点了勾，下一秒拿着新 Token 提交答案的却是日本 IP”，安全盾一秒判你会话劫持，直接踢回起点无限循环！',
        ],
        bullets: [
          '绝对禁区：确保全部 OpenAI 与 Cloudflare 验证关联域名**百分百绝不经过香港节点**，且不要丢在自动来回换国家的 `url-test` 分组里！',
          '排查电脑系统时间误差：系统时间偏离过远同样会导致 Turnstile 挑战验证计算超时循环。',
        ],
      },
      {
        heading: '把 OpenAI 网页 + Auth 验证 + Cloudflare 人机挑战绑进同一固定静态分组配置（YAML）',
        paragraphs: [
          '确保下列域名整整齐齐同坐一条船（例如统一指向核心 #11 闪跃或 #1 环球梯支持良好的固定新加坡/日本/美西单一稳健节点，不混搭任何其他地区！）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '消除 ChatGPT 网页验证循环与会话分裂的完整关联域统一锁定规则（YAML）',
          code: `proxy-groups:
  # 严格手选固定地区节点（推荐新加坡 / 日本 / 美西中低拥挤度线路，忌自动高频切换）
  - name: "OpenAI-Fixed-Exit"
    type: select
    proxies:
      - "SG-Fixed-02"
      - "US-Fixed-02"
      - "JP-Fixed-02"

rules:
  # 务必覆盖全部身份认证、静态载体与 Cloudflare 验证网关同走单一节点，绝不劈裂！
  - DOMAIN-SUFFIX,chatgpt.com,OpenAI-Fixed-Exit
  - DOMAIN-SUFFIX,openai.com,OpenAI-Fixed-Exit
  - DOMAIN-SUFFIX,oaistatic.com,OpenAI-Fixed-Exit
  - DOMAIN-SUFFIX,oaiusercontent.com,OpenAI-Fixed-Exit
  - DOMAIN-SUFFIX,auth0.com,OpenAI-Fixed-Exit
  # 注意：如遇严格验证死循环，可临时将下面这一条一并锁进同组保证验证会话IP百分百绝对同一！
  - DOMAIN-SUFFIX,challenges.cloudflare.com,OpenAI-Fixed-Exit`,
        },
      },
      {
        heading: '切换干净节点之后的“清 Cookie + WebSocket 刷新”完整复原动作',
        paragraphs: [
          '很多朋友切完干净节点依然弹 `1020` / 验证循环，全是因为浏览器本地存着刚才坏掉的旧 `cf_clearance` Cookie 与滞留连接池！',
        ],
        bullets: [
          '第一步（清死连接池）：点完上面节点切换到较冷门、干净的新加坡二号或美西固定节点后，在桌面端 Zashboard 面板把 `chatgpt.com` 与 `openai.com` 的残留旧连接全部 Kick 踢关一次（或开关一次代理）。',
          '第二步（清站内凭证缓存）：在 Chrome 点击地址栏左侧小锁头图标 -> 「Cookie 和网站数据」-> 彻底清除 `chatgpt.com` 与 `openai.com` 缓存数据；再开启一个无痕窗口测试登录验证是否一秒顺滑丝畅！',
          '第三步（核查扩展干扰）：确认没装乱修改 `User-Agent`、或者疯狂高频刷新页面的自动插件，同时保持浏览器 WebSocket 连接在 `TUN` / 系统代理下畅通无阻（OpenAI 实时对话强依赖 HTTPS 与 WSS 长链）。',
        ],
      },
    ],
    references: [
      { title: 'Cloudflare Docs: Error 1020 Access Denied & WAF Turnstile Verification', url: 'https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1020/' },
      { title: 'OpenAI Help Center: Supported Countries and Access Troubleshooting', url: 'https://help.openai.com/en/articles/7947663-supported-countries' },
    ],
    internalLinks: [
      { label: '对比高要求账号同理操作：Anthropic Claude 固定单国出口防封纪律', href: '/articles/claude-strict-risk-single-exit-discipline/' },
      { label: '如果使用实时语音功能遇到连接超时：LiveKit WebRTC UDP 打通配置', href: '/articles/openai-sora-realtime-voice-udp-ports/' },
      { label: '六层故障排查决策树：快速梳理系统网络与代理状态', href: '/articles/six-layer-troubleshooting-decision-tree/' },
    ],
    faqs: [
      { q: '为什么我在规则里面把 `challenges.cloudflare.com` 也绑死进了 `OpenAI-Fixed-Exit`，那我平时浏览普通香港或国内加速网站遇到 Cloudflare 验证盾的时候怎么办？', a: '好问题！对于日常普通网站来说，`challenges.cloudflare.com` 走哪个正常的海外通用分流节点（如新加坡、美国或香港）都能顺畅出题做验证——**关键原则只在于：验证页面加载那一刻用的出口 IP 必须跟它正在保护的那个主网站（比如 `chatgpt.com`）处于同一条出口路径**！所以把主流经常用的常规海外网和 `challenges.cloudflare.com` 尽量共同保持在同一组支持地区节点里（甚至不用把常规站点放香港而用新加坡），最不容易出现主站走美国、验证框却走香港导致的分流撕裂循环！' },
      { q: '我在同一个核心机场面板下，试了 1 号香港不行（报错 1020），切去它里面的日本 01 偶尔也 429，该怎么挑选成功率最高的节点？', a: '香港是全线官方屏蔽地区（必报 1020/不支持）；至于日本 01 / 新加坡 01，由于绝大多数默认用户习惯直接顺手点排在最前面第一个节点，并发极其拥挤易跳 429 与验证！往列表下方挑取**编号偏后（如日本 03/04、新加坡冷门线、或美西专线节点，或者明确标注支持 AI/流媒体的优化组节点）**，往往瞬间丝滑到零验证秒过！' },
    ],
  },
];
