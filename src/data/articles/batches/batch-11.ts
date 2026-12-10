import type { PillarArticle } from '../pillars-part1';

export const BATCH_11_ARTICLES: PillarArticle[] = [
  {
    id: 'ART-160',
    slug: 'single-homing-entry-vs-bgp-multi-homing',
    title: '单线入口（仅电信或仅移动）vs BGP 三线入口：跨省跨网访问入口丢包的本质原因',
    summary: '解释为什么买了一条“IEPL 专线机场”，广州朋友用着丝滑飞起、你在老家用本地广电/移动宽带却卡到连测速页都刷不出——拆解国内单线入口的跨运营商拥堵瓶颈与真正三网 BGP 多线入口如何护航第一跳。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/bgp-lines/',
    diagramId: 'DIAG-23',
    primaryKeyword: '单线入口 BGP 入口 区别',
    relatedBrandIds: ['langwang', 'feiv', 'muguangjiasu', 'huanqiuti'],
    sections: [
      {
        heading: '第一跳决胜负：专线过海再贵，跨网卡在国内进不去入口一样白搭',
        paragraphs: [
          '评价专线机场时，大众的注意力几乎全放在“出境那一段走 IEPL 还是 IPLC”，却常忽略了数据包离开家庭路由器之后经历的**第一段纯国内公路**：从你家里城市家用宽带（电信 / 联通 / 移动 / 广电）前往机场位于深圳、广州或上海境内机房的那台国内中转入口服务器！',
          '若运营方为了压低机房机柜开支，在深圳仅购买了单一运营商带宽接入的机器（**单线入口 / Single-Homing**，例如纯电信线路机器或纯移动线路机器）：当电信家宽连向纯电信入口自然顺滑低抖动；但倘若家里偏偏装的是中国移动或中国联通宽带，数据包必须先在各省市之间穿过运营商彼此极其抠门的**网间免费互联互通结算节点（跨网结算口往往刻意限流以防同业白用带宽，晚高峰极其容易拥堵掉包）**，导致连境内入口这区区 30ms 的国内路段都会丢包 10%！反观 **BGP 三线多线入口（Multi-Homing）**（典型例如核心 #10 飞V、#14 暮光加速、#15 浪网及优质主力节点体系），数据中心向电信、联通、移动三大运营商全部拉进直连光纤并用自己的公网 ASN / 商用 BGP 联合宣告同组入口 IP——让移动走移动口、联通走联通口，第一跳完全“零跨网直达”！',
        ],
        bullets: [
          '精准识别入口策略类型：检查多地节点名或面板提示——标称「东莞移动/广东电信」通常属于拆开分别供给三网的单线分离策略（得自己按宽带类型手工挑对节点！）；而标称「深圳 BGP / 上海三线 BGP」则由系统动态就近直入。',
          '跨网晚高峰现象判断：用自己宽带对某节点入口域做简单的国内路由追踪（或看同省不同宽带朋友手感相差悬殊），一眼即明是否为单线跨网失衡。',
        ],
      },
      {
        heading: '验证当前宽带抵达节点中转入口第一段的跨网路径指令（Bash）',
        paragraphs: [
          '如果你发现连任何地区都抖动严重（而非只是单连美国掉线），可以核实自己宽带进驻入口服务器那一跳是否陷入了异网跨省兜圈（比如本地移动进了一个纯电信机房）。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '排查电脑与中转入口服务器 IP 之间国内首段路由是否跨网绕远（Bash）',
          code: `# 1. 查询本机宽带当前实际分配的运营商公网归属（需直连执行，勿挂代理）
curl -s https://ipinfo.io/org

# 2. 若已查知入口服务器公网 IP (假设 203.0.113.10，不可使用假占位域名直接硬抓)
#    利用 mtr 或 tracert 在本地直观检验前三至十跳是否在不同大运营商间来回折腾丢包
mtr -r -c 20 -T -P 443 203.0.113.10`,
        },
      },
      {
        heading: '家庭双宽带与不同地区用户选型建议',
        paragraphs: [
          '明确了三网第一跳差异后，选购与平时选节点只需遵从以下实用原则即可避免错买。',
        ],
        bullets: [
          '广电、长宽、校园网或二三线小运营商宽带：极其强烈优选具备真 BGP 多线优化接入的品牌（核心 #15 浪网、#10 飞V、#14 暮光加速或主力拥有多地域多网入口的大机场），避开极度依赖单一电信接入的小站。',
          '同时拥用不同线路节点组时切勿强用 `url-test` 混为一谈：假设订阅专门拆出 `[电信入口] 香港` 与 `[移动入口] 香港`，建议按自己家庭宽带只把匹配的入口分组塞进主力组里，不要让自动测速混测另一张网以免晚高峰误切跨网线！',
        ],
      },
    ],
    references: [
      { title: 'Cloudflare Learning: What is BGP Multi-Homing?', url: 'https://www.cloudflare.com/learning/network-layer/what-is-bgp/' },
      { title: 'RFC 4271 Border Gateway Protocol & Peering Concepts', url: 'https://www.rfc-editor.org/rfc/rfc4271' },
    ],
    internalLinks: [
      { label: '三大运营商基础平面与精品出口全对照（163/4837/CMNET）', href: '/articles/unicom-4837-vs-9929-and-mobile-cmin2/' },
      { label: 'BGP 与专线路由原理深度百科专栏', href: '/network/bgp-lines/' },
      { label: '浪网 (#15 BGP 多线) 与飞V (#10) 档案查看', href: '/atlas/langwang/' },
    ],
    faqs: [
      { q: '为什么有些写着“三线 BGP”的廉价机场，实际上跟我买单线差不多依然一到晚上卡死？', a: '因为存在“假 BGP / 廉价穿透 BGP”或前端有 BGP 但后端仅一条窄水管！此外部分所谓三线 BGP 仅仅指的是“在某一偏远小机房把三网线拉到了一起，但没有对高拥堵省份做任何骨干网流控优化”，一旦遇上晚高峰或单边总带宽超售，一样照堵不误；所以评估永远看长期实际并发口碑而非单个标签字眼。' },
      { q: '我家拉的是中国电信宽带，使用纯电信优化单线入口跟三线 BGP 入口比哪个更稳？', a: '如果你百分百确保全屋只在家里这一根纯正中国电信宽带下连接且很少带着电脑拿去接移动热点/公司联通 Wi-Fi，那配置极优的高规格电信直入单线节点表现往往也极其稳健低延迟；不过现代人手机经常 Wi-Fi 切 5G 移动网外出办公，保有优质三线 BGP 适配才能做到换任何网都不掉链子。' },
    ],
  },
  {
    id: 'ART-161',
    slug: 'hk-sg-jp-us-submarine-cable-topology',
    title: '亚太主要海底光缆（APG / SJC / NCP / FASTER）分布图：台风或断缆时的节点切换策略',
    summary: '很多时候一遇到太平洋海域夏季台风、渔船拖锚或地震，平时快如闪电的“香港/新加坡/美西节点”会全行业集体延迟暴涨。带你看懂东亚核心国际海缆拓扑（APG、SJC、NCP、FASTER 等），学会在断缆窗口期合理调度备用方向绕开受损海缆。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/bgp-lines/',
    diagramId: 'DIAG-23',
    primaryKeyword: '海底光缆 断了 节点怎么选',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv', 'langwang'],
    sections: [
      {
        heading: '看不见的水下命脉：东亚到东南亚及跨太平洋的几条核心主缆',
        paragraphs: [
          '无论物理路径在软件界怎么优化调度，绝大多数跨国数据包的尽头依然是一根根躺在水下数千米海床、手指粗细的海底光缆。中国大陆出海最依赖四大核心国际海缆走廊：连接华东/华南直下香港、新加坡与日本的 **`APG (Asia Pacific Gateway)`** 和 **`SJC (South-East Asia Japan Cable)`**；负责从上海崇明/青岛出发直越太平洋连往美国西海岸的高速新一代核心大动脉 **`NCP (New Cross Pacific)`** 与早期的 **`TPE`、`FASTER`**（日美主力大动脉）。',
          '一旦东海或南海近海因工程拖锚、火山或深海地壳运动发生光缆中断（每次深海维修打捞接续通常耗时数周！），沿用该条中断海缆方向的业务虽然不至于彻底灭绝，但大量原本走短途的商用流量被迫全量挤向仅存的一两条相邻未受损海缆，或者干脆被迫绕经印度、地中海和欧洲才抵目的地（例如新加坡直下往北受阻时可能绕道欧洲走一圈）！',
        ],
        bullets: [
          '南海/台湾海峡断缆典型症状（影响东南方向）：香港与新加坡直通延迟突然大幅攀升或者丢包剧增；但同期向东前往 **日本 / 韩国 / 美西北部（崇明/青岛出发方向海缆）** 的线路却依然极其流畅！',
          '跨太平洋方向受损症状（影响美西方向）：直达洛杉矶、圣何塞的美国专线节点爆出大面积高延迟，这时改道走“日本东京（via `FASTER` 直连美西）”或者“新加坡/香港优质骨干中转欧亚”往往避开堵点。',
        ],
      },
      {
        heading: '面向断缆与突发地质灾难的多区域 `fallback` 客户端容灾组写法（YAML）',
        paragraphs: [
          '如果你家里开着高可用代理，**切忌把备用节点全部押宝在同一座城市的十台香港机器上**！真正的灾难级容灾一定是跨地理海缆方向的异构组合（如：`主 香港专线 -> 备 日本东京 -> 再备 新加坡/美西`）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '按不同海底光缆出海方向编排的跨区容灾 fallback 策略组（YAML）',
          code: `proxy-groups:
  # 当南海方向的港/新海缆受台风或工程影响严重拥堵时，按预期阈值超时自动切换往东海方向的日本节点！
  - name: "Multi-Cable-Failover"
    type: fallback
    url: https://cp.cloudflare.com/generate_204
    interval: 300
    lazy: true
    proxies:
      - "HK-IEPL-01"      # 第一顺位：南海方向香港入口
      - "JP-IPLC-01"      # 第二顺位：东海方向日本出口（完全独立海缆路径）
      - "SG-BGP-01"       # 第三顺位：东南亚节点`,
        },
      },
      {
        heading: '平时怎样跟踪全球海缆运维公告避免当“盲人”',
        paragraphs: [
          '当出现全网一片哀嚎“今天所有节点怎么集体 300ms”时，对照这两个免费公开数据源一秒核实真伪即可，免得盲目折腾重装自己无辜的路由器。',
        ],
        bullets: [
          '关注开源海底光缆地图库：`submarinecablemap.com`（TeleGeography 权威实时海缆路由全图）配合各大基础数据中心公告板（如 Cloudflare Radar 状态流 `radar.cloudflare.com`）。',
          '切勿盲信“某个小机场宣称自家的光缆永不断线”：基础海缆在物理层是全球各顶级运营商（中国电信/NTT/PCCW/Google 等）合资共建共享的——商业物理专线唯一能做的是“买齐多条不同路径海缆的运营商 SLA 冗余倒换权（即常说的多缆保护架构）”，一旦全海区同时震荡，拥有日本与新加坡跨区备选节点才是每个个人用户自己手里最牢靠的安全气囊。',
        ],
      },
    ],
    references: [
      { title: 'TeleGeography Submarine Cable Map & Cable Topology Explorer', url: 'https://www.submarinecablemap.com/' },
      { title: 'Cloudflare Radar Internet Outage & Routing Analytics', url: 'https://radar.cloudflare.com/' },
    ],
    internalLinks: [
      { label: '利用主月付 + 不限时流量包实现成本最低双机多区容灾', href: '/articles/dual-airport-heterogeneous-failover-budget/' },
      { label: '怎么从零查出一条路线到底绕了太平洋还是印度洋', href: '/articles/isp-peering-detour-usa-europe-routes/' },
      { label: 'BGP 与专线线路故障诊断专栏', href: '/network/bgp-lines/' },
    ],
    faqs: [
      { q: '如果通往香港或日本的某条海缆断了，使用 IEPL/IPLC 专线机场还会受影响吗？', a: '视专线底层采购运营商的保护倒换路径而定！虽然 IEPL 避开了普通民用公网国际出口软件墙塞车，但归根结底数据包在海水里依然要跑在实体海底光缆之中。正规大型运营商租赁的合规商用电路常常配置了环网保护机制（一根缆断，光层自动毫秒倒换往旁边另备一条未断的冗余海缆，可能稍微上涨 10–30ms 但保持不掉线）；但在多条主要光缆并发检修的极端时期，所有途径同向线路都会面临绕远路或带宽降级压力，因此订阅内保有不同国家区域备选极为重要。' },
      { q: '既然台湾、日本离上海最近，那平时访问新加坡或美西节点的时候，数据包也是先飞去香港或台湾海底再转吗？', a: '是的，且不同出发省份往往走不同出海站——华东沿海（上海崇明/青岛）极其倾向直走海缆向东去日韩美西，而华南（广州/深圳/汕头）则极其贴近香港，进而沿亚洲近海走廊经香港向南铺往新加坡、或者折返向东奔日本台湾。这也解释了为什么广州用户用香港节点常低至个位数到十几毫秒，而北京联通用户连日本甚至感觉跟香港一样快！' },
    ],
  },
  {
    id: 'ART-162',
    slug: 'native-ip-who-is-rir-vs-geoip-db',
    title: 'RIR（APNIC/ARIN/RIPE）WHOIS 归属与 MaxMind/IPinfo 地理库差异导致流媒体误判',
    summary: '解释无数玩家追问的玄学问题：“我买的是香港节点，可查 IP 归属显示属于新加坡甚至美国，Netflix 或谷歌却弹窗提示另一个国家！”彻底理清 **五大 RIR 注册机构 WHOIS 行政记录** 与 **第三方商业地理数据库（MaxMind/IPinfo）Geofeed 更新滞后** 的实质区别。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/bgp-lines/',
    diagramId: 'DIAG-24',
    primaryKeyword: '原生IP WHOIS GeoIP 不一致',
    relatedBrandIds: ['shanyue', 'langwang', 'huanqiuti'],
    sections: [
      {
        heading: 'IP 地址“户口本所在地”和“实际常住打工地”分裂的根源',
        paragraphs: [
          '世界上所有公网 IPv4 段在最初由 IANA 分配时，分别交给了全球五大区域性互联网注册管理机构 **RIR**：掌管亚太的 **`APNIC`**、管辖北美的 **`ARIN`**、管欧洲中东的 **`RIPE NCC`**、拉丁美洲 **`LACNIC`** 以及非洲 **`AFRINIC`**。每当某机构或老牌跨国机房买下一个 IP 段，这个 IP 段在官方 RIR WHOIS 库里的登记字段 `Country` 便打上了它的初始“户籍地”（比如一台北美云厂商早年在 `ARIN` 领了一块地址，上面一直写着 `US`）。',
          '到了 2020 年以后，由于全球 IPv4 地址早已耗尽枯竭、跨国公司疯狂买卖租赁二手 IP，这批在 `ARIN` 注册着 `US` 户口的 IP 段可能被卖给了香港一家主机商并正式插在**香港机房里通过 BGP 广播接入互联网**！这就是俗称的 **“广播 IP（Broadcast / Announced IP）”** vs 从本地区本地运营商直接原封不动领用且就近使用的 **“原生 IP（Native IP）”**！更精彩的是，各家网站与 App 到底怎么判断你身在何处？它们并不是都去查 WHOIS——Google、YouTube、Netflix 与银行各自引用（甚至自建）诸如 **MaxMind GeoLite2、IPinfo、IP2Location** 等第三方 GeoIP 定位库或依据机房提交的 **RFC 8805 Geofeed 修正表单**与用户 GPS 收集数据来动态纠正！这就产生了同一颗节点，在站点 A 显示香港、在站点 B 居然被判定成英国或美国（甚至谷歌跳错语言广告）的割裂现象！',
        ],
        bullets: [
          '原生 IP (Native IP) 严密定义：该 IP 所属段的 **RIR WHOIS 登记国家/地区** 与其 **当下物理机房及实际 BGP 广播使用城市** 保持完全高度一致。',
          '广播 IP (Announced IP) 普遍表现：物理机器确实就在东京或香港（速度、Ping 值也确实只有 30–50ms 极快），只因户籍在 `ARIN` 或外区 `RIPE`，如果目标流媒体（例如极度死板只认部分原生段的特定日本或台湾小众版权平台）硬性校验或未及时拉取最新 Geofeed 同步更新，直接就被锁区误杀！',
        ],
      },
      {
        heading: '用标准公开接口与 WHOIS 查询对比验证一个出口 IP 是否属于原生一致',
        paragraphs: [
          '只需要两条基础指令比照一下 **“RIR 登记国别 (`whois`)”** 与 **“商业地理数据库定位结果”**，就能把手里任何节点的户口底细看透。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '交叉核对落地出口 IP 的 RIR 原始 WHOIS 归属与 GeoIP 库识别一致性（Bash）',
          code: `# 1. 取得当前代理出口真实 IP (替换本地端口)
EXIT_IP=$(curl -s --proxy http://127.0.0.1:7897 https://api.ipify.org)

# 2. 查看公共 GeoIP 商业库（如 IPinfo）给出的当前地理位置判定
curl -s --proxy http://127.0.0.1:7897 "https://ipinfo.io/\${EXIT_IP}/json" | grep -E "ip|country|region|org"

# 3. 对比在权威 RIR RDAP (下一代标准化 HTTP WHOIS) 档案中的原始分配国家记录！
curl -s "https://rdap.arin.net/registry/ip/\${EXIT_IP}" 2>/dev/null | grep -E '"country"|"name"' | head -n 6`,
        },
      },
      {
        heading: '面对 GeoIP 误判锁区（如 YouTube 送错区、流媒体弹海外提示）怎么办',
        paragraphs: [
          '遇到“明明连的是新加坡节点，YouTube 却突然跳成印度或日本地区、或者某网站提示仅限当地访问”时，请记住下面两点实用原则。',
        ],
        bullets: [
          'Google 地理位置漂移特性：谷歌自己的位置识别高度受 **手机端开启后台定位过的安卓/iOS 登录态及历史大流量访客位置行为统计**影响（俗称被大量同一机场前人用户用手机带歪了位置，俗称“送中”或“串区”）；换一个高稳定原生落地 IP（如核心 #11 闪跃官方说明中面向流媒体优化的原生分组节点）或在 Google 账号底栏切换地区偏好可快速回归正常！',
          '尊重商业逻辑勿苛求廉价全原生：正牌原生家宽与稀缺地方原生 ISP 段单价远高于通用机房广播段，若主力用来查开发文档与写代码，性能优秀的广播机房节点毫无劣势，仅对需要流媒体解锁与严格本土服务的分流规则切用对应优化组即可。',
        ],
      },
    ],
    references: [
      { title: 'IETF RFC 8805: A Format for Self-Published IP Geolocation Feeds (Geofeed)', url: 'https://www.rfc-editor.org/rfc/rfc8805' },
      { title: 'APNIC WHOIS / RDAP Registry Search Documentation', url: 'https://www.apnic.net/manage-ip/using-whois/' },
    ],
    internalLinks: [
      { label: '配合 bgp.tools 查看自治系统号与上游直连关系', href: '/articles/bgp-tools-looking-glass-verify-asn/' },
      { label: 'Scamalytics / IPQS 是怎样把节点评分为 hosting 甚至高风险的', href: '/articles/residential-isp-asn-vs-hosting-asn-score/' },
      { label: '闪跃 Flicker/Leap 原生解锁策略组实操配置拆解', href: '/articles/shanyue-native-ip-ai-streaming-rules/' },
    ],
    faqs: [
      { q: '为什么有时候同一颗节点，昨天上网站还能解锁台湾本地动画，今天什么都没改突然提示地区不支持了？', a: '除了该节点流媒体 IP 被版权方风控列表新封禁之外，另一个极常见的原因正是 **GeoIP 商业库（MaxMind / IP2Location）或网站自身缓存例行每周同步刷新了一次数据**——原本被临时标记成 `TW` 的那段跨境广播 IP 经过地理校对被校正回原本的登记地（比如 `US` 或 `SG`），流媒体服务端随即一刀切断识别！这在非纯本地原生段落里十分常见。' },
      { q: '我花大钱买自建广播节点，自己在网上提交一份 RFC 8805 `Geofeed` 文件能立刻骗过全网改回想要地区吗？', a: '没法立马强制生效。提交标准化 Geofeed CSV 虽然是现代正规 ISP 向 MaxMind、IPinfo、Google 纠偏自身实际所在机房城市位置的正规官方渠道，但大厂商均具备严格的反向延迟验证与物理 RTT 三角校验（防止你胡乱声称一台其实在欧洲跑的服务器物理位于日本！），需要数周人工/自动核实更新周期且无法改变 RIR 原始 WHOIS 的根本登记记录。' },
    ],
  },
  {
    id: 'ART-163',
    slug: 'residential-isp-asn-vs-hosting-asn-score',
    title: 'IP 类型标签 `isp`、`business`、`hosting` 在风控库（Scamalytics/IPQS）中的权重逻辑',
    summary: '很多用户打开各种查 IP 网站，看着满屏红色「高风险 / Risk 80% / Proxy Detected」的焦虑数值就恐慌换机场。全面拆解第三方商业风险库到底怎样识别 `isp`（家宽）vs `business`（商宽）vs `hosting`（机房托管），让你科学识别真正决定风控的维度而不是沦为无谓跑分数字奴隶。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C5',
    hubPath: '/network/bgp-lines/',
    diagramId: 'DIAG-24',
    primaryKeyword: 'ISP 住宅IP hosting 区别',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '风控打分系统的三道滤镜：ASN 类型分类 + 共享活跃度 + 历史滥用黑榜',
        paragraphs: [
          '当你在网上访问一台诸如 OpenAI、Anthropic Claude、跨境电商后台甚至银行验证页面时，对方背后的反欺诈防火墙通常不认识“你是不是好人”，它们第一步先调用如 **MaxMind Insights、IPinfo Privacy Detection、IPQualityScore (IPQS) 与 Scamalytics** 等商用风险库给当前这个公网 IP 贴三大基础标签：',
          '**第一标签（基础出生分类 `ASN Usage Type`）**：全网的 ASN 基本上会被划进三个大抽屉——**`hosting` / `datacenter`（数据中心与云服务器机房，典型如 AWS/GCP/Linode/DigitalOcean 及普通商用落地机，天然初始即带怀疑加分，因人类居民不会住在数据中心机柜里！）；`business`（商业写字楼企业专线）；以及权重极高、最为洁白受宠的 `isp`（普通家庭消费者电信宽带与手机蜂窝网络）**！**第二标签（并发与共享滥用历史）**：哪怕一万个正常程序员共用同一颗商业 `hosting` IP 在同一分钟不停调用 GPT 或注册账号，它的高频并发行为也会瞬间触发 **`Proxy/VPN` 共享识别标记与滥用黑名单**！',
        ],
        bullets: [
          '为何普通机场全绿却仍被个别高敏风控盾拦截：商业机场为了承载海量并发高带宽与廉价稳定性，绝大多数出口天然属于 `hosting` 数据中心 ASN！哪怕没有任何恶意爬虫，一旦上千用户同时用同一 IP 刷高频接口，在风控库眼睛里必定显示为“数据中心高频共享代理节点”。',
          '去魅所谓的“IP 纯净度 0 分跑分图”：网上不少免费测欺诈分网站（尤其部分山寨评测站）的算法极度机械简陋——**只要看到你的 ASN 属性是 `hosting`，直接上来先给打 60 分风险起步；相反如果是一颗在暗网早被玩烂但 ASN 写着 `isp` 的污染垃圾住宅段，某个粗放免费网站反而可能显示绿色 0 分！** 真正大厂用的风控是极其复杂的多维实时行为流融合模型，单看某免费站颜色打分毫无决定性意义！',
        ],
      },
      {
        heading: '区分三类 IP 用途标签与高价值账户的合理使用分工图（JSON）',
        paragraphs: [
          '把钱花在刀刃上：日常研发查资料、看视频、拉仓库根本不依赖什么天价纯家宽，只有在真正面对强身份审查系统时才需要针对性调度隔离！',
        ],
        codeBlock: {
          lang: 'json',
          title: '三类典型 IP ASN 归类特征与科学使用边界匹配模型（JSON）',
          code: `{
  "ipCategories": [
    {
      "asnType": "isp (Consumer Broadband / Mobile)",
      "windControlTrust": "最高 (通常极低风控拦截率)",
      "typicalLimitation": "带宽较窄、无高并发 SLA、个人租用月费极高且上行易卡",
      "fitFor": "跨境主店铺登录、极其敏感的独立金融账务及严格风控账号保活"
    },
    {
      "asnType": "business (Enterprise ISP)",
      "windControlTrust": "高 (常被视作机构固定办公出口)",
      "typicalLimitation": "少部分企业段同样可能遭遇过往共用残留",
      "fitFor": "AI 长期协作工作室固定口、团队开发固定跳板"
    },
    {
      "asnType": "hosting (Datacenter / Cloud)",
      "windControlTrust": "中等偏严 (高共享节点常易遇 Cloudflare 验证码或 1020/429)",
      "typicalLimitation": "极高千兆级大带宽、极致稳定与低单 GB 成本 (Core 20 机场主构)",
      "fitFor": "日常科研、GitHub/Docker 拉取、4K 流媒体与通用 API/AI 分流"
    }
  ]
}`,
        },
      },
      {
        heading: '如何在普通机场与高风控网站之间实现零折腾共存',
        paragraphs: [
          '即使手中主力仍是常规优秀性价比专线机场，掌握三个细节一样可以把弹人机盾频率压到极低。',
        ],
        bullets: [
          '避免使用所有人都默认第一项选的“香港 01”去登超高敏感账号：同一份订阅里，往后翻找较少人并发抢的冷门地区优化节点（例如新加坡冷门编号、日本二线或美西低拥挤号），甚至优先选用明确提示面向解锁/AI的分组（如 #11 闪跃 1× 架构下合理分配对应节点），遇到验证码几率立即大幅削减。',
          '务必遵守账号所在 IP 的固定守则：登录并养熟了一个重要账号后，**在代理客户端为该网站死绑 `select` 手选固定一条线路不变**！在网站风控眼里，最触发封禁报警的并不是你用了 `hosting` IP，而是你的账号今天上午从香港登录、中午跳去东京、下午又跳到洛杉矶这种违反人类物理移速的不正常行为！',
        ],
      },
    ],
    references: [
      { title: 'MaxMind Developer Portal: GeoIP Databases & ASN Classification', url: 'https://dev.maxmind.com/geoip/' },
      { title: 'IPinfo Developer Docs: ASN & IP Metadata Reference', url: 'https://ipinfo.io/developers' },
    ],
    internalLinks: [
      { label: '高敏感账号实操教程：用 sing-box detour 专线护航独享静态落地 IP', href: '/articles/sing-box-chain-landing-ai-static-ip/' },
      { label: '跨境电商合规防关联常识：为什么普通机场不适合多店运营', href: '/articles/crossborder-erp-amazon-shopify-isolation/' },
      { label: 'Claude 账号防封号与单一地区固定策略纪律', href: '/articles/claude-strict-risk-single-exit-discipline/' },
    ],
    faqs: [
      { q: '为什么有些号称“双 ISP 家宽”的独立静态服务器买来自己一查 IP，在站 A 居然还是显示为 `hosting`，难道被卖家骗了吗？', a: '这确实可能存在真假混杂和数据库更新时差！识别真伪有两种靠谱途径：一是去刚才教过的 **`bgp.tools` 直接查该 IP 所在的原始 ASN 主体公司经营性质以及它是不是传统宽带运营商**（或者上层只有一两个大商宽上游而不是几十个廉价云服务器中转）；二是确认是不是新买来由机房向运营商租来的商用静态段被商家口头简称为“ISP”——对于跨境电商和金融等严苛合规场景，务必直接选用官方明确商用专线与真实独立实体。' },
      { q: '日常自己逛海外论坛和用 ChatGPT 偶尔弹出一两次 Cloudflare 人机验证点一下勾，会导致我账号被盗或者封号吗？', a: '不会因偶尔一次 Cloudflare Turnstile 勾选验证就导致被盗！触发 Cloudflare 验证仅仅是因为当前使用的共享公共出口节点同一分钟内全网访客过多被 CDN 墙顺手做个正常防 DDoS 人机筛查。如遇某一条线路连续弹窗打不开，切到同地区另一编号的节点或清除该域名站点的本地 Cookie 后重试即可轻松通过。' },
    ],
  },
  {
    id: 'ART-164',
    slug: 'cloudfront-cloudflare-anycast-ip-choice',
    title: '访问依托 Cloudflare / CloudFront 的海外站点时，为什么选新加坡或美西有时比香港更快',
    summary: '很多用户理所当然认为“物理距离越近越快，一切站点无脑锁死香港节点准没错”，实际上在现代全球 **Anycast 任播 CDN** 网络下，选用新加坡或美西有时打开特定网站居然比香港还爽快！深挖 Cloudflare 香港节点在免费方案下的调度降级与源站物理距离规律。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/bgp-lines/',
    diagramId: 'DIAG-23',
    primaryKeyword: 'Cloudflare 节点 地区选择',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '香港节点不一定路由到香港 CDN 边缘：免费版 Cloudflare 的残酷带宽调度真相',
        paragraphs: [
          '现代海外互联网有超过一半以上的网站与 SaaS 工具（包括大量的开源文档、技术博客、OpenAI 前端网关、npm 仓库与镜像站）前面全都挡着一层 **Cloudflare** 或 **AWS CloudFront** 全球任播（Anycast）CDN。Anycast 的核心机制是全球几百个城市同时广播同一个 IP，你的请求就近进入离机场落地最近的那座城市边缘机房。',
          '偏偏在香港这个寸土寸金、亚洲数据中心跨网带宽天价的枢纽上出现了一个极为反直觉的现象：**Cloudflare 面向绝大多数网站主开通的免费方案（Free Plan）甚至部分标准套餐，出于高昂的香港本地运营商带宽结算成本考量，在晚高峰或者面对某些香港常规落地机房的流量时，会故意在 BGP 路径上把通往免费域名的请求“悄然踢出香港本地边缘节点”，直接远距离重路由送到日本东京、新加坡甚至美国圣何塞（SJC / LAX）的免费大带宽边缘中心去处理**！更别说当那个网站真正的后台核心动态源站（Origin Server，比如不缓存的动态 API 或大型 AI 后台计算集群）本来就设在美国加州或新加坡时：你先由国内走到香港机场节点，香港节点抓不住命中缓存又被迫再穿一次太平洋回美国源站取数据，整套多了一次转交开销，反而常常不如直接走专线去新加坡或高速直达美西节点来得干脆利落！',
        ],
        bullets: [
          '查明自己到底“进了谁家机房”绝招：打开任何挂载着 Cloudflare 的目标站点后在尾部拼上 **`/cdn-cgi/trace`**（例如 `https://www.cloudflare.com/cdn-cgi/trace`），看到返回行 **`colo=HKG`** 代表真进了香港边缘；若赫然写着 **`colo=SJC` / `colo=LAX` / `colo=SIN` / `colo=NRT`**，你就亲眼抓到了虽然用着香港节点但其实流量已经被 Cloudflare 扔去美国或日本绕了一圈！',
          '动态 AI / 源站在北美场景：类似 OpenAI / Anthropic / GitHub 绝大多数核心动态计算与代码仓库物理服务器本身就在美东/美西——如无强制低延限制，有时候直选新加坡或美西优质线路不仅同样快，而且在面对动态源站回传与反风控稳定度上表现更协调！',
        ],
      },
      {
        heading: '用命令一键验证不同节点连向目标 Cloudflare 站点到底落在了哪个 `colo` 机房',
        paragraphs: [
          '学会这条单行诊断命令后，再也不用凭感觉盲猜为什么某个香港节点开特定网页突然慢如蜗牛。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 /cdn-cgi/trace 探测当前代理出口命中 Cloudflare 真实边缘数据中心位置（Bash）',
          code: `# 通过本地代理查询某 Cloudflare 托管站点真正接管服务的边缘数据中心 IATA 三字机场代号 (colo)
curl -s --proxy http://127.0.0.1:7897 https://www.cloudflare.com/cdn-cgi/trace | grep -E "ip=|loc=|colo="

# 常见 colo 三字代码含义对照速查:
# HKG = 香港 | SIN = 新加坡 | NRT = 东京成田 | KIX = 大阪关西 | SJC = 美西圣何塞 | LAX = 洛杉矶`,
        },
      },
      {
        heading: '基于源站属性分配地区策略组的最佳实践建议',
        paragraphs: [
          '与其全站一刀切把所有非中国域死锁在香港分组，不如学会给不同类型资源做轻松的三区划分。',
        ],
        bullets: [
          '日常亚太视频/即时通信/通用浏览：仍稳居 **香港 / 台湾 / 日本**（近距低延迟秒响应，看 4K 视频极快）。',
          '动态 AI 对话与美国 SaaS/开源全栈仓库（GitHub/NPM/HuggingFace）：优先试配 **新加坡（SIN）** 或 **美西（LAX/SJC）**——新加坡往往被绝大多数国际云厂商赋予极高宽容度且拥挤度低于香港；而美西则是直抵绝大多数开源与 AI 计算总部源站零跨海二次回源的最短路！',
        ],
      },
    ],
    references: [
      { title: 'Cloudflare Learning: How Anycast Routing Works', url: 'https://www.cloudflare.com/learning/cdn/glossary/anycast-network/' },
      { title: 'Cloudflare Docs: Trace Endpoints & Diagnostic Utilities', url: 'https://developers.cloudflare.com/fundamentals/' },
    ],
    internalLinks: [
      { label: '图解百科：AS 自治系统与 Anycast 任播问路机制核心', href: '/articles/wiki-bgp-autonomous-system-anycast/' },
      { label: '为什么连美西延迟 150ms 下单线程下载跑不满千兆：BDP 公式解释', href: '/articles/tcp-bdp-bandwidth-delay-product-calc/' },
      { label: 'BGP 线路诊断与测速专题总览', href: '/network/bgp-lines/' },
    ],
    faqs: [
      { q: '为什么明明用的是核心榜优秀的香港专线节点，打开某些小网站在 `/cdn-cgi/trace` 下却看到 `colo=SIN` 或 `colo=NRT`？', a: '这完全属于正常国际商业网络行为！在 Cloudflare Free 免费层级，全球路由经常依据当下各地机房的负载与商业带宽费用自动动态迁移路由（例如香港部分线路高峰期将免费站点引导至新加坡 `SIN` 或日本 `NRT` 处理），这反而保障了整个系统的高可用不卡崩溃；只要实际连接手感流畅且能直取内容就完全不必介意它显示的是 HKG 还是 SIN！' },
      { q: '那如果我的香港节点连接一个 Cloudflare 站点总是被踢去美西 `LAX`，从而导致延迟猛增到 250ms 很慢怎么办？', a: '这时候换用你机场订阅里的 **新加坡（`SIN`）或日本（`NRT`）** 节点反而极有可能直接当场命中新加坡本土或东京本土的 Cloudflare 机房，将总延时瞬间从折返两百多毫秒稳稳拉回 60–90ms 左右！这也完美验证了拥有丰富亚太+美西多地区覆盖核心机场的价值。' },
    ],
  },
  {
    id: 'ART-165',
    slug: 'tcp-bdp-bandwidth-delay-product-calc',
    title: '用带宽延迟积（BDP）公式解释：为什么 150ms 延迟美西节点单线程下载跑不满千兆',
    summary: '很多刚办理了千兆宽带的同学非常不解：“香港节点跑分 900Mbps，可我换到美西节点看延迟也才 150ms 没丢包，为什么浏览器单文件下载卡死在 30–50Mbps 就怎么也提不上去了？”用物理网络黄金公式 **BDP (Bandwidth-Delay Product)** 彻彻底底给你算清楚极限物理约束与多线程加速原因。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/diagnostics/',
    diagramId: 'DIAG-23',
    primaryKeyword: 'BDP 带宽延迟积 测速',
    relatedBrandIds: ['feiv', 'shanyue', 'huanqiuti'],
    sections: [
      {
        heading: '别再冤枉你的千兆宽带或机场限速了：看懂物理管道容量公式 `BDP`',
        paragraphs: [
          '当你的本地家宽拉到 `1000 Mbps`（1Gbps）千兆，如果从上海连接香港节点往返时间只有 `30ms`，单线程下载轻松飙出五六百兆；然而一旦切到地理距离相隔一万多公里的美国西海岸洛杉矶（即使走顶级专线光速往返物理极限也要大约 **`140ms–160ms`**），你在浏览器直接点击下载单个大文件往往死活徘徊在几十兆，可一旦切进专业测速站点测“多线程并发”居然又能立刻飙回七八百兆！',
          '这背后的铁律并不是什么神秘人为限速，而是 TCP 传输控制协议的物理基本规律——**带宽延迟积（BDP = 链路带宽 × 往返延迟 RTT）与 TCP 发送/接收窗口限制**！单条 TCP 连接在没有收到对端“我已经安全收到货”的 ACK 确认信号前，最多只能把相当于一个窗口上限（比如常规系统默认或中间设备保守给的 `256KB`、`512KB` 到几兆的滑动窗口 `RWND / cwnd`）的数据发到路上飞！当来回一趟 RTT 高达 `150ms`（即 0.15 秒）而某端保守窗口卡在 512KB (约 4Mbit) 时，神仙也跑不出超过 **`4 Mbit ÷ 0.15s ≈ 26.6 Mbps`** 的单线程天花板！',
        ],
        bullets: [
          '定量算账直观冲击：想让一条 `150ms` 延迟的长距离跨洋单条 TCP 管子真的填满 `1000 Mbps`（125 MB/s），你电脑、代理内核与海外落地服务器三方协同在路上飞而未确认的在途数据总容量必须高达 **`1000 Mbps × 0.15s ÷ 8 ≈ 18.75 MB`** 窗口缓冲！',
          '零点几毫秒随机丢包的放大灾难：在长达 150ms 的跨国管线上即便发生区区 `0.5%` 极微弱随机丢包，普通慢恢复算法直接令拥塞窗口暴跌砍半，单线程瞬间再难爬回高峰；而在多线程并发下（如 `aria2c -x 8` 或浏览器 HTTP 多流分段下载），多条平行管道共同叠加瞬间吃光全带宽！',
        ],
      },
      {
        heading: '快速算算不同地区节点想要“跑满千兆”所需的窗口与单/多线程对比参考',
        paragraphs: [
          '用下面一段极其好懂的计算逻辑即可随时反推一条高延迟线路当前的吞吐极限是否符合正常物理定律。',
        ],
        codeBlock: {
          lang: 'text',
          title: 'BDP 理论限速与单线程最大吞吐速查换算模型',
          code: `计算公式: 单条 TCP 连接理论天花板速度 (Mbps) ≈ [ 有效 TCP 窗口大小(KB) × 8 ÷ 1000 ] / RTT(秒)

情形 A (香港专线, RTT = 30ms = 0.03s, 窗口 = 2MB = 2048KB):
  单线程极限 = (2048 × 8 / 1000) / 0.03 ≈ 546 Mbps  <-- 单线程体验极度爽快!

情形 B (美西专线, RTT = 150ms = 0.15s, 若某系统端限制窗口仅 512KB):
  单线程极限 = (512 × 8 / 1000) / 0.15 ≈ 27.3 Mbps <-- 看似很慢其实完全受制于高 RTT × 小窗口!
  若用 aria2c / idm / hf_transfer 开启 16 并发多线程分块: 27.3 × 16 ≈ 436 Mbps (轻松拉起!)`,
        },
      },
      {
        heading: '高延迟环境下提升大文件拉取实感的三个工程实用技巧',
        paragraphs: [
          '知道了瓶颈出自“单流高 RTT 窗口受限”，面对远距离下载立刻有现成工具解决。',
        ],
        bullets: [
          '使用支持高并发分段拉取的官方/专业工具：拉大模型用 **`hf_transfer`**（多协程分片拉取直接无视单连接 BDP 约束！）、普通大安装包上 **`aria2c -x 8 -s 8`** 或 IDM/Motrix；如果纯看 4K 流媒体（现代播放器会自动切块多线程并预缓冲多片视频 TS/MP4），同样毫无卡顿感。',
          '优选近距离亚太枢纽做大吞吐拉取：对于本身只是托管在全球多云或支持 CDN 缓存（如 GitHub Release Fastly、Docker Hub、Cloudflare 等）的大型文件，用 **香港 / 日本 / 新加坡** 节点把 RTT 压在 `30–70ms` 以内，单线程直接提速三到五倍！',
          '切勿在此时错开客户端 `Mux`（多路复用）：如果非把 16 线程下载全塞进 1 条单物理管道的 Mux 里，又彻底锁回单条通道的 BDP 瓶颈里动弹不得！',
        ],
      },
    ],
    references: [
      { title: 'RFC 7323: TCP Extensions for High Performance (Window Scaling)', url: 'https://www.rfc-editor.org/rfc/rfc7323' },
      { title: 'Wikipedia: Bandwidth-Delay Product (BDP) & TCP Tuning', url: 'https://en.wikipedia.org/wiki/Bandwidth-delay_product' },
    ],
    internalLinks: [
      { label: '配合了解 BBR Pacing 与窗口缩放如何救活 4K 起播速度', href: '/articles/tcp-window-scaling-and-bbr-pacing/' },
      { label: '为什么多路复用 Mux 有时会拖慢大文件下载速率', href: '/articles/mux-cool-vs-sing-box-h2mux-smux/' },
      { label: 'HuggingFace 大模型权重高速并发断点续传实操', href: '/articles/huggingface-git-lfs-resume-low-mult/' },
    ],
    faqs: [
      { q: '为什么我在 Windows 或 Linux 本机手动把系统的 `tcp_rmem` 发送接收缓存改得特别大之后，连一个只有 30M 限速单线程的美国小站还是跑不到千兆？', a: '因为 TCP 连接的实际有效窗口取的是 **“发送方拥塞窗口 cwnd” 与 “接收方通告窗口 rwnd” 两者中更小的那一个**（还得加上中间经历所有代理服务器中转套接字本身的内核缓冲区大小！）。只要对端机场落地机器、中间转发网关或者目标远端服务器自己为了防单连接吃尽内存而把内核缓冲区设限或没有开启足够大的 BBR 窗口缩放，单你这一头拼命放大接收缓存同样跑不过对端限制。使用多并发分片拉取或就近亚太节点是更通用的解法！' },
      { q: '像 Speedtest 或 Cloudflare 测速网站平时点一下就能跑 600Mbps，那算不算单线程能力？', a: '极易被混淆！市面上绝大多数常用浏览器测速工具（Speedtest、Fast.com 以及机场面板测速网页默认设置）一上来默认都是**同时发起 `4–16` 条并发 WebSocket/HTTPS 线程叠加跑出来的汇总总带宽**，代表的是“这条管道加满并发后的最大容量”；只有特地切换页面按钮选中的 **Single（单线程）** 测试才真实反映受到 BDP 物理定律压制后的单连接水准！' },
    ],
  },
  {
    id: 'ART-166',
    slug: 'tcp-window-scaling-and-bbr-pacing',
    title: '服务端开启 BBR Pacing 与客户端 TCP 窗口缩放对 4K 视频起播缓冲的真实影响',
    summary: '很多用户疑惑“明明节点测速有两三百兆，为什么点开 4K YouTube 视频进度条拖拽还是转半天缓冲，而有的节点即使标称百兆却指哪打哪秒起播？”深度剖析服务器 **Google BBR + FQ Pacing（平滑发包节奏控制）** 与 **TCP Window Scaling (RFC 7323)** 对高码率视频缓冲的本质作用。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/diagnostics/',
    diagramId: 'DIAG-23',
    primaryKeyword: 'BBR Pacing 4K 起播',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '传统 Cubic “碰壁才刹车”的微突发丢包如何毁掉 4K 流畅拖拽体验',
        paragraphs: [
          '点开一个 4K 60fps YouTube 视频并在进度条上随便拖到第 15 分钟，播放器需要在极短的两三秒窗口内突发性狂拉几块长达数秒的高码率 DASH 视频切片（每秒需要稳稳拿到 `35–60 Mbps` 以上有效载荷）。',
          '老一代的操作系统默认 TCP 拥塞算法（如 `Cubic` 或早年 `Reno`）秉持“只要还没感受到丢包，就往死里猛塞加倍发包，直到塞爆中间某台路由器的缓冲队列导致狠狠丢包撞南墙了才慌忙把速度直接砍半”的暴力逻辑——这不仅会在每一次爆发拉片初期引发剧烈的 **队列膨胀缓冲震荡与突发包集中撞墙丢包**，在有哪怕 `0.5%` 抖动的长链路上更会让吞吐呈锯齿般剧烈起伏，直观感受就是画面忽清忽糊、拖拽进度条转圈等待好几秒！',
          'Google 提出的革命性拥塞控制算法 **`BBR` (Bottleneck Bandwidth and Round-trip propagation time)** 配合内核队列调度器 **`fq` (`Fair Queueing` + `Pacing` 平滑发包控制)** 彻底重塑了传输体验：服务端不再傻等丢包才反应，而是实时连续探测当前链路真实“瓶颈带宽”与“最小物理传播延迟”，紧接着由 `fq` 极其均匀流畅地按真实管道能力一滴一滴平滑发送数据包，绝不突发狂喷塞满中间网关队列——哪怕面对微弱毛刺，4K 切片起播与拖动秒进表现依然稳健丝滑！',
        ],
        bullets: [
          '不可或缺的双组合：光打开 BBR 却留着旧的 `pfifo_fast` 队列极其荒谬！**Linux 上只有 `net.core.default_qdisc = fq` 与 `net.ipv4.tcp_congestion_control = bbr` 成对配置**，BBR 的平滑发包（Pacing）才能彻底生效消除突发微丢包！',
          '客户端窗口缩放协同：依据 RFC 7323，现代操作系统客户端必须开启 **TCP Window Scaling（`tcp_window_scaling = 1`）**，否则超过 `64KB` 的大缓存窗口根本无法通告给高 BBR 服务端，直接把长链路速度死死卡回拨号上网时代！',
        ],
      },
      {
        heading: '自检本地 Linux / 软路由网关 TCP 窗口缩放与 BBR 配置状态命令',
        paragraphs: [
          '虽然机场落地机或中转端的 BBR 由运营方统一在机房服务器配置（正规商用一线机场基本全配妥 BBR+fq），但你本地使用的 Linux 桌面机、Ubuntu Server 或 OpenWrt 软路由自身的转发内核栈如果没开 `tcp_window_scaling` 或处于古老队型下，同样可能拖自己后腿！',
        ],
        codeBlock: {
          lang: 'bash',
          title: '核实本地 Linux 机器 Window Scaling 与推荐 BBR+FQ 队列调优状态（Bash）',
          code: `# 1. 检查当前生效的拥塞控制算法、队列调度器以及窗口缩放状态
sysctl net.ipv4.tcp_congestion_control net.core.default_qdisc net.ipv4.tcp_window_scaling

# 2. 如果自己运维旁路由/自建 Linux 中转服务器并期望开启标准原版 BBR + FQ Pacing：
# modprobe tcp_bbr
# cat <<'EOF' > /etc/sysctl.d/99-bbr.conf
# net.core.default_qdisc=fq
# net.ipv4.tcp_congestion_control=bbr
# net.ipv4.tcp_window_scaling=1
# EOF
# sysctl -p /etc/sysctl.d/99-bbr.conf`,
        },
      },
      {
        heading: '为什么有时候明明两头都有 BBR，4K 依然缓冲卡顿（警惕虚假瓶颈）',
        paragraphs: [
          '理性认识 BBR 的边界同样至关重要，切勿把它当成“无中生有变出带宽的魔法”。',
        ],
        bullets: [
          '物理带宽绝对天花板不可突破：如果因为同时百人挤在某个廉价单线通道、或者个人机场出口机房物理总流量被晚高峰彻底跑满，BBR 再平滑也只能做到尽量不引发严重缓冲区雪崩，无法把本就只剩 `5Mbps` 可分份额的拥挤线硬挤出 4K 60fps；选择本身带宽留有充足余量的核心品牌（如 #11 闪跃明注晚高峰不限速与 #1 环球梯）才是物理保障根本。',
          '谨慎对待网上来路不明的魔改内核“暴力锐速/魔改 BBR”：某些早期民间暴力修改版 BBR 无视物理拥塞窗口强行数十倍盲发重传（类似恶意泛洪），虽然短期抢占一点微弱便宜，一旦多人共同运行在一台同段母机或专线通道内，会导致大家彼此恶性挤爆队列双双瘫痪、甚至触发机房上游防攻击限制！正版 Linux 主线原生 `bbr` (以及逐步演进的 BBRv3) 加 `fq` 才是长久工程稳态基石。',
        ],
      },
    ],
    references: [
      { title: 'ACM Queue / Google Research: BBR Congestion-Based Congestion Control', url: 'https://queue.acm.org/detail.cfm?id=3022184' },
      { title: 'Linux Kernel Documentation: Fair Queueing (FQ) with Pacing & Sysctl', url: 'https://www.kernel.org/doc/html/latest/networking/ip-sysctl.html' },
    ],
    internalLinks: [
      { label: '配合用 BDP 带宽延迟积公式算出高延迟极限速率', href: '/articles/tcp-bdp-bandwidth-delay-product-calc/' },
      { label: '如果本地出现缓冲膨胀（一人下载全家卡顿），软路由开 SQM CAKE 治本', href: '/articles/openwrt-lan-bandwidth-qos-sqm-cake/' },
      { label: '网络性能诊断与常见排障专栏首页', href: '/network/diagnostics/' },
    ],
    faqs: [
      { q: '为什么我在家里 Windows 11 桌面电脑上网，没有手动开启 BBR，打开专线看 4K 视频一样飞快？', a: '因为决定“视频流畅与否”的 95% 数据包流向是从 **海外网站 / 机场服务器 发往 你电脑（下行方向）**！控制下行的发包节奏掌握在 **机场中转/落地服务器那台 Linux 主机** 的内核算法（比如是否开启了 BBR + FQ Pacing）手里！只要你的电脑桌面操作系统的标准 TCP 窗口缩放正常打开着，稳稳当当收包就行。至于家里软路由，开启原生 `bbr` 则能同时优化你向家里上传推送请求与路由器内向终端中转转发包的手感。' },
      { q: '在 OpenWrt 软路由配置 `net.core.default_qdisc = fq` 会和之前装好的 `SQM (CAKE)` 冲突吗？', a: '完全不冲突，而且角色互补！`default_qdisc = fq` 生效于路由器本机作为通信端点发起连接（例如代理插件核心向外建连、路由自身下载软件）的接口底层默认队列并服务于本机 TCP Pacing；而 `SQM (CAKE)` 则是明确加载绑在物理外网 `pppoe-wan` 网口上统管全屋局域网转发流的智能整条水管拥塞屏障，两者相辅相成。' },
    ],
  },
  {
    id: 'ART-167',
    slug: 'mtu-1500-pppoe-1492-tunnel-fragment',
    title: 'PPPoE `1492`、隧道封装与 PMTU 黑洞：为什么某些大网页加载到一半就无限转圈',
    summary: '遇到极度诡异的“能 Ping 通、TLS 握手也成功、小网页秒开，唯独一进带大图或长脚本的大网页就加载卡一半转圈超时死掉”故障？带你一步步复现家庭 **PPPoE 1492 拨号 + 隧道重封装遇上 PMTU 黑洞** 现场，给出 `MSS Clamp` 钳制与调整 TUN MTU 的万能修复动作。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/diagnostics/',
    diagramId: 'DIAG-29',
    primaryKeyword: 'PPPoE MTU 1492 代理卡死',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '八字节落差引爆全盘僵死：认识什么是 PMTU 黑洞',
        paragraphs: [
          '标准家用千兆网线以太网帧最大能装下 **`1500 字节`** IP 数据载荷（即传统 `MTU = 1500`）。然而中国绝大部分地区家庭光纤入户采用 **`PPPoE` 拨号协议**，PPPoE 本身需要在每帧外面额外穿上一件 `8 字节` 的封装外衣——因此家庭宽带真正能毫无障碍跨过光猫送出门的最大单包尺寸硬生生缩水到了 **`1492 字节`**（如果经过多层虚拟隧道、WireGuard 或双跳代理，每加一层封装还得再扣几十字节安全余量！）。',
          '在理想互联网规则下，如果你发了一个带着 `DF（禁止分片 Don\'t Fragment）` 标记的 1500 字节大包出去撞上 1492 窄门，路口的路由器应该立刻给你发回一封 ICMP 报错信（Type 3 Code 4: `Fragmentation Needed`），提示你的系统调小发出包尺寸（此即路径 MTU 发现机制 `PMTUD`）。可是现实中有太多笨重中间防火墙和部分云厂商/宽带网关 **盲目把所有 ICMP 报错报文粗暴拦截丢进黑洞（PMTU Black Hole）**！后果极为经典惨烈：**小字节握手包（如 TCP SYN 60字节、小 DNS、TLS ClientHello ~500字节）全都畅通无阻秒过！紧接着服务器开始往你传长达 1500 字节的正经网页代码与图片大数据块，大包直接被窄门当场静音撕碎丢弃，双方死等重传直至网页加载卡在 30% 彻底白屏超时！**',
        ],
        bullets: [
          '精准症状画像：微信文字能发但图片传半天失败；终端 `ssh` 刚输密码连上去一运行 `ls -la` 刷长输出瞬间画面僵死；浏览器开 `github.com` 顶栏出来了下面代码树转圈直到断开！',
          '为什么用普通系统代理有时没事，一开路由器/桌面 `TUN` 就高频触发：系统代理走标准用户态局部 SOCKS 套接字重建连接时自动受本机内核协议栈调节；而开三层 `TUN`（特别是自己把 TUN MTU 瞎改成大数 `9000` 或默认 `1500` 且外网拨号没开好 `MSS Clamping`）时极其容易触发大帧碰撞黑洞！',
        ],
      },
      {
        heading: 'Windows/macOS/Linux 实测路径真实 MTU 上限与 OpenWrt `MSS Clamping` 钳制修复',
        paragraphs: [
          '无需瞎猜！用操作系统自带的 `ping` 命令带上禁止分片标志，30 秒内手动二分探测出你家里宽带穿出去真实的无损物理上限值。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '探测路径真实可用 MTU（带 DF 不分片测试）及 OpenWrt 开启 MSS Clamp 校验（Bash）',
          code: `# 1. Linux/OpenWrt 下带不分片标志 (-M do) 逐步试探通向某知名公网地址的最大载荷值:
#    注: ping -s 参数填入的是 IP载荷部分 (须另加 28 字节 IP+ICMP头才是总 MTU！如 1464 + 28 = 1492)
ping -M do -s 1464 -c 3 223.5.5.5   # 正常 PPPoE 环境 1464 应通，改测 1465 应立即提示 Message too long!

# 2. Windows CMD 测试同原理指令: ping -f -l 1464 223.5.5.5
# 3. macOS 终端测试同原理指令: ping -D -s 1464 223.5.5.5

# 4. OpenWrt 务必确保防火墙对经过 WAN 口的转发包启用 MSS 自动钳制 (mtu_fix '1'):
uci show firewall | grep mtu_fix`,
        },
      },
      {
        heading: '配置 Mihomo / sing-box TUN 与 WireGuard 时调整安全 `MTU` 的黄金范围',
        paragraphs: [
          '如果上面测试确实发现连接挂着代理就会大包卡死，按这两处调整往往瞬间立竿见影。',
        ],
        bullets: [
          '下调客户端虚拟网卡 `tun.mtu` 值：默认 Mihomo 常写 `9000` 或 `1500`；在复杂多层宽带环境（如小区 PPPoE + 双层加密节点或 WireGuard 套娃代理）下，**手动把配置内的 `tun.mtu` 降为 `1400` 甚至稳健的 `1280–1380` 范围**，强迫本机应用在进入虚拟隧道之前就将单数据包乖乖切成绝对安全不越线的小片，彻底根绝 PMTU 黑洞！',
          '检查主路由 MSS 钳制（`MSS Clamping`）：确保家里负责拨号的主路由（无论是 OpenWrt `mtu_fix=1` 还是爱快）开着 TCP MSS 自动钳制至 `PMTU` 开关，这样所有设备建连第一秒协商的 `MSS`（最大分段大小）都会被主路由温和压成 `1452`（对应 1492 MTU），从源头绝不让远端大服务器吐出超标大帧！',
        ],
      },
    ],
    references: [
      { title: 'IETF RFC 2923: TCP Problems with Path MTU Discovery (PMTU Black Hole)', url: 'https://www.rfc-editor.org/rfc/rfc2923' },
      { title: 'OpenWrt Wiki: Firewall Zone MSS Clamping (mtu_fix)', url: 'https://openwrt.org/docs/guide-user/firewall/firewall_configuration' },
    ],
    internalLinks: [
      { label: '配合了解双跳链式代理下将 MTU 调为 1380 的完整模板', href: '/articles/sing-box-chain-landing-ai-static-ip/' },
      { label: '小区宽带与广电 CGNAT 环境下高并发连接易断优化', href: '/articles/cgnat-carrier-grade-nat-port-exhaustion/' },
      { label: '常见网络报错代码与排障诊断实验基地', href: '/network/diagnostics/' },
    ],
    faqs: [
      { q: '为什么我在 Windows 上看很多大神教程说“为了极限速度要把 Mihomo `tun.mtu` 改写成 `9000` 巨型帧”，我照抄改成 9000 后反倒网页刷不出来了？', a: '这是一个流传极广、非常坑人的半桶水建议！在纯本地虚拟网卡内部设成 9000 确实可以减少高带宽拷贝的系统内核切换次数（GSO 聚合效果，前提是底层内核代理核心会自动把它分片再发送出去），但在**缺乏正确自动 GSO 兼容、或者系统网卡驱动与某些虚拟化网桥混用**的情况下，盲目改 9000 会直接把没来得及拆分的超大包甩进不支持巨型帧的物理路由器而当场丢光！遇到任何网页转圈加载半截，立即把 `mtu` 改回稳妥经典的 `1400`（或 sing-box/Mihomo 默认保守值 `1400`/`1480`）立刻起死回生！' },
      { q: '既然 1280 绝对安全不超标，我把日常所有路由器 `MTU` 全设成 `1280` 好不好？', a: '没必要压那么低，因为每个数据包都有固定约 40–60 字节的 IP/TCP 固定包头开销，包切得越碎有效载荷占比就越低、CPU 打包次数也平白上升 ~15%。家用宽带正常开启主路由 `mtu_fix` 与代理 TUN 默认或 **`1380–1420`** 已经能兼容 99.9% 的复杂网络并在速度和安全间取得最优平衡。' },
    ],
  },
  {
    id: 'ART-168',
    slug: 'cgnat-carrier-grade-nat-port-exhaustion',
    title: '广电与部分小区宽带 CGNAT 环境下高并发连接易断？限制连接数与 UDP 保活优化',
    summary: '针对越来越普遍的家用宽带没有公网 IPv4（身处 **运营商级大内网 CGNAT `100.64.0.0/10`** 之下，如部分地区广电宽带、移动及二级小区物业宽带），深挖为什么打开多网页测速、BT 或高频 UDP 代理后会突发间歇性大面积丢包断流，给出客户端并发降载与 UDP 保活优化策略。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/diagnostics/',
    diagramId: 'DIAG-29',
    primaryKeyword: 'CGNAT 宽带 连接数 断流',
    relatedBrandIds: ['feiv', 'huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '理解运营商级 NAT (`100.64.0.0/10`)：你跟整栋楼邻居正在抢同一个公网端口池',
        paragraphs: [
          '由于全球 IPv4 地址极度稀缺，中国广电、各地中国移动以及大量二级小区物业宽带早已默认不再为普通家宽分配独立公网 IPv4——你的路由器拨号拿到的 WAN 口地址往往落在 RFC 6598 保留的 **`100.64.0.0/10`**（例如 `100.72.x.x`）甚至普通内网 `10.x.x.x` 里！这意味着从你家里出去的流量，在运营商机房还得经过一台大型共用 **CGNAT 网关**，把成百上千户家庭共同映射到寥寥几个公网出口 IP 上。',
          '因为每个公网 IP 统共只有 `65535` 个可用端口号，为了让千家万户不互相抢光端口，绝大多数运营商在 CGNAT 设备上死板设定了极其残酷的**单户最大活跃并发连接数限制（常见仅有 `500–2000` 个端口映射槽位）与极短的 UDP 状态超时回收时间（低至 30–60 秒）**！一旦你在手机电脑开了大并发测速、开了几十个机场节点频繁测速探测、再加挂个下载软件，瞬间就会把你在上级 CGNAT 上的可用端口映射额彻底挤爆——新连接立刻被上级运营商无声掐死丢弃！',
        ],
        bullets: [
          '如何一眼查明自己是否身处 CGNAT 后面：进主路由 WAN 口状态页对比公网地址，若看到落在 **`100.64.0.0–100.127.255.255`** 或者和百度/ipify 查出来的公网 IP 不一致，百分百就在 CGNAT 大内网里！',
          'CGNAT 两大高频痛点：**1. 极端敏感高频多节点测速并发（几十个节点瞬间狂发建连）导致宽带短暂假死几十秒；2. 长时间闲置的 UDP 映射极快被上游剔除引发游戏语音掉线！**',
        ],
      },
      {
        heading: '专门适配 CGNAT 大内网环境下的轻量克制代理策略配置（YAML）',
        paragraphs: [
          '身处此类资源紧张的宽带下，反其道而行之“极度减少无谓并发连接数量 + 使用高效率少连接隧道 + 拉长或克制健康检查”，稳定度能直接提高数倍！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '针对 CGNAT 严苛连接限额宽带的克制并发防卡死配置指南（YAML）',
          code: `proxy-providers:
  MyAirport:
    type: http
    url: "https://example.invalid/subscribe?token=REPLACE_TOKEN"
    health-check:
      enable: true
      # 1. 拉大间隔至半小时且必须开启懒惰模式！避免每次对全量 40 个节点并发狂发请求把 CGNAT 端口池打爆
      interval: 1800
      lazy: true

proxy-groups:
  - name: "Stable-Manual-Select"
    # 2. 相比于激进定时多路测速的 url-test，在 CGNAT 宽带强烈推荐使用手选单一固定高质量专线节点！
    type: select
    proxies:
      - "HK-IEPL-01"
      - "JP-IEPL-01"`,
        },
      },
      {
        heading: '如果条件允许，避开 IPv4 CGNAT 的两个物理级破局手段',
        paragraphs: [
          '除了在代理配置上精简克制无用连接外，结合国内宽带当前实际情况有两条非常现实的绕行通道。',
        ],
        bullets: [
          '善用免 CGNAT 的本地原生公网 IPv6 直连通道（针对国内访问与大下载）：绝大多数移动与广电宽带虽限制 IPv4 给了 CGNAT，却慷慨配发了**全公网无 NAT 拦截限制的纯正公网 IPv6 段**！平时国内下载软件、PT 和网页保留正常 IPv6 直连走宽带（彻底不经过那台拥挤的 IPv4 CGNAT 设备！），宝贵的 IPv4 端口池就能 100% 留给稳定专注的海外代理专线！',
          '克制多开客户端与并发测试动作：不要每次打开客户端就开始点击「全部节点批量测速」，仅挑选几个常用主力节点手动做单一连通确认即可；若是游戏或必须维持持久隧道的连接，选用标准 TCP（如 VLESS/Trojan 专线）往往比超短超时敏感的激进多发 UDP 更能抗住老式 CGNAT 设备挤压。',
        ],
      },
    ],
    references: [
      { title: 'IETF RFC 6598: IANA-Reserved IPv4 Prefix for Shared Address Space (100.64.0.0/10)', url: 'https://www.rfc-editor.org/rfc/rfc6598' },
      { title: 'RFC 6888 Common Requirements For Carrier-Grade NATs (CGN)', url: 'https://www.rfc-editor.org/rfc/rfc6888' },
    ],
    internalLinks: [
      { label: '配合检查家中路由器自身 conntrack 连接数溢出修复', href: '/articles/openwrt-conntrack-table-exhaustion-fix/' },
      { label: '既保留家宽直连 IPv6 又不让海外走代理漏流的配置方案', href: '/articles/ipv6-aaaa-filter-vs-dual-stack-dns/' },
      { label: '网络性能诊断与常见排障实验室', href: '/network/diagnostics/' },
    ],
    faqs: [
      { q: '为什么我在广电或某小区 CGNAT 宽带下面用传统普通测速甚至打游戏好好的，只要一跑代理客户端测速全部节点，整个家里网络连百度也断网一分钟？', a: '完美印证了 CGNAT 单户端口配额耗尽症状！当你点击客户端里“一键对全部 60 个节点批量并发测试延迟”时，瞬间就会产生几百上千个 `TIME_WAIT` 和活跃端口占满分配给你的运营商机房 NAT 槽位（哪怕你的电脑很快测完了，运营商 CGNAT 设备往往需要等 30–120 秒才把这些废弃连接映射表完全释放！）。在释放完成之前的这几十秒里，你家里所有新网页全连不出去。把常用主力节点缩在 `select` 组不乱跑全量批量测速，一秒解忧！' },
      { q: '既然 IPv4 在 CGNAT 下端口少，那用支持 `h2mux` 的多路复用把几十个网页包压到唯一 1 条长连接连向机场，是不是反而救了 CGNAT 端口限额？', a: '这是一个非常精彩的理解！没错，对于没有走专线或者经常爆表的中小环境而言，使用长连接或 HTTP/2/3 多路连接确实可以把客户端连向机场入口机的外部公网端口数从 50 条压死成仅 1–4 条，从而极大减缓 CGNAT 端口消耗——但别忘了前提是**机场服务端核心自身支持你用的 Mux 协议，且平时本身正常上百网页经 VLESS/Trojan 在国内也仅仅对着 1 台机场节点 IP 建立十来条并行的连接而已**，远远算不上爆破 CGNAT；真正爆掉 CGNAT 的绝大多数元凶是**全列表测速轰炸与内网没限连的 BT/P2P 下载器**！' },
    ],
  },
  {
    id: 'ART-169',
    slug: 'dns-bootstrap-chicken-egg-deadlock',
    title: '用域名连接加密 DNS 却需要 DNS 先解析该域名？图解 Bootstrap DNS 的破局设计',
    summary: '配置 DoH / DoT / DoQ 时最经典的“开机报错启动失败”难题：你在配置文件上游填了 `https://dns.google/dns-query` 却没配 **`default-nameserver`（Bootstrap 引导 DNS）**！彻底剖析“先有鸡还是先有蛋”引导死锁的原理与零报错书写守则。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C5',
    hubPath: '/network/dns-ipv6/',
    diagramId: 'DIAG-25',
    primaryKeyword: 'Bootstrap DNS 死锁 解决',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '电脑还没连上网就想发加密域名请求：`dns.google` 究竟由谁来第一次翻译成 IP',
        paragraphs: [
          '为了绕过传统明文 UDP 53 端口沿途遭遇污染劫持，现代配置极力提倡改用加密传输域名解析（如 DoH `https://dns.alidns.com/dns-query`、DoT `tls://dns.quad9.net`、DoQ `quic://dns.adguard-dns.com`）。许多同学一鼓作气把所有老式纯数字 IP（`114.114.114.114`）统统删光，全盘换成了域名形式的加密 DNS URL。',
          '程序启动那一刻立刻傻眼报错或无尽挂死：**电脑要想跟 `dns.alidns.com` 或 `dns.google` 建立 HTTPS 连接发送第一句加密查询，程序自己首先得知道 `dns.alidns.com` 到底对应哪一个公网数字 IP 地址啊！** 它不能在没连上加密 DNS 之前，又去向那个它还没认识的自己问自己叫什么名字——这就叫 DNS 世界里最著名的 **鸡生蛋引导死锁（Chicken-and-Egg Bootstrap Deadlock）**！解决它唯一的物理钥匙叫做 **Bootstrap DNS（引导解析服务器，在 Mihomo 中叫 `default-nameserver`，在 sing-box/SmartDNS 中同样对应显式纯 IP 地址引导或 `detour/resolver`）**！',
        ],
        bullets: [
          'Bootstrap DNS 严格格式铁律：**必须而且只能填写直接可用的纯数字 IP 地址（如 `223.5.5.5`、`119.29.29.29`、`1.1.1.1`），绝对不许写任何需要域名再解析的字符串！**',
          '另一条零依赖极简法则：尽可能直接选用**提供官方纯 IP SSL 证书的硬编码 IP 加密格式**（例如 `https://223.5.5.5/dns-query`、`https://1.12.12.12/dns-query`、`https://1.1.1.1/dns-query`、`https://8.8.8.8/dns-query`）。因为里面本来就写着纯数字 IP 且这些顶级公共 DNS 均在 TLS 证书 SubjectAltName 里合法签发了对自己纯 IP 的直接校验，根本不消耗任何一次引导查域名步骤！',
        ],
      },
      {
        heading: 'Mihomo 与 sing-box 中合法彻底无死锁的 Bootstrap DNS 写法对照',
        paragraphs: [
          '只要照下面示例配置（包含 `default-nameserver` 与纯 IP DoH 搭配），核心重启那一毫秒即刻顺畅无阻、永远不可能卡在开机初始化引导步骤上。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 标准包含 Bootstrap (default-nameserver) 破除死锁规范写法（YAML）',
          code: `dns:
  enable: true
  enhanced-mode: fake-ip
  # Bootstrap 引导层：严禁填入域名！仅限纯数字 IP，专责在刚启动瞬间解析下面带域名的 DoH/DoT 与机场节点域名
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  # 节点自身服务器域名专解通道（若写域名型 DoH 则会借道上面的 default-nameserver 破死锁）
  proxy-server-nameserver:
    - https://223.5.5.5/dns-query
    - https://dns.alidns.com/dns-query
  # 主业务 DoH 上游（推荐使用自带证书校验的纯数字 IP 地址更快更稳）
  nameserver:
    - https://1.1.1.1/dns-query
    - https://dns.google/dns-query`,
        },
      },
      {
        heading: '系统断电重连时如何兼顾引导层防篡改安全性',
        paragraphs: [
          '部分讲究极客认为 `default-nameserver` 如果填普通的 `223.5.5.5`（UDP 明文），会不会有安全问题？其实弄清作用范畴就能放下无谓焦虑。',
        ],
        bullets: [
          '理解引导层作用域：一旦引导完成且把目标加密 DNS 域名（如 `dns.alidns.com`）与机场节点入口的 IP 解析并缓存妥当，整个核心日常访问的所有上万个常规浏览域名全走加密的 `https://` DoH 或隧道远程解析，明文引导服务器平时根本不接触你的正常上网隐私记录！',
          '更安全的一步到位法：哪怕在 `default-nameserver` 里你依然能写出加密纯 IP（在最新版 Mihomo 中 `default-nameserver` 也同样允许直接填入 **`https://223.5.5.5/dns-query`** 甚至带端口 UDP），从而连启动引导这唯一一秒钟都完全抹消明文查询，彻底完美闭合防劫持！',
        ],
      },
    ],
    references: [
      { title: 'Mihomo Default-Nameserver (Bootstrap DNS) Official Reference', url: 'https://wiki.metacubex.one/config/dns/#default-nameserver' },
      { title: 'RFC 9499 DNS Terminology (Bootstrap Resolution)', url: 'https://www.rfc-editor.org/rfc/rfc9499' },
    ],
    internalLinks: [
      { label: '深化串联理解：Mihomo dns.respect-rules 与防死锁协同机制', href: '/articles/mihomo-dns-respect-rules-explained/' },
      { label: '利用 kdig 工具亲自跑测验证加密 DoH 与 DoQ 真实解析响应', href: '/articles/kdig-dig-trace-doh-doq-latency-test/' },
      { label: 'DNS、IPv6 与常见排障指南汇总', href: '/network/dns-ipv6/' },
    ],
    faqs: [
      { q: '为什么我在 `https://1.1.1.1/dns-query` 里填了纯数字 IP，它难道不用域名证书吗？会不会报 TLS 证书不匹配错误？', a: '不会报错！Cloudflare (`1.1.1.1`)、Google (`8.8.8.8`)、阿里 (`223.5.5.5` / `223.6.6.6`) 和腾讯 (`1.12.12.12`) 这几家顶流合规公共 DNS 服务商，都特地找全球可信 CA 机构签发了带有 **`IP Address` 扩展栏（Subject Alternative Name = IP:1.1.1.1 / 223.5.5.5）** 的正式合法 TLS 证书！因此用纯 IP 地址连过去不仅照样拥有严格端到端 TLS 加密身份防中间人校验，还零成本直接消灭了引导域名先解析的步骤。' },
      { q: '为什么明明我已经在 `default-nameserver` 配了 `223.5.5.5`，但在完全断开网线刚连上机场那一秒，日志里还是闪过一行解析 `dns.google` 超时警告？', a: '如果 `dns.google` 域名本身在国内宽带直接连接就已经处于被干扰或超时阻断状态，不管你用哪个本地 DNS 去解出 `8.8.8.8`，代理核心如果没配合 `respect-rules: true`（让核心发向 `dns.google` 的流量自己借由代理出去），直接用本地国内直连网卡去向 `https://dns.google/dns-query` 发起 HTTPS 握手依然会被阻断超时！所以遇到海外加密上游务必同时配齐 `respect-rules: true` 与 `proxy-server-nameserver`，或者只让国内安全上游直连、海外解析交还机场远程解决。' },
    ],
  },
  {
    id: 'ART-170',
    slug: 'browser-leak-test-interpret-correctly',
    title: '看懂 `ipleak.net` 与 `dnsleaktest.com` 报告：区分本地路由器 DNS 与远程落地出口',
    summary: '很多用户跑完网上流行的 DNS Leak Test 检测网站，看到报告列表里居然混出了自己本地电信或者某日本/美国多个陌生 DNS 服务器 IP，瞬间吓得以为“我是不是隐私全漏光了”！手把手教你科学判读这两家网站结果，区分真国内泄露与正常多机房出口解析。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/dns-ipv6/',
    diagramId: 'DIAG-25',
    primaryKeyword: 'dnsleaktest 结果 怎么看',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '检测网站到底在测什么：不是测你电脑“配了哪个 IP”，而是测“谁最后替它找了权威 DNS”',
        paragraphs: [
          '打开 `dnsleaktest.com`（Extended Test）或 `ipleak.net` 时，网页前端的 JavaScript 会向你电脑下发一连串随机一次性虚构子域名（例如 `a9b8c7d6.dnsleaktest.com`），强迫你的浏览器和系统立即执行一次完整的域名解析查询。远端网站自带的**权威域名服务器（Authoritative Name Server）**坐在最后端守株待兔，直接记下“刚刚敲我门来查 `a9b8c7d6` 的到底是从哪个公网 IP 与哪家运营商发出来的”并展示在网页表格中！',
          '弄明白这个原理之后，你一眼就能明白一个极其高频的虚假恐慌误区：**如果当你开着本地直连阿里 `223.5.5.5` 或香港/日本节点时运行测试：** 在机场的 `Rule`（智能规则分流）模式下，`dnsleaktest.com` 本身是海外域名，自然被规则放进代理通道，交给机场远端节点所在机房（或远端节点配置的正规谷歌/Cloudflare 递归解析器）去查询，所以页面上**列出日本、新加坡或者美国谷歌/Cloudflare/Oracle DNS 服务器 IP 是百分之百正常健康的！** 甚至因为 Google Public DNS 在全球多地分布出口众多，同一轮 Extended Test 刷出 4–6 个不同地区谷歌递归子节点也纯属正常现象！',
        ],
        bullets: [
          '真正危险的【真·DNS 泄漏铁证】：当你使用规则或全局代理测试这种标准境外冷门随机子域名时，**结果清单里赫然出现了中国境内三大基础运营商（China Telecom / China Unicom / China Mobile）或你本地省市电信服务器 IP、甚至你自家宽带本地公网 IP**！这明确证明海外未知域名的 DNS 查询请求压根没走安全加密隧道而是从你家本地宽带裸奔出去了（九成是因为开了 Chrome 安全 DoH 或漏开了全局接管！）。',
          '千万别混淆“规则模式下测国内域”与“测海外域”：在智能分流模式下本就刻意让淘宝百度等国内域名走本地阿里 DNS 才快速，测漏流网站本身务必保持其域名走正常代理规则路径才有参考意义。',
        ],
      },
      {
        heading: '对比终端精准核验：结合 `ipleak.net` 多个维度的完整自检步骤清单',
        paragraphs: [
          '每次大改完软路由、Fake-IP 或新装好电脑客户端以后，花两分钟照以下四项对照检验即可安心收工。',
        ],
        codeBlock: {
          lang: 'json',
          title: '浏览器端 DNS / IP / WebRTC 泄漏检测合格判定基准标准（JSON）',
          code: `{
  "leakTestVerificationChecklist": {
    "1_IPv4_Exit": "显示为当前选中机场节点的海外地区落地出口 IP（非本机国内宽带公网 IP）",
    "2_IPv6_Address": "无 IPv6 机场应显示未检测到 IPv6 (不可漏出中国移动/电信家庭 IPv6 段!)",
    "3_WebRTC_Detection": "不可出现真实本机中国宽带公网 IP (若显 mDNS 匿名字符串如 xxx.local 则属正常健康保护)",
    "4_DNS_Servers_List": "全部列出项应为海外机房同地解析器或境外加密公共 DNS (Cloudflare/Google/Quad9)；绝不可混杂国内本地 ISP IP"
  }
}`,
        },
      },
      {
        heading: '遇到测试真的测出了本地中国运营商 DNS 该怎么立刻排查修复',
        paragraphs: [
          '若结果表里真的红晃晃躺着中国电信/联通/移动的服务器名字，立刻按由近及远的排障三板斧揪出漏洞。',
        ],
        bullets: [
          '第一查浏览器「安全 DNS (DoH)」与系统原生设置：90% 桌面电脑和手机端发生漏流是因为 Chrome / Edge 开启了自动升级「使用安全 DNS」，直接越过了代理客户端！立刻去浏览器隐私设置关掉安全 DNS 后清理缓存重测。',
          '第二查客户端接管层级（仅开系统代理 vs 开 TUN）：如果你没开 TUN，且浏览器装了某些旧版代理扩展（比如未启用“远程代理 DNS 解析”的直连 SOCKS 扩展）时，系统依然会先用本地宽带查完 DNS 再连代理！开启 Mihomo TUN `dns-hijack: any:53` 或使用遵循远端解析的 `socks5h://` 立即堵死。',
          '第三查 IPv6 漏出：如实看是否漏出国内家宽公网 IPv6 地址发起 DNS Query，若是则在前端节点配置严格屏蔽海外域 `AAAA` 记录。',
        ],
      },
    ],
    references: [
      { title: 'IPLeak.net Official Privacy & WebRTC/DNS Leakage Guide', url: 'https://ipleak.net/' },
      { title: 'DNSLeakTest.com: What is a DNS Leak and How It Works', url: 'https://www.dnsleaktest.com/what-is-a-dns-leak.html' },
    ],
    internalLinks: [
      { label: '排查浏览器即使开代理依然暴露局域/公网 IP：WebRTC mDNS 修复', href: '/articles/webrtc-mdns-ice-candidate-leak-check/' },
      { label: '节点无 IPv6 出口时精准屏蔽海外域 AAAA 防泄漏写法', href: '/articles/ipv6-aaaa-filter-vs-dual-stack-dns/' },
      { label: '为什么 curl 要传 socks5h 而不是 socks5（防止本地泄漏 DNS）', href: '/articles/curl-socks5-vs-socks5h-dns-leak/' },
    ],
    faqs: [
      { q: '我连接的是核心机场的香港节点，但在 `dnsleaktest.com` 测出的 DNS 服务器显示是“美国 Google DNS”或者“新加坡 Cloudflare DNS”，这样正常吗？算不算泄露？', a: '只要里面**没有任何中国大陆境内本地网络和本地运营商的服务器地址**，就不属于危害隐私的本地 DNS 泄漏！这是因为你的 DNS 解析请求已经稳稳穿过了代理节点并在境外由代理核或机场落地机向 Google/Cloudflare Anycast 任播递归集群发出查询（Google/Cloudflare 自身出口偶尔归属登记美国总部或邻近机房）。只有看到国内宽带 ISP 地址混进来才叫真正本地逃逸泄漏。' },
      { q: '如果我只用浏览器打开国内的淘宝和知乎，需要刻意在规则里强迫国内站点也经过海外加密 DNS 防 `dnsleaktest` 报告吗？', a: '千万不要这样做！`Rule` 规则分流的使命本就是让“国内域名找国内安全加速上游 `223.5.5.5` 快速就近访问、海外域名找海外无污染解析走专线”。你测漏流站（如 `ipleak.net` 这类海外域名）时能完全干净隔绝国内 DNS 出现在测试报告里，就证明分流防火墙完美工作。强行把淘宝塞去海外 DNS 反倒会让你逛国内网变慢绕路。' },
    ],
  },
  {
    id: 'ART-171',
    slug: 'china-direct-cdn-cname-leak-avoid',
    title: '国内大型站点使用跨国 CNAME 时如何避免在规则分流里被误送去海外绕一圈',
    summary: '很多用户吐槽：“为什么明明写着中国网站直连（`geosite:cn`），有时候打开国内某游戏官网、软件官网或大厂海外域名后缀 CDN 却巨慢无比，看连接日志居然偷走了代理节点绕飞海外再回来？”揭秘跨国与多云混合 **CNAME 链解析触发的分流盲区** 及修复思路。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/dns-ipv6/',
    diagramId: 'DIAG-26',
    primaryKeyword: '国内网站 误走代理 绕路',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '第一眼是国内域名，第二跳 CNAME 却藏在看似“国际范”的 CDN 别名背后',
        paragraphs: [
          '现代大型企业与跨国国内互联厂商的官网结构高度复杂：用户浏览器敲下 `download.domestic-app.com`，它在规则列表中可能因为是较新的推广域而没被 `geosite:cn` 收录；又或者某国际品牌中国大陆官网使用了诸如 `.com` 通用后缀但背后通过 **DNS CNAME 别名** 悄然指向了位于国内机房的网宿、阿里云 `kunlun*.com`、腾讯云 `cdn.dnsv1.com` 边缘节点。',
          '更常见且极具欺骗性的反转场景发生在 **Fake-IP（先看域名直接分流）** 模式之中：如果你只在规则里死板匹配原始请求域名，而对没收录进 `geosite:cn` 的域名不管三七二十一直接扣一顶 `198.18.0.x` 假 IP 扔去香港节点（`MATCH,Proxy`）——那香港节点去一查这个域名真实的 CNAME 链，发现人家真正指向的物理服务器明明就蹲在 **上海阿里云或者北京腾讯云机房里**！结果数据包乖乖坐飞机飞去香港机场落地机房，再跨国绕一圈飞回上海机房拉几个 GB 的软件安装包，速度暴降且平白白扣掉宝贵的机场包月额度！',
        ],
        bullets: [
          '两大“绕路陷阱”根源：1. 未收录的新兴国内网站没写进 `geosite:cn` 提前命直连，撞进末条 `MATCH,Proxy`；2. 客户端开着纯域名先判定的 Fake-IP，根本来不及看它的真实 IP 归属或真实 CNAME 目标是不是就在国内 CDN！',
          '解决思路两大流派：**流派 A（前端智能 DNS 阶段利用 CNAME 与返回 IP 反查拦截 — 如 MosDNS / SmartDNS）**；**流派 B（在代理核中减少过度激进 Fake-IP 范围，或利用带 `GEOIP,CN` 前置的真实 IP/混合分流判断）**！',
        ],
      },
      {
        heading: '在 Mihomo 与 MosDNS 体系下防国内大站误绕海的精细调度配置',
        paragraphs: [
          '如果你使用的是经典软路由 **MosDNS v5 + Mihomo**（或者对国内大流量下载极度敏感的 Redir-Host 派），通过以下流水线先用国内上游探测解析结果“看它解析回来的真实 IP 属不属于中国 IP 段 `geoip:cn`”，只要真实归属在国内机房一概瞬间拉回直连，哪怕它起了一个最像老外网站的洋名字也绝不绕道香港！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo fallback-filter 与 nameserver-policy 结合真实返回 IP 防误送代理机制（YAML）',
          code: `# 注意：当开启 Redir-Host 模式（或者对部分未收录域通过真实解析校验）配合 fallback-filter 时：
dns:
  enable: true
  enhanced-mode: redir-host
  nameserver:
    - https://223.5.5.5/dns-query
  fallback:
    - https://1.1.1.1/dns-query
  fallback-filter:
    # 关键逻辑：当国内 DNS 223.5.5.5 查出的真实 IP 属于纯净中国大陆 IP (geoip: true) 且不在黑名单，
    # 立即直接采信直连国内 IP（配合下方的 rules: - GEOIP,CN,DIRECT 完美一毫秒走本地直连，绝不绕海！）
    geoip: true
    geoip-code: CN`,
        },
      },
      {
        heading: '坚持使用 Fake-IP 的桌面用户怎样一键揪出并修掉绕路的国内软件',
        paragraphs: [
          '对于绝大多数偏好极致无感低延迟、继续坚守使用 Fake-IP 模式的桌面 Windows / Mac 用户而言，并不需要为了防极个别未收录域名就全盘放弃 Fake-IP，只需掌握“抓现行 -> 顺手补一条规则”的轻量日常维修技能即可。',
        ],
        bullets: [
          '十秒抓现行动作：感到某个国内大安装包或软件界面突然异常慢、甚至机场面板流量狂掉，打开客户端左侧「连接 (Connections)」，按**下载速率 / 流量**排序，如果看见 `cdn-xxx.domestic.com` 竟然显示走在了 `Proxy / HK` 分组上——点击右击复制域名，在客户端覆写规则顶部顺手加上一行 `- DOMAIN-SUFFIX,<该域名后缀>,DIRECT` 以及顺便添入 `fake-ip-filter`，十秒一劳永逸！',
          '定期同步最新高活跃度规则仓库：使用 `MetaCubeX/meta-rules-dat` 等社区每天自动聚合更新的 `cn.mrs` / `cn-ip.mrs`，保持每周或自动刷新，能盖住 99.5% 以上的常见新晋国内服务与大厂云 CDN 域名！',
        ],
      },
    ],
    references: [
      { title: 'Mihomo DNS Fallback-Filter Documentation (GeoIP Validation)', url: 'https://wiki.metacubex.one/config/dns/#fallback-filter' },
      { title: 'RFC 1034 DNS CNAME (Canonical Name) Resolution Semantics', url: 'https://www.rfc-editor.org/rfc/rfc1034' },
    ],
    internalLinks: [
      { label: '配合了解 MosDNS v5 的流水线机制如何彻底拦截绕海', href: '/articles/openwrt-mosdns-v5-pipeline-integration/' },
      { label: '现代简化版 fake-ip-filter 替代百行过时名单用法', href: '/articles/fake-ip-filter-wildcard-and-geosite/' },
      { label: 'DNS 与路由真实性剖析专栏', href: '/network/dns-ipv6/' },
    ],
    faqs: [
      { q: '为什么我在上面例子里看到，用 `Redir-Host` 加上 `fallback-filter: geoip: true` 能靠真实 IP 精准救回所有国内新站不走代理，但前面几篇又那么推荐 `Fake-IP`？', a: '这就是网络工程里经典且无法完美兼得的 **Trade-off（权衡取舍）**：`Fake-IP` 的核心优势是“**零首包等待解析时间、绝不提前暴露海外域给国内探测、完全抵抗 ECH 嗅探盲区**”，缺点就是因为太快太直接不先查真实 IP 而容易把没被列表收录的新国内网站先扔给海外匹配 `MATCH,Proxy`；反之，`Redir-Host + fallback-filter/MosDNS` 能够拿着查到的真实 IP 对国内新站点一网打尽地保住直连，代价则是每个新海外域名的第一请求须先等远端加密解析完拿到真实 IP 才能建连（且要注意防止 CNAME 污染及浏览器 DoH/ECH 影响）。日常单机办公极简首选 `Fake-IP`，家里软路由装有高配 MosDNS 且特别在乎海量国产冷门网站/网盘绝不绕道的极客可考虑 Redir-Host 混合体系。' },
      { q: '为什么在 Mihomo 规则表最后明明写了 `GEOIP,CN,DIRECT` 放在 `MATCH,Proxy` 前面，开了 Fake-IP 却还是没帮我拦住一个未知国内小网站走代理？', a: '因为你打开 Fake-IP 时，浏览器问任何未进 `fake-ip-filter` 的域名都会瞬间拿到 `198.18.0.x`！由于客户端请求连接的是假 IP `198.18.0.x`，当请求流往下走到 `GEOIP,CN,DIRECT` 这行时，如果不触发核心再单独去反向发起一次真解析（或没有加 `no-resolve` 但目标已经是纯假地址内映射恢复原域名），该规则匹配不到真实大陆 IP 就会顺着落进最后一行 `MATCH,Proxy` 里了！所以定期更新最新版 `cn.mrs` 才是 Fake-IP 生态下防漏的关键。' },
    ],
  },
  {
    id: 'ART-172',
    slug: 'dns-doh3-http3-quic-support',
    title: 'DoH3 (DNS over HTTP/3) 与 DoQ 在代理核心中的延迟表现及 UDP 受限网络回退策略',
    summary: '深入测试与讲解新一代加密 DNS 传输协议 **DoH3 (`h3://`)** 与 **DoQ (`quic://`)** 在 Mihomo / sing-box 里的真身优势：看懂它们如何借 QUIC 消除 TCP 握手与队头阻塞实现超低首包响应，同时给出在酒店/公司屏蔽 UDP 时怎么写安全平滑降级备份。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/dns-ipv6/',
    diagramId: 'DIAG-26',
    primaryKeyword: 'DoH3 DoQ 代理配置',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '告别传统 DoH 背后的 HTTP/2 TCP 重传拖拽：认识 `h3://` 与 `quic://`',
        paragraphs: [
          '目前配置使用最广泛的加密 DNS 是传统 **DoH (DNS over HTTPS，基于 TCP/443 HTTP/1.1 或 HTTP/2)** 以及 **DoT (DNS over TLS，基于 TCP/853)**。虽然它们加密了解析过程，但在底层遇到微弱网络抖动或刚从空闲唤醒重连时，**依然带着传统 TCP 挥之不去的老毛病：重连需要一次完整 TCP 握手 + TLS 协商（多出往返延时），且哪怕多条域名查询挤在同条 HTTP/2 DoH 连接里也会遭遇单流队头阻塞（一条查询包丢了导致旁边十条域名等待重传！）**。',
          '为让加密 DNS 的首包响应耗时尽量逼近原生极速 UDP 53 端口，工业界正式推出了两条走 **UDP QUIC 通道** 的最新方案：**`DoQ` (DNS over QUIC，RFC 9250，通常跑在专门的 UDP `853` 端口，在配置里常以 `quic://` 开头)**，直接去掉一切冗长的 HTTP 包装把 DNS 报文放进独立的 QUIC 单向/双向流，做到各域名查询并行互不打架；以及 **`DoH3` (DNS over HTTP/3，走标准常见 HTTPS `UDP 443` 端口，配置前缀如 `h3://`)**，同时享受 HTTP/3 多路并发免阻塞与跟普通现代网站一模一样的 443 端口抗屏蔽伪装力！',
        ],
        bullets: [
          '延迟对比真实体感：在本地家宽无严重 UDP 限制的环境下，用 `h3://223.5.5.5/dns-query`（国内阿里公开支持 HTTP/3 DoH3！）或 `quic://dns.adguard-dns.com` 查询，热启动 0-RTT/1-RTT 下解析耗时常可比普通 DoH 快上 10–35ms 且在并发打开几十图床域名时丝毫不卡顿！',
          '核心配置协议前缀识别：注意在 Mihomo YAML 里启用 HTTP/3 加密 DNS 需精确写作 **`h3://...`** 而不是通用 `https://...`；而在 sing-box 1.12 新版本对象格式里则是 `"type": "h3"` 与 `"type": "quic"`！',
        ],
      },
      {
        heading: '在 Mihomo 中启用 `h3://` 国内 DoH3 与配合防 UDP 屏蔽的安全降级组合（YAML）',
        paragraphs: [
          '在公共 Wi-Fi、学校校园网或企业办公网，许多防火墙管理员依然极其偏激地直接**全面拉黑封死所有非标准出站 UDP（包括 UDP 853 甚至高带宽 UDP 443 QUIC！）**。如果配置里只孤零零填着 `quic://` 或 `h3://` 而没有任何标准 TCP DoH 备选兜底，到了受限网络下一秒全盘断网解不出半个域名！下面给出稳妥极致的“快慢双上游安全并行兜底策略”。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中并行混合配置极速 DoH3 (h3://) 与保命标准 TCP DoH (https://) 安全列表（YAML）',
          code: `dns:
  enable: true
  enhanced-mode: fake-ip
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  # 并发列表哲学：同时填入超快 UDP DoH3 (h3://) 与 100% 穿透公司防火墙的标准 TCP DoH (https://)
  # 谁最先安全吐出结果核心就瞬采谁；若酒店封死 UDP 443，https:// 自动无缝秒接兜底绝不断网！
  proxy-server-nameserver:
    - h3://223.5.5.5/dns-query
    - https://223.5.5.5/dns-query
    - https://1.12.12.12/dns-query`,
        },
      },
      {
        heading: '核心版本及端口兼容性检验提醒（排查配完报错不认 `h3://`）',
        paragraphs: [
          '使用前请花十秒核查这两处基础要求，免得报配置格式非法错误。',
        ],
        bullets: [
          '确认内核版本已包含 QUIC DNS 模块：早期老版 Clash/sing-box 或者极致瘦身到剔除了 `with_quic` 编译标签的微型路由器安装包可能不支持 `quic://` 或 `h3://`，请先确认内核是完整标准编译版；另外目前阿里云 `223.5.5.5` 已明确支持基于标准 IP TLS 认证的 `h3://223.5.5.5/dns-query`，而腾讯 `1.12.12.12` 主打稳健高速标准 `https://`，搭配使用最为互补。',
          '切记不要在未通代理前对境外 DoQ 853 强行直连发包：跟 `https://dns.google` 同理，境外 DoQ（如 `quic://dns.adguard-dns.com:853`）在国内直接发送几乎必受严重阻断或跨海丢失，应确保海外查询遵循代理通道或借高可用 Fake-IP 让节点当地解析！',
        ],
      },
    ],
    references: [
      { title: 'IETF RFC 9250: DNS over Dedicated QUIC Connections (DoQ)', url: 'https://www.rfc-editor.org/rfc/rfc9250' },
      { title: 'Mihomo DNS Upstream Protocols Reference (https:// vs h3:// vs quic://)', url: 'https://wiki.metacubex.one/config/dns/' },
    ],
    internalLinks: [
      { label: '配合用 kdig 现场测一测你家里 DoH / DoQ / DoH3 到底几毫秒', href: '/articles/kdig-dig-trace-doh-doq-latency-test/' },
      { label: '如果机场代理本身没带 UDP 转发能力，如何防止 DoQ 走代理失效', href: '/articles/discord-rtc-connecting-voice-udp/' },
      { label: 'DNS 解析与网络深度诊断专题', href: '/network/dns-ipv6/' },
    ],
    faqs: [
      { q: '为什么我在 `nameserver` 里写着 `https://1.1.1.1/dns-query#Proxy` 想通过我的机场节点发 DoH 查询，一旦换成 `quic://dns.adguard-dns.com#Proxy` 或者 `h3://1.1.1.1/dns-query#Proxy` 就查不出来？', a: '因为想让一条基于 UDP QUIC 的 `quic://` 或 `h3://` 穿过你的代理隧道到达远端加密 DNS，前提是**你选中的那个机场节点本身必须彻底开通并转发支持了 UDP 流量（`udp: true`）**！只要核心或对应节点关闭了 UDP 转发、或者所在服务器安全组禁掉了出站 UDP 853/443，任何依赖 UDP 的 `h3/quic` 穿代理查询全部会静默失败——而走常规 TCP 443 的 `https://` DoH 则对全天下所有节点百分之百畅通无阻！' },
      { q: '同时写进去 `h3://223.5.5.5/dns-query` 和 `https://223.5.5.5/dns-query` 到同一个 DNS 服务器上，岂不是每次查国内域名都要发出两份一模一样的查询请求浪费流量？', a: '单次 DNS 查询报文仅仅只有约 `60–150` 字节，加上极其轻量化的连接复用后发一次不到千分之一兆，对宽带几乎算 0 消耗；如果十分介意并发加倍请求、只在绝对确信当前居家环境稳通 UDP 443 的台式软路由上单留 `h3://` 并在 `fallback` 或备线再写 `https://` 也是极佳精简调优。' },
    ],
  },
  {
    id: 'ART-173',
    slug: 'reverse-traceroute-return-path-asymmetry',
    title: '什么是非对称路由（去程直连、回程走 CN2 GIA）？为什么单向路由追踪看不出回程',
    summary: '互联网路线并非火车铁轨那样原路去原路回！彻底剖析令无数网络新手与自建探险家踩大坑的 **非对称路由（Asymmetric Routing）** 机制：为何你在家里用 `traceroute` 查出一台节点走拥堵普通 163 路线绝望放弃，却忽略了它回程拉视频走的是真正精品 CN2 GIA 或 9929（反之亦然）！',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C5',
    hubPath: '/network/bgp-lines/',
    diagramId: 'DIAG-23',
    primaryKeyword: '回程路由 非对称路由',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'langwang'],
    sections: [
      {
        heading: '去程只决定“敲门请求”，回程才决定“你看的 4K 视频与网页到底卡不卡”',
        paragraphs: [
          '在互联网 BGP 路由选择世界里，每一台沿途路由器在转发出包裹时只顾着看**目的地（Destination IP）往哪走最省钱或最短路径**，它根本不管这个连接当初是怎么走到这儿来的！这就造就了互联网极为普遍的常态——**非对称路由（Asymmetric Routing）：从你家发往海外服务器的「去程路径（Outbound）」，与海外服务器把海量大文件传回你家电脑的「回程路径（Return Path）」完全可以走在两张南辕北辙的不同跨国线路之上！**',
          '这种分离在跨境网络里对带宽体感影响天差地别！你想想平时上网的真实流量比例：你点击一下网页或者向 AI 发一句提问、按一下播放键的 **去程上行包** 加起来才区区几百字节到几 KB；而服务器随后倾泻回来给你的完整高清图片、4K 视频切片、代码仓库的 **回程下行包** 占了整个流量的 **90%–98% 以上**！哪怕一条线路去程走极其普通略绕的 `163` / `4837` 出去，只要它返回国内时候果断切进了 **精品 `CN2 GIA (59.43.*)`、`9929` 或 `CMIN2`** 护送回来（业界常说的“去程普通直连、三网回程精品 GIA”高性价比配置），你晚高峰看视频拉文件的实际体照样稳得一塌糊涂！反之，如果某黑心卖家搞了“去程勉强走 CN2 让你用国内电脑 `tracert` 一看骗过眼睛，真正传回大数据的回程却偷偷走回廉价拥堵普通 163/绕美 NTT”，那你晚上用起来照样卡成 PPT！',
        ],
        bullets: [
          '破解单向追踪视野盲区：**从自己家用电脑跑 `tracert` / `nexttrace <目标IP>` 看到的百分之百只有「去程路由」！** 你永远无法用单向家用电脑发出的 `traceroute` 看见服务器发回来究竟走的是哪根海缆哪家运营商！',
          '真核查“双程”方法：必须由目标机房服务器那端（或者借助机房公开提供给外部测试的 Looking Glass 工具反向输入你家的当前公网 IP），发起反向 `traceroute` 才能亲眼看到货真价实的回程真相！',
        ],
      },
      {
        heading: '借助自建测试端或公开 Looking Glass 验证真实回程路径方法',
        paragraphs: [
          '当你在评测自建节点、验证某商业服务宣称的“三网回程精品线路”时，运行以下反向测试流即可把“单程谎言”彻底拆穿。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '在海外节点端反向运行 NextTrace 核查抵达国内三网真实回程路由特征（Bash）',
          code: `# 注意：下列命令必须登录【远端目标节点机器】或在机房官方 Looking Glass 页面执行！
# 将 <YOUR_HOME_PUBLIC_IP> 替换为你当前家里宽带直连查出来的真实公网 IPv4（或当地三大运营商核心测试点IP）

# 使用 NextTrace 指定 TCP 443 模式精确反查回程落进国内哪条骨干网 (识别 59.43.* / 218.105.* / 221.183.*)
nexttrace --tcp --port 443 <YOUR_HOME_PUBLIC_IP>

# 判断标准示例：
# 若进入国内第一跳直接跨入 59.43.x.x (AS4809 CN2 GIA) 或 218.105.x.x (AS9929) 直奔你的省份 = 货真价实精品回程!`,
        },
      },
      {
        heading: '理解非对称路由对于家庭多网口旁路由防火墙的额外警示',
        paragraphs: [
          '值得一提的是，“非对称路由”不仅存在于跨国运营商光缆之间，一模一样的原理也正是搞死很多家庭路由器配置非对称掉包的祸首！',
        ],
        bullets: [
          '内网同构比照：当家里群晖 NAS 出站直接走主路由而回包拐进旁路由时，主路由和旁路由自己携带状态防火墙看不见另一半对话的 `SYN-ACK`，直接当成非法残留包拦截抛弃！外部公网核心网关一般无状态路由转发不怕非对称，但你**自己家里的有状态 NAT/防火墙（尤其是带代理规则拦截网关）绝不容忍内网非对称路径**！',
          '专线机场选型启示：对于使用如 Core 20 家这种成熟商业专线机场（#1 环球梯 / #11 闪跃 等）的消费者来说，机场端直接运行闭合专网内环双向转发（国内入口 <-> 跨境物理专线 <-> 落地机），本身天然保证高稳定性，普通人已不再需要像搭公网直连自建 VPS 那样天天盯着单边回程路由费脑筋。',
        ],
      },
    ],
    references: [
      { title: 'Cloudflare Learning: Asymmetric Routing & BGP Path Selection', url: 'https://www.cloudflare.com/learning/network-layer/what-is-bgp/' },
      { title: 'NextTrace Documentation: Reverse Route & Carrier Identification', url: 'https://github.com/nxtrace/NTrace-core' },
    ],
    internalLinks: [
      { label: '如果本地测试出现假丢包误解，看懂 MTR TCP 443 vs ICMP 差异', href: '/articles/mtr-tcp-443-vs-icmp-false-loss/' },
      { label: '家里旁路由导致群晖 NAS DDNS 失效的同源非对称路由修复', href: '/articles/synology-dsm7-ddns-reverse-proxy-conflict/' },
      { label: '电信三大跨境平面（163 vs CN2 GT vs CN2 GIA）详细辨认法', href: '/articles/chinanet-163-vs-cn2-gt-vs-cn2-gia/' },
    ],
    faqs: [
      { q: '为什么我在网上看到有些人买公网 VPS 的时候强调“去程走绕路没关系，回程必须 CN2 GIA / 9929”，既然去程不卡吗？', a: '准确来说去程如果实在太极端（比如直接去程丢包率 30% 导致你连按播放键发个几十字节指令的 `SYN` 都发不到对面、甚至鼠标按键响应迟滞 400ms），那当然一样没法用！所谓“去程要求相对宽容、回程决定生死”是指只要去程能保住丢包率极低（延迟在 150ms 内正常握手顺畅且不要经常掉包），真正扛大流量的高清视频推送全部压在回程上；如果连去程都堵到重传不断那同样整体崩溃。' },
      { q: '我用了普通专线机场，怎么知道机场给我的香港节点回来我家走得好不好？', a: '因为你用商用商业专线机场走的是固定加密内网通道（即 **物理专线两端直接可控来回双向都在内部闭环光路过境，然后再由同一台国内三网 BGP 入口服务器回传进你家宽带**），你只需要直接体验晚高峰 21:00 在这个机场节点拉一个大文件或看 4K 流畅曲线、再用 `curl` 看真 TTFB 时延稳定性即可，压根不存在普通公网直连机器那种“去走电信回来却绕欧”的失控乱跳！' },
    ],
  },
];
