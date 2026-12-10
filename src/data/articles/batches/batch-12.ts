import type { PillarArticle } from '../pillars-part1';

export const BATCH_12_ARTICLES: PillarArticle[] = [
  {
    id: 'ART-174',
    slug: 'node-delay-urltest-vs-handshake-rtt',
    title: '对比 ICMP Ping、TCPing、HTTP 204 URL-Test 与真实 TLS 建连延迟的测量误差',
    summary: '很多用户打开客户端看见一排绿油油的 `18ms` 数字却连网页都半天刷不开，而有的节点显示 `140ms` 点开居然秒载入！从物理包与协议握手次数拆解 **ICMP Ping / TCPing / 明文 HTTP 204 / 全链 HTTPS TLS 204** 四代延迟测试数值的欺骗性与真实物理误差。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/diagnostics/',
    diagramId: 'DIAG-30',
    primaryKeyword: 'TCPing URL-Test 延迟 区别',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '四把刻度完全不同的尺子：为什么越靠前的测法越“偏乐观”',
        paragraphs: [
          '当你在终端或客户端点击“测试节点延迟”时，不同工具测量的是截然不同的网络路径片段，耗时自然差距数倍：',
          '**1. ICMP Ping (`ping` 命令)**：如果面向机场国内入口机器跑，测到的**仅仅是你家电脑到国内入口机（如深圳/上海）的纯国内往返延时**（比如 `15ms`），连国境门还没摸到！而且大量路由器主动降级处理或限制 ICMP 回显。**2. TCPing（只测三次握手前两步）**：它只测客户端连机场入口端口打开了没（完成 `SYN -> SYN-ACK`），依旧停在第一跳中转门口，对后面跨境专线堵没堵、海外落地机活没活着一无所知！**3. 明文 HTTP `204` (`http://.../generate_204`)**：真正把包穿过了专线并送到海外代理落地服务器出网取到了测试网页头（包含完整端到端 RTT），但跳过了 HTTPS 的 TLS 协商环节。**4. 真实 HTTPS TLS 204 (`https://cp.cloudflare.com/generate_204`)**：包含客户端进机场隧道、穿越海外线路并向外部目标完成一次完整 `TLS 1.3` 加密握手的 **真实端到端网页建连延迟（常是前面假数字的 2–3 倍，却最贴合浏览器真实首帧体会！）**。',
        ],
        bullets: [
          '千万别上当的两个假象：1. 开启 Fake-IP 时跑命令行 `ping google.com` 看到 `0.2ms`——纯属本机回环假象；2. 老面板里用本地 `TCPing` 算出的绿字延迟 `20ms`——可能连机场国内入口之后的国际线都彻底断了它依然报 20ms 绿灯！',
          '唯一靠谱核心标准：**统一全部用 `https://` 前缀的 `URL-Test`（并配 `expected-status: 204`）来观测可用性与真延迟！**',
        ],
      },
      {
        heading: '用 `curl -w` 一行指令同时测清 TCP、TLS 与真实 TTFB 分段延迟',
        paragraphs: [
          '在自己的安全终端直接穿透当前本地代理端口跑一遍时间分解探针，瞬间看清耗时究竟卡在“本地进入口”还是“远程去目标”这一段。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '分解真实穿透代理链路的 TCP / TLS / TTFB 全阶段精确耗时（Bash）',
          code: `# 通过本地代理端口 7897 实测到达 Cloudflare 测试点各个真实阶段的时间分布
curl -x http://127.0.0.1:7897 -s -o /dev/null \\
  -w "1.本地代理建立连接: %{time_connect}s\n2.TLS全握手(至远端): %{time_appconnect}s\n3.首字节返回TTFB: %{time_starttransfer}s\n4.总计耗时: %{time_total}s\n" \\
  https://cp.cloudflare.com/generate_204`,
        },
      },
      {
        heading: '理解数字后的实务习惯：低延迟 ≠ 高并发稳态速率',
        paragraphs: [
          '测出一个真实且漂亮的 `85ms` HTTPS TTFB 只是入门筛选条件，平时观测节点表现还需搭配两项认知。',
        ],
        bullets: [
          '区别开延迟（RTT）与吞吐带宽（Throughput）：一条线路晚高峰 `80ms` 延迟极低，但若总出口塞满导致发生 3% 丢包，你看 4K 一样不停转圈；反之，一条 `150ms` 的稳健美西专线零丢包大带宽，流畅拉满 4K 视频毫无压力。',
          '容忍 `20ms` 内波动不必反复折腾切节点：人类日常网页操作对 `40ms` 与 `65ms` 之间的差距几乎毫无体感，把重心放到连接不断流与无高倍率异常计费上（如核心 #11 闪跃 1× 倍率透明架构）。',
        ],
      },
    ],
    references: [
      { title: 'curl Manpage: Write-Out Timing Variables (time_connect vs time_starttransfer)', url: 'https://curl.se/docs/manpage.html#-w' },
      { title: 'Mihomo URL-Test Expected-Status Documentation', url: 'https://wiki.metacubex.one/config/proxy-groups/url-test/' },
    ],
    internalLinks: [
      { label: '为什么开了 Fake-IP 后 ping 显示 198.18.0.x 且只有 0.1ms', href: '/articles/fake-ip-198-18-range-and-ping-illusion/' },
      { label: '手把手识破网上的伪造高分机场测速截图', href: '/articles/wiki-fake-speedtest-image-forensics/' },
      { label: '如果真遇到全绿字低延迟但网页死活打不开怎么办', href: '/articles/green-ping-but-cannot-open-webpage/' },
    ],
    faqs: [
      { q: '为什么用 Clash/Mihomo 桌面客户端按一次测速按钮，有时候第一下点测出来显示 `350ms`，紧接着再点一下就变成了 `80ms`？', a: '第一次点击测速时包含了新建那条连接到境外机场落地节点的首次握手开销（甚至可能包含触发机场边缘域名初次解析或开启一次远端 TLS 1.3 完整建连耗时）；而在几十秒内立即点第二次测速，如果客户端或中间链保持着一定冷启动或路由表已缓存预热，往往显示出更贴近纯稳态连接的 RTT。看真实稳定水平建议晚高峰间隔几分钟多测两次取稳态值。' },
      { q: '为什么我在机场看到“真连接测试（URL-Test）”和网页里自己测延迟数字不一样？', a: '要看两边的测试目标地址是不是同一台服务器！机场客户端一般测 `cp.cloudflare.com` 或 `gstatic.com`（测的是节点到最近边缘 CDN 的全链路），而如果某个测速网页去连美国东海岸源站服务器，总延时当然要多出好几十到一百毫秒。同一把尺子前后对比同一组节点才科学。' },
    ],
  },
  {
    id: 'ART-175',
    slug: 'campus-ipv6-tunnel-teredo-isatap-risk',
    title: '高校校园网仅放行 IPv6 或限制 IPv4 认证时，双栈分流的安全与流量控制边界',
    summary: '很多大学宿舍与实验室校园网对外部 IPv4 实行按流量收费甚至断开 Web 认证后仅放通免认证 **原生 IPv6**！剖析校园网环境使用纯 IPv6 代理/隧道免流的实际边界、可能遭遇的安全审计合规隐患以及防误耗校园网 IPv4 付费账单的分流策略。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/dns-ipv6/',
    diagramId: 'DIAG-27',
    primaryKeyword: '校园网 IPv6 代理 注意事项',
    relatedBrandIds: ['jilian', 'huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '高校校园网的特殊双栈规则与早年过渡协议陷阱',
        paragraphs: [
          '中国多数高校校园网接入中国教育和科研计算机网（CERNET / CERNET2）时常常设置一个独有计费特性：**IPv4 出校网络往往严格绑定登录认证计费按月限 GB 收费，而校内与 CERNET2 原生公网 IPv6 则往往免费不计入付费额**（甚至部分校园在未完成 Web 门户验证时照样放通局部 IPv6 访问）。',
          '早期教程常教学生靠 Windows 自带极老旧不稳定的 `Teredo` / `ISATAP`（在纯 v4 上包虚拟 v6 或反向封装过渡协议）去蹭网，这不仅在 2027 年大多已经被校园网核心交换机主动丢弃或限死，还容易让学校内网暴露多余安全漏洞。而在现代环境下，若学生尝试连接核心商业机场，需要清楚认清 **绝大多数以国内 BGP 三网 IPv4 为入口的核心机场（包括 IEPL/IPLC 商用专线入口）走的仍然是常规的 IPv4 国内中转 IP！** 这意味着，在宿舍走正规机场依然算入校园网基础 IPv4 出口总流量配额（如果校园网本身对纯 IPv4 限了每月 30GB，你的机场包月买到 300GB 也受限于校园网本身上限）！',
        ],
        bullets: [
          '合规防冲突铁律：严禁在校园网及实验室网络内私自架设面向外人开放的中转服务器、或未经网管允许强行用多拨/虚假 MAC 窃取他人校园网免费认证！',
          '节省校园网 IPv4 计费额度实操：充分利用本地开源镜像与校内资源（如高校自建的 `mirrors.*.edu.cn` 软件镜像站、校内 Git 与高清 PT 站）并保证它们全数配置为 `DIRECT` 且保留 **纯原生 IPv6 优先通行**，只把不可直连的海外学术论文与编程文档流量经由核心专线走出去！',
        ],
      },
      {
        heading: '高校网络兼顾校内/高校镜像高速直连 IPv6 与海外安全分流模板',
        paragraphs: [
          '如果宿舍已经办理好正常的合规校园宽带账号，利用下面这条规则策略把校内域（`*.edu.cn`）及主流高校软件镜像库全部牢牢锁定 `DIRECT` 直连免流与直连免代理，既保住了校内内网资源访问又帮自己省下宝贵的科研包月流量！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '校园网专用防错杀校内系统与国内高校科研资源直连分流配置（YAML）',
          code: `dns:
  fake-ip-filter:
    - "+.edu.cn"
    - "+.local"
    - "10.*.*.*"
    - "172.16.*.*"

rules:
  # 1. 所有教育网及高校教务系统、校内图书馆与高速镜像站点优先放行纯直连
  - DOMAIN-SUFFIX,edu.cn,DIRECT
  # 2. 学术常用数据库注意按需区别：校内已买授权的国内/IP直认学校IP数据库务必设为直连，否则跳出校外机场IP直接提示无权下载PDF！
  - DOMAIN-SUFFIX,cnki.net,DIRECT
  - DOMAIN-SUFFIX,wanfangdata.com.cn,DIRECT
  # 3. 海外纯粹开放/境外科研检索走稳健专线组
  - DOMAIN-SUFFIX,scholar.google.com,Main-Proxy
  - DOMAIN-SUFFIX,arxiv.org,Main-Proxy`,
        },
      },
      {
        heading: '校园网最易遇到的 Web 认证门户弹不出与校内数据库失效排查',
        paragraphs: [
          '在高校使用笔记本或平板电脑开启代理之后，每逢断线重连和查论文最易碰见这两类窘境。',
        ],
        bullets: [
          '教务网/知网提示“您当前不在校园网 IP 范围内，请付费购买文章”：因为学校买的知网、IEEE 或 Elsevier 学校图书馆集体授权识别的是你宿舍的 **校园网源 IP**！你在代理配置规则里如果不小心开启了“全局代理（Global）”或者把本可校内认证直连下载 PDF 的出版商域名放进了机场节点出口，出版社服务器看到你从香港机场飞来就会当成校外散客收费！具体学术工作流分流见专门学术配比篇。',
          '插上网线连不上校园认证门户页面：上电进实验室连接有线网先别开 TUN 或系统代理！先用浏览器正常打开校园网认证网关 IP 登录通过验证，等确认百度正常秒开再拉起代理客户端。',
        ],
      },
    ],
    references: [
      { title: 'RFC 5569: IPv6 Rapid Deployment on IPv4 Infrastructures (6rd) & Legacy Risks', url: 'https://www.rfc-editor.org/rfc/rfc5569' },
      { title: 'IETF RFC 4380: Teredo Tunneling IPv6 over UDP through NATs', url: 'https://www.rfc-editor.org/rfc/rfc4380' },
    ],
    internalLinks: [
      { label: '学术工作流精准规则表：IEEE / Scholar / Zotero / Sci-Hub 直连代理配比', href: '/articles/academic-zotero-scholar-ieee-split-rules/' },
      { label: '在需要通过认证门户的网络环境（酒店/校园Wi-Fi）的正确操作顺序', href: '/articles/captive-portal-hotel-wifi-login-trap/' },
      { label: '极连云 ¥9.9/60GB 等高性价比轻量学生科研月付方案解析', href: '/articles/jilian-9-9-trojan-entry-scenarios/' },
    ],
    faqs: [
      { q: '学校宿舍如果拉断了校园网计费线、只开着免付费的纯 IPv6，为什么很多核心 20 家商用机场订阅连不上或连很慢？', a: '因为商用 IEPL/IPLC 机场主打三网宽带及高兼容性跨网架构，绝大多数国内中转入口服务器分配并只对外开放标准 IPv4 地址（少数自建纯 IPv6 实验节点除外）。如果宿舍物理层面完全拦截或断开了一切 IPv4 外联（只通纯 IPv6 且无 NAT64），纯 IPv4 地址的入口确实无法直接触达；这种情况下正常保持基础校园网账号通畅搭配极连云 ¥9.9 或环球梯 ¥19 才是靠谱长期科研方案。' },
      { q: '为什么学校校园网在夜里偶尔断网强制重拨后，我明明已经用浏览器在登录页连好了校园网，后台还跑着的代理软件还是连不上外网？', a: '因为很多代理工具的 TUN 接管和缓存 DNS 记住了未认证前被校园网劫持门户返回去的假网关结果，或者在断网瞬间老连接全部死锁。断网重认证之后在客户端点击一下「重启内核」或重新开关一次系统代理/TUN 即可立竿见影清除假缓存。' },
    ],
  },
  {
    id: 'ART-177',
    slug: 'cline-roo-code-vscode-proxy-routing',
    title: 'VS Code 插件 Cline / Roo Code 联网与多模型 API（OpenAI/Claude/Gemini）路由配置',
    summary: '面向重度使用开源 AI 编程扩展 **Cline** 与 **Roo Code** 的全栈工程师！彻底解决在开着 VS Code 编码时出现的“Extension Host 忽略系统代理报 ECONNREFUSED”、“大模型推理流断线报错”以及既要用海外官方模型又需低延迟调本地 Ollama/内网接口的分流配置指南。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-35',
    primaryKeyword: 'Cline Roo Code 代理配置',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '为什么网页端能流畅聊 Claude，VS Code 里的 Cline / Roo Code 却老是报网络超时',
        paragraphs: [
          'VS Code 扩展（如极其热门的自主代理型插件 Cline 与 Roo Code）运行在一个独立隔离的后台 Node.js 子进程 **Extension Host** 之中！即使你在 Windows/macOS 系统打开了普通“系统代理”，或仅仅在 VS Code 右下角设置里勾选过一些基础选项，Node.js 原生的 `fetch` (`undici`) 或某些第三方模型 SDK 库在没有显式接管三层 TUN 的情况下，经常彻底忽略系统代理直接裸奔发起请求——瞬间在网络接口撞墙报 **`fetch failed` / `APIConnectionError` / `Timeout`**！',
          '参照上方 **`DIAG-35` AI 工具链隔离模型图**，更深一层的痛点在于 **“多模型异构并存与长连接稳定性”**：你可能希望在同一个工作区里一会调 `Anthropic Claude`（需要绝对固定单一美国或新加坡低风控落地 IP！）、一会调 `Google Gemini`（严格要求非香港地区出口！）、一会又切换回跑在本地 `127.0.0.1:11434` 的本地大模型 `Ollama` 或国内 API 聚合服务。如果在 VS Code 全局死填代理且忘了写精细 `NO_PROXY` 或直接开 `url-test` 乱切机场节点，不是本地 Ollama 连不上报错，就是每聊五分钟遭 AI 平台拦截踢下线！',
        ],
        bullets: [
          '关键设置层 1（VS Code 原生设置）：打开 `settings.json` 精准配置 `"http.proxy"`、`"http.proxySupport": "override"` 以及最重要的 `"http.noProxy"` 排除本地模型口。',
          '关键设置层 2（终端与系统环境变量对齐）：Cline/Roo Code 执行自主终端命令时拉起的 Sub-shell 与 Node.js 22+ 需靠系统 `HTTP_PROXY` + `NO_PROXY` 以及开启 `NODE_USE_ENV_PROXY=1` 才能百分百畅通。',
        ],
      },
      {
        heading: 'VS Code `settings.json` 与 Mihomo AI 专属不漂移端口完美协同配置',
        paragraphs: [
          '强烈推荐在 Mihomo 使用我们前文介绍过的 `listeners` 为 AI 研发单独绑定一个固定地区的稳固端口（如 **`127.0.0.1:7891`** 永久锁死在 **#11 闪跃美国或新加坡固定非自动测速节点**！），接着在 VS Code 的配置中直接写死指向该专属固定安全口：既不影响电脑全局香港极速上网看文档，又完美确保 Cline 与 Claude/Gemini 会话全程稳如泰山！',
        ],
        codeBlock: {
          lang: 'json',
          title: 'VS Code settings.json 对接专用 AI 隔离代理端口同时保留本地模型直连（JSON）',
          code: `{
  "http.proxy": "http://127.0.0.1:7891",
  "http.proxyStrictSSL": true,
  "http.proxySupport": "override",
  "http.noProxy": [
    "localhost",
    "127.0.0.1",
    "*.local",
    "192.168.0.0/16"
  ]
}`,
        },
      },
      {
        heading: '遇到 Cline 流式输出一半断连或调用内部 MCP 工具失败的两项快速修复',
        paragraphs: [
          '配完代理后，如果遇到跑大文件重构长输出报错或拉不出结果，逐一检查下面两处设置。',
        ],
        bullets: [
          '关闭一切可能随时踢断长连接的自动切线开关：如使用 sing-box 务必保证所在出站策略设置 `interrupt_exist_connections: false`，并使用手动 `select` 锁死单一优质美国/日本/新加坡节点（严禁用香港出口连 Gemini 与 Claude！）。',
          '本地运行 MCP (Model Context Protocol) 工具卡住：`http.noProxy` 里的 `127.0.0.1` 和 `localhost` 绝对不可漏填，否则 Cline 在调用运行于本地回环口的外部辅助服务或本地认证服务时会先打往远端美西代理节点绕一圈然后报 `502`！',
        ],
      },
    ],
    references: [
      { title: 'Visual Studio Code Official Docs: Network Connections & Proxy Setup', url: 'https://code.visualstudio.com/docs/setup/network' },
      { title: 'Cline Official GitHub Repository & API Troubleshooting', url: 'https://github.com/cline/cline' },
    ],
    internalLinks: [
      { label: 'Node.js 22/24 原生 fetch 不读 HTTPS_PROXY 的解决开关', href: '/articles/nodejs-undici-env-http-proxy-agent/' },
      { label: '利用 Mihomo listeners 开出专门锁死美国/日本的 7891 端口', href: '/articles/mihomo-listener-multi-inbound-isolation/' },
      { label: '2027 AI 工具链开发与安全审计专栏首页', href: '/ai/' },
    ],
    faqs: [
      { q: '我在桌面端开了系统代理甚至全量 TUN 模式，VS Code 里面还是用改 `http.proxy` 吗？', a: '如果已经稳妥开启了电脑全局 **TUN 模式** 且规则集把 `anthropic.com` / `openai.com` / `googleapis.com` 都精确送去固定美/新专线组，那 VS Code 的网络设定留空直接跟着三层虚拟网卡走通常也能跑通！但专设一个锁在固定静态线路端口 `7891` 的 `"http.proxy"` 最大好处在于：你平时在外面浏览器依然可以随心所欲把电脑主力总开关留在低延迟的香港节点甚至随时临时切一下线路，**彻底互不干扰，永远不用担心误切换把正在写代码的 Claude 对话弄断或者被香港出口误拒！**' },
      { q: '为什么我在 Cline 选用了本地部署的 `Ollama` 或国内大模型 API，配完 `"http.proxy"` 之后居然全报错连不上了？', a: '如果你连的是国内直连模型 API（如阿里云百炼、DeepSeek、智谱等），配置里填的 `"http.proxy": "http://127.0.0.1:7891"` 若这个 `7891` 是强行直达美国端口且没有在 `sub-rules` 放通国内网，会把你原本国内直连的大模型请求硬绕道美西再回来甚至遭拦截！要么把 `7891` 设成走 `sub-rules`（国内直连、国外锁美区），要么把对应国内 API 域名一并添进 VS Code `http.noProxy` 列表里！' },
    ],
  },
  {
    id: 'ART-178',
    slug: 'aider-opencode-cli-proxy-workflow',
    title: '开源终端编程助手 Aider 与 OpenCode 环境变量代理及 Git 自动提交联调规范',
    summary: '极客命令行编程利器 **Aider** (基于 Python httpx/litellm) 与新兴 Go/TS 终端神器 **OpenCode** 在执行自动代码生成与 Git Commit 时如何顺畅跨越网络阻碍并安全联调，同时避开在终端里误挂全量代理撞上国内内网仓库或本地工具阻塞。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-35',
    primaryKeyword: 'Aider OpenCode 代理',
    relatedBrandIds: ['shanyue', 'huanqiuti'],
    sections: [
      {
        heading: '命令行 AI 工具的双重网络流：LLM 流式接口 + 本地 Git/LSP/OAuth',
        paragraphs: [
          '相比于图形化 IDE 插件，**Aider** 与 **OpenCode** 直接运行在用户的 Shell 终端（PowerShell / Zsh / Bash）里面，一头通过 HTTPS/SSE 长流连向 OpenAI/Anthropic/Gemini/OpenRouter，另一头高频调用本地 `git`、`ctags` / 语言服务器甚至本地 Ollama 与测试脚本验证代码。',
          '正因身处 Shell 环境，几乎所有 CLI 编程助手都老老实实遵循标准的 POSIX 代理环境变量（`HTTPS_PROXY`、`HTTP_PROXY`、`NO_PROXY`），但实践中依然高频爆发两大经典事故：**事故一：Aider 跑 Python `httpx` 库时遇到配置了 `ALL_PROXY=socks5://...` 却在本地环境缺了 `socksio` 包当场抛出 `ImportError: Using SOCKS proxy, but the \'socksio\' package is not installed` 崩溃！** **事故二：用完 OAuth 网页授权或运行端到端本地 Playwright 本地测试 `http://localhost:3000` 时，忘记写 `NO_PROXY` 导致本地测试流量一头扎进代理端口 `502 Bad Gateway`！**',
        ],
        bullets: [
          '黄金规避准则 1：**CLI 工具尽量优先赋给标准的 `http://127.0.0.1:7891` 到 `HTTP_PROXY`/`HTTPS_PROXY` 而不要轻易把未经封装的裸 `socks5://` 扔进 `ALL_PROXY`！**绝大多数 Python HTTP 客户端与 Node.js 库对 HTTP CONNECT 代理兼容性是零额外依赖、百分百开箱稳通的！',
          '黄金规避准则 2：任何终端AI会话中 **`NO_PROXY="localhost,127.0.0.1,::1"` 永远与 `HTTPS_PROXY` 成对写齐**！',
        ],
      },
      {
        heading: '一键进入干净 AI CLI 研发环境的 Shell 封装脚本与 Git 防绕道对齐',
        paragraphs: [
          '与其每次全天候把整个终端口死死绑着全局代理环境变量导致平白干扰日常局域运维命令，把 AI 代理环境变量收拢进一个小巧按需包裹函数（Wrapper）里是极客的最爱做法。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '在 ~/.zshrc 或 ~/.bashrc 封装极简零污染 AI 终端启动命令（Bash/Zsh）',
          code: `# 在 Shell 中定义一个干净的快捷函数，只针对当次运行的 Aider / OpenCode 注入 AI 隔离代理口 (如 7891)
ai-dev() {
  HTTP_PROXY="http://127.0.0.1:7891" \\
  HTTPS_PROXY="http://127.0.0.1:7891" \\
  NO_PROXY="localhost,127.0.0.1,::1,192.168.0.0/16,10.0.0.0/8" \\
  NODE_USE_ENV_PROXY=1 \\
  "$@"
}

# 使用示范（完全不污染平时同一终端里其它 ssh、docker、curl 本地指令！）:
# ai-dev aider --model sonnet
# ai-dev opencode`,
        },
      },
      {
        heading: 'Aider / OpenCode 联调 Git 自动推送与国内模型混合使用的注意事项',
        paragraphs: [
          '自动代码修改提交并不可怕，结合国内私有库或混合多模型调度时保持以下两条界限即可安心放飞效率。',
        ],
        bullets: [
          '不要因为运行了 `ai-dev` 就顺带让内置 Git Push 冲进不匹配的代理去推公司内网 GitLab：提前把内网公司仓库前缀写进 `NO_PROXY`（如 `.corp.internal`），或者关闭 Aider 自动推送仅留本地自动 commit，推代码由干净常规窗口操作。',
          '若报 `SSL: CERTIFICATE_VERIFY_FAILED` 错误：绝对不要乱改系统全局禁用 SSL 校验！检查是不是写错了代理协议（比如写成了 `https://127.0.0.1:7891` 而本地代理端口实际上是明文 `http://` 接入），或者在公司防火墙抓包环境才需配对 `REQUESTS_CA_BUNDLE` / `SSL_CERT_FILE`。',
        ],
      },
    ],
    references: [
      { title: 'Aider Official Documentation: Environment Variables & Proxy Setup', url: 'https://aider.chat/docs/config/dotenv.html' },
      { title: 'Python HTTPX Official Proxy Support & SOCKS5 Requirement (socksio)', url: 'https://www.python-httpx.org/advanced/proxies/' },
    ],
    internalLinks: [
      { label: 'AI CLI 登录时 http://localhost/callback 被代理卡死修复', href: '/articles/ai-oauth-localhost-callback-bypass/' },
      { label: 'VS Code 扩展示例 Cline / Roo Code 隔离配置', href: '/articles/cline-roo-code-vscode-proxy-routing/' },
      { label: 'Antigravity IDE 及研发工作流代理架构专栏', href: '/articles/antigravity-ide-network-proxy-setup/' },
    ],
    faqs: [
      { q: '为什么我在 Windows PowerShell 给 Aider 设置 `$env:ALL_PROXY="socks5://127.0.0.1:7897"` 后提示缺 `socksio` 直接报错退出，换成 `http://127.0.0.1:7897` 就好了？', a: '这正是 Python 生态核心依赖库 `httpx` 的明确限制：`httpx` 开箱仅直接原生内置 HTTP 代理连接器（对应你代理客户端混合口 `mixed-port` 提供的 `http://` 协议口），如果遇到环境变量指明 `socks5://`，它强制要求所在虚拟环境额外安装了 `httpx[socks]` (`socksio`)！而 Mihomo / sing-box / Verge 提供的 `mixed-port` 本身就是“同时完美识别 HTTP 和 SOCKS5 请求的混合入口”，所以 CLI 工具永远优先写 `HTTP_PROXY=http://127.0.0.1:7897` 与 `HTTPS_PROXY=http://127.0.0.1:7897`，不仅零报错还免去了局部 DNS 漏水困扰！' },
      { q: '我在脚本里加上了 `NODE_USE_ENV_PROXY=1` 这一句主要是给哪个工具吃的？', a: '这一行专门服务于基于新版 **Node.js 22.21+ / 24** 构建的现代 TypeScript/JS CLI 工具（例如部分用 JS 写的终端助手或扩展组件）！早期 Node.js 原生全局 `fetch()` 根本无视系统环境变量 `HTTPS_PROXY`，必须靠传入明确开关 `NODE_USE_ENV_PROXY=1` 或写 `EnvHttpProxyAgent` 才能正常生效读取！' },
    ],
  },
  {
    id: 'ART-179',
    slug: 'mcp-remote-sse-streamable-http-proxy',
    title: 'MCP (Model Context Protocol) 远程 SSE / Streamable HTTP 服务出站走代理配置',
    summary: '紧跟 2026–2027 年 MCP 生态演进！详解如何区别本地 `stdio` 管道型 MCP Server 与需要通过公网穿越代理的远程 **SSE / Streamable HTTP** 服务端，排查连接 1 分钟长流被意外掐断以及如何保障局部进程精确吃到隔离 AI 代理通道。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-35',
    primaryKeyword: 'MCP Server Streamable HTTP 代理',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: 'MCP 的三种传输模式：哪些需要代理、哪些绝对不许碰代理',
        paragraphs: [
          '随着 Anthropic 牵头制定并迅速统一各家主流 AI IDE 的 **Model Context Protocol (MCP)** 成为智能体挂载外部工具的标准接口，开发者经常在本地配置文件（如 `mcpServers` JSON）里混挂十几个插件：其中有操控本地文件与数据库的本地工具，也有直连海外 SaaS（如 GitHub、Linear、Notion、Stripe 官方云端 MCP Server）的远程接入点。',
          '从网络层看，MCP 严格界定为两大物理部署方式：第一是 **`stdio` 本地子进程模式**（本地由宿主 IDE 启动一段命令并靠标准输入输出通信——这种连接本身不经过代理网卡，**但该子进程自己在内部如果又要发网络请求，如 `npx`/`uvx` 临时下载包或插件向远端发 fetch，就极依赖继承宿主机的 `HTTPS_PROXY` 环境变量！**）；第二是远程网络服务模式——包括早期的 **HTTP + SSE (Server-Sent Events)** 与 2025–2027 现代规范主力取代它的 **Streamable HTTP**！后者在跨越代理隧道发往海外远程服务器时，不仅要求请求走对地区代理口，更要求代理内核及底层网关**决不能在几十秒空闲等待工具调用结果的窗口期把保持长连接流直接掐死！**',
        ],
        bullets: [
          '必须避免“本地监听 MCP 被代理劫持”：如果开发者自己用 Docker 或本地 Python 在 `http://127.0.0.1:8000/mcp` 跑了一个本地 Streamable HTTP MCP 服务端，宿主机客户端务必将其放入 `NO_PROXY=127.0.0.1,localhost`！',
          '确保远程 MCP 与核心 AI 模型的地域关联一致：部分云端 SaaS MCP 对来源 IP 地区敏感，与主大模型尽量共享同一稳妥海外专线组（而非一个走香港一个走美国导致跨区 token 警报）。',
        ],
      },
      {
        heading: '在 MCP 配置 JSON 中精确为 `stdio` 子进程按需传透代理环境变量',
        paragraphs: [
          '针对通过 Node (`npx`) 或 Python (`uvx`) 启动、自身需要穿过代理去海外抓资料（如 Fetch/Brave Search/GitHub MCP）而外层宿主机并未开全局 TUN 的情形，直接在其 `env` 块单独注入变量最稳妥安全。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'MCP Server 配置为单个需要出海拉取的工具精准注入本地代理环境及 NO_PROXY（JSON）',
          code: `{
  "mcpServers": {
    "remote-docs-fetcher": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-fetch"],
      "env": {
        "HTTP_PROXY": "http://127.0.0.1:7891",
        "HTTPS_PROXY": "http://127.0.0.1:7891",
        "NO_PROXY": "localhost,127.0.0.1,::1",
        "NODE_USE_ENV_PROXY": "1"
      }
    }
  }
}`,
        },
      },
      {
        heading: '远程 SSE / Streamable HTTP 连上两分钟后频繁报 `Connection closed` 排障法',
        paragraphs: [
          '当你的 IDE 连接一台云端部署的远端 Streamable HTTP MCP 服务时经常突然中断，十有八九踩到了下面两大长流超时陷阱。',
        ],
        bullets: [
          '第一查机场节点与本地路由的空闲长连接切换：切勿将连接着远程 MCP 的专线组绑在带 `url-test` + `interrupt_exist_connections: true` 的高频漂移分组上，应设为稳定不频繁跳转的 `select` 节点；另外普通中转通道一般对于纯静默半小时毫无数据包的心跳长流可能回收 NAT 状态，正规支持 Streamable HTTP 服务端与规范网关需配合 SSE 心跳保活（如定期发送 `: ping` 注释帧）。',
          '第二查反向代理超时及缓冲：若这是你自己在海外自建托管的 Nginx/Cloudflare 背后 MCP Server，务必在 Nginx 关闭 `proxy_buffering off;` 并调大 `proxy_read_timeout 3600s;`，否则不是代理机场断了，而是你自己的 Nginx 把慢速思考等待里的流式返回直接缓冲死锁或 60 秒踢断了！',
        ],
      },
    ],
    references: [
      { title: 'Model Context Protocol (MCP) Official Specification: Transports (Stdio & Streamable HTTP)', url: 'https://modelcontextprotocol.io/specification/2025-03-26/basic/transports' },
      { title: 'Node.js Official Documentation: NODE_USE_ENV_PROXY & EnvHttpProxyAgent', url: 'https://nodejs.org/api/cli.html#node_use_env_proxy1' },
    ],
    internalLinks: [
      { label: '深度处理 Node.js 22/24 原生 fetch 忽略环境变量的真正修复代码', href: '/articles/nodejs-undici-env-http-proxy-agent/' },
      { label: 'AI 长代码流式 SSE 输出中断的代理链路超时全排障', href: '/articles/ai-streaming-sse-buffering-timeout/' },
      { label: 'AI 工作流开发链、IDE 与云代理实战专栏', href: '/ai/' },
    ],
    faqs: [
      { q: '为什么我在桌面已经打开了客户端的「系统代理」，通过 `npx -y @modelcontextprotocol/...` 拉起 MCP 工具时还是拉不动包直接卡住？', a: '虽然 `npm` / `npx` 自己会试着找一点配置，但当你的 MCP 客户端宿主（如 Claude Desktop、Cursor 或某些 IDE）从系统图形界面双击图标启动时，它往往根本没继承到终端里的代理环境变量！按照上文 JSON 直接写明 `HTTPS_PROXY` 进 `"env"` 对象（或者提前开启客户端的系统级 TUN 虚拟网卡，并且预先给 `npm config set proxy http://127.0.0.1:7897` 设好），立刻丝滑秒起！' },
      { q: '远程连接自己搭在海外的 MCP 服务使用 SSE / Streamable HTTP，安全性方面有什么注意事项？', a: '严禁把不带鉴权 Token（Bearer Token / API Key）的远程 MCP HTTP 接口直接裸露在公网上任人调用，特别是能读写仓库、操作数据库或查内网的 MCP Server；另外经过外部代理接入远程 SSE 时，通信必须使用合规有效域名的 `https://` TLS 加密传输。' },
    ],
  },
  {
    id: 'ART-180',
    slug: 'huggingface-git-lfs-resume-low-mult',
    title: '用 `hf_transfer` / `huggingface-cli` 与 Git LFS 拉取大模型权重断点续传与低倍率分流',
    summary: '面对动辄 15GB–80GB 的开源大模型权重文件（`.safetensors` / `.gguf`），一次传输断线或错用高倍率节点直接让人崩溃且掏空机场流量！教你开启 Rust 高速引擎 **`hf_transfer`**、支持断点续传的 `huggingface-cli` 与精准指向 1× 倍率节点的低成本下载工作流。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'HuggingFace 模型下载 代理省流',
    relatedBrandIds: ['shanyue', 'feiv', 'yunjixiexian', 'huanqiuti'],
    sections: [
      {
        heading: '拉大模型绝对忌讳直接 `git clone` 甚至死扛单线程直下',
        paragraphs: [
          '刚入坑微调或本地部署大模型的同学常常直接复制一条 `git clone https://huggingface.co/...`，结果等了一个小时下载到 95% 突然因为机场节点抖动报错中断——老版本或配置不当的 `git-lfs` 不仅没有直观的分块并行拉取与完整速率控制，重新拉一遍有时简直像从头吃掉双倍机场流量！更可怕的是如果当前你随手选在一个 `2×` 或 `3×` 倍率的冷门节点，拉个 40GB 模型面板当场蒸发 120GB，包月套餐原地归零！',
          '科学高效的工业级大模型拉取规范包含三大黄金要素：**第一，弃用脆弱的传统 `git clone` 大文件方式，全面改用官方 Python CLI (`huggingface-cli` / 最新 `hf`) 结合基于 Rust 编写的多协程并发加速引擎 `hf_transfer`**（或者配合支持优雅断点续传的多块拉取工具），不仅能无视长距离 BDP 限制瞬间吃满专线千兆带宽，而且每一块分片都带有完善本地临时状态断点记录，即便中途断开也能精确续上不重花冤枉流量！**第二，在规则层面专门将 `huggingface.co` 与底层真正存储大权重的 CDN 域 `*.hf.co` / `cas-bridge.xethub.hf.co` 显式指向固定 `1×` 透明大包线路（典型如 #11 闪跃明确的 1× 架构，或 #10 飞V 380GB/800GB、#3 云界线 150GB 大配额低单 GB 节点）！**',
        ],
        bullets: [
          '认清核心重头域名：`huggingface.co` 只负责返回元数据和页面索引，真正吞掉几十 GB 流量的大文件二进制对象托管在 **`cdn-lfs.huggingface.co`、`cdn-lfs-us-1.huggingface.co` 以及新版 **`cas-bridge.xethub.hf.co` / `*.xethub.hf.co` / AWS CloudFront CDN**！分流规则必须把这组 LFS 域一起绑死进明确选定的低倍率大容量专线口！',
          '算好预算账再按下回车：如果一个月固定需要拉取一两套 70B 参数模型（动辄 ~40–140GB），切忌拿着 ¥15 的 50GB 小包硬上，提前评估好流量容量直接采用大包套餐（或确认国内已有同步完善且直连加速可信校验完备的合规公开镜像后把镜像域名直连 `DIRECT` 节省配额）。',
        ],
      },
      {
        heading: '开启 `hf_transfer` Rust 极速下载引擎与指定安全代理操作实战命令',
        paragraphs: [
          '安装并打开 `HF_HUB_ENABLE_HF_TRANSFER=1` 之后，Rust 多线程传输引擎自动读取本地 `HTTPS_PROXY` 环境变量全速拉取（注意目前新版 `hf_transfer` 支持标准 HTTP 代理并在断线控制与并发表现极佳，若需要极强断点进度提示与限速亦可配合常规模式或 aria2）。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '安装 huggingface_hub + hf_transfer 并走独立高配低倍率端口高效拉取权重（Bash）',
          code: `# 1. 在独立 Python 虚拟环境安装官方客户端与 Rust 高速引擎 hf_transfer
pip install -U "huggingface_hub[hf_transfer]"

# 2. 注入本地代理 (如专用 1x 倍率高速节点监听的 7897 口) 并激活 Rust 多线程拉取
export HTTP_PROXY="http://127.0.0.1:7897"
export HTTPS_PROXY="http://127.0.0.1:7897"
export HF_HUB_ENABLE_HF_TRANSFER=1

# 3. 精准只拉取需要的模型格式权重（例：排除冗余 .bin 老权重仅下 .safetensors 和配置文件），极度省流！
huggingface-cli download Qwen/Qwen2.5-7B-Instruct \\
  --exclude "*.bin" "*.pth" \\
  --local-dir ./models/Qwen2.5-7B-Instruct`,
        },
      },
      {
        heading: '拉取超大模型防封断、省一半流量的两大精细技巧',
        paragraphs: [
          '学会使用通配符过滤（`--include` / `--exclude`）是立省 50% 机场流量的最简单技巧。',
        ],
        bullets: [
          '只下你真正需要的那一种格式：GitHub / HuggingFace 上许多主流开源仓库会同时在目录里存了一份老的 PyTorch `.bin`、一份新的 `.safetensors`、甚至还附带好几个量化版本的 `GGUF`！如果不加 `--exclude` 或 `--include` 整仓全拉，14GB 的模型硬给你下回来 50GB！下载量化 GGUF 模型时，直接用 `--include "*.Q4_K_M.gguf" "config.json" "tokenizer*"` 精准按文件名拿走一个即可！',
          '遇到极老版本 `hf_transfer` 在高延迟不稳定链路出现小错误时：新版本 `huggingface_hub` 默认标准下载器自身就具备强健的分块断点续传能力（且支持自动恢复）；遇到极个别的代理协议兼容冲突，临时设 `HF_HUB_ENABLE_HF_TRANSFER=0` 用稳定经典模式即可继续完美接着之前的 `.incomplete` 临时文件进度跑完。',
        ],
      },
    ],
    references: [
      { title: 'Hugging Face Hub Docs: Download Files & hf_transfer Fast Downloads', url: 'https://huggingface.co/docs/huggingface_hub/guides/download' },
      { title: 'GitHub huggingface/hf_transfer Rust Acceleration Engine', url: 'https://github.com/huggingface/hf_transfer' },
    ],
    internalLinks: [
      { label: '核心 20 家 380GB/800GB/300GB 大包套餐对比：飞V vs 浪网 vs 闪跃', href: '/articles/feiv-2022-veteran-vs-langwang-30-tier/' },
      { label: '为什么下了 30GB 权重文件面板扣了 90GB：倍率反向计算公式', href: '/articles/high-multiplier-download-bill-reverse-math/' },
      { label: '本地运行 Ollama / vLLM 如何兼顾代理拉模型与局域网零延迟', href: '/articles/ollama-vllm-pull-and-api-isolation/' },
    ],
    faqs: [
      { q: '用上面指令里的 `--local-dir` 下载到一半我手动按下 `Ctrl+C` 停止或者电脑断网了，下次原样再敲一遍命令会重头下吗？', a: '不会重头吃流量！`huggingface_hub` 在新版缓存逻辑中会在下载目录生成 `.cache/huggingface/download/` 锁与 `.incomplete` 部分分块文件，只要你没有删掉这些缓存临时目录并再次原样执行下载命令，它会通过校验范围自动从刚才中断的字节位置接上继续往下拉完！' },
      { q: '为什么明明我配了 Mihomo 全局规则把 `huggingface.co` 送进了低倍率高速大包口，但真正开始下模型那一刻我一看连接面板跑得飞快的域名不是 `huggingface.co` 而是 `xethub.hf.co` 或 `cloudfront.net`？', a: '因为 HuggingFace 官网域名自身仅负责处理 HTTP API 请求，并立即通过 HTTP `302 Redirect` 把十几 GB 的权重文件正式下载重定向到它们的后端分布式对象存储（`cas-bridge.xethub.hf.co` / `cdn-lfs*.hf.co` / CloudFront S3 签名直链）！因此你在 Mihomo 配置分流规则组时，必须同步纳入 `DOMAIN-SUFFIX,hf.co` 与 `DOMAIN-SUFFIX,huggingface.co`（注意谨慎覆盖 CloudFront 大流量以免分错方向，或使用客户端专门针对拉模端口如 7897 隔离策略），才能把真正大流量稳定导进你预期的 1× 节点里。' },
    ],
  },
  {
    id: 'ART-181',
    slug: 'ollama-vllm-pull-and-api-isolation',
    title: '本地跑 Ollama / vLLM 时如何让拉取模型走代理而局域网 API 调用保持高速直连',
    summary: '痛点拆解：为了在 Linux 服务器用 `ollama pull` 拉下海外最新权重，管理员往 `ollama.service` 写了 `HTTPS_PROXY`，结果局域网其它电脑去连它的推理接口或它内部互相请求突然走代理兜圈甚至全部卡死！手把手给出服务代理精准隔离与 `NO_PROXY` 全防呆模板。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'Ollama 拉模型 代理设置',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '把代理写进守护进程环境变量时的两大常见“连坐翻车”',
        paragraphs: [
          '在 Ubuntu / Debian 等大模型推理工作站上，**Ollama** 作为开机后台系统服务（`ollama.service`）跑在后台并默认监听 `11434` 端口；**vLLM** 同样常借着 Docker 容器或 Python 进程在启动初期向 HuggingFace 拉取权重并在运行阶段暴露高速本地 OpenAI 兼容接口（`8000` 端口）。',
          '很多工程师在给 `ollama.service` 配置代理时直接随手丢了一行 `HTTPS_PROXY=http://192.168.1.2:7897` 却漏写了完备的 **`NO_PROXY`**，更忘记“**谁调用模型谁才要设不走代理**”的双边对称事实！如果只顾着让服务端拉权重走代理，却在客户端（例如同一台机器上跑的 Cline、OpenWebUI 或 Python LangChain 终端里）也全盘挂着 `HTTP_PROXY` 却没把 `127.0.0.1,localhost,192.168.1.0/24` 写清免代理——结果你在自己机子上调用本地 GPU 跑推理，请求居然先拐进旁路由机场代理机房被拒绝或者死等超时返回 `502 Bad Gateway`！',
        ],
        bullets: [
          '服务端侧（Ollama / vLLM 拉权重）：需要通过 systemd override 给 `ollama.service` 注入 `HTTPS_PROXY` 与完整内网 `NO_PROXY`，并且记得每次修改完毕必须 `systemctl daemon-reload && systemctl restart ollama` 才真实生效（终端 `export` 对后台 systemd 服务毫无作用！）。',
          '调用端侧（WebUI / Cline / Python SDK）：所有请求向本地 `11434` 或局域网工作站 `192.168.x.y:8000` 的调用端必须明确在 `NO_PROXY` 覆盖该局域网段，彻底做到物理直连零延迟！',
        ],
      },
      {
        heading: '正确配置 `ollama.service` systemd 代理且不伤内网通信的标准文件',
        paragraphs: [
          '使用官方推荐命令 `sudo systemctl edit ollama` 打开局部 Drop-in 覆盖文件（不要直接去死改系统包的原始 `/lib/systemd/system/ollama.service`，防止以后 `apt/curl` 升级官方软件一秒把你的修改冲毁）。',
        ],
        codeBlock: {
          lang: 'ini',
          title: '/etc/systemd/system/ollama.service.d/override.conf — 拉模型走代理同时开放局域网 API 直连',
          code: `[Service]
# 允许内网其它开发电脑访问本机跑着 GPU 的 Ollama 接口（如不需要跨机器连可省略 OLLAMA_HOST）
Environment="OLLAMA_HOST=0.0.0.0:11434"
# 仅让后台拉取模型权重(registry.ollama.ai / cloudflare R2)走可靠低倍率专线代理
Environment="HTTP_PROXY=http://127.0.0.1:7897"
Environment="HTTPS_PROXY=http://127.0.0.1:7897"
Environment="NO_PROXY=localhost,127.0.0.1,::1,192.168.0.0/16,10.0.0.0/8"`,
        },
      },
      {
        heading: 'vLLM 容器化加载本地预先下载好的离线权重避免开机反复抢代理（推荐工作流）',
        paragraphs: [
          '对于生产级 GPU 节点运行 `vLLM`，最干净彻底的隔离原则甚至根本不需要给核心推理服务本身长年挂载对外代理通道。',
        ],
        bullets: [
          '先拉取、后离线纯洁运行：前面用带代理的独立下载容器或命令行工具（`hf_transfer`）把完整模型权重下载固化到本地高速 NVMe `/models/Qwen-32B/` 目录；接着在起 vLLM 容器或命令时**直接传给本地路径并附带 `--disable-log-requests` / 不传入外网代理变量**（甚至设为离线模式 `HF_HUB_OFFLINE=1` `TRANSFORMERS_OFFLINE=1`），让推理服务启动秒级起飞且彻底免疫外部任何网络波动与机场依赖！',
          '检查是否真正在吃代理拉模型：执行 `ollama pull llama3.2` 时另开终端用 `journalctl -u ollama -f` 及代理桌面端 `Connections` 实时观察是否看见对 `registry.ollama.ai` 与 Cloudflare R2 域的高速连接建立。',
        ],
      },
    ],
    references: [
      { title: 'Ollama Official FAQ: Using Ollama Behind a Proxy', url: 'https://docs.ollama.com/faq' },
      { title: 'vLLM Documentation: Offline Loading & Environment Variables', url: 'https://docs.vllm.ai/en/latest/getting_started/quickstart.html' },
    ],
    internalLinks: [
      { label: '配合用 hf_transfer 并发断点续传把模型权重高效落盘到本地', href: '/articles/huggingface-git-lfs-resume-low-mult/' },
      { label: 'VS Code Cline 连接本地 Ollama 同时调云端大模型设置', href: '/articles/cline-roo-code-vscode-proxy-routing/' },
      { label: '为什么本地调用 OAuth 与回环 API 极容易被代理误截', href: '/articles/ai-oauth-localhost-callback-bypass/' },
    ],
    faqs: [
      { q: '为什么我在终端运行 `export HTTPS_PROXY=http://127.0.0.1:7897` 后再敲 `ollama pull`，拉模型速度还是只有几十 KB 甚至连不上？', a: '极高概率是因为你在同一台机子上其实早就运行了后台系统服务形态的 **`ollama.service` 守护进程**！你在终端敲的 `ollama pull` 命令行不过是一个“给后台服务传话的小遥控器”，真正联网干苦力活去拉模型数据包的是后台那个以系统默认干净环境运行的 `ollama` 守护进程！它完全看不见你临时终端里的 `export`。必须严格使用上面提到的 `systemctl edit ollama` 配完 `override.conf` 后重启服务才管用！' },
      { q: '配置 `HTTPS_PROXY` 去拉 Ollama 模型的时候，我需要担心机场的流量倍率或者把本地聊天对话发去机场吗？', a: '第一，所有你用局域网或本地机连上本地 Ollama `11434` 端口的问答对话全部发生在你自己主机显卡内存之中，**0 字节出你家门**，完全不经过任何机场（前提是调用客户端的 `NO_PROXY` 里配对了 `localhost,127.0.0.1` 与内网段）！第二，只有在你主动执行 `ollama pull` 从海外模型库下载新模型文件时才会消费一次对应体积流量——因此建议拉几百兆至几十 GB 模型时，专门选连至核心明确 1× 倍率低价主力（如 #11 闪跃或 #3 云界线 / #10 飞V）防止意外高倍率损耗。' },
    ],
  },
  {
    id: 'ART-182',
    slug: 'langchain-langgraph-httpx-async-proxy',
    title: 'Python LangChain / LangGraph / OpenAI SDK 异步客户端 (`httpx.AsyncClient`) 代理写法',
    summary: '编写 AI Agent、RAG 流水线或并发压测脚本时，为什么有时候环境变量改了却依然报证书/超时错，或者需要在同一个 Python 进程里让模型 A 走固定美西代理 Port 7891、国内数据库直连或另一个 API 走日本口？提供最新版 `httpx >= 0.28` 原生 `proxy` 写法与 OpenAI SDK 显式注入规范。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'LangChain httpx AsyncClient 代理',
    relatedBrandIds: ['shanyue', 'huanqiuti'],
    sections: [
      {
        heading: '别再用废弃报错的 `proxies={}` 老字典了：`httpx 0.28+` 与现代 SDK 破坏性改动',
        paragraphs: [
          '在 2024 年底至今的 Python AI 生态升级中，全系主力框架（包括官方 `openai` SDK v1.x+、`anthropic` SDK、`langchain-openai` 与 `langgraph`）底层已全面抛弃老式同步阻塞的 `requests`，彻底统一到支持极致协程异步并发的 **`httpx`** 上！随之而来踩中最多开发者的一颗大雷就是：**在 `httpx 0.28.0+` 重大版本之后，官方彻底移除了早年的复数形式参数 `proxies={...}`，强行统一收口为单数形式 `proxy="http://..."`（或借助 `mounts={}` 做协议级精确分路由）**！很多老博客直接粘贴 `httpx.AsyncClient(proxies=...)` 在最新 Python 环境跑起来直接甩出 `TypeError: Client.__init__() got an unexpected keyword argument \'proxies\'`！',
          '更深层的多Agent架构工程需求在于：一个 LangGraph 工作流往往同时包含发给国外官方大模型的高并发请求，以及需要直连本地企业向量库 `Qdrant`/`Milvus`、国内嵌入模型或回调接口的步骤。依靠全局 `os.environ` 粗糙改变整条 Python 进程的环境极其脆弱，通过显式传参构建隔离的 **`http_async_client = httpx.AsyncClient(proxy=...)`**，不仅能精准按节点指派独立代理端口，还能精细掌控并发连接池 `limits` 与长流读取 `timeout` 不被代理超时中断！',
        ],
        bullets: [
          '版本明确标注提醒：**`httpx < 0.28` 旧版兼容 `proxies=` 字典，而生产现代推荐 `httpx >= 0.28` 必须写法为 `proxy="http://127.0.0.1:7891"`**（单字符串，或针对不同 Scheme 分流使用 `mounts={"https://": httpx.AsyncHTTPTransport(proxy="http://...")}`）！',
          '显式关掉全局环境继承污染：`trust_env=False` 可让专门负责连国内内网或国内百炼模型的特定客户端完全无视宿主机可能误挂着的各种乱七八糟代理环境变量！',
        ],
      },
      {
        heading: 'OpenAI SDK / LangChain `ChatOpenAI` 显式注入 `httpx.AsyncClient` 标准代码（Python）',
        paragraphs: [
          '以下 Python 范例演示最严谨干净的生产级代码——将海外大模型显式绑去独立稳定 AI 端口 `7891` 且设定充裕流式等待超时（`read=180.0s` 防止深度思考推理等待断流），而本地向量数据库/本地客户端显式置 `trust_env=False` 保持 0 代理干扰直连！',
        ],
        codeBlock: {
          lang: 'python',
          title: '为 OpenAI / LangChain ChatOpenAI 注入隔离级 httpx.AsyncClient 代理模板（httpx >= 0.28）',
          code: `import httpx
from openai import AsyncOpenAI
from langchain_openai import ChatOpenAI

# 1. 构造显式绑定特定 AI 出口端口（例: Mihomo 锁死美国/新加坡 7891）的独立异步 HTTP 客户端
#    注意 httpx >= 0.28 使用单数 proxy= 参数；长思考/深度推理务必放宽 read timeout！
ai_http_client = httpx.AsyncClient(
    proxy="http://127.0.0.1:7891",
    timeout=httpx.Timeout(connect=10.0, read=180.0, write=30.0, pool=10.0),
    limits=httpx.Limits(max_connections=100, max_keepalive_connections=20),
)

# 2. 原生 OpenAI / Anthropic 异步 SDK 使用显式客户端
openai_client = AsyncOpenAI(
    api_key="sk-replace-me",
    http_client=ai_http_client,
)

# 3. LangChain / LangGraph 直接无缝传入复用同一连接池
llm = ChatOpenAI(
    model="gpt-4o",
    api_key="sk-replace-me",
    http_async_client=ai_http_client,
)

# 4. 反之，如果同一脚本里有必须绝对直连公司内网/本地部署服务，用 trust_env=False 免受环境变量干扰:
local_direct_client = httpx.AsyncClient(trust_env=False)`,
        },
      },
      {
        heading: '异步高并发协程退出防泄漏与 SOCKS5 依赖补全排错',
        paragraphs: [
          '当你在 FastAPI 或 LangGraph 应用里自行管理 `httpx.AsyncClient` 实例生命周期时，切记避开下面两项常见线上错误。',
        ],
        bullets: [
          '避免在每个独立小函数调用中反复新建关闭 `AsyncClient`：每回新建销毁不仅没法复用外层 TLS 会话白白浪费 1–2 个 RTT 握手，还会在高并发下积压本地 Socket 端口甚至偶发未关闭协程泄露告警！应当在 FastAPI `lifespan` 或全局单一上下文中复用同一个池，退出时 `await ai_http_client.aclose()`。',
          '若想在 `proxy=` 里写 `socks5://127.0.0.1:7897`：请事先跑一遍 `pip install "httpx[socks]"` 确保 `socksio` 到位；如果像上面示范这样直接走客户端 `mixed-port` 提供的标准的 **`http://127.0.0.1:7891`**，一字节额外依赖都不需要且稳如老狗！',
        ],
      },
    ],
    references: [
      { title: 'HTTPX Official Documentation: HTTP Proxying (proxy vs mounts & AsyncClient)', url: 'https://www.python-httpx.org/advanced/proxies/' },
      { title: 'LangChain Python API Reference: ChatOpenAI http_async_client', url: 'https://python.langchain.com/api_reference/openai/chat_models/langchain_openai.chat_models.base.ChatOpenAI.html' },
    ],
    internalLinks: [
      { label: 'Node.js 22/24 开发者的痛点：fetch 不读 HTTPS_PROXY 的 EnvHttpProxyAgent 用法', href: '/articles/nodejs-undici-env-http-proxy-agent/' },
      { label: 'AI 流式长输出中途断连：排查 HTTP/2 心跳与读超时上限', href: '/articles/ai-streaming-sse-buffering-timeout/' },
      { label: 'uv / poetry / pip 现代 Python 工具链安装加速全攻略', href: '/articles/python-uv-poetry-pip-venv-proxy/' },
    ],
    faqs: [
      { q: '为什么我在用 `langchain_openai.ChatOpenAI` 跑多线程非异步（同步调用 `.invoke()`）时，传了 `http_async_client` 却报错或者还是没走代理？', a: '要注意同步与异步严格匹配！当你运行普通同步调用 `.invoke()` 时，SDK 内部消费的是 **`http_client=httpx.Client(proxy=...)`**（同步客户端参数）；只有当你运行异步协程 `await llm.ainvoke()` 或 `LangGraph astream` 时，SDK 才真正使用你传进去的 **`http_async_client=httpx.AsyncClient(proxy=...)`**！如果是混合同步和异步同时调用的复杂老代码，推荐把两者都一并构造传进去或用环境变量统一接管。' },
      { q: '在 Anthropic 官方 Python SDK (`AsyncAnthropic`) 中也是这么传 `http_client` 吗？', a: '是的！自 Anthropic SDK v0.x 现代化重构以后（与 OpenAI 同源生成风格保持极高一致），`AsyncAnthropic(api_key=..., http_client=httpx.AsyncClient(proxy="http://127.0.0.1:7891"))` 同样直接原封支持注入定制的 `httpx.AsyncClient` 实例，且同样建议把 `read` 超时放宽到 `180s` 以上以免长推理思考期间触发本地读断线！' },
    ],
  },
  {
    id: 'ART-183',
    slug: 'nodejs-undici-env-http-proxy-agent',
    title: 'Node.js 22/24 原生 `fetch` (`undici`) 不读 `HTTPS_PROXY`？`EnvHttpProxyAgent` 与启动开关',
    summary: '很多前端与全栈开发者发现：明明终端里 `curl` 与 `git` 飞快走着 `HTTPS_PROXY`，结果 Node.js 22/24 跑自己的 TS 脚本或 AI Agent 工具调用内置 `fetch()` 依然卡死报 `ConnectTimeoutError`！深挖内置 `undici` 默认忽视环境变量原因，给出零三方依赖原生 **`EnvHttpProxyAgent`** 与最新的 **`NODE_USE_ENV_PROXY=1`** 启动标志用法。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'Node.js fetch EnvHttpProxyAgent',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: 'Node.js 全新原生 `fetch()` 长久以来的默认大盲区',
        paragraphs: [
          '不同于老一代 `axios` 或 Python `requests` 会“顺便好心”自动读取操作系统的 `HTTP_PROXY` / `HTTPS_PROXY` 环境变量，Node.js 18+ 引入并内置的全球标准原生 `fetch()` 接口（底层核心由超高速 HTTP 客户端库 **`undici`** 驱动），长期以来在设计哲学上出于安全与可控确定性考量，**在没有任何显式配置的情况下完全彻底地无视系统环境变量里的 `HTTP_PROXY` / `HTTPS_PROXY` / `NO_PROXY`**！',
          '这就制造了无数让人挠头的工程现场：开发者在未打开系统级 TUN 虚拟网卡、只开启传统应用代理与环境变量终端里写下一句简单的 `await fetch("https://api.openai.com/...")` 测试，结果报错 `TypeError: fetch failed` 叠加底层 `ConnectTimeoutError`（直接傻傻往墙外裸连！）。随着 Node.js 步入 22 LTS 后期维护线（`v22.21.0+`）与 24+ 时代，官方终于给出了极其优雅的官方解决方案：无需额外引入沉重的 `https-proxy-agent`，直接利用 Node 内置生态的 **`EnvHttpProxyAgent`**，或在启动运行时传入官方标志 **`--use-env-proxy` / `NODE_USE_ENV_PROXY=1`**！',
        ],
        bullets: [
          '方案 1（Node 22.21+ / 24+ 零改源码启动即生效黑科技！）：在运行任何已经写死无法动源代码的第三方 Node 工具/脚本时，加上环境变量 **`NODE_USE_ENV_PROXY=1`** 或命令行参数 **`node --use-env-proxy app.mjs`**，Node 原生 `fetch()` 与内建 `http/https` 模块瞬间全域开启尊从系统 `HTTP_PROXY` / `HTTPS_PROXY` / `NO_PROXY`！',
          '方案 2（向后兼容低版本 Node 18/20/22 及代码内显式可控调度）：安装官方同门核心包 `npm install undici` 并通过 `setGlobalDispatcher(new EnvHttpProxyAgent())` 显式设置全局或单请求 `dispatcher`，精准又可控！',
        ],
      },
      {
        heading: '代码显式挂载 `EnvHttpProxyAgent` 与 `NODE_USE_ENV_PROXY=1` 实战示范（JS/Bash）',
        paragraphs: [
          '下方展示两种经过生产环境检验的标准写法：如果脚本支持自己改入口两行代码，用 `undici.EnvHttpProxyAgent` 最兼顾老旧多版本；若是闭源或第三方脚手架且机器上跑的是现代 Node 22.21+ / 24，一条开关一键起飞。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: 'Node.js 原生 fetch 自动适配 HTTP_PROXY / HTTPS_PROXY / NO_PROXY 标准范例（JS）',
          code: `// 方式 A：项目代码中显式启用 undici EnvHttpProxyAgent (需 npm install undici，兼容所有现代 Node 版本)
import { setGlobalDispatcher, EnvHttpProxyAgent } from 'undici';

// 仅需一行即可令全项目下全部标准 fetch() 自动识别并遵守 HTTP_PROXY / HTTPS_PROXY / NO_PROXY！
setGlobalDispatcher(new EnvHttpProxyAgent());

async function checkConnection() {
  const res = await fetch('https://cp.cloudflare.com/generate_204');
  console.log('Fetch status via proxy env:', res.status);
}
checkConnection();`,
        },
      },
      {
        heading: '使用 `EnvHttpProxyAgent` 与 `NODE_USE_ENV_PROXY` 的两大坑点提醒',
        paragraphs: [
          '即便搭好环境变量代理分流器，下面两处细微兼容性坑点仍常常导致排查半天找不到原因。',
        ],
        bullets: [
          '版本明确分界提示：`--use-env-proxy` / `NODE_USE_ENV_PROXY=1` 原生内置支持直到 **Node.js v22.21.0+（与 v24.0.0+）** 才正式合入主线提供！如果服务器或 Docker 镜像还在跑老 Node 20.x 或 Node 22.0–22.10，单设 `NODE_USE_ENV_PROXY=1` 会毫无效果甚至 `--use-env-proxy` 直接报错未知启动标志——老版本老老实实靠上面代码方式安装 `undici` 显式设 `EnvHttpProxyAgent`，或者干脆开启本地系统级 `TUN` 虚拟网卡！',
          '切勿往 `HTTPS_PROXY` 填 `socks5://`：`undici` 原生 `ProxyAgent` 与 `EnvHttpProxyAgent` 核心设计针对标准的 **HTTP / HTTPS CONNECT 代理协议**（比如核心代理客户端混合口 `http://127.0.0.1:7897`），直接写入不受支持的 `socks5://` 前缀会立即报协议不被支持错！',
        ],
      },
    ],
    references: [
      { title: 'Node.js Official CLI & Env Docs: --use-env-proxy / NODE_USE_ENV_PROXY', url: 'https://nodejs.org/api/cli.html#--use-env-proxy' },
      { title: 'Undici Official Documentation: EnvHttpProxyAgent & Global Dispatcher', url: 'https://undici.nodejs.org/#/docs/api/EnvHttpProxyAgent' },
    ],
    internalLinks: [
      { label: 'VS Code 扩展 Cline 与底层 Node.js Extension Host 代理设置', href: '/articles/cline-roo-code-vscode-proxy-routing/' },
      { label: 'Antigravity / AI CLI 工具本地 OAuth 回调被代理误拦截修复', href: '/articles/ai-oauth-localhost-callback-bypass/' },
      { label: '2027 AI 开发工具链与代理工程配置专栏', href: '/ai/' },
    ],
    faqs: [
      { q: '为什么我在 Windows 终端里跑 `NODE_USE_ENV_PROXY=1 node test.mjs` 报错说不认识 `NODE_USE_ENV_PROXY` 是命令？', a: '因为那是 POSIX Bash/Zsh 的行内赋值写法！在 Windows 默认 PowerShell 里面设置当次临时环境变量必须分成两行写或先赋值：`$env:NODE_USE_ENV_PROXY="1"; $env:HTTPS_PROXY="http://127.0.0.1:7897"; node test.mjs`（或者干脆用跨平台原生启动参数 **`node --use-env-proxy test.mjs`**！），还要确保 `node -v` 确认你本机的 Node 版本号确实处于支持该功能的现代版本区间。' },
      { q: '用了 `setGlobalDispatcher(new EnvHttpProxyAgent())` 之后，如果我同时在本机请求 `http://127.0.0.1:3000` 本地开发服务器它会乱走代理吗？', a: '只要记得顺便配置 `NO_PROXY="localhost,127.0.0.1"`，`EnvHttpProxyAgent` 原生内部就集成了完整的 `NO_PROXY` 通配与网段豁免检查逻辑，请求本地服务会稳稳直连跳过代理；若是没有设任何代理环境变量（未配置 `HTTP_PROXY`），它也会安全安静地直接直连。' },
    ],
  },
  {
    id: 'ART-184',
    slug: 'kubernetes-kind-minikube-helm-proxy',
    title: '本地 Kubernetes (`kind` / `minikube`) 与 `helm`、`kubectl` 拉海外镜像代理注入',
    summary: '在本地用 **kind (Kubernetes in Docker)** 或 **minikube** 搭起 K8s 微服务测试集群时最抓狂一幕：明明自己电脑外头翻墙顺滑无比，集群一拉起就开始报 `registry.k8s.io / ghcr.io ImagePullBackOff` 全线瘫痪！详述向容器虚拟节点内部精确注入宿主机代理与屏蔽 Pod/Service 内部通信的关键防死锁 `NO_PROXY`。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'kind minikube Helm 代理',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '集群节点跑在隔离容器里：为何你宿主机开了代理，里面的 `kubelet` 和 `containerd` 照样抓瞎',
        paragraphs: [
          '当工程师在笔记本跑 `kind create cluster` 或 `minikube start` 时，实际上整个 Kubernetes 控制平面与节点核心守护进程（`kube-apiserver`、`kubelet`、`containerd`）全都运行在一个隔离起来的 Docker 容器（或者虚拟节点虚拟机）内部！即使你在宿主机把代理环境变量塞满或者开着某些单层桌面系统代理，**`kind` 节点容器内部的 `containerd` 守护进程默认根本看不到你宿主机的环境，而且即使拿到了地址，容器里的 `127.0.0.1` 指的是容器自己而非外面桌面上的 Clash/Mihomo 端口**！',
          '更要命的致命隐患来自“漏配集群内网免代理列表（`NO_PROXY`）”：**一旦你在创建节点前盲目全量给 `kind` / `minikube` 注入了 `HTTP_PROXY=http://192.168.1.100:7897` 却忘记把 K8s 节点自身的 `Pod 网段 (10.244.0.0/16)`、`Service 网段 (10.96.0.0/12)`、`127.0.0.1`、`.svc` 与容器主机名加进 `NO_PROXY`**——你自己的 **`kubectl`** 跟集群 **`kube-apiserver`** 通话甚至内部微服务互调瞬间全冲出去找代理节点了，整个集群当场原地爆炸初始化超时退出！',
        ],
        bullets: [
          '精准注入两段打通：1. 对 **`kind`** 在宿主提前设好带有极完备 `NO_PROXY` 的环境变量，且代理地址写宿主机向 Docker 网桥开放的实际可达 IP（配合 Allow LAN）或利用主机侧正确映射；2. 对 **`minikube`** 则直接传官方贴心预置命令选项 `--docker-env`！',
          '别忘了 **`helm` 与 `kubectl` 本身跑在宿主机 CLI 上**：`helm repo add` / `helm pull` 拉取外部 OCI Chart 同样遵循你当下运行它的终端 `HTTPS_PROXY`！',
        ],
      },
      {
        heading: '一键部署自带完备集群内网防死锁 `NO_PROXY` 的 `kind` 与 `minikube` 启动模板',
        paragraphs: [
          '特别核查：以下指令里的 `172.17.0.1`（或获取本地 Docker 网桥实际网关/宿主机固定内网局域网 IP）需要确保你宿主机桌面代理软件已勾选「允许局域网连接 (Allow LAN)」且本机防火墙允许来自 Docker 网段接入 `7897` 端口！',
        ],
        codeBlock: {
          lang: 'bash',
          title: '本地 kind 与 minikube 集群安全注入宿主机代理拉镜像同时保护 K8s 内部通信（Bash）',
          code: `# 确定宿主机 Docker 默认网桥网关 IP（Linux 常为 172.17.0.1；Win/Mac Docker Desktop 可用 host.docker.internal）
PROXY_ADDR="http://172.17.0.1:7897"

# 1. 最核心的防死锁豁免表：涵盖 Pod网段/Service网段/宿主机/常见K8s内网后缀！
K8S_NO_PROXY="localhost,127.0.0.1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,.svc,.cluster.local,kind-control-plane"

# 方案 A：拉起 Minikube 集群（官方原生支持的完美透传参数！）
# minikube start --docker-env HTTP_PROXY="$PROXY_ADDR" --docker-env HTTPS_PROXY="$PROXY_ADDR" --docker-env NO_PROXY="$K8S_NO_PROXY"

# 方案 B：拉起 kind 集群（节点 containerd 启动前由主机当前 shell 变量继承，需保证 Docker daemon 自身或节点容器能吃入并放通）
HTTP_PROXY="$PROXY_ADDR" HTTPS_PROXY="$PROXY_ADDR" NO_PROXY="$K8S_NO_PROXY" \\
  kind create cluster --name dev-lab`,
        },
      },
      {
        heading: '集群跑起来后遭遇 `kubectl` 死连错端口或 `CoreDNS` 异常的排雷动作',
        paragraphs: [
          '如果建好集群后终端敲 `kubectl get nodes` 反而报了一个莫名其妙的代理超时或者 `503 Service Unavailable`，百分百是以下两点没隔离干净。',
        ],
        bullets: [
          '检查 `kubectl` 所在终端的 `NO_PROXY`：`kubectl` 连的本地 api-server 一般就是 `https://127.0.0.1:<随机高端口>` 或 `https://192.168.49.2:8443`（minikube）。如果在同一终端开着 `HTTPS_PROXY` 去跑 `kubectl` 却没把对应的 `127.0.0.1` / `192.168.0.0/16` 塞进当前终端环境变量的 `NO_PROXY`，`kubectl` 自己先把请求发往机场代理然后报错拒连！',
          '更干脆的无感备选思路：**在本地运行完整的透明三层 TUN（并配置将 `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` 全部列入 `tun.route-exclude-address`）且宿主机开启核心转发规则**——在物理机 Linux 上开着 TUN 接管外网流量后，很多时候连 `kind`/`containerd` 都不用手填任何代理变量就能透明把 `registry.k8s.io` 送进专线！',
        ],
      },
    ],
    references: [
      { title: 'kind (Kubernetes in Docker) Known Issues & Proxy Docs', url: 'https://kind.sigs.k8s.io/docs/user/quick-start/' },
      { title: 'Minikube Documentation: Using a HTTP/HTTPS Proxy', url: 'https://minikube.sigs.k8s.io/docs/handbook/vpn_and_proxy/' },
    ],
    internalLinks: [
      { label: 'Linux 无 Root Podman 容器与 pasta 复用宿主机代理配置', href: '/articles/linux-podman-rootless-host-proxy/' },
      { label: 'Terraform / OpenTofu Registry 拉取加速教程', href: '/articles/terraform-opentofu-provider-registry-proxy/' },
      { label: 'AI 工作流与云原生研发加速合集', href: '/ai/' },
    ],
    faqs: [
      { q: '为什么我在 Windows 或 macOS 的 Docker Desktop 上用 `kind`，按上面写了 `172.17.0.1:7897` 却怎么都超时？', a: '因为 Windows 与 macOS 上的 Docker Desktop 实质上是在后台开了一台隐藏 Linux 虚拟机运行全部容器，容器里面看到的 `172.17.0.1` 是那台隐藏 Linux 虚拟机的网关，**而不是你外面真正的 Windows/Mac 宿主机**！在 Win/Mac 上面要让容器跨进宿主机桌面，代理地址应该统一写成 Docker Desktop 官方提供的特殊网关域 **`http://host.docker.internal:7897`**（且同样记得在桌面代理客户端打开「允许局域网连接 Allow LAN」并在 `NO_PROXY` 中豁免内网网段与 `host.docker.internal`）。' },
      { q: '把 `HTTP_PROXY` 传进 `kind` 节点容器后，以后我在 `kind` 里面部署的业务 Pod 会自动继承到这些代理变量去偷跑我的机场流量吗？', a: '不会！传进 `kind` 控制层节点的 `HTTP_PROXY` 环境变量仅仅作用在底座的 **`containerd`（用来 `pull` 拉取 Kubernetes 镜像包）和 `kubelet`** 守护进程身上，绝不会自动渗透注进你跑在集群内部的业务应用程序 Pod 环境里去（除非你在具体业务的 Deployment YAML `env:` 里亲手再写一遍）。非常干净安全！' },
    ],
  },
  {
    id: 'ART-185',
    slug: 'terraform-opentofu-provider-registry-proxy',
    title: 'Terraform / OpenTofu 初始化 `registry.terraform.io` 超时？`HTTP_PROXY` 与镜像缓存配置',
    summary: '运行基础设施即代码（IaC）时执行 `terraform init` 或 `tofu init` 在国内网络常常卡在下载动辄上百兆的 `hashicorp/aws`、`cloudflare` Provider 插件直至失败！讲清标准的客户端代理环境变量注入 + 本地全局 Provider Plugin Cache（防重复拉几百兆耗流量神器）双组合！',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'Terraform init 代理设置',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '拉一个 AWS Provider 就 500MB：既要稳连 Registry，更要用 Plugin Cache 护住机场额度',
        paragraphs: [
          '不管是原生 **Terraform** 还是开源社区分支 **OpenTofu**，每当你在新文件夹启动一个基础设施工程并敲下 `terraform init` / `tofu init`，CLI 都会使用 Go 标准 `net/http` 客户端向国外核心登记处（`registry.terraform.io` / `registry.opentofu.org` 及背后的 GitHub Releases / HashiCorp Releases CDN）请求校验并下载几十到几百兆体积的 Provider 二进制文件（单单一个完整 `hashicorp/aws` Provider 解压就将近 500MB！）。',
          '虽然 Go 语言编写的 Terraform/OpenTofu 天生极其乖巧地原汁原味读取标准的 `HTTPS_PROXY` / `HTTP_PROXY` / `NO_PROXY` 环境变量，但大多数人忽视了一个极其浪费流量与时间的痛点：**每建一个新的测试子目录工程跑一遍 `init`，Terraform 默认都会往 `.terraform/` 隐藏文件夹里再次原样穿过你的机场隧道重新拉一遍几百兆的同一个 Provider 包！** 只要配上一行本地全局 **`plugin_cache_dir`** 配置（硬链接共享本地只读缓存插件），一次通过专线拉取后，以后开一百个新项目全部 `0` 字节秒初始化！',
        ],
        bullets: [
          '标准代理支持完备：`HTTPS_PROXY=http://127.0.0.1:7897`（或 `socks5://` / `socks5h://` 同样能被 Go `x/net/proxy` 原生读取），不过仍建议稳妥配置混合 HTTP 口并带 `NO_PROXY` 避让本地云或内网接口。',
          '跨版本与缓存防浪费：`TF_PLUGIN_CACHE_DIR` 一旦设好并启用，不仅省了高达 90% 的反复出国拉插件流量消耗，而且新建工区 `init` 从数分钟压缩至 `1` 秒！',
        ],
      },
      {
        heading: '配置环境变量代理与持久化 `~/.terraformrc` 本地缓存插件仓库示范',
        paragraphs: [
          '只需在你的用户主目录建立一个 `~/.terraformrc`（Windows 上对应 `%APPDATA%\\terraform.rc`）锁定共享插件缓存路径，并按需在终端带入代理起手初始化即可。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '配置 Terraform/OpenTofu 全局插件本地缓存避免重复拉几百兆耗流量（Bash）',
          code: `# 1. 建立本地共享插件仓库目录并写入配置文件，使所有工程复用同一份已下载插件！
mkdir -p ~/.terraform.d/plugin-cache
cat <<'EOF' > ~/.terraformrc
plugin_cache_dir = "$HOME/.terraform.d/plugin-cache"
disable_checkpoint = true
EOF

# 2. 如果是使用 OpenTofu，建议也同步在环境变量保留一致缓存路径并用代理执行初始化
export TF_PLUGIN_CACHE_DIR="$HOME/.terraform.d/plugin-cache"
HTTPS_PROXY="http://127.0.0.1:7897" NO_PROXY="localhost,127.0.0.1" terraform init`,
        },
      },
      {
        heading: '拉完插件执行 `terraform apply` 遇到国内/私有云 API 接口超时的 `NO_PROXY` 提醒',
        paragraphs: [
          '初始化（`init`）往往拉取境外官网包，紧接着运行 `plan` / `apply` 时如果管理的对象是国内腾讯云、阿里云甚至内网私有 PVE/ESXi，记得及时核对免代理配置。',
        ],
        bullets: [
          '管理国内或内网（Proxmox VE `192.168.x.x`）资源时：**把对应私有主机 IP 段放进 `NO_PROXY` 甚至在 `init` 结束拿到缓存之后关掉该终端窗口的 `HTTPS_PROXY`** 再跑 `plan / apply`！否则 Terraform 操控家里物理宿主机 API 时请求竟然绕去新加坡机场代理转一圈结果直接超时！',
          '遇到极老版 `plugin_cache` 提示跨文件锁竞态：若你用 CI 并行同时跑好几个 `init` 抢同一个缓存文件夹，记得把 `TF_PLUGIN_CACHE_MAY_BREAK_DEPENDENCY_LOCK_FILE=1` 或为并发队列串行化预拉，平时单机敲命令使用绝无干扰。',
        ],
      },
    ],
    references: [
      { title: 'HashiCorp Terraform CLI Configuration: Provider Plugin Cache', url: 'https://developer.hashicorp.com/terraform/cli/config/config-file#provider-plugin-cache' },
      { title: 'OpenTofu Official Documentation: CLI Environment & Proxy Usage', url: 'https://opentofu.org/docs/cli/config/' },
    ],
    internalLinks: [
      { label: 'HuggingFace 权重多协程省流拉取防重复浪费技巧', href: '/articles/huggingface-git-lfs-resume-low-mult/' },
      { label: '自托管 GitHub Actions Runner 内网环境安全代理注入', href: '/articles/github-actions-self-hosted-runner-proxy/' },
      { label: '2027 AI 开发栈与自动化运维专题', href: '/ai/' },
    ],
    faqs: [
      { q: '配置 `plugin_cache_dir` 之后，以后每个项目里的 `.terraform` 文件夹还会再占用几百 MB 硬盘吗？', a: '放心！在 Linux 和 macOS 等现代文件系统上，Terraform 默认会采用极省空间的 **文件硬链接/符号链接（Symlink）** 将你新建工程里的 `.terraform/providers/...` 直接指回到全局共享的 `~/.terraform.d/plugin-cache` 中的实体文件！也就是说，哪怕你电脑上放了 20 个相同版本的 Terraform 工程项目，硬盘空间实际也只占用了 1 份，不仅省流量而且极致省硬盘。' },
      { q: '为什么我在 Windows PowerShell 执行 `terraform init` 时已经配置了代理变量，但提示 `x509: certificate signed by unknown authority` 报错？', a: '绝大多数这类错误与 Terraform 无关，要么是因为你当前正连在公司加密审查内网（需要额外将公司自签名根证书导入 Windows 系统根证书信任库，或设 `SSL_CERT_FILE`）；要么是不小心在 `HTTPS_PROXY` 变量误填了不带明文转换的协议头，务必确保写标准的 `http://127.0.0.1:7897` 而不要误写成了 `https://127.0.0.1:7897`。' },
    ],
  },
  {
    id: 'ART-186',
    slug: 'playwright-puppeteer-isolated-proxy-pool',
    title: 'Playwright 与 Puppeteer 自动化测试/无头浏览器独立指定代理端口 (`--proxy-server`)',
    summary: '做端到端自动化 Web 测试、监控告警截屏或者数据采集时，绝不要污染整台电脑的系统全局网络设置！手把手教你在 **Playwright**（Node/Python）及 **Puppeteer** 启动参数内部极其干净优雅地精确传入独立的代理端口与鉴权凭证，还能实现不同上下文分用不同国家导出端口！',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'Playwright Puppeteer 代理配置',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '不要依赖宿主机系统代理：把出口选择权精细握在每条测试 Context 手里',
        paragraphs: [
          '当用 **Playwright** 或 **Puppeteer** 启动底层 Chromium/Firefox 自动化核心跑海外站点回归测试或抓取任务时，新手常常偷懒直接依赖电脑桌面右下方挂着的“系统代理”。这种做法一旦上了 Linux CI 容器或并行跑两个截然不同的验证任务（比如任务一需要检查网站在美国本土的页面展示，任务二同时需要验证新加坡区域的货币与语言渲染）就立刻捉襟见肘。',
          '相比之下，结合我们在前文推荐的 **Mihomo `listeners` 多端口（如 `7891` 锁美国、`7892` 锁日本、`7893` 锁新加坡）**，Playwright 官方原生在 `browser.launch()` 与更细腻轻量级的 `browser.newContext({ proxy: ... })`（可免于多次拉起整个庞大浏览器进程、只靠单核多沙盒上下文就各自换挂完全不同的独立代理端口！）上都直接提供了完善极简的 `proxy` 配置字段！而基于 Puppeteer 启动时则同样直接通过标准的 Chromium 命令行参数 `--proxy-server=...` 与 `--proxy-bypass-list=...` 原生精准注入！',
        ],
        bullets: [
          'Playwright 杀手级特性 **Per-Context Proxy（上下文级独立代理）**：只需在内存中启动 **1 个** Chromium 浏览器主进程，就能顺手分别开出绑定 `127.0.0.1:7891` 与 `127.0.0.1:7892` 的独立隐身上下文（注意在 Windows/macOS 下使用 per-context proxy 时按官方文档规范要求在最初 `launch` 阶段提前放入一个占位 `proxy: { server: "http://per-context" }` 确保引擎预先初始化代理管道！）。',
          'Puppeteer 极简参数对齐：利用 `--proxy-server=socks5://127.0.0.1:7897` 或 `http://127.0.0.1:7897`（注意 Chromium 在 SOCKS5 模式下会自动把域名解析通过隧道递交远端防泄漏，前提是配合 `--host-resolver-rules` 或正规标准 `http://` 代理！）。',
        ],
      },
      {
        heading: 'Playwright（多上下文分流出口）与 Puppeteer 标准隔离代码模板（JS）',
        paragraphs: [
          '注意下方代码严格演示了如何在 Playwright 中利用单个浏览器安全派生出互相隔离且分别走出不同出口端口号的并发测试窗口，同时附带了本地免代理豁免写法保护 `localhost`。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: 'Playwright Per-Context 独立代理端口分发 & Puppeteer 启动参数示范（JS）',
          code: `// 1. Playwright 示例：单浏览器进程派生分别走 7891(美国) 和 7892(日本) 的隔离测试上下文
import { chromium } from 'playwright';

async function runMultiRegionTest() {
  const browser = await chromium.launch({
    headless: true,
    proxy: { server: 'http://per-context' } // 占位启用各 Context 自由覆盖能力
  });

  const usContext = await browser.newContext({
    proxy: { server: 'http://127.0.0.1:7891', bypass: 'localhost,127.0.0.1' }
  });
  const jpContext = await browser.newContext({
    proxy: { server: 'http://127.0.0.1:7892', bypass: 'localhost,127.0.0.1' }
  });

  // 2. Puppeteer 等价传参方式参考：
  // puppeteer.launch({ args: ['--proxy-server=http://127.0.0.1:7891', '--proxy-bypass-list=<-loopback>'] })
  await browser.close();
}
runMultiRegionTest();`,
        },
      },
      {
        heading: '无头浏览器并发测试时遇上的“进程反查卡顿”及隐私抗风控注意点',
        paragraphs: [
          '把成百上千次无头自动测试打入本地代理核心时，记得检查这两处常见卡点，防止跑着跑着报错断网。',
        ],
        bullets: [
          '防连接及端口耗尽：如果同时开启上百个测试页面并发抓外网，记得在桌面代理客户端把之前提到的 **`find-process-mode` 务必设为 `off`**，避免高并发短连接反查卡爆系统内核进程检索！',
          'Puppeteer 传递带账号密码的代理：Chromium 命令行参数 `--proxy-server` 本身不支持在 URL 里面直接内联 `http://user:pass@ip:port` 鉴权信息！必须启动后通过 `await page.authenticate({ username, password })` 完成认证；或者就像本文范例那样连到本地受信任只绑 `127.0.0.1` 的无密内部监听转发口最为干净无痛。',
        ],
      },
    ],
    references: [
      { title: 'Playwright Official Docs: Network & Per-Context Proxy Setup', url: 'https://playwright.dev/docs/network#http-proxy' },
      { title: 'Chromium Network Proxy Command-Line Settings (--proxy-server)', url: 'https://www.chromium.org/developers/design-documents/network-settings/' },
    ],
    internalLinks: [
      { label: '配合搭建后台支撑多端口出口隔离：Mihomo listeners 用法', href: '/articles/mihomo-listener-multi-inbound-isolation/' },
      { label: '人工操作同样隔离开：Chrome 多开 Profile 绑定独立代理口', href: '/articles/browser-multi-profile-proxy-isolation/' },
      { label: '为什么高并发自动化抓测试建议把 find-process-mode 设成 off', href: '/articles/mihomo-find-process-mode-cpu-cost/' },
    ],
    faqs: [
      { q: '为什么我在 Puppeteer 的 `args` 里写了 `--proxy-server="socks5://127.0.0.1:7897"` 后，查 DNS 监测网页发现自己本地真实 DNS 好像偶尔还是漏了出去？', a: '在老版本 Chromium 规范中，`--proxy-server="socks5://..."` 的经典隐患就是如果未同步附带 `--host-resolver-rules="MAP * ~NOTFOUND , EXCLUDE 127.0.0.1"`，浏览器的异步预解析引擎有时会偷偷先用本机默认网卡发一次局部 DNS 请求试图先拿到真实 IP 再发往 SOCKS5！而如果你**直接写 HTTP 代理格式 `--proxy-server="http://127.0.0.1:7897"`**（对应核心混合端口），浏览器出于标准 HTTP CONNECT 隧道原则天生只把域名字符串交由代理服务端去远程解决——连带把 DNS 泄露一起一劳永逸封死！' },
      { q: '如果我的 Playwright 自动化脚本跑在完全没有开启本地 Mihomo 的 Linux 云端容器（比如 Docker 跑 GitHub Runner）里怎么处理？', a: '如果是为了跨区域做前端回归验证且需要在 CI 容器内运行 Playwright，切记别把私人敏感主力机场订阅写进公共仓库；可以用最小权限专门配置一个专责 CI 的干净可控静态只读配置，或者借助隔离的自托管内网 Runner 结合下篇即将讲解的安全环境隔离规范去连同宿主机内部合法出口！' },
    ],
  },
  {
    id: 'ART-187',
    slug: 'github-actions-self-hosted-runner-proxy',
    title: '自托管 GitHub Actions Runner 内网服务器走代理拉取依赖与环境变量清理规范',
    summary: '针对在公司内网或家庭私有服务器架设 **GitHub Actions Self-Hosted Runner** 自动编译打包、拉取海外 Docker 镜像与 npm/Cargo 依赖的运维需求，给出完整的 `.env` 安全环境变量注入、自动清理防凭据残留及工作区安全边界规范。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'GitHub Runner 代理配置',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '把 Actions Runner 架在境内服务器：既要稳定回传日志与拉海外依赖，又不可泄露秘钥',
        paragraphs: [
          '当你的团队需要借助本地一台大算力物理工作站跑持续集成构建测试（Self-Hosted Runner，直接对接公司内网硬件测试机或海量本地缓存盘），Runner 进程自己每分每秒都得通过长轮询向 `api.github.com` / `pipelines.actions.githubusercontent.com` 汇报心跳并领取 Job 任务，紧接着任务内部各种构建工具（`apt`、`npm`、`pip`、`docker build`、`git checkout`）又要跨出国境拉取海量的上游开源依赖包！',
          '相比于粗暴地把整台物理宿主机变成全局代理（不仅容易让同时跑在这台服务器上的其它内网办公 web 服务撞车失联），GitHub Actions Runner 官方其实早就提供了原生的局部服务配置文件 **`<runner_dir>/.env` 以及守护服务配置机制**：在运行启动注册好的 Runner 目录下写定标准代理变量后，不仅 Runner 本体核心与 GitHub 通信平稳顺畅，它启动起来执行的每一个 Workflow Step 子作业也会直接干净继承这组代理设定——并且最核心的是：**千万别在 Workflow 公共日志里意外打印出含有内部内网网关拓扑敏感密码的环境变量，且严禁在公开 GitHub 仓库随便开启自托管 Runner 接受任何陌生人的 PR 自动运行！**',
        ],
        bullets: [
          '官方专属机制：Runner 启动脚本 `runsvc.sh` 会在起跑前自动读取工作根目录下的 `.env` 文件注入变量！无需去改系统全局 `/etc/environment` 污染整台主机。',
          '安全第一警示：**绝对严禁把连接公司/个人内网带有私密代理的 Self-Hosted Runner 挂载在任何面向全互联网公开可见的 Public Repository 上**——否则任何路人提一个恶意的 Pull Request 就能直接在你的内网机子上执行任意 shell 命令直接盗取内网与代理服务凭据！',
        ],
      },
      {
        heading: '在 Runner 工作区根目录编写规范 `.env` 并安全校验服务启动（Bash）',
        paragraphs: [
          '注意在配置 `.env` 时必须附带周全的 `NO_PROXY` 网段，保障内网制品库（Nexus/Harbor）或本地 Git 内网端直连速度不受任何减损。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '为私有内网 GitHub Actions Runner 配置专属独立 .env 代理且安全挂载为 systemd 服务（Bash）',
          code: `# 假设 Runner 安装路径为 /opt/actions-runner，代理监听于内网专门出口 192.168.10.2:7897
cat <<'EOF' > /opt/actions-runner/.env
http_proxy=http://192.168.10.2:7897
https_proxy=http://192.168.10.2:7897
HTTP_PROXY=http://192.168.10.2:7897
HTTPS_PROXY=http://192.168.10.2:7897
no_proxy=localhost,127.0.0.1,192.168.0.0/16,10.0.0.0/8,172.16.0.0/12,.internal
NO_PROXY=localhost,127.0.0.1,192.168.0.0/16,10.0.0.0/8,172.16.0.0/12,.internal
NODE_USE_ENV_PROXY=1
EOF

# 以官方服务脚手架重启激活 Runner 守护进程
cd /opt/actions-runner
sudo ./svc.sh restart && sudo ./svc.sh status`,
        },
      },
      {
        heading: '在构建脚本里运行 `docker build` 与作业完成后的临时凭据清理习惯',
        paragraphs: [
          '哪怕写好上面 `.env` 后，遇到在流水线里调用 `docker build` 依然常出现“宿主机通、镜像内部 `RUN apt-get update` 超时”的问题，只需补充这两道防线即可完满解决。',
        ],
        bullets: [
          'Docker build 阶段显式接续传递：记住 Docker 构建容器不会盲目把宿主里全部变量都白送进去，可在构建 Step 里或 `~/.docker/config.json` 明确配置 `proxies.default`（或者用 `--build-arg HTTP_PROXY=$HTTP_PROXY --build-arg HTTPS_PROXY=$HTTPS_PROXY` 且只在构建阶段传给基础工具而绝不写入最终发布出来的镜像 `ENV` 持久层！）。',
          '防跨作业残留清理规范：若个别特殊构建 Step 需要用 `--env` 或在 `.npmrc`/`.gitconfig` 临时写了一段自定义验证令牌，务必在 Workflow 结尾配合 `if: always()` 步骤及时清洗临时配置或跑在一个每次跑完自动销毁重启的干净 Ephemeral Runner (`--ephemeral`) 容器之中！',
        ],
      },
    ],
    references: [
      { title: 'GitHub Docs: Using a Proxy Server with Self-Hosted Runners (.env file)', url: 'https://docs.github.com/en/actions/hosting-your-own-runners/managing-self-hosted-runners/using-a-proxy-server-with-self-hosted-runners' },
      { title: 'GitHub Docs: Security Hardening for Self-Hosted Runners', url: 'https://docs.github.com/en/actions/hosting-your-own-runners/managing-self-hosted-runners/about-self-hosted-runners#self-hosted-runner-security' },
    ],
    internalLinks: [
      { label: 'Docker 镜像拉取加速与避免在容器层泄露凭据', href: '/articles/fnnas-fnos-docker-proxy-and-pt-bypass/' },
      { label: 'Git Credential Manager 与 SSH 走本地通道拉取配置', href: '/articles/git-credential-manager-oauth-proxy/' },
      { label: 'AI 工作流开发与自动化安全审计专区', href: '/ai/' },
    ],
    faqs: [
      { q: '为什么我在 `.env` 文件里既写了小写的 `https_proxy` 又重复写一遍大写的 `HTTPS_PROXY`，有必要这么啰嗦吗？', a: '极其有必要！因为 Linux 开源世界的各个底层工具历史包袱极为混乱：有的旧版 `curl` 与 `wget` 优先或只看小写 `https_proxy`，有的 Go 语言库与某些 Python 组件则死认大写 `HTTPS_PROXY` 甚至优先级别恰好相反，Node 也是大小写兼顾或有讲究。两对大小写原样写齐在 `.env` 里只需多花 4 行文本，就能消灭 99% “为什么明明写了变量这个破编译工具还是不走代理”的玄学问题！' },
      { q: '在 Self-Hosted Runner 上跑 CI 每日高频拉取 Docker 和 npm 依赖，怎样控制机场月流量不爆表？', a: '一是在本地局域网顺手部署一套轻量只读本地缓存代理（如 Verdaccio 缓存 npm、Nexus/Harbor Pull-Through Cache 缓存 Docker 常用基础镜像层、以及开启本地 Git 仓库缓存和 Actions `actions/cache`），让重复拉取命中的 90% 静态依赖包根本不走外网直接内网秒读取；二是将 Runner 使用的大宗构建流量路由绑定在诸如 #10 飞V (380/800GB) 或 #11 闪跃 Leap (300GB 1× 不限速) 这类高流量低单价确定套餐上！' },
    ],
  },
  {
    id: 'ART-188',
    slug: 'rust-cargo-crates-sparse-vs-proxy',
    title: 'Rust `cargo build` 拉取 `crates.io` 稀疏索引：镜像源与 SOCKS5 代理选型及配置',
    summary: 'Rust 开发者最怕新建项目第一次 `cargo build` 就死等十五分钟还在更新那几十万条索引目录！讲透现代 Rust 已经全面切换为按需查询的 **`sparse` 稀疏协议索引** 带来的极速红利，并对比配置国内高校镜像源 vs 直接配置 `.cargo/config.toml` 原生原生走代理的稳定之道。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'Rust cargo 代理 配置',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '告别古老全量 `git clone` 索引卡顿：现代 Rust `sparse` 稀疏索引已经够快了！',
        paragraphs: [
          '如果你还记得早年学 Rust 时运行一次 `cargo update` 动不动要先在控制台写着 `Updating crates.io index` 死等十几分钟甚至频繁断开，那是因为老版 Cargo 用的是完整 Git 仓库同步整个开源生态数十万个包的全部历史清单！好在自 **Rust 1.68+（在 1.70+ 全面默认）** 以后，Cargo 官方彻底启用了基于 HTTP 的按需查询机制——**`sparse` 稀疏索引（`sparse+https://index.crates.io/`）**。现在编译一个项目用到哪十个 Crate，Cargo 才轻量并发拉取那十个 JSON 小文件，几乎在几秒钟内就完成解析。',
          '然而即便用上了极轻巧的 `sparse` 索引，国内裸连官网 `index.crates.io` 及存储真正源代码压缩包的 `static.crates.io` CDN 时依然经常受限于跨境拥塞与抖动报超时报错。此时工程师面临两条清晰路径：**要么替换成国内镜像站（注意得将国内高校站域名设在代理直连规则里避免绕海！）**，**要么保留纯粹零同步延时的官方原版 `crates.io`，直接让 Cargo 通过原生配置稳妥穿过你的专线机场拉包（再也不用忍受部分第三方镜像同步晚半天找不到刚发布新版 Crate 或校验不匹配的尴尬！）**！',
        ],
        bullets: [
          '专有配置优先级：`~/.cargo/config.toml` 支持原生配置 `[http] proxy = "..."`（连终端懒得设全局环境变量也能自动生效！），且完整兼容 HTTP 与 `socks5h://` 代理！',
          '混合 Git 依赖提醒：如果你的 `Cargo.toml` 里包含从 GitHub 拉源码的字段（`git = "https://github.com/..."`），记得检查在 `[net]` 里打开 `git-fetch-with-cli = true`（让 Cargo 直接调系统配置好代理的真 `git` 客户端去拉，免除内置 `libgit2` 遇到复杂代理与 TLS 证书时偶发握手崩溃！）。',
        ],
      },
      {
        heading: '推荐原生走本地代理且极少卡顿的 `~/.cargo/config.toml` 配置示例',
        paragraphs: [
          '在用户目录 `~/.cargo/config.toml`（Windows 在 `%USERPROFILE%\\.cargo\\config.toml`）写入下面这几行极简配置，不仅官方包稳拿最新零延迟版，连带私有 GitHub Rust 依赖库也一并稳过代理拉取！',
        ],
        codeBlock: {
          lang: 'toml',
          title: '~/.cargo/config.toml 配置本地代理与启用 git-fetch-with-cli 提升稳定性（TOML）',
          code: `[http]
# 填入本地可靠代理混合监听端口（若平时全开系统级 TUN 则可注释掉这一行以免重复冲突）
proxy = "http://127.0.0.1:7897"
# 如出现极微弱跨境抖动时适当放宽重试与超时保护
timeout = 60
check-revoke = false

[net]
retry = 3
# 关键参数：让 git 类型依赖交给系统原生 git 处理（配合 git http.proxy 或 SSH ProxyCommand 极稳定！）
git-fetch-with-cli = true`,
        },
      },
      {
        heading: '切换或并存国内高校源与官方代理时的两大避坑注意事项',
        paragraphs: [
          '如果你由于工作环境没有稳定代理打算改用国内镜像，或者混用两套方式，牢记这两点细节免走弯路。',
        ],
        bullets: [
          '千万别“开了海外全局代理又配着国内镜像源”：那样流量变成了本地 -> 机场香港 -> 绕回上海/合肥高校镜像拉包 -> 飞去香港再回来，速度反倒比直连慢十倍还白耗机场额度！使用国内镜像源则必保其域名在本地代理配置里写死 `DIRECT`；手头已配妥高稳专线（如 #1 环球梯 / #11 闪跃）则干脆删掉冗余镜像改回原汁原味官方源配 `[http] proxy`，永远快且最新。',
          '注意 `[http] check-revoke = false` 仅作用于 Windows（因为某些 Windows 内网或代理环境下自带的 SChannel SSL 吊销列表 CRL 检查请求超时导致报红失败，设 false 并不代表跳过证书域名验证本身，完全安全）。',
        ],
      },
    ],
    references: [
      { title: 'The Cargo Book: Configuration ([http] proxy & [net] git-fetch-with-cli)', url: 'https://doc.rust-lang.org/cargo/reference/config.html' },
      { title: 'Rust Blog: Cargo Sparse Protocol Announcement & Stabilization', url: 'https://blog.rust-lang.org/2023/03/09/Rust-1.68.0.html' },
    ],
    internalLinks: [
      { label: 'Go 语言同时兼容国内 GOPROXY 与海外私有库 GOPRIVATE 分流', href: '/articles/go-mod-goproxy-direct-private-git/' },
      { label: 'Python uv / poetry / pip 现代化依赖安装走代理配置', href: '/articles/python-uv-poetry-pip-venv-proxy/' },
      { label: '解决 git clone 报错 LibreSSL SSL_connect 443 超时定位', href: '/articles/github-libressl-ssl-connect-443/' },
    ],
    faqs: [
      { q: '为什么我在 Windows 终端里明明设了 `$env:HTTPS_PROXY="http://127.0.0.1:7897"` 后敲 `cargo build`，拉普通 `crates.io` 包飞快，一碰到 `Cargo.toml` 里写的 `git = "https://github.com/..."` 依赖就报 SSL 超时或连不上？', a: '这就是因为 Cargo 在默认没写 `git-fetch-with-cli = true` 时，内部调用的是自己内置打包的一套轻量版 **`libgit2`** 去拉取 Git 仓库——`libgit2` 在多个系统版本上对系统环境变量里的代理读取、特殊自签证书及某些 SSH 配置极其呆板甚至直接忽略！只要像上面示例那样在 `.cargo/config.toml` 加上 `git-fetch-with-cli = true`，拉 Git 依赖时就会直接委托给你电脑上极其成熟的原生 `git.exe` 执行，完美继承环境变量与原生 Proxy！' },
      { q: '假如我把 `proxy = "http://127.0.0.1:7897"` 永久写死了在 `~/.cargo/config.toml` 里，哪天我出门忘了开代理软件，岂不是全挂连本地离线缓存都跑不起来？', a: '只要你不添加 `--locked` 或完全只依赖本地离线，其实可以在没开网或者纯离线编译时候直接在命令后面加上 **`--offline`**（如 `cargo build --offline`，彻底不去碰网络直吃本机已缓存过的所有 `~/.cargo/registry` 包！）——甚至临时想要覆盖不走那个写死端口，只需加上环境变量覆盖或改用环境注入 `--config net.offline=true` 即可灵活驾驭。' },
    ],
  },
];
