import type { PillarArticle } from '../pillars-part1';

export const BATCH_10_ARTICLES: PillarArticle[] = [
  {
    id: 'ART-144',
    slug: 'mihomo-external-ui-zashboard-hotkeys',
    title: 'Zashboard / Metacubexd 面板高阶操作：快捷键测速、连接过滤表达式与内存回收',
    summary: '彻底玩转取代传统 Yacd 的现代 Mihomo / sing-box 控制台 **Zashboard** 与 **Metacubexd**：学习实时按规则过滤连接查找偷流软件、用表达式精准测速及一键回收空闲内存等日常排障提效操作。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-15',
    primaryKeyword: 'Zashboard 面板 高级技巧',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为什么现代 Mihomo 用户全员从 Yacd 转向 Metacubexd 与 Zashboard',
        paragraphs: [
          '老牌 Web 控制台 `Yacd` 与原版 Clash Dashboard 早已跟不上现代核心的演进步伐：它们看不出 `sub-rules` 嵌套命中路径、分不清真实 IP 与嗅探域名覆写记录、也无法高效展示包含几百个活跃微连接的桌面开发环境过滤。',
          '**Metacubexd** 与界面更现代极致的后起之秀 **Zashboard**，则直接深度对接 Mihomo/sing-box RESTful & WebSocket 接口：在「连接（Connections）」标签页不仅一眼区分出原始目标与经过 `sniffer` 改写后的真实域名、命中规则链与具体出站链条（含 `dialer-proxy` 双跳路径），还能输入精准复合搜索关键字快速揪出偷跑流量的应用并手动一键掐断僵尸半开连接，甚至在不重启守护进程的前提下在线触发内核 Garbage Collection (GC) 手动释放闲置内存！',
        ],
        bullets: [
          '关键连接页诊断列：养成看懂 `Host / SniffHost`、`Rule / Payload` 与 `Chains（代理链路倒序链）` 三栏的习惯，分清一个连接究竟是被本地规则误放进了 `DIRECT` 还是走对了专线节点。',
          '安全使用边界：虽然很多面板以公共在线静态页托管（如官方在线面板通过纯本地浏览器向 `http://127.0.0.1:9090` 发请求，不经外部服务器中转配置），在软路由内网依然强烈推荐配置 Core 本地 `external-ui` 直接托管本地离线版！',
        ],
      },
      {
        heading: '在 Mihomo 中正确开启与离线托管 Zashboard 控制台（YAML）',
        paragraphs: [
          '在核心配置文件添加下方设置，只需访问路由器内网 IP `http://192.168.1.2:9090/ui` 或本机 `http://127.0.0.1:9090/ui` 即可零外网依赖直达面板。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 内置托管本地 Zashboard 离线 Web 控制台与强制密码保护（YAML）',
          code: `# 注意安全绑定位：桌面 PC 务必保持 127.0.0.1，仅家宽内网软路由网关改绑特定内网 LAN IP
external-controller: 127.0.0.1:9090
secret: "ReplaceWithStrongAdminSecret2027"
external-ui: ui
external-ui-name: zashboard
external-ui-url: "https://github.com/Zephyruso/zashboard/releases/latest/download/dist.zip"`,
        },
      },
      {
        heading: '常用高频日常排障实战技巧三则',
        paragraphs: [
          '配合 Zashboard / Metacubexd 的内置按钮与过滤条，十秒定位全网大半疑难症状。',
        ],
        bullets: [
          '查找“到底哪款软件吃爆机场流量”：进 `Connections` 页，点击「按下载字节 / 下载速率降序排列」，立刻能看到占用几十 MB/s 的具体进程名或内网源设备 IP 以及目标域名，点右侧「X」强制断开并用对应域写好直连规则！',
          '批量刷新僵尸连接切换新线：在刚手动切完固定出站节点发现网页还停留在旧连接上时，进 `Connections` 过滤输入框键入那一个域名（如 `claude` 或 `openai`），点击一键「关闭当前过滤筛选出来的连接（Close Filtered）」，仅踢掉那一个站点的旧套接字让它瞬间改道新节点，毫发无伤保留其他工作下载！',
          '配置热重载与 GC 回收：在 `Config` 设置页修改调试等级或点一次「Flush FakeIP / 释放内存 (GC)」查看运行效率，无需中断全网重连。',
        ],
      },
    ],
    references: [
      { title: 'Zashboard Official GitHub Repository', url: 'https://github.com/Zephyruso/zashboard' },
      { title: 'Metacubexd Official Repository & Mihomo REST API', url: 'https://github.com/MetaCubeX/metacubexd' },
    ],
    internalLinks: [
      { label: '为什么 external-controller 绝不能无密码绑定 0.0.0.0', href: '/articles/mihomo-secret-api-localhost-binding/' },
      { label: '如何搭配 sing-box clash_mode 实现 Zashboard 顶部模式秒切', href: '/articles/sing-box-clash-mode-compatibility/' },
      { label: 'Clash / Mihomo 工程实战指南汇总', href: '/protocols/clash-mihomo/' },
    ],
    faqs: [
      { q: '通过浏览器打开外网静态网址 `https://board.zash.run.place` 去连自己电脑本地 `127.0.0.1:9090`，我的节点密码和上网记录会上传到那个外部网站服务器吗？', a: '这类纯前端托管单页应用（SPA）全部在你的电脑浏览器本地 JavaScript 里运行，浏览器直接往你电脑本机 `127.0.0.1:9090` 发起 AJAX/WebSocket 查询并画图表，不会主动把配置包发往托管网页的服务器——不过如果你对浏览器拓展或极端纯净度极其挑剔，采用上面 YAML 里的 `external-ui` 离线下载到本地、直接通过 `http://127.0.0.1:9090/ui` 打开才是一百个放心的完全离线纯本地控制！' },
      { q: '为什么我在面板里点「重启核心 / Reload Config」之后页面半天刷不出，其实配置没报错？', a: '因为如果你把 `secret` 密码在刚才修改过、或者正在更改监听端口号 `9090`，旧网页端携带的旧密码令牌会被拒绝或失去握手目标；刷新当前页面并在登录验证框重新输入新 `secret` 即可秒恢复控制台。' },
    ],
  },
  {
    id: 'ART-145',
    slug: 'clash-yaml-anchor-alias-reuse',
    title: '用 YAML 锚点 (`&anchor`) 与引用 (`*alias`) 精简千行策略组配置（附兼容性提示）',
    summary: '很多动手派用户在维护多机场订阅源与十几条分流策略组时把 YAML 手写膨胀上千行且一改全错，手把手示范用 YAML 1.2 原生特征 **`&anchor` 锚点、`*alias` 引用以及 `<<: *merge` 合并键值** 把冗余大配置精简 70%，并指出部分 GUI 覆写与旧解析器的吞锚坑。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C4',
    hubPath: '/protocols/clash-mihomo/',
    diagramId: 'DIAG-15',
    primaryKeyword: 'Clash YAML 锚点 复用',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'feiv'],
    sections: [
      {
        heading: '复制粘贴地狱的终结：用 YAML 原生变量思想消掉重复段落',
        paragraphs: [
          '当你的配置文件同时挂载了核心 #1 环球梯主订阅、#10 飞V 备线订阅，并打算分出「香港高速」「日本AI」「新加坡流媒体」「每日故障转移」以及十余个第三方 `.mrs` 规则提供者（`rule-providers`）时，每写一个 provider 就得重复 copy 一遍 `type: http`、`behavior: domain`、`format: mrs`、`interval: 86400`；每写一个机场地区筛选策略组又得重复粘贴一模一样的 `url: https://cp.cloudflare.com/generate_204`、`interval: 600`、`lazy: true`、`tolerance: 60` 与一长串 `use:`。',
          '很多人根本不知道，Mihomo 底层的标准 `YAML` 解析器天然自带一套类似编程常量复用的 **锚点系统 (`&` 标记定义对象、`<<: *` 把映射字典合入当前块、`*` 完整替换引用)**！只需在配置最顶部设立一组不实际生效的基类模板（通常以单下划线或独立键 `x-templates` / `p` 存放，或者直接锚定首项），整份千行冗长文件瞬间缩水成两百行逻辑极具美感的精炼代码。',
        ],
        bullets: [
          '两大高频复用场景：`proxy-providers` 通用抓取选项模板、以及 `proxy-groups` 通用智能测速参数模板！',
          '零运行时损耗：YAML 锚点只在启动加载配置那几毫秒内由解析器直接原地展开还原成标准内存对象，核心转发引擎感知不到任何差异。',
        ],
      },
      {
        heading: '通过现代 YAML 1.2 合法校验的生产级精简重构模板（YAML）',
        paragraphs: [
          '下面展示一段严谨合法、可直接在本地与标准 `yaml` 引擎通过解析的高效配置示范——连 `yaml` 解析器本身都会完美展开其中的合并映射，绝不踩重复 Key 的暗坑。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '利用 YAML &anchor 与 <<: *alias 极简重构多策略组及多规则提供者（YAML）',
          code: `# 在文件头部通过自定义无害区块定义公共结构模板（Mihomo 会忽略未注册的 x- 顶级未知字段）
x-templates:
  provider_common: &p_mrs
    type: http
    format: mrs
    interval: 86400
  urltest_common: &g_auto
    type: url-test
    url: https://cp.cloudflare.com/generate_204
    interval: 600
    tolerance: 60
    lazy: true

rule-providers:
  ai:
    <<: *p_mrs
    behavior: domain
    url: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/category-ai-!cn.mrs"
    path: ./ruleset/ai.mrs
  cn:
    <<: *p_mrs
    behavior: domain
    url: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/cn.mrs"
    path: ./ruleset/cn.mrs

proxy-groups:
  - name: "Auto-HK"
    <<: *g_auto
    proxies: ["HK-01", "HK-02"]
  - name: "Auto-JP"
    <<: *g_auto
    proxies: ["JP-01", "JP-02"]`,
        },
      },
      {
        heading: '千万小心桌面 GUI 二次序列化“吞掉锚点”与部分老客户端不兼容问题',
        paragraphs: [
          '写锚点最令人抓狂的翻车场景往往并不是语法错了，而是 GUI 客户端在背后干的好事。',
        ],
        bullets: [
          '图形界面“反序列化覆盖”：如果在 Clash Verge Rev 等 GUI 里打开了带有 `&anchor` 的配置并直接借助图形按钮去拖拽排序或改了某个开关保存，前端重新序列化输出 YAML 时可能会把你的 `<<: *g_auto` 全部打平展开成几百行普通静态文本，且顶部原本依赖的无害自定义 `x-templates` 区块有时被清理丢弃。**建议在纯粹通过文件管理（如 Verge Merge/Script 或 Nikki 原生编辑、Headless Linux 运行）的流程下使用锚点**！',
          '老旧 iOS/第三方正则转化器限制：虽然严格标准的 YAML 解析器支持 Merge Key `<<:`（YAML 1.1 标准，现仍被 Mihomo 底层的 Go `yaml.v3` 良好支持），少数非标极简的第三方手机脚本解析器不认 `<<:`，分发配置前注意实测目标设备支持度！',
        ],
      },
    ],
    references: [
      { title: 'YAML 1.2 Specification: Anchors and Aliases', url: 'https://yaml.org/spec/1.2.2/#3222-anchors-and-aliases' },
      { title: 'Mihomo Configuration Structure & YAML Best Practices', url: 'https://wiki.metacubex.one/config/' },
    ],
    internalLinks: [
      { label: 'YAML 配置文件静默不报错却规则失效常见静态自检', href: '/articles/yaml-silent-failure-linter-checklist/' },
      { label: '在 Android CMFA / Verge 中利用覆写脚本统一过滤节点', href: '/articles/android-cmfa-override-meta-module/' },
      { label: 'Mihomo 与规则内核工程指南全集', href: '/protocols/clash-mihomo/' },
    ],
    faqs: [
      { q: '为什么我在配置头部定义模板用的键名叫 `x-templates`，如果直接随便起名叫 `templates` 或者 `base` 可以吗？', a: '只要你不小心撞上了 Mihomo 已定义的关键字（比如 `profile`、`hosts`、`proxies`），一般未知顶级 Key 会被核心静默放过。习惯加上 `x-` 前缀（类似 HTTP/Compose 自定义扩展扩展头规范）既能让所有人一眼看明白这只是模板定义而不是真实引擎指令，也完全防范未来官方内核哪天刚好新加一个叫 `templates` 的正式关键字引发冲突报错！' },
      { q: '可以用 `*alias` 复用一整个 `proxies` 数组并在下面顺手多加一两个自定义节点吗？', a: '这是一个很遗憾的 YAML 语法原生局限：`<<:` 合并操作符只能用来合并**键值对字典（Map / Object）**，而**无法直接往一个引用的列表数组（Sequence / Array，比如 `proxies: [*common_list, ExtraNode]` 展开）里面平铺追加元素**！如果需要动态追加数组，使用客户端 JavaScript Override 会比硬拼 YAML 数组顺畅很多。' },
    ],
  },
  {
    id: 'ART-147',
    slug: 'smartdns-mihomo-dual-tier-cache-topo',
    title: 'SmartDNS + Mihomo 双级 DNS 缓存架构图：国内分流加速、海外零污染与防环路',
    summary: '讲解 HomeLab 与软路由圈内经久不衰的经典黄金组合：**SmartDNS**（前端测速返回最快国内 CDN IP + 超高速缓存）配合 **Mihomo**（后端 Fake-IP 与海外无污染防漏处理），详述两者怎样互不踩脚踩坑地接起精准零环路分流架构。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C5',
    hubPath: '/network/dns-ipv6/',
    diagramId: 'DIAG-26',
    primaryKeyword: 'SmartDNS Mihomo 配合拓扑',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '各自擅长一摊：为什么有人仍钟爱在 Mihomo 前面摆一套 SmartDNS',
        paragraphs: [
          '虽然 Mihomo 本身内置的 DNS 分流已相当完备，但它对于国内网站返回的多个多线多地 IP 并不执行逐一 TCP/ICMP 延迟优选，仅把加密上游直接拿回来的第一个记录甩给客户端；反过来，单跑 **SmartDNS** 极其擅长同时向阿里、腾讯、114 与运营商本地并发问出一串 IP 后在几十毫秒内实地测出哪个 CDN 服务器节点离你当前省网路由最近最快（尤其大幅改善国内网盘、高清影视 CDN 秒开），但它自身并没有无缝管理机场订阅与科学透明转发的完整代理策略路由树！',
          '当把两者串联成 **“前端 SmartDNS 守好大门做国内并发测速缓存，后端 Mihomo 接过海外/疑难域名管 Fake-IP 分流”** 的双级漏斗模型，两者缺点刚好彻底抵消：**常见做法二选一——方案 A（SmartDNS 在前 `:53`，国内直接本地极速返回，海外域名转给监听在 `:5335` 的 Mihomo Fake-IP；绝不可反环回！）或方案 B（Mihomo 在前接管，把 `nameserver` 指回本机跑着的 SmartDNS 国内组 `:6053` 专门挑最快国内 IP，而 `fallback` 走加密海外）**！',
        ],
        bullets: [
          '最稳妥流向推荐（方案 B —— Mihomo 在前、SmartDNS 专门在后方担任“国内极致测速加速上游”）：因为由 Mihomo 统管 `53`/`Fake-IP` 入口能够毫无妥协地用 `geosite:cn` / `RULE-SET` 立即分离国内外，绝不污染海外解析，再单独将国内请求交给 SmartDNS `:6053` 挑最快 CDN！而且就算 SmartDNS 重启几秒，Mihomo 也可瞬间有 `223.5.5.5` 作备用兜底！',
          '绝对死锁警戒：无论选 A 还是选 B，**永远必须保证 Mihomo 的 `proxy-server-nameserver`（用来解析机场节点域名自身地址的根解析器）直接向明文/加密公共 IP DNS（如 `https://223.5.5.5/dns-query`）直问，绝不指进任何会拐回自身的链条里**！',
        ],
      },
      {
        heading: '方案 B（SmartDNS 专注服务国内优选 + Mihomo 统一掌管 Fake-IP 全局）双配置文件示范',
        paragraphs: [
          '下面这组配合配置架构在工程上被验证为极其耐造、极难配置成死锁的经典形态：SmartDNS 开在 `127.0.0.1:6053` 纯粹跑国内测速，Mihomo 前台坐镇。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 作为前端、将本机 6053 端口 SmartDNS 作为国内高速优选 nameserver（YAML）',
          code: `dns:
  enable: true
  listen: 0.0.0.0:53
  enhanced-mode: fake-ip
  respect-rules: true
  # 绝对防死锁红线：专责解机场服务器域名自身 IP 的通道直接硬写阿里 DoH IP，绕开任何循环！
  proxy-server-nameserver:
    - https://223.5.5.5/dns-query
  # 国内直连域全权交给本机监听 6053 的 SmartDNS 做最优选测速缓存加速！
  nameserver-policy:
    "geosite:cn,private":
      - 127.0.0.1:6053
  # 海外未知或未命中国内列表的域名，一律由安全通道走可信境外解析返回真实远程 IP 或 Fake-IP
  nameserver:
    - https://1.1.1.1/dns-query`,
        },
      },
      {
        heading: 'SmartDNS 侧对应的极简高响应配置文件与避坑三点',
        paragraphs: [
          '如果你配合上述方案配置 SmartDNS（一般放在 `/etc/smartdns/smartdns.conf`），千万要关掉多余冗余的海外远端分组，免得两头各自瞎抢着测速国外 IP 弄混节点属地调度。',
        ],
        codeBlock: {
          lang: 'ini',
          title: '/etc/smartdns/smartdns.conf 仅专职提供国内最速优选服务配置（INI/Conf）',
          code: `# 仅监听本地 6053，防止跟 Mihomo 53 端口撞车启动失败
bind 127.0.0.1:6053
cache-size 16384
prefetch-domain yes
serve-expired yes

# 聚集国内常见高质量 DNS 并开启测速选取响应最快 IP 返回给 Mihomo DIRECT 分流
server 223.5.5.5 -group china
server 119.29.29.29 -group china
server 114.114.114.114 -group china`,
        },
      },
    ],
    references: [
      { title: 'SmartDNS Official Configuration & OpenWrt Guide', url: 'https://pymumu.github.io/smartdns/' },
      { title: 'Mihomo DNS Pipeline & Nameserver Policy Reference', url: 'https://wiki.metacubex.one/config/dns/' },
    ],
    internalLinks: [
      { label: '另一个流派：MosDNS v5 搭配 Mihomo 流水线对比选择', href: '/articles/openwrt-mosdns-v5-pipeline-integration/' },
      { label: '彻底搞清 respect-rules 与 proxy-server-nameserver 分工防死锁', href: '/articles/mihomo-dns-respect-rules-explained/' },
      { label: 'DNS、IPv6 与 BGP 网络原理诊断专题', href: '/network/dns-ipv6/' },
    ],
    faqs: [
      { q: '为什么有人警告“SmartDNS 千万不要拿去给海外被墙网站用 TCP Ping 测速挑 IP”？', a: '因为当你处于国内宽带本地对国外服务（如 Google/Cloudflare/YouTube）直接做本地多 IP 测速时，不仅你的本地测试包随时会被途中防火墙污染假 IP 误导（很多假 IP 的 Ping 极快但根本不能访问），更荒谬的是：**实际连向那个海外网站的并不是你家里的物理宽带，而是机场位于香港/新加坡/日本的落地服务器！** 让国内路由器测出来“哪个美国 IP 离我家更近”去指导香港机房连接简直是南辕北辙！所以用 SmartDNS 专测国内域名、把国外站点完全交给远端服务器节点自由解析才是绝对正途！' },
      { q: '在 SmartDNS 里开启 `serve-expired yes` 和 `prefetch-domain yes` 会大幅增加耗电或网络拥堵吗？', a: '在接入常年通电的家用 x86 或 ARM 软路由旁路由上完全不会增加负担，相反极其有益！它们能保证你常用网址（淘宝、B站、知乎）缓存快到期前就安静地在后台预取刷新，哪怕偶尔过期了也毫秒级先返回旧 IP 给浏览器打开页面再异步更新，大幅提升家里每一台手机逛国内网站的顺滑秒开感！' },
    ],
  },
  {
    id: 'ART-148',
    slug: 'chrome-ech-encrypted-client-hello-proxy',
    title: 'Chrome / Cloudflare 开启 ECH (Encrypted Client Hello) 对代理分流与嗅探的影响',
    summary: '很多用户打开新版 Google Chrome 或访问 Cloudflare 全站网站后突然发现依赖纯端口流量探测/TLS SNI 嗅探的分流规则抓瞎失灵！结合最新技术图解 **`DIAG-32`**, 讲清 **ECH (Encrypted Client Hello)** 怎样加密了原本明文可见的真目标域名而只留外层公共外壳，以及如何配齐 Fake-IP 确保分流照常坚挺。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/dns-ipv6/',
    diagramId: 'DIAG-32',
    primaryKeyword: 'Chrome ECH 代理分流 兼容',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '传统嗅探的终点：当真实 SNI 被 HPKE 装进 `Inner ClientHello` 加密锁死',
        paragraphs: [
          '多年来，不论是透明代理还是路由器里的 `sniffer` 嗅探器，之所以能够在哪怕客户端只发了一个纯裸 IP 时精准救回分流判断（识别这到底是要去直连网站还是被屏蔽网站），全靠 TLS 握手开场第一包里那个乖乖明文写着目的域名的 **`SNI` 字段**。',
          '然而如上方 **`DIAG-32` 分离边界图** 所示，随着 IETF **ECH (Encrypted Client Hello)** 在 Chrome/Firefox 与 Cloudflare 等巨头的全面上线，情况彻底改写：**支持 ECH 的浏览器首先向安全 DNS 查询目标站点的 `Type 65 HTTPS` 记录获取它的加密公钥 `ECHConfig`；随后建连发出的 TLS `ClientHello` 被一分为二——最外层暴露在公网与本地网卡面前的 `Outer ClientHello` 明文 SNI 被统一伪装写成了一个毫不相干的公共外壳名字（典型例如 `cloudflare-ech.com`），真正打算打开的目标网站域名连同加密拓展全数加密封死在里层的 `Inner ClientHello` 之中，只有持有匹配私钥的远端前沿网关才能解开！** 对本地未持有私钥的代理引擎 `sniffer` 而言，如果浏览器绕过了代理的域名解析劫持直接硬连出去，嗅探器拆包看到的不再是真实网站，而是清一色的 `cloudflare-ech.com`！',
        ],
        bullets: [
          'ECH 引发的典型分流错位 1：如果本机开启了浏览器自带安全 DoH 加上 ECH，国内直连站点或海外特殊站（套用 Cloudflare 的站）突然全部显示成一个通用公共伪装名 `cloudflare-ech.com`，所有基于 SNI 的后续分流、审计及针对特定 AI 域名的精细规则即刻失效或乱飞！',
          'ECH 引发的典型失误 2：一旦浏览器尝试直接直连 `cloudflare-ech.com` 进行国内站测试却走错代理，或者被外层特征阻断，页面瞬间挂起！',
        ],
      },
      {
        heading: '应对 ECH 时代代理内核与浏览器设置的协同方案',
        paragraphs: [
          '并不需要把全人类的新安全技术开倒车！只要理清 **“客户端 DNS 先验映射优先权”**，让代理内核稳稳掌握第一步域名解析权，ECH 根本造成不了任何麻烦。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '面对 Chrome ECH 时代保持稳健分流与按需阻断 Type 65 的核验配置（YAML）',
          code: `dns:
  enable: true
  enhanced-mode: fake-ip
  # 核心机制：只要浏览器未擅自启用内置 DoH 越过系统 DNS，浏览器询问域名第一步就会撞进 Fake-IP，
  # 内核根本不用等 TLS 拆包去偷看 ECH 里的 SNI，直接从 DNS 步就已把真实目标域分流绑定好了！
  respect-rules: true

# 如果你的环境处于老式路由器透明代理(依赖 Redir-Host + SNI 嗅探识别，无法稳定控制终端浏览器关闭 DoH)，
# 可以在本地 DNS 层屏蔽 Type 65 HTTPS 记录或配合 sniffer 监控外层伪装名做兜底策略:
# 推荐在 Chrome/Edge 设置里将「使用安全 DNS」关闭，交给核心 Fake-IP 全面统一托管 DNS！`,
        },
      },
      {
        heading: '为何 `Fake-IP` 是破解 ECH 嗅探盲区最优雅的天敌级武器',
        paragraphs: [
          '弄明白 ECH 发生的顺序先后，就能立刻懂为什么从前坚持 `Redir-Host + 依赖 TLS 嗅探` 的人在遇到 ECH 后痛苦不已，而坚定配好了标准 Fake-IP 的架构却几乎波澜不惊。',
        ],
        bullets: [
          '因果先后顺序：浏览器 **一定先发 DNS 请求获取 IP 与 ECHConfig，随后才发 TLS ClientHello**！当手机/电脑的明文 53 查询经由 `Fake-IP` 拦截，代理核在 TLS 握手还没发生之前**就已经从明文 DNS Query 名字里百分之百看穿了你要访问的是哪一家网站**并分配了一枚独享对应这名字的 `198.18.x.y` 映射凭证！哪怕紧接着一毫秒后浏览器往这个假 IP 发的 TLS 包里用 ECH 裹得严严实实连神仙都嗅不出来，代理核照样凭那枚 `198.18.x.y` 精确回忆出真域名稳妥放进对的专线出口！',
          '唯一破坏前提：只要你不自己多手去打开浏览器独立隐藏加密 DNS（Chrome 安全 DNS），这套逻辑就坚不可摧！',
        ],
      },
    ],
    references: [
      { title: 'Cloudflare Blog: Encrypted Client Hello (ECH) Standard & Deployment', url: 'https://blog.cloudflare.com/announcing-encrypted-client-hello/' },
      { title: 'IETF TLS Working Group: Encrypted Client Hello Draft Architecture', url: 'https://datatracker.ietf.org/wg/tls/documents/' },
    ],
    internalLinks: [
      { label: '深度剖析伴随 ECH 一同到来的 DNS Type 65 (HTTPS/SVCB) 记录防漏', href: '/articles/dns-rfc9460-svcb-https-record-leak/' },
      { label: '为什么 Win11 和安卓 Chrome 自带 DoH 必须关闭以免架空代理', href: '/articles/windows-doh-system-native-vs-proxy-tun/' },
      { label: 'Fake-IP 198.18.x.x 段映射与 ping 0ms 真实工作原理', href: '/articles/fake-ip-198-18-range-and-ping-illusion/' },
    ],
    faqs: [
      { q: '如果我确实在用软路由透明代理，而且家里其它人手机 Chrome 我没法一个个去关安全 DNS，开了 ECH 把真 SNI 隐藏成 `cloudflare-ech.com` 怎么办？', a: '这是一个极为现实的家庭运维问题！如果家里终端私自绕道查询外部 DoH 并把真实域名藏在 ECH 里面以 `cloudflare-ech.com` 来敲你路由器的门，只要你在代理配置规则最前部对常见浏览器加密 DoH 服务器 IP（及端口 853 DoT）做拦截拒接促使浏览器回落标准网关 53 端口，或者干脆对 `sniffer` 抓到的 `cloudflare-ech.com` 保守划归主海外专线组走，就能兜住访问不至于撞死在国内墙上！' },
      { q: '既然 ECH 隐藏了真域名，是不是以后自己搭建直连 VPS 就再也不怕防火墙按 SNI 关键词阻断了？', a: '请保持清醒认知：只有面向本身部署了海量多站点共享同一外层大入口且对外宣称相同普通 `public_name`（比如数百万站点共同在 Cloudflare 边缘代理共用一张 `cloudflare-ech.com` 外层名）的场景时，ECH 的匿名混杂隐藏才威力巨大。如果只有你一个人一台冷门小 VPS 孤零零开 ECH，别人就算看不穿内部 SNI 也能直接看到目的 IP 地址和你那张独一份外层公钥特征！因此在高对抗领域切勿盲信“单机开 ECH 即隐身”。' },
    ],
  },
  {
    id: 'ART-149',
    slug: 'dns-rfc9460-svcb-https-record-leak',
    title: 'DNS HTTPS/SVCB 记录（Type 65）在代理环境下的解析与 `respect-rules` 适配',
    summary: '解释为什么在 Wireshark 或客户端连接日志里突然冒出海量陌生的 `Type 65`（`HTTPS` 资源记录）DNS 请求，分析老旧路由器/不完整 DNS 分流框架忽视它引发的 ECH/HTTP3 回退卡顿、IP 泄露与正确处理方式。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/dns-ipv6/',
    diagramId: 'DIAG-25',
    primaryKeyword: 'DNS Type 65 HTTPS记录 代理',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '不止 A 与 AAAA：浏览器建连前必问的第三问——Type 65 (`HTTPS` 记录)',
        paragraphs: [
          '在很多人的旧印象里，上网前电脑只查两个 DNS 记录：`A` 记录（拿 IPv4）与 `AAAA` 记录（拿 IPv6）。但随着 **RFC 9460** 正式定稿推广，以 Chrome、Safari（iOS/macOS 原生网络栈 `NSURLSession` 极其积极！）、Firefox 为代表的现代全端系统每次打开 HTTPS 网站时，都会并行向本地发出第三条甚至排第一优先的查询：**`QTYPE = 65 (HTTPS / SVCB 资源记录)`**！',
          '这条新记录打包了海量现代建连提速提示信息：包括目标服务器是否支持直接跳过 HTTP/2 直接用 `HTTP/3 QUIC` 建连（`alpn=h3`）、用于 ECH 加密的公钥（`ech=...`），甚至在同一个包里**提前塞进了一组替代目标 IP 提示地址（`ipv4hint` / `ipv6hint`）**！许多老旧或设计粗糙的本地 DNS 代理如果只处理、缓存或伪造了 `A`/`AAAA` 却忘了妥善处理 `Type 65`，轻则造成苹果设备加载某些网页前硬卡几百毫秒等待 Type 65 超时，重则可能让包含污染提示 IP 的旧版转发破坏 Fake-IP 隔离效果或错把 ECH 引向错误出站！',
        ],
        bullets: [
          'Apple 生态高频触发：升级新版 macOS 与 iOS 之后打开代理日志，几乎一半以上域名解析都是成对出现 `A`、`AAAA` 和 `HTTPS (Type 65)`！',
          '关键隐患提示：当你在代理开启 `Fake-IP` 时，如果底层转发引擎不小心直接透传了外部真实的 `Type 65` 响应（里头带着 `ipv4hint` 真实公网 IP 或 ECH 配置），部分客户端可能直接跳过本来拿到的 Fake-IP 转去连接真实提示 IP 或强走 ECH 导致分流绕过！',
        ],
      },
      {
        heading: '现代 Mihomo / sing-box 对 Type 65 的规范屏蔽与兼容策略写法',
        paragraphs: [
          '在现代主流核心中（Mihomo 与 sing-box 最新版本），对开启了 Fake-IP 下的 `Type 65` 通常默认采取了保护策略（或提供专门的规则拦截）。如果你想显式掌控是否放行国内域名的 Type 65 提示并稳妥压制未知干扰，请参考下面两种主流做法。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box 1.11+ DNS Action 中精确处理 HTTPS (Type 65) 防干扰与放行示范（JSON）',
          code: `{
  "dns": {
    "rules": [
      {
        "query_type": ["HTTPS", "SVCB"],
        "rule_set": ["geosite-cn"],
        "action": "route",
        "server": "dns_direct"
      },
      {
        "query_type": ["HTTPS", "SVCB"],
        "action": "reject"
      }
    ]
  }
}`,
        },
      },
      {
        heading: '在 Mihomo 与 MosDNS 中遇到 `Type 65` 造成异常卡顿时的检验要点',
        paragraphs: [
          '如果你使用的是自行编排的 MosDNS 或较早期路由转发器而碰到 Mac/iPhone 加载网页半天不动时，按照如下两条立刻检查到位。',
        ],
        bullets: [
          '确保本地解析引擎支持 `Type 65`：如果前面挂接了极老旧版本只认识 A/AAAA 的自写 UDP 转发器直接把 Type 65 丢掉不理不睬（既不转也不回空），Safari 与 Chromium 就会痴痴干等到几秒超时才往下走！即便要拒绝，也必须立刻返回标准的 `NOERROR` 空回答或 `NXDOMAIN/NODATA` 报文（在 MosDNS 里即 `qtype 65` 执 `reject 0` 毫秒回一个合法空 SOA/NODATA 响应！）。',
          '国内站点保持 `direct` 支持 `HTTPS` 记录无害且加速：在启用原生直连的国内站点（如淘宝/B站使用 HTTP/3 QUIC），正常放通 `Type 65` 给阿里/腾讯 DoH 能让浏览器更快用上官方直连通道。',
        ],
      },
    ],
    references: [
      { title: 'IETF RFC 9460: Service Binding and Parameter Specification via DNS (SVCB / HTTPS)', url: 'https://www.rfc-editor.org/rfc/rfc9460' },
      { title: 'sing-box DNS Rule Matching (query_type HTTPS / SVCB)', url: 'https://sing-box.sagernet.org/configuration/dns/rule/' },
    ],
    internalLinks: [
      { label: '配合 Chrome ECH 一同影响分流的 HTTPS 记录机理详解', href: '/articles/chrome-ech-encrypted-client-hello-proxy/' },
      { label: 'MosDNS v5 里一行 reject 0 巧妙拦截 QType 65 加速实战', href: '/articles/openwrt-mosdns-v5-pipeline-integration/' },
      { label: 'DNS 解析全链路技术专题主页', href: '/network/dns-ipv6/' },
    ],
    faqs: [
      { q: '像上面 sing-box 示例那样对海外域名拦截 `HTTPS (Type 65)` 返回拒绝，会导致海外网站打不开吗？', a: '完全不会导致打不开！在 RFC 9460 规范里，`HTTPS/SVCB` 只是一个“增强提示与可选配置加速附件记录”，当 DNS 服务器安全返回一个标准合法的无记录响应时，世界上所有浏览器与操作系统会零延迟、毫无阻滞地立刻按照返回的正常 `A` / `AAAA`（即核心已经配妥的 Fake-IP 地址或安全解析结果）建立标准 HTTPS 连接，甚至顺带帮你避开了因浏览器强行用 `ECH` 或错走提示 IP 引发的分流失准！' },
      { q: '在 Mihomo 默认自带 DNS 模块里，如果我什么也不加，它怎么处理 iOS 手机发来的 `Type 65` 查询？', a: '现代新版 Mihomo 在进入 Fake-IP 模式时，内部引擎已经具备智能剥离防护机制——对于落入 Fake-IP 匹配池的查询，核心不会把携带真实提示的冲突信息乱吐给手机而是返回干净协调结果，配合 `respect-rules: true` 可以有效防止通过 Type 65 泄露或绕走错误线路。' },
    ],
  },
  {
    id: 'ART-150',
    slug: 'mihomo-dns-respect-rules-explained',
    title: '读懂 Mihomo 关键字段 `dns.respect-rules: true` 与 `proxy-server-nameserver` 分工',
    summary: '在写 Mihomo 配置文件时，最容易导致“全局彻底卡死断网、连节点域名都解不开”的罪魁祸首就是没分清 `respect-rules` 与 `proxy-server-nameserver` 的边界分工！本篇用清晰模型讲透为什么两者经常成对出现、绝不混用。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/dns-ipv6/',
    diagramId: 'DIAG-25',
    primaryKeyword: 'respect-rules proxy-server-nameserver',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '“先有鸡还是先有蛋”经典 DNS 死锁：代理未连，谁来解析节点服务器自己的地址？',
        paragraphs: [
          '设想一个看似矛盾的场景：你的机场节点服务器配置写的是域名 `hk01.airport.example.invalid`，而不是冰冷数字 IP。此时你的路由器开机了——你想让海外域名 DNS 查询（如去向 `8.8.8.8` / `https://1.1.1.1/dns-query`）全都**经过机场代理隧道**发出去（这样才绝对防国内污染又防出口归属漂移），于是在 Mihomo 打开了大名鼎鼎的 **`respect-rules: true`（让核心自己发出的上游 DNS 查询请求也老老实实遵循主 `rules:` 分流表走代理！）**。',
          '悲剧立刻发生了：为了通过代理通道把 DNS 请求发给 `1.1.1.1`，Mihomo 首先得连接那台还没连上的机场节点 `hk01.airport.example.invalid`；可是连过去之前又得先做 DNS 查询算出 `hk01.airport.example.invalid` 是哪个 IP……如果这句节点域名解析也被 `respect-rules: true` 扔进需要依赖节点通道自己才能通的规则组里，系统瞬间卡在“等节点上线才解节点地址、解出地址才能让节点上线”的死胡同！而 **`proxy-server-nameserver`** 正是为了跳出这个死锁而设定的特权救命信道——**它专职且仅负责把所有代理节点配置自身的 `server:` 域名用彻底直连的本地安全上游解出真实入口 IP，永远不经由代理隧道！**',
        ],
        bullets: [
          '`respect-rules: true` 的真正威力：打开它之后，主 `nameserver` 与 `fallback` 里配置的海外加密 DNS（如 `https://dns.google/dns-query` 或 `1.1.1.1`），才**真的能够根据主 `rules:` 走代理出站（免去直接在国内裸连海外 DoH 被屏蔽超时拖慢几十秒！）**！',
          '`proxy-server-nameserver` 强制规则铁律：在启用 `respect-rules: true` 时，**必须显式配好 `proxy-server-nameserver` 且里面填的必须纯直连能通的 IP 型 DNS 地址（例如 `223.5.5.5` 或 `https://223.5.5.5/dns-query`）**！',
        ],
      },
      {
        heading: '完美搭配 `respect-rules: true` 与 `proxy-server-nameserver` 的无死锁 YAML 黄金架构',
        paragraphs: [
          '对照下面这段最标准也最可靠的 Mihomo DNS 结构，你的每一层请求（节点域名本身、国内站点、海外网站与加密上游本身）全都各有专道、互不冲突。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo DNS 防死锁与完全循规配置黄金模板（YAML）',
          code: `dns:
  enable: true
  enhanced-mode: fake-ip
  # 开启 DNS 遵循主路由规则（让下面的 nameserver 海外 DNS 可以顺利自动借由代理隧道出站！）
  respect-rules: true
  # 专责解机场节点服务器域名的特权保底组（直接写死干净国内 IP DoH，绝不进代理防鸡生蛋死锁！）
  proxy-server-nameserver:
    - https://223.5.5.5/dns-query
    - https://119.29.29.29/dns-query
  # 针对内部直连域的精细划分，避免国内流量借道海外查 DNS
  nameserver-policy:
    "geosite:cn,private":
      - https://223.5.5.5/dns-query
  # 默认可信防污染海外加密解析（配合上面 respect-rules: true 自动随规则借代理通道去问！）
  nameserver:
    - https://1.1.1.1/dns-query
    - https://dns.google/dns-query`,
        },
      },
      {
        heading: '如何检查自己是不是已经配出了隐蔽死锁或误绕路',
        paragraphs: [
          '注意核对还有一处极易隐蔽踩坑：`nameserver` 中如果写了像 `https://dns.google/dns-query` 这种本身又是域名而非纯 IP 的加密地址时，`respect-rules` 下是谁把它自己先解成 IP 的呢？',
        ],
        bullets: [
          '检查 `default-nameserver`（Bootstrap DNS）：凡是你在主 `nameserver`、`proxy-server-nameserver` 或 `fallback` 里写了带域名的 DoH（比如 `dns.google` 或 `dns.alidns.com`）而非纯数字 IP（`8.8.8.8` / `223.5.5.5`），务必在下方补一组纯数字 IP 的 **`default-nameserver: [223.5.5.5, 119.29.29.29]`** 作为破除最底层第一跳解析死锁的引导种子！否则写 `https://dns.alidns.com/...` 一样会开机报错！',
          '更省心的终极习惯：凡写国内与核心上游加密 DNS，统统优先填带官方证书支持的 **纯 IP URL**（如 `https://223.5.5.5/dns-query`、`https://1.1.1.1/dns-query`），直接免去所有域名引导烦恼！',
        ],
      },
    ],
    references: [
      { title: 'Mihomo DNS Configuration: respect-rules & proxy-server-nameserver', url: 'https://wiki.metacubex.one/config/dns/' },
      { title: 'Bootstrap DNS Resolution Mechanics (IETF DNS Privacy)', url: 'https://www.rfc-editor.org/rfc/rfc9499' },
    ],
    internalLinks: [
      { label: '深度图解什么是 Bootstrap DNS 鸡生蛋死锁问题', href: '/articles/dns-bootstrap-chicken-egg-deadlock/' },
      { label: '配合 SmartDNS + Mihomo 双级架构时的防死锁对齐', href: '/articles/smartdns-mihomo-dual-tier-cache-topo/' },
      { label: 'DNS、IPv6 与分流技术专题主页', href: '/network/dns-ipv6/' },
    ],
    faqs: [
      { q: '为什么我在配置里打开了 `respect-rules: true`，也填了 `proxy-server-nameserver`，但我的机场所有节点都还是在“正在重连 / 超时”连不上？', a: '赶紧去检查你的 `rules:` 主规则列表，里面是不是把 `nameserver` 所用的海外 DNS 地址（例如 `https://1.1.1.1/dns-query`）或机场订阅自身域写进了 `DIRECT` 甚至忘写了节点本身？更重要的是：如果机场节点的入口域名本身在国内由于某种原因解析有问题或者 `223.5.5.5` 暂时打不开某个冷门小机场自定义域名，查看核心实时日志里的报错信息，马上就能定位是哪一个节点域名解析失败卡住了。' },
      { q: '如果我的网络环境直连 `https://1.1.1.1/dns-query` 极其卡顿，只打开 `respect-rules: true` 让 `1.1.1.1` 自己通过规则里走海外代理查，岂不是在系统刚开机前 1 秒机场刚连上的瞬间就能用了？', a: '是的！而且更进一步：当你使用 `enhanced-mode: fake-ip` 时，99% 的日常海外网页请求（如 `github.com`、`youtube.com`）**根本不需要等待远程 `1.1.1.1` 回答真 IP**——Mihomo 直接毫秒级先吐一个本地虚构假 IP `198.18.x.y` 给你的浏览器，然后直接把域名明文发给专线机场节点让远程机场落地自己去就近解真 IP 并访问！此时走 `nameserver` 的 `1.1.1.1` 更多只是服务于少数配置在 `fake-ip-filter` 里的特殊域或者做后备校验，整套启动响应丝滑无比！' },
    ],
  },
  {
    id: 'ART-151',
    slug: 'fake-ip-198-18-range-and-ping-illusion',
    title: '为什么开 Fake-IP 后 `ping google.com` 返回 `198.18.0.x` 且只有 0.1ms？图解原因',
    summary: '全站最高频新手误解之一！每次刚教会新人打开 Clash/sing-box Fake-IP 模式，他们总震惊地甩来一张图：“我是不是连上超神专线了，怎么 Ping 谷歌居然只有 0.2ms？！”，或者慌张问：“怎么 `198.18.0.5` 是不是中毒劫持了？”。彻底图解 `RFC 6890` 保留压测段的虚拟映射机制与真实延迟观测手段。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C5',
    hubPath: '/network/dns-ipv6/',
    diagramId: 'DIAG-25',
    primaryKeyword: 'ping 返回 198.18.0 原因',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '不是你的机器中了木马，也不是光速突破物理极限：认识 `198.18.0.0/15`',
        paragraphs: [
          '当你在终端敲下 `ping google.com` 或 `ping github.com`，屏幕跳出一行 `Reply from 198.18.0.14: bytes=32 time<1ms`，先别激动手舞足蹈也别慌张杀毒。首先，`198.18.0.0/15`（包含 `198.18.0.0` 到 `198.19.255.255`）是互联网编号分配机构 **IANA 与 IETF RFC 6890 明确登记保留专门用于“网络设备基准性能测试与内部模拟隔离”、绝不可能出现在公网任何真实服务器上的特殊地址块**！',
          '当你开启 Mihomo、sing-box 或 Surge 的 `Fake-IP` 模式后，系统内发出的 DNS 请求被拦截在本地客户端里：客户端根本不去费时跨洋询问真正的 Google 服务器 IP 是什么，而是直接在自己本机内存里登记一条笔记“`198.18.0.14` 对应刚才问的 `google.com`”，并秒速把这个虚拟暗号吐给操作系统的 `ping` 命令。随后 `ping` 发出 ICMP 回显包撞上虚拟 TUN 网卡——代理软件看到目的地址是虚拟网卡自己托管的保留段，直接在本机内核当场顺手给你回了一个本地模拟假回包（如果启用虚拟网卡 ICMP 响应），包根本就没出你家大门一厘米！耗费的时间纯粹是你电脑内存芯片之间来回传递的 **`0.1–0.5ms`**！',
        ],
        bullets: [
          '设计这个“假 IP 骗局”的真正高明处：**完全消灭本地 DNS 解析等待时间（节省整整一轮跨国 RTT！）+ 让远程机场落地直接亲自解析出距离那个落地城市最近的真实 CDN 服务器 IP + 绝不给本地 ISP 偷看或篡改你查域名的机会**！',
          '为什么不跟真实公网撞车：因为 IANA 永久保留禁止在公网路由这个网段，世上没有任何一个正经网站会真的占据 `198.18.0.14`，绝无误伤冲突风险！',
        ],
      },
      {
        heading: '既然 `ping` 返回全是假 0.1ms，究竟用什么工具和命令测真实连接延迟',
        paragraphs: [
          '记住这一工程真理：**永远不要在开着 Fake-IP TUN 代理的设备上通过系统 `ping` 命令判断海外节点网速与真实丢包！** 要验证真实物理通路，必须直接经本地代理 HTTP/SOCKS 口发起真正的 TCP/HTTP/TLS 端到端往返观测，或关闭/绕开本机代理去测试入口。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '正确观测经过代理链路的真实 TLS 首包握手与 TTFB 耗时（非虚假 0.1ms ping，Bash）',
          code: `# 通过本地代理端口发起真正的 HTTP 握手建连耗时全拆解（真实端到端测速基准！）
curl -x http://127.0.0.1:7897 -o /dev/null -s \\
  -w "TCP建连(至本地核): %{time_connect}s | TLS+远程全链握手: %{time_appconnect}s | 首字节TTFB: %{time_starttransfer}s\n" \\
  https://www.google.com/generate_204`,
        },
      },
      {
        heading: '哪些特殊程序会因 Fake-IP 报错以及怎么加豁免 (`fake-ip-filter`)',
        paragraphs: [
          '虽然绝大多数浏览器和软件丝毫不介意 `198.18.0.x` 只负责往里发连接请求，但世上有两三类特殊程序确实死认“拿到的必须是真公网/真内网 IP”，需要及时塞进过滤白名单。',
        ],
        bullets: [
          '系统/学校/公司内网服务、路由器本地管理域（如 `*.lan`, `*.local`）、NTP 时间校对服务（`time.*.com`）以及游戏/会议 P2P STUN 服务器（`*stun*`）或微信/腾讯/国内网银安全控件：加入 `fake-ip-filter` 使核心退回正常真 IP 查询并走直连。',
          '特别提醒：如果你把某台开着 Fake-IP 的电脑关了代理软件却发现微信或浏览器的缓存里还死咬着刚才没清理的 `198.18.0.x`，刷新一遍系统 DNS 缓存（Win 运行 `ipconfig /flushdns`，Mac 刷新 `mDNSResponder`）即刻复原！',
        ],
      },
    ],
    references: [
      { title: 'IETF RFC 6890: Special-Purpose IPv4 Address Registries (198.18.0.0/15)', url: 'https://www.rfc-editor.org/rfc/rfc6890' },
      { title: 'Mihomo Fake-IP Mechanics & Fake-IP-Filter Docs', url: 'https://wiki.metacubex.one/config/dns/#enhanced-mode' },
    ],
    internalLinks: [
      { label: '如何用 geosite 现代极简替代上百行手写 fake-ip-filter', href: '/articles/fake-ip-filter-wildcard-and-geosite/' },
      { label: '对比 TCPing、HTTP 204 URL-Test 与真实 TLS 延时的差异', href: '/articles/node-delay-urltest-vs-handshake-rtt/' },
      { label: '学会怎么一眼识破网上的伪测速跑分截图', href: '/articles/wiki-fake-speedtest-image-forensics/' },
    ],
    faqs: [
      { q: '为什么有时候我不光看到 `198.18.0.x`，某些配置里看到分配的假 IP 变成了 `198.19.x.x` 或 `28.0.0.1`？', a: '因为完整保留的基准测试网段是 `/15` 掩码，也就是覆盖从 `198.18.0.0` 一直到 `198.19.255.255` 总计十三万多个连续地址！当活跃域名一多自然进位到 `198.19.x.x`。至于少数老旧教程喜欢手动把它改写成 `28.0.0.0/8`，虽然那个网段历史上属于美国国防部且极少人连，但依然属于有效真实可分配地址远不如严格的 RFC `198.18.0.0/15` 规范安全干净！' },
      { q: '既然 Fake-IP 好处那么多，有没有必须改用 `Redir-Host`（不用假 IP）的场合？', a: '如果你是一名网络渗透测试员、资深后端程序员日常频繁需要在浏览器或终端使用 `dig`/`nslookup`、`traceroute` 现场排查外部域名的真实解析变化，或者内网运行着大量写死了真实 IP 证书白名单的奇葩企业软件，切换成透明直传真实 IP 加上完善 `MosDNS/ChinaDNS` 的 Redir-Host 会给你最接近原生真实网络拓扑的观测视图；而日常普通消费者和办公使用推荐无脑坚定留守 Fake-IP！' },
    ],
  },
  {
    id: 'ART-152',
    slug: 'fake-ip-filter-wildcard-and-geosite',
    title: '用 `geosite:cn` 或规则集替代手写百行 `fake-ip-filter`：新版本内核配置精简术',
    summary: '看腻了网上一抄就两百行、连各种八百年前的冷门游戏服与奇葩播放器全堆进 `fake-ip-filter` 的冗长老旧模板了吗？手把手教你利用新版 Mihomo 支持在 `fake-ip-filter` 内嵌 **`geosite:` 与 `rule-set:`**，以及 **`fake-ip-filter-mode: blacklist / whitelist`** 翻转思维把过滤清单砍剩 10 行！',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/dns-ipv6/',
    diagramId: 'DIAG-25',
    primaryKeyword: 'fake-ip-filter geosite 写法',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '传统“抄一百行过滤名单”为什么治标不治本且常常漏掉国内新 APP',
        paragraphs: [
          '网上流传的经典老版本 Clash 配置模板在 `dns.fake-ip-filter` 下面密密麻麻罗列着一两百行通配符：从 `*.lan`、`time.*.com`、`ntp.*.com`、一直排到国内网盘、QQ 音视频、斗鱼、B站 P2P 以及各种各样你听都没听过的软件域名——这是因为老版本软件只知道笨拙地匹配一条条明文字符串通配符，而且当初生怕所有国内 App 一旦吃到 `198.18.0.x` 假 IP 就会触发风控或者本地局域 P2P 故障。',
          '到了现代 Mihomo 内核，**`fake-ip-filter` 已经彻底进化！你不再需要手工去大海捞针收集全中国一万个网站域名**——核心原生直接支持在 `fake-ip-filter` 列表里面嵌入 **`geosite:cn`、`geosite:private` 甚至你自己管理的二进制 `rule-set:<名字>`**！意思极其直白明了：**凡是明确属于国内直连（`cn`）与局域私网的域名，直接就地放过不进 Fake-IP 虚拟池（乖乖返回真的阿里/腾讯直连本地 IP！），彻底实现“国内全用真 IP 毫无兼容隐忧、只有海外代理域才用极速 Fake-IP”的双轨大一统！**',
        ],
        bullets: [
          '一石二鸟奇效：把 `geosite:cn` 与内部常见局域放行写进 `fake-ip-filter` 之后，国内软件、游戏加速器、小米设备与银行客户端统统拿到原汁原味真 IP 直连，从源头上杜绝假 IP 误伤！',
          '模式反转利器：`fake-ip-filter-mode` 支持设成 **`blacklist`**（默认：列在表里的豁免不用 Fake-IP）或颠倒为 **`whitelist`**（仅列在表里的如 `geosite:geolocation-!cn` 才给 Fake-IP，其余一切全默认返真 IP！）。',
        ],
      },
      {
        heading: '新版 Mihomo 仅十行极致干净的 `fake-ip-filter` + `rule-set` 现代模板（YAML）',
        paragraphs: [
          '注意：**使用 `rule-set:xxx` 在 `fake-ip-filter` 里调用的前提是主配置顶层已经正确定义了同名 `rule-providers`**；若只想最省事依赖自动数据包也可以结合 `geosite:cn` 与常用 `STUN`/`NTP` 通配符即可实现零漏失精简。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '现代极简型 Mihomo fake-ip-filter 替代百行老旧清单配置（YAML）',
          code: `dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter-mode: blacklist
  fake-ip-filter:
    # 1. 内网发现与系统校时、语音打洞 STUN 等必保真 IP 服务
    - "+.lan"
    - "+.local"
    - "time.*.com"
    - "ntp.*.com"
    - "+.stun.*.*"
    - "+.stun.*.*.*"
    # 2. 用一句原生 geosite 或已定义的 rule-set 一举涵盖数万中国直连网站，全返真 IP！
    - "geosite:private"
    - "geosite:cn"`,
        },
      },
      {
        heading: '启用 `geosite:cn` 进入过滤表后对内存和速度是否有影响',
        paragraphs: [
          '由于把整本中国大陆域名表纳入 DNS 第一步判决，很多人自然担心会不会反而拖慢网页或耗费冗余内存。',
        ],
        bullets: [
          '内存近乎零增加（如果你原本主规则里也用了它）：如果主配置 `rules:` 里原本就已经加载了 `geosite:cn`（或同源的 `.mrs` 规则集），在 `fake-ip-filter` 里同步引用完全**共享同一块内存里的字典树结构**，绝对不重复多加载一份！',
          '关于特定小众未录入国网的兜底建议：极个别刚上线的新兴国内网盘直链如果偶然还没被社区最新 `geosite:cn` 收录、导致拿了 Fake-IP 后还是通过规则走了代理怎么办？只要平时注意配合好 `nameserver-policy` 以及保留 `GEOIP,CN,DIRECT`（不禁用真实 IP 兜底），即便少少一两条未命中也可瞬间通过远端或规则修正；发现常用国内站也可顺手单独补上一行 `+.<domain>` 即可。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo Fake-IP-Filter Mode & Rule-Set / Geosite Integration Docs', url: 'https://wiki.metacubex.one/config/dns/#fake-ip-filter' },
      { title: 'MetaCubeX Rule-Set & GeoSite Automated Releases', url: 'https://github.com/MetaCubeX/meta-rules-dat' },
    ],
    internalLinks: [
      { label: '什么是 198.18.0.x 假 IP 及为什么 ping 显示 0.1ms', href: '/articles/fake-ip-198-18-range-and-ping-illusion/' },
      { label: '在 Mihomo 中启用 memconservative 与 .mrs 大幅压缩规则内存', href: '/articles/mihomo-geodata-loader-memconservative/' },
      { label: '国内网站使用跨国 CNAME 时如何避免误绕海外一圈', href: '/articles/china-direct-cdn-cname-leak-avoid/' },
    ],
    faqs: [
      { q: '为什么我在老版本 Clash 内核（如已停止更新的老原版 Clash for Windows 自带版本）里把 `"geosite:cn"` 写进 `fake-ip-filter` 却直接启动报错或完全没效果？', a: '因为 `geosite:` 与 `rule-set:` 内嵌进 `fake-ip-filter` 是 **Mihomo (Clash.Meta) 较新版本才独享开发的现代特性**！老停更内核压根不认识带冒号的语法，它甚至会把 `"geosite:cn"` 当成一段合法主机字符串去照字面匹配而完全失效！请务必将内核与客户端更新至现代版本（如 Mihomo >= 1.18.5+）再启用这套极简精炼写法。' },
      { q: '把所有国内网站都写进 `fake-ip-filter` 放回真实 IP，如果我的本地电信运营商 DNS 原本偶尔会劫持某个国内边缘广告站点怎么办？', a: '放心！进 `fake-ip-filter` 并不意味着放回给你那台容易搞小动作的本地运营商明文 UDP 53 解析！只要你的配置在 `nameserver-policy` 里针对 `"geosite:cn"` 明确指定使用安全可靠的加密 `https://223.5.5.5/dns-query`（阿里 DoH）或 `https://1.12.12.12/dns-query`（腾讯 DoH），核心返回给电脑的既是最快又真实的本地 IP，同时全程加密完全隔绝宽带运营商劫持弹窗！' },
    ],
  },
  {
    id: 'ART-153',
    slug: 'ipv6-aaaa-filter-vs-dual-stack-dns',
    title: '节点无 IPv6 出口时的精细控制：在 DNS 层仅屏蔽海外域名的 AAAA 记录',
    summary: '很多人在配置双栈家庭宽带时一遇到“海外网站有 IPv6 泄漏”或者“机场节点没开 IPv6 导致连接慢死”，就听从网上粗暴建议直接把整个路由器与 Windows 网卡 IPv6 彻底关死！教你最优雅的精细解法：保留全速国内 IPv6 直连，仅在 DNS 解析层面精准拦断海外域名下发的 `AAAA` 记录。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/dns-ipv6/',
    diagramId: 'DIAG-27',
    primaryKeyword: '屏蔽海外 AAAA 记录 DNS',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'feiv'],
    sections: [
      {
        heading: '别再一刀切关闭整台设备的 IPv6！认识“单栈机场配双栈宽带”的两大怪象',
        paragraphs: [
          '国内家用千兆与高校校园网如今几乎全部原生配发公网可互通 IPv6 地址，而绝大多数稳健商业专线机场（IEPL/IPLC 跨境中转）出于多跳兼容稳定与成本考量，**节点内部与落地出口往往仅提供纯 IPv4 通信**（即不支持代理纯 IPv6 流量出站，或甚至直接在机场侧丢弃 v6 包）。',
          '如果不做精细分流控制，直接混跑就会立刻撞出两个典型死结：**第一，泄漏隐私与直连撞墙（IPv6 Leak）**——当浏览器询问 `google.com` 时，若未经严格隔离不小心拿到了真 `AAAA` 公网 IPv6 地址，且你的代理客户端没有接管 `::/0` 默认 v6 路由，浏览器直接沿着家用宽带的原生 IPv6 网卡去裸连谷歌，当场撞墙超时甚至在使用泄露测试站检查时漏出你家里的真实中国广电/电信 IPv6 公网地址！**第二，Happy Eyeballs 延迟卡顿**——电脑拿到 v4 和 v6 双地址后，按照现代操作系统“IPv6 优先”原则总是先试着敲 IPv6，如果代理层在黑洞里卡几百毫秒甚至数秒才被迫回退使用 IPv4 专线，打开每个双栈站点都要慢半拍！',
        ],
        bullets: [
          '为什么不该全局禁用本机 IPv6：高校内网、PT 高速免流量直连做种、以及手机外出用远程 DDNS 连回家 NAS 往往极度指望公网 IPv6！',
          '最高明精确的外科手术原则：**放任国内网站（`geosite:cn`）与内网正常接收 `AAAA` 走高速直连 IPv6**；而**面向非国内海外/需走代理的站点，在本地 DNS 查询步直接把 `AAAA` 类型过滤返空，只留 `A` 记录**，强迫客户端百分百毫不犹豫稳走 IPv4 专线！',
        ],
      },
      {
        heading: 'sing-box & MosDNS 中精细仅拦截海外 AAAA 记录配置范例',
        paragraphs: [
          '在不同核心生态下实现“按域拦截 AAAA”的方式各有巧思。以下展示现代 **sing-box 1.11+ DNS 规则引擎** 原生几行即精准达成此目标的优雅写法（同时兼顾国内站点保留 IPv6！）。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box 原生精准“仅保留国内域名 AAAA，自动屏蔽所有海外域 AAAA 防漏”配置（JSON）',
          code: `{
  "dns": {
    "rules": [
      {
        "rule_set": ["geosite-cn"],
        "action": "route",
        "server": "dns_direct"
      },
      {
        "query_type": ["AAAA"],
        "action": "reject"
      }
    ],
    "final": "dns_remote"
  }
}`,
        },
      },
      {
        heading: 'Mihomo / Clash 核心下的同等等效防漏处理与客户端自检办法',
        paragraphs: [
          '如果你主力使用 Mihomo 或 OpenClash/Nikki，配置逻辑同样极其直白。',
        ],
        bullets: [
          'Mihomo DNS 控制开关：当全线确认核心 20 家机场仅使用 IPv4 专线传输时，如果在路由中将 `dns.ipv6` 设为 `false` 需要注意它是一把全面禁用 core 返回 AAAA 的大刀；如需真正做到“国内开 v6、海外关 v6”，最丝滑方式是前面用一段超轻 `MosDNS` / `ChinaDNS-NG`（国内规则放行后仅对未命中海外域加上 `qtype 28 -> reject 0`），或者在 Mihomo 中把 `tun.auto-route` 接管同时启用 `ipv6: false` 配合节点出站自动防漏！',
          '自检是否漏出真实 v6 地址：开启后访问 `https://ipleak.net` 或 `https://test-ipv6.com` 测试海外连通，如果提示“无可用 IPv6 地址”同时访问国内高校 PT 站或家宽直连测速站照常显示满格 v6 IP，就说明这套精细防漏架构已经调校到了完美状态！',
        ],
      },
    ],
    references: [
      { title: 'RFC 8305: Happy Eyeballs Version 2 (IPv4/IPv6 Dual-Stack Preference)', url: 'https://www.rfc-editor.org/rfc/rfc8305' },
      { title: 'sing-box DNS Rule Query Type Filtering Docs', url: 'https://sing-box.sagernet.org/configuration/dns/rule/' },
    ],
    internalLinks: [
      { label: 'IPv6 动态 PD 前缀每日变动导致规则失效：OpenWrt hotplug 解决', href: '/articles/openwrt-ipv6-pd-dynamic-nftables-reload/' },
      { label: '正确看懂 DNS 与 IP 泄漏检测报告（辨别真漏流 vs 假警报）', href: '/articles/browser-leak-test-interpret-correctly/' },
      { label: '校园网仅开放 IPv6 而限制 IPv4 时的特殊分流注意项', href: '/articles/campus-ipv6-tunnel-teredo-isatap-risk/' },
    ],
    faqs: [
      { q: '为什么我在某些机场的订阅下看视频很顺，可自己加了一条规则放通 IPv6 之后访问 Google 就忽然报错或者打不开了？', a: '正是撞上了“机场落地下行压根没配公网 IPv6（或者在机场端口墙上屏蔽了 IPv6 外联）”，而你客户端的 `Fake-IP` 又给塞了一套虚假或真实 v6 地址接过去了！结果包送进节点发不出去，原地报 unreachable。只要对不支持纯 v6 出站的代理节点只提供 `A` (IPv4) 解析并严封海外 `AAAA`，一秒重回快车道！' },
      { q: '如果我实在想连那些少数宣称“全面支持 IPv6 访问和落地解锁”的高阶自建节点，屏蔽海外 AAAA 岂不是就用不到节点的 IPv6 了？', a: '是的，这是一个完全根据需求可控选择的策略：如果你明确测试验证过手头的节点真的支持优质原生 IPv6 出口、且你有访问纯 IPv6 海外资源的特定需求（比如特定校园学术库或个别纯 v6 节点），那么你就可以只屏蔽无 IPv6 能力的普通机场组的 AAAA，甚至在客户端把 `tun` 与 `dns` 全双栈打开，让真正的 v6 流量走真实 IPv6 隧道转发出去。' },
    ],
  },
  {
    id: 'ART-155',
    slug: 'bgp-tools-looking-glass-verify-asn',
    title: '结合 `bgp.tools` 与公共 Looking Glass 核验节点落地 ASN 归属与上游 Transit',
    summary: '拒绝仅凭机场面板文字标称就轻信“顶级原生线路/某精品大厂直连”，结合配图 **`DIAG-36` 双维决策架构**, 教你学会使用专业网络基础设施工具 **`bgp.tools`** 与免费公共 **Looking Glass**，亲手查清任何落地 IP 背后真实的运营商 ASN 号码、上游 Transit 供应商及多地往返路由真相！',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C5',
    hubPath: '/network/bgp-lines/',
    diagramId: 'DIAG-36',
    primaryKeyword: 'bgp.tools 查节点 ASN',
    relatedBrandIds: ['langwang', 'feiv', 'shanyue', 'huanqiuti'],
    sections: [
      {
        heading: '不要轻信表面地区国旗：一个 IP 背后的 BGP 真实身份清单',
        paragraphs: [
          '在商业宣传话术或一些不知名劣质小作坊里，节点前面贴个台湾旗子、日本旗子，或者张口自称“CN2 GIA/原生家宽”，真伪难辨。哪怕连上后随便去普通天气站查个国家定位显示“日本东京”，也常常只是广播过去的虚拟数据库更新标签（GeoIP 地理库滞后）。',
          '在现代互联网底层路由协议 BGP 的世界里，一切伪装在公开的互联网路由表面前全都无所遁形。通过全球网络工程师日常标配的高精度基础设施看板 **`bgp.tools`**，只需把落地节点的出口公网 IP（注意看清是在连接建立后测出**真正面对海外网站的出口 IP**，不是你国内连接的第一跳中转入口 IP！）丢进去查询，两秒之内就能直接读出三项绝密硬核事实：**第一，真正向公网宣告这个 IP 网段的 ASN 自治系统编号及商业实体名字（例如它到底归属机房托管商 Leaseweb、Cogent，还是正牌本地 ISP 运营商 NTT / Hinet / Comcast）；第二，该自治系统上层花钱买了谁家的骨干网络带宽接口（Upstreams / Transit Providers，比如究竟走廉价拥堵国际线路还是高价优质海缆运营商）；第三，通过它的 `Looking Glass / RIR WHOIS` 标签页核查这条 IP 段原始登记地是哪一年由哪国运营商移交过来的广播 IP！**',
        ],
        bullets: [
          '看清关键查询对象：**查节点落地真实身份，要查从该节点访问 `https://api.ipify.org` 吐出来的那个“出口 IP”**；千万别错查机场下发配置文件里写的国内中转服务器入口 IP！',
          '辨别原生 vs 广播套皮：在 `bgp.tools` 上如果看到某“香港 IP”实际隶属美国某大型机房 ASN 下且关联着几十个全球各洲的地理广播前缀、上游连结全部挂在美西骨干下，它大概率就是一张典型跨境广播过来的机房数据中心 IP，难怪某些极其看重本地归属的流媒体死活解锁报错！',
        ],
      },
      {
        heading: '用极简 `curl` + BGP 公共数据源快速自检节点出口 ASN 与上游概况',
        paragraphs: [
          '通过代理端口运行下方指令调用标准公共网络信息接口即可直接拿到出口真实 IP 与自治系统编码，紧接着就能去 `https://bgp.tools/as/<你的AS号>` 深入查看完整路由连接图（Connectivity Graph）。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '借助本地代理出口实时探测落地真实公网 IP 与所属 ASN 归属号（Bash）',
          code: `# 1. 通过代理获取当前选中节点的海外真实出口 IP (注意替换为你实际使用的本地代理口)
EXIT_IP=$(curl -s --proxy http://127.0.0.1:7897 https://api.ipify.org)
echo "当前节点海外真实落地出口 IP 为: $EXIT_IP"

# 2. 借助 HackerTarget / Team Cymru / ipinfo 等纯公开只读 ASN 接口核实实时宣告的 AS 号
curl -s --proxy http://127.0.0.1:7897 "https://ipinfo.io/\${EXIT_IP}/json"

# 3. 随后打开浏览器访问 https://bgp.tools/prefix/\${EXIT_IP} 即可看全上游直连与 BGP 关系图！`,
        },
      },
      {
        heading: '结合公共 Looking Glass 验证国际运营商之间的真正路径跳数',
        paragraphs: [
          '除了查落地机从海外往外去哪里之外，如果要进一步判断一条自建机器或者中转链路国内互访究竟经过哪些骨干，还可以用到各大运营商与骨干交换中心（IX）免费开放的 **Looking Glass** 查询网页！',
        ],
        bullets: [
          '常见可靠参考库：Hurricane Electric (HE.net `lg.he.net`)、Cloudflare Radar、国内部分教育网与公开机房（例如部分公开的香港/日本/美西测评站提供的 Looking Glass 面板）允许输入一个目标 IP，**直接从对方核心路由器视角反向执行一次 `traceroute` 或 `show ip bgp` 查看完整去程与回程 AS Path**！',
          '避免盲信虚假单边测速截图：下次见到谁吹嘘自家“直连三网精品”，拿 `bgp.tools` 看一眼它的 AS 上游及路由路径图，真实质地一秒现原形。',
        ],
      },
    ],
    references: [
      { title: 'bgp.tools Global Internet Routing & ASN Explorer', url: 'https://bgp.tools/' },
      { title: 'Hurricane Electric Looking Glass & BGP Toolkit', url: 'https://bgp.he.net/' },
    ],
    internalLinks: [
      { label: '配合了解：RIR WHOIS 登记地与 MaxMind GeoIP 不同步导致锁区', href: '/articles/native-ip-who-is-rir-vs-geoip-db/' },
      { label: '为什么 IP 类型标签 isp / business / hosting 影响 AI 风控分', href: '/articles/residential-isp-asn-vs-hosting-asn-score/' },
      { label: '读懂图解百科：BGP 自治系统号与 Anycast 任播问路机制', href: '/articles/wiki-bgp-autonomous-system-anycast/' },
    ],
    faqs: [
      { q: '为什么我在 `bgp.tools` 上查到的核心品牌节点落地机显示上游是主流知名机房（如 `AS174 Cogent` / `AS1299 Arelion` / `AS2914 NTT`），连普通人直连这些机房通常很卡，为什么我用机场却快如闪电？', a: '这正是理解 **专线中转架构（IEPL/IPLC + 优质海外落地机房）** 最重要的一步！国内家庭宽带直连美国 Cogent 或日本 NTT 之所以晚高峰惨不忍睹，卡顿的瓶颈 99% 全出在“从你家穿过国内三大运营商国际公网出海口跨太平洋那一段”！而在如 #1 环球梯或 #11 闪跃这类专线机场里，**跨境出海那一段最拥堵的路早就走了私有专网通道直接送抵香港/新加坡核心数据中心；落地机器只是在已经身处海外的高速交换机中心（IX）极近距离跟 NTT / Cloudflare / Google 互联，自然拥有极低延迟和高吞吐带宽！**' },
      { q: '查出来的 `bgp.tools` 上游列表里全是大型国际云厂商和知名本地网络节点，是不是就能证明这个节点能解锁 Netflix 和 Claude 了？', a: '不能简单画等号！BGP 连通性好只能证明 **“物理路线极其顺畅、丢包少、带宽足、没有绕远弯路”**；至于流媒体锁不锁或 AI 弹不弹人机盾，则取决于该特定 IP 段近期被多少人共享、是否被归类为数据中心 (`hosting`) 并被平台风控库标记。排查路由用 `bgp.tools`，分析风控归类则需结合真实体验与 RIR 类型属性。' },
    ],
  },
  {
    id: 'ART-156',
    slug: 'isp-peering-detour-usa-europe-routes',
    title: '为什么部分便宜节点标注香港或日本，追踪路由却绕道美国或欧洲？跨境 Peering 解析',
    summary: '很多初次体验公网廉价节点的新人满心欢喜点开一个标签写着「香港高速」甚至「韩国/日本节点」，却感觉网页卡得像连月球一样动辄 260ms 延迟！揭开跨网运营商 **Peering（对等互联）缺失** 导致数据包漂洋过海绕飞美国或德国兜一大圈再回亚洲的底层商业内幕。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/bgp-lines/',
    diagramId: 'DIAG-23',
    primaryKeyword: '节点路由绕美 怎么查',
    relatedBrandIds: ['langwang', 'feiv', 'huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '物理距离不到 2000 公里，数据跑了三万公里：Peering 博弈如何撕裂亚太短途路由',
        paragraphs: [
          '按照光缆物理传播速度估算，从中国南方沿海发往香港的理论光速往返极限不过几毫秒到十几毫秒，即使从华东发往日本东京也不到 50ms。然而现实互联网世界不是按直线几何距离铺路的，而是按商业协议与省钱原则选路的！',
          '全球不同运营商（ISP）之间想要直接互通数据包而不必绕远路，必须签订免费或付费的 **Peering（对等互联）协议**，或者在同一座高昂费用的骨干互联网交换中心（IX，比如香港 HKIX、东京 Equinix TY2）建立大带宽互联接口。出于激烈的商业利润保护或防跨网低价洗带宽，部分廉价海外机房或特定国内骨干出口干脆拒绝跟亚洲本地某家运营商花钱直连买带宽——**结果从中国电信/移动发往香港一台廉价机房的包，被迫沿着各自大运营商唯一顺路且免费接入的节点，先一路狂飙跨越太平洋送到美国洛杉矶/圣何塞甚至欧洲法兰克福走一趟免费交接（Peering Exchange），接着再由老外运营商从大西洋/太平洋发回来香港！** 一去一回凭空多兜地球整整一圈，Ping 值瞬间飙至 `250ms–380ms`，且晚高峰受国际出口堵车牵连丢包爆表！',
        ],
        bullets: [
          '典型的“假近邻真绕美”三宗罪：部分廉价德国/香港小作坊机房（特别是非亚洲本地优化段，仅靠 Hurricane Electric 或廉价单线 Cogent 接入）；部分国内宽带直连亚洲某运营商未购买直连 Peering 的分支网络；以及用错“直连入口”却没有跨境专线的普通中转机！',
          '为什么专线架构（IEPL/IPLC + 优质 BGP）直接屏蔽了这问题：像核心 20 家全部采取合规专线过境或三线融合调度，国内进内网走固定优质协议直入香港/海外核心接入点，压根不经过外部随机绕飞公网对等结算路由！',
        ],
      },
      {
        heading: '使用 `NextTrace` / `mtr` 抓出现行路由绕道美国/欧洲的特征跳数特征',
        paragraphs: [
          '千万别听信单靠在面板跑个小绿灯就以为它没绕路！利用开源高可视化路由工具 **NextTrace**（如果核对国内到已知落地机直连路线）追踪每一跳所在的国家与城市，三秒钟把绕道美国加州（Los Angeles/San Jose）或德国法兰克福（Frankfurt）的跳点揪出来。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 NextTrace 追踪节点物理路径各跳归属城市识别绕美/绕欧特征（Linux/Mac Bash）',
          code: `# 向目标公开测试节点或自建入口 IP 跑带城市与 ASN 自动识别的路由追踪 (TCP 443 模式最准)
nexttrace --tcp --port 443 203.0.113.20

# 观察输出结果中的异常典型跃升标志（绕道铁证）：
# Jump 4: Guangzhou, China (AS4134) -> 18ms
# Jump 5: Los Angeles, USA (AS4134/AS174) -> 165ms   <-- 本来去香港结果突然蹦去洛杉矶!
# Jump 7: Hong Kong (Target Machine) -> 295ms`,
        },
      },
      {
        heading: '普通使用遇到部分节点突然变慢如何排查与避坑',
        paragraphs: [
          '注意区分清楚两段完全不同的路线：**“本地家宽 -> 节点服务器/中转”** 与 **“节点本身 -> 你要打开的海外目标站”**。',
        ],
        bullets: [
          '排查“节点落地机连目标站绕远路”：有时你电脑到香港机场专线只有 `30ms`，极其丝滑，然而那台香港节点去连某个冷门小站或美国服务器时自身走了绕欧的廉价线路。这时候切换另一个自带优质互联骨干（如香港到美西走高速海底光缆、或直接切用新加坡/美国本土地节点直访美东服务）即可立竿见影消掉 100ms 延迟！',
          '远离明显低于行业专线底线的极低价“假港日直连”：在公网连最基础大带宽亚太互联都很贵的背景下，若遇宣称“3块钱半年无限香港专线”，几乎必是用绕美普通直连充数或极致超售，遵循 Core 20 透明结构算价稳妥省心得多。',
        ],
      },
    ],
    references: [
      { title: 'NextTrace Open-Source Visual Route Tracking Tool', url: 'https://github.com/nxtrace/NTrace-core' },
      { title: 'Cloudflare Learning: What is Internet Peering & Transit?', url: 'https://www.cloudflare.com/learning/network-layer/what-is-peering/' },
    ],
    internalLinks: [
      { label: '中国电信三大跨境线路区别：163 vs CN2 GT vs CN2 GIA', href: '/articles/chinanet-163-vs-cn2-gt-vs-cn2-gia/' },
      { label: '为什么连接 Cloudflare 站点选新加坡或美西有时比香港还快', href: '/articles/cloudfront-cloudflare-anycast-ip-choice/' },
      { label: 'MTR 排查丢包误区：辨别中间路由器 ICMP 限速假丢包', href: '/articles/mtr-tcp-443-vs-icmp-false-loss/' },
    ],
    faqs: [
      { q: '我买了核心 20 家里面的专线机场，我自己在电脑直接用 `nexttrace` 去追踪订阅域名里写的入口服务器 IP，发现好像也有去本地城市节点？这算绕路吗？', a: '你要看你追踪的地址究竟是谁！核心专线机场（如环球梯、闪跃、大佬云）给你的域名或入口 IP 绝大多数位于 **中国国内三大运营商或三线 BGP 数据中心机房**（比如广州/深圳/上海/北京入口中转机）！你电脑连去广州/上海的入口机本身就在国内自然走纯国内网；而在广州中转机之后数据就直接钻进了封闭私有物理光缆（IEPL/IPLC）直通香港或海外落地机房，**你在家里的家用电脑是根本不可能用 `traceroute` 穿透看到它私有二层专网内部这几跳的！** 所以切勿拿着国内入口跳转和普通直连对比绕美。' },
      { q: '那如果用了专线机场以后，打开某些日本官网却感觉还是有点慢，该怎么利用地区选择？', a: '这就涉及上面讲的“第二段路由（落地机 -> 目标站）”！很多商业机场香港节点本身主要针对连接东南亚、Google/YouTube 优化极好，但它连某些挑剔的纯美国或特定欧洲原生站点也可能有远近差；这时你在客户端不要死绑死香港这一个分组，按目标业务对应切换去日本、新加坡或者美西专门节点即可！' },
    ],
  },
  {
    id: 'ART-157',
    slug: 'chinanet-163-vs-cn2-gt-vs-cn2-gia',
    title: '电信三大跨境出口平面拆解：`AS4134 (163)`、`AS4809 (CN2 GT)` 与 `CN2 GIA` 特征路由跳',
    summary: '看懂国内电信用户选购跨境网络或鉴别自建直连服务器线路最核心的三组词条：`163 (AS4134)`、`CN2 GT` 与旗舰级 `CN2 GIA (AS4809)`！教你一眼凭路由跳中的特征 IP 段（`202.97.*` vs `59.43.*`）分清李逵与李鬼，同时解析为何专线机场能降维跳出公网 QOS。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/bgp-lines/',
    diagramId: 'DIAG-23',
    primaryKeyword: '电信 163 CN2 GT GIA 区别',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'langwang'],
    sections: [
      {
        heading: '中国电信的两张独立骨干网：`AS4134` 大众公路与 `AS4809` 精品高架',
        paragraphs: [
          '提起中国电信出国上网，无数消费者最大的记忆痛点就是：“白天跑 200M 满速，一到晚上八点看个 480P 视频都在缓冲转圈！”这背后正是电信庞大的双网络骨干体制在起作用：',
          '**第一张网是 `AS4134 (ChinaNet / 163 骨干网)`**：承接全国亿万普通家宽与常规政企大众流量，出境关口拥挤如上下班高峰期的免费地面辅路，路由追踪特征 IP 永远带着经典的 **`202.97.*.*`**；一到晚上八点至十一点跨境出口满载，QoS 优先挤压丢包率轻轻松松飙到 `10%–25%`！**第二张网是 `AS4809 (CN2 / Chinatelecom Next Carrier Network)`**：独立铺设的新一代轻负载精品商用承载网，特征路由跳节点必定带着 **`59.43.*.*`**！而基于走 `59.43.*.*` 进出比例的多寡，又分化出 **CN2 GT（Global Transit，半程：国内段仍在拥堵的 `202.97` 里排队挤上国际出口那一小步才切入 `59.43`，甚至回程仍可能退回 163，晚高峰依然卡顿）** 与堪称民用直连天花板的 **CN2 GIA（Global Internet Access，双向全程：刚出省界就迅速直接切上 `59.43` 专属精品快车道跨海直到落地，且回程同步走 `59.43` 直接回家）**！',
        ],
        bullets: [
          '路由跳特征速查黄金标尺：看到 `202.97` 出省跨海 = 普通拥挤 **163 (`AS4134`)**；国内跳仍走 `202.97` 到北上广出口才忽然蹦进 `59.43` = **CN2 GT**；刚出本地市级城域网关一步即切入 `59.43.*.*` 并持续保持 `59.43` 跨出国境，且回程也全走 `59.43` 归家 = 真 **双向 CN2 GIA (`AS4809`)**！',
          '为什么 CN2 GIA 极其昂贵且在普通机场稀缺：正牌双向 CN2 GIA 每 Mbps 国际出口带宽成本是普通线路十倍以上，大流量下载（动辄上百 GB 月包按几十元卖）根本扛不住纯靠全量双向 CN2 GIA 直连，因此绝大多数高性能主流专线机场选择了另一条同样能绕开公网大出口阻塞但极具扩展性的架构：**国内入口进企业专网直接走物理私线 IEPL/IPLC 过海**！',
        ],
      },
      {
        heading: '三类电信跨境平面的路由特征对比表与测试验证指令（JSON）',
        paragraphs: [
          '如果你自己买了声称直连的 VPS 或在做多运营商测评核验，结合下面 JSON 属性模型对照一次往返路由即可快速立判高下。',
        ],
        codeBlock: {
          lang: 'json',
          title: '电信三大国际出口平面的技术特征与延迟表现对照（JSON）',
          code: `{
  "chinatelecomPlanes": [
    {
      "name": "163 Backbone (ChinaNet)",
      "asn": "AS4134",
      "signatureIpPrefix": "202.97.x.x",
      "eveningPeakBehavior": "国际出口高度拥塞，常见 5%-20% 丢包与极高抖动"
    },
    {
      "name": "CN2 GT (Global Transit)",
      "asn": "AS4134 + AS4809",
      "signatureIpPrefix": "国内段 202.97.x.x -> 出口 59.43.x.x",
      "eveningPeakBehavior": "跨国出口略优，仍受国内 163 省级出口堵点影响且常混跑回程"
    },
    {
      "name": "CN2 GIA (Global Internet Access)",
      "asn": "AS4809 (Full Duplex)",
      "signatureIpPrefix": "刚出城域网即全程 59.43.x.x",
      "eveningPeakBehavior": "晚高峰极度稳健，丢包常保持近 0%，单价成本极其高昂"
    }
  ]
}`,
        },
      },
      {
        heading: '给中国电信家庭宽带用户选机场与看路由的三条忠告',
        paragraphs: [
          '理清 163 与 CN2 的区别之后，电信家宽用户在挑选跨境工具时能立刻避免两类常见误导。',
        ],
        bullets: [
          '不要把“机场必须写着全节点 CN2 GIA”当成唯一好机场的标准：**在跨境能力上，优质的 IEPL/IPLC 物理专线完全绕开了 163 国际公网拥堵口且不经受任何公网墙 QoS 压制**！你在自己电脑上只经过省内干净电信直连到本省或广东/上海骨干 BGP 入口机（纯粹国内优质网络，晚高峰不堵），后面跨海全走私有专线通道，既省去十倍溢价、又拿到超越 GT 媲美顶配专线的晚高峰表现！',
          '谨防假 CN2 陷阱（单程骗局）：不少廉价直连节点或 VPS 广告宣称自己是“CN2 线路”，其实只有「去程走了半截 CN2」或者仅仅在极少数冷门出口蹭了一跳，**决定你晚高峰下载 4K 流畅与否的 90% 流量大头是“回程路由（从海外服务器发回你家电脑）”**！看路由必须双向（去程 + 回程）同查。',
        ],
      },
    ],
    references: [
      { title: 'AS4134 (CHINANET-BACKBONE) Routing Overview (bgp.tools)', url: 'https://bgp.tools/as/4134' },
      { title: 'AS4809 (CN2 Chinatelecom Next Carrier Network) Overview', url: 'https://bgp.tools/as/4809' },
    ],
    internalLinks: [
      { label: '对等扫盲：联通 AS4837 / 9929 与移动 CMNET / CMIN2 晚高峰对比', href: '/articles/unicom-4837-vs-9929-and-mobile-cmin2/' },
      { label: '什么是非对称路由：为什么单向路由追踪看不出回程真相', href: '/articles/reverse-traceroute-return-path-asymmetry/' },
      { label: 'BGP 与跨境专线架构深度百科专题', href: '/network/bgp-lines/' },
    ],
    faqs: [
      { q: '为什么我家拉的是电信千兆高价宽带（或者办了所谓电信国际加速包），直连海外网站还是不如开个十几元月付的专线机场？', a: '因为国内家宽普通带宽无论国内千兆再高，出省跨国一概走普通大众拥挤 `AS4134 (163)` 公网平面出境（哪怕加普通游戏加速往往仅限固定几个游戏白名单域）！而正规核心机场（例如 #1 环球梯或 #11 闪跃）将国内三网流量汇入国内数据中心 BGP 专线入口，通过早已采购完毕的跨境商业以太专线（IEPL/IPLC）直接送抵境外目标中心，完美越过了民用 163 出国拥堵死结！' },
      { q: '怎样测试验证一个公网直连 IP 的「回程路由」究竟走的是 `202.97` 还是真正的 `59.43` CN2 GIA？', a: '如果你拥有该海外 VPS 的 SSH 权限，最准做法是直接登录上那台海外机器，反过来向你自己家里的真实电信公网 IP 跑一遍 `nexttrace <你家公网IP>`！如果看到前面几跳还在海外机房出来，进中国境口瞬间即出现 `59.43.*.*` 并且直穿到达你家所属城市电信机房才转为本地 IP，就恭喜拿到货真价实的回程 `CN2 GIA`！' },
    ],
  },
  {
    id: 'ART-158',
    slug: 'unicom-4837-vs-9929-and-mobile-cmin2',
    title: '联通 `AS4837` / `AS9929` 与移动 `CMNET` / `CMIN2 (AS58807)` 晚高峰表现图谱',
    summary: '很多教程翻来覆去只讲电信 CN2，却忽略了目前国内占比庞大的中国联通与中国移动宽带群体！系统拆解联通民用 **`AS4837`** vs 精品 **`AS9929`**，以及移动传统 **`CMNET (AS9808 + AS58453)`** vs 新代旗舰 **`CMIN2 (AS58807)`** 特征路由与选购适配策略。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/bgp-lines/',
    diagramId: 'DIAG-23',
    primaryKeyword: '联通 9929 移动 CMIN2',
    relatedBrandIds: ['langwang', 'feiv', 'huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '联通与移动的双阶层出海高速公路体系全览',
        paragraphs: [
          '如同电信分为 `163` 与 `CN2`，国内另外两大基础运营商各自同样搭建了面向大众的普通骨干出口和面向高端商业政企的低负载精品出口网：',
          '**中国联通阵营**：普惠民用骨干是 **`AS4837 (CHINA169)`**——凭借极庞大的骨干冗量和相对克制的海外对接，近年表现常常比拥堵的电信 163 好出一截，但在晚高峰对美西/欧亚普通路线依旧存在常规出口拥挤与部分时段 QOS；而它的王牌贵族则是 **`AS9929 (CUII 中国联通工业互联网)`**（路由特征段常为 **`218.105.*.*`** 与 **`210.51.*.*`**），负载极其轻盈干净，晚高峰稳定性与延迟表现完全比肩甚至部分方向优于电信 CN2 GIA！**中国移动阵营**：由于早期自建国际海缆不足大量依靠香港中转（普通 **`AS9808`** 国内接移动国际 **`AS58453 CMI`**），造成晚高峰直连欧美极其飘忽但直连香港新加坡偶尔表现不错；而移动重金打造的全新精品专网则是 **`CMIN2 (AS58807)`**（特征段常见 **`221.183.*.*`** 等新分配高端段），专门对标联通 9929 与电信 CN2 GIA，彻底改善移动跨海高丢包顽疾！',
        ],
        bullets: [
          '联通用户特征参考：`AS4837` 走民用普通口性价比极高；追求极稳不掉包看特征跃点是否包含 **`218.105.*.* / 210.51.*.*` (`AS9929`)**。',
          '移动用户特征参考：部分省份移动家庭宽带跨海直连欧美非精品节点容易遭遇间歇性 UDP/HTTP 严重干扰；使用具有移动友好接入的 **BGP 三网入口 + 跨境物理专线（IEPL/IPLC）** 才能发挥千兆极速威力！',
        ],
      },
      {
        heading: '三大运营商大众线与精品线参数横向对齐表（JSON）',
        paragraphs: [
          '下表一目了然总结了三网六大核心骨干平面的 AS 编码、代表跳点特征和适配选型定位，适合在验证机场国内入口或者对比线路质量时对照翻查。',
        ],
        codeBlock: {
          lang: 'json',
          title: '国内三大运营商大众出口与精品网络 AS 及特征字段对比总表（JSON）',
          code: `{
  "ispNetworks": {
    "ChinaTelecom": {
      "standard": "AS4134 (163, 202.97.x.x)",
      "premium": "AS4809 (CN2 GIA, 59.43.x.x)"
    },
    "ChinaUnicom": {
      "standard": "AS4837 (CHINA169)",
      "premium": "AS9929 (CUII, 218.105.x.x / 210.51.x.x)"
    },
    "ChinaMobile": {
      "standard": "AS9808 (CMNET) -> AS58453 (CMI)",
      "premium": "AS58807 (CMIN2)"
    }
  }
}`,
        },
      },
      {
        heading: '移动/联通家庭宽带用户选机场千万避开的两大常见“单线入口雷区”',
        paragraphs: [
          '不少用着移动千兆或者北方联通宽带的朋友购买一些号称“独享电信 CN2 入口”的不知名中转机场反而体验极差，病因往往在第一跳。',
        ],
        bullets: [
          '避雷“纯电信单线入口”机场：如果你家拉的是中国移动宽带，去连一家国内只租了一台单线电信机器做前置中转入口的机场，移动跨网访问电信机房在晚高峰本就会遭遇运营商省际互联丢包，再好的跨境专线也救不回第一跳的卡顿！',
          '优选真 **BGP 三线多线入口**（如核心名录中 #10 飞V、#14 暮光加速、#15 浪网及主流配有完整广州/沪深三网优化接入的节点）：让移动宽带自动由移动网口高速接进机场集群、联通由联通进，把跨网损耗压至最低！',
        ],
      },
    ],
    references: [
      { title: 'AS9929 China Unicom Industrial Internet (CUII) Routing Data', url: 'https://bgp.tools/as/9929' },
      { title: 'AS58807 China Mobile International CMIN2 Overview', url: 'https://bgp.tools/as/58807' },
    ],
    internalLinks: [
      { label: '单线入口 vs BGP 三线入口：为什么跨省跨网访问容易丢包', href: '/articles/single-homing-entry-vs-bgp-multi-homing/' },
      { label: '对应参考：电信 163 / CN2 GT / CN2 GIA 深入剖析', href: '/articles/chinanet-163-vs-cn2-gt-vs-cn2-gia/' },
      { label: 'BGP 与专线路由技术体系主页', href: '/network/bgp-lines/' },
    ],
    faqs: [
      { q: '为什么身边常有人说“如果找不到贵的专线，用移动宽带连香港、新加坡的普通机器有时居然比电信还顺滑”，真的假的？', a: '在特定地区和特定时间内确实有这种感觉！原因是中国移动由于当年家庭宽带规模激增而历史包袱较小，自身国际骨干 `AS58453 (CMI)` 在香港拥有极为庞大的交换直连节点；所以在不经过拥挤欧美绕路前提下，部分南方移动宽带直连香港大厂节点有时表现比晚高峰死堵的电信 163 更好。**但要注意：移动家宽在部分地区对外连非主流端口和部分 UDP/特定地区跨网仍存在严苛限速和丢包**——对于追求全天全网稳定的消费者，使用 **三网 BGP 接入的专线机场（IPLC/IEPL）** 仍然是省去所有玄学波动的最稳解。' },
      { q: '我在自己用联通 4837 宽带测试某台自建服务器时，看路由跳既有 `219.158` 也有 `218.105`，算 9929 吗？', a: '重点看究竟是哪一跳跨出国门、以及**从海外回程返回你家联通 IP 的时候经过了谁**！`219.158.*` 属于传统中国联通骨干网网段；只有当国际出口骨干跳与回程入关跳明确穿越 **`AS9929`（常见特征 `218.105.*.*` 或 `210.51.*.*`）** 才说明走了低负载的联通精品 A 网（CUII）。' },
    ],
  },
  {
    id: 'ART-159',
    slug: 'iepl-layer2-ethernet-vs-mpls-tunnel',
    title: '从二层以太网透传与 MPLS 角度理解 IEPL 专线为什么能跳过公网跨境网关拥塞',
    summary: '市面上到处都在谈“IEPL/IPLC 专线机场”，到底它在物理层和链路层跟我们拉的普通家庭公网翻墙 VPS 有什么本质差异？本篇从 **二层点对点以太网虚拟电路（E-Line）与 MPLS 骨干标签交换** 角度给你彻底去魅讲透。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/bgp-lines/',
    diagramId: 'DIAG-23',
    primaryKeyword: 'IEPL 二层专线 原理',
    relatedBrandIds: ['huanqiuti', 'dalaoyun', 'yunjixiexian', 'shanyue'],
    sections: [
      {
        heading: '为什么同一时段公网 163 丢包 20% 而旁边走 IEPL 专线的节点却 0% 丢包',
        paragraphs: [
          '普通家庭用廉价公网 VPS 翻墙，数据必须经过家里的路由器 -> 运营商国内省网 -> **国家互联网公网国际出口网关（在这里和全国几千万普通视频下载、游戏、爬虫流量以及各种随机深度审查检测队列挤在一起抢窄门！）** -> 公海长途路由。只要到了晚上八点半国际出口窄门彻底塞满，所有民用公网流量不分青红皂白统一遭遇排队与尾丢包（Tail Drop）。',
          '而 **IEPL（International Ethernet Private Line，国际以太网专线）** 与 **IPLC（国际私有租用电路）** 在基础电信运营商基础设施里属于完全独立的 **商业对等二层透传管道（MEF E-Line 服务模型）**：运营商直接在大型骨干核心网络中划定一条具备固定承诺速率带宽（CIR）与极高物理保障的专属通道（在 IEPL 中往往依靠高灵活性的 **MPLS-TP / OTN 光传输标签交换网** 跨国接通深圳/上海/北京机房交换机与香港/日本机房交换机！）。你的数据包由机场境内入口服务器拆解打包，直接扔进这张 **贴着专用标签的运营商内网专线光纤管道** 飞渡出境——从始至终压根不从那扇拥挤不堪、实施民用出口 QOS 的“公网互联网出口大门”经过！',
        ],
        bullets: [
          '极低抖动与确定性体验：由于专享或按严格商业配额独享保障了物理光传输电路容量，哪怕外面公网出口堵得天昏地暗，这条封闭企业级隧道内的延迟依然稳如直线（常见波动不超过 1–2ms）。',
          '彻底免疫民用公网出口 QoS 与随机主动干扰：由于数据包跑在电信企业专网二层隧道内部跨过边界，不会像直接走民用公网国际出口那样撞上随机抽样拦截与大规模端口限速！这也是为何核心 20 家几乎全员标配 IEPL / IPLC 专线构筑基本盘。',
        ],
      },
      {
        heading: '理解“国内入口转发 -> IEPL 二层电路 -> 海外落地出网”的三段式逻辑结构',
        paragraphs: [
          '注意一点常识认知以免产生误解：商业个人机场租用的并非给你本人拉一条独立入户光纤到你家客厅，而是在境内数据中心汇聚共享这一大条高带宽企业级专线！',
        ],
        codeBlock: {
          lang: 'text',
          title: '商业专线机场端到端三段接力数据包流向图（ASCII Architecture）',
          code: `[1] 本地设备/家宽  ===(国内公网/BGP三网入口)===>  [2] 机场境内中转汇聚机房 (如深/沪/京机房)
                                                             ||
                                            <=== 物理私有 IEPL / IPLC 二层专线光缆 ===> (绕开公网拥塞国际出口!)
                                                             ||
[4] 目标海外站点    <===(海外极低延迟 IX 骨干)===  [3] 香港/日本/新加坡落地出网服务器`,
        },
      },
      {
        heading: '专线机场依然有可能变卡的唯一两处潜在瓶颈（教你科学识别）',
        paragraphs: [
          '知道了三段接力图之后，哪怕再正宗的 IEPL 专线也不是完全免疫所有问题，主要瓶颈只发生在两头。',
        ],
        bullets: [
          '瓶颈一（第一段 `[1] -> [2]` 跨网或城市入口故障）：如果某小机场买的是超偏远或者单一电信入口，恰好你用的偏偏是北方移动宽带，你家里发向广州中转机这国内段都还没上专线呢就已经丢包了！所以看重第一跳多网 BGP 互联（如核心榜前列与飞V/浪网）无比重要。',
          '瓶颈二（专线超售 / 无节制并发拥挤 `[2] -> [3]`）：因为商业专线带宽极其昂贵（按 Mbps 计价），如果一家不良作坊只租了区区 100Mbps IEPL 带宽却塞进几千个 9.9 无限流量用户一起狂拉 4K，那么这条高架公路本身照样堵成停车场！这也是机场图坚持披露价格底线（拒绝几块钱无限流量噱头）与倡导理性看懂单 GB 合理定价的原因。',
        ],
      },
    ],
    references: [
      { title: 'MEF 6.3 Subscriber Ethernet Services Definitions (E-Line / EPL / EVPL)', url: 'https://www.mef.net/resources/technical-specifications/' },
      { title: 'IETF RFC 3031 Multiprotocol Label Switching Architecture (MPLS)', url: 'https://www.rfc-editor.org/rfc/rfc3031' },
    ],
    internalLinks: [
      { label: '核心 20 家中 IPLC 与 IEPL 定价成本结构差异拆解', href: '/articles/iplc-vs-iepl-price-premium-breakdown/' },
      { label: '单线入口 vs BGP 三线入口：解决第一跳跨网丢包本质', href: '/articles/single-homing-entry-vs-bgp-multi-homing/' },
      { label: '图解百科：彻底看清机场、VPN 与自建 VPS 架构差别', href: '/articles/wiki-airport-vs-vpn-vs-vps-architecture/' },
    ],
    faqs: [
      { q: 'IPLC 和 IEPL 在日常翻墙用起来到底谁更快，差几毫秒？', a: '同一物理出发城市（比如都是深圳过香港）的合规 IPLC 与 IEPL 跨过边界的物理光路总长一致、往返延迟差通常在 `1–2ms` 以内甚至完全无感！区别只在底层电信运营封装（IPLC 更偏传统 SDH/硬通道电路、IEPL 基于 MPLS/以太网更具弹性切分方便扩容）。实际使用体验好坏九成取决于 **机场老板究竟买了多少足额带宽不超售，以及入口 BGP 和落地机稳不稳**，而不需要在“IPLC 一定碾压 IEPL”这种字面崇拜上交智商税。' },
      { q: '为什么我在机场买的节点虽然用着 IEPL 专线很稳，但有时候突然显示维护 10 分钟切换备线？', a: '因为即便是高规格物理专线，也会遭遇海底光缆或境内机房供电例行割接、或者某一国内城市入口端遭受突发外部网络波动攻击需要切换备用中转城市！这正是我们一直建议配一套如 #9 隐形人 / #10 飞V 不限时流量包做异构热备的最大工程意义。' },
    ],
  },
];
