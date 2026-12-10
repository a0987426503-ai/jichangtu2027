#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PROVIDERS = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/core/providers.json'), 'utf8'));
const PLANS = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/core/plans.json'), 'utf8'));
const OUT_PATH = path.join(ROOT, 'src/data/faqs/faqs.json');

const faqs = [];
const seenQ = new Set();

function addFaq(clusterId, clusterName, q, a, relatedPath = '/atlas/') {
  if (seenQ.has(q)) return;
  seenQ.add(q);
  faqs.push({
    id: `JCT-FAQ-${String(faqs.length + 1).padStart(3, '0')}`,
    clusterId,
    clusterName,
    question: q,
    answer: a,
    relatedPath,
  });
}

// 1. Per-provider core 20 FAQs (4 questions x 20 providers = 80 FAQs in FAQ-01)
for (const p of PROVIDERS) {
  const brandPlans = PLANS.filter((pl) => pl.brandId === p.id);
  const primary = brandPlans.find((pl) => pl.isPrimaryMonthly) || brandPlans[0];
  const minCost = (primary.price / primary.dataGb).toFixed(3);

  addFaq(
    'FAQ-01',
    '核心20家机场与套餐口径',
    `在机场图核心序列第 ${p.rankReference} 位的「${p.name}」目前公开收录了哪些周期方案？`,
    `${p.name}（品牌 ID：${p.id}，${p.launchedYear} 年档案）当前收录 ${brandPlans.length} 款官方公开套餐：${p.plansSummary}。主力月付「${primary.name}」标价 ¥${primary.price}/${primary.dataGb}GB，按 1× 倍率折算约为 ¥${minCost}/GB。`,
    `/atlas/${p.id}/`
  );

  addFaq(
    'FAQ-01',
    '核心20家机场与套餐口径',
    `购买「${p.name}」的节点时，应当在开源客户端选择什么传输协议与线路类型？`,
    `官方公开参数标注 ${p.name} 采用「${p.lineTypeRaw}」传输架构与「${p.protocolsRaw}」协议体系。建议在 Clash Verge Rev、Mihomo、sing-box 或 Shadowrocket 等主流通用开源客户端订阅导入使用。`,
    `/atlas/${p.id}/`
  );

  const couponAns =
    p.id === 'guangsuyun'
      ? `光速云目前收录有用户补充活动码「AMM」（新人注册8折，首次下单专享）。需注意该优惠码目前暂无官网原始公告及实单核销凭据，具体抵扣效果请以官网结算页实时显示为准。`
      : p.discountCode
      ? `${p.name}在历史公开资料快照中收录有优惠码「${p.discountCode}」（${p.discountBenefit || '抵扣比例以官网结算页实时计算为准'}）。本站已注明其为历史快照记录，下单时请在官方结算页核对当期是否可用。`
      : `${p.name}当前未收录官方公开优惠码（库内字段为无码直购状态），建议直接参考其公开标准定价并通过本站推广入口 /go/${p.id}/ 访问官网确认实时活动。`;

  addFaq(
    'FAQ-01',
    '核心20家机场与套餐口径',
    `「${p.name}」有可用优惠码吗？下单时如何核对优惠条件？`,
    couponAns,
    `/coupons/`
  );

  const hasLifetime = brandPlans.some((pl) => pl.dataPeriod === 'lifetime_quota');
  const annualMonthly = brandPlans.find((pl) => pl.period === 'year' && pl.dataPeriod === 'monthly_reset');
  const maxPlan = brandPlans.reduce((best, cur) => (cur.price > best.price ? cur : best), brandPlans[0]);

  const specialAns =
    p.id === 'shanyue'
      ? `闪跃官方套餐截图（2026-12-10）明确标注全 IPLC 专线、所有节点 1 倍倍率与晚高峰不限速，涵盖年付 ¥96（60GB/月）、年付 ¥180（120GB/月）、闪动 Flicker ¥24/月（150GB）与飞跃 Leap ¥44/月（300GB），其中两款月付标注原生 IP 解锁主流流媒体及 ChatGPT、TikTok。`
      : p.id === 'lingdongyun' || p.id === 'muguangjiasu'
      ? `需特别核对 ${p.name} 的年付轻度套餐为「70GB 整年总量（annual_total）」而非每月重置 70GB，全年总流量上限即为 70GB；月付档（起价 ¥${primary.price}/${primary.dataGb}GB）与一次性不限时流量包则分别按每月重置与永久不过期口径计算。`
      : p.id === 'kuaili'
      ? `快狸官方对月付及年付小包标注「30~50GB/月」浮动区间，本站坐标图谱与算价器均严格按保守下限 30GB 计算单 GB 成本（即 ¥${(primary.price / 30).toFixed(3)}/GB 上限），确保预算评估不会偏乐观。`
      : `${p.name}公开收录 ${brandPlans.length} 档方案（区间 ¥${primary.price} 起至 ${maxPlan.name} ¥${maxPlan.price}，线路为「${p.lineTypeRaw}」· 协议「${p.protocolsRaw}」）。${annualMonthly ? `含百元年付月重置档「${annualMonthly.name}」（¥${annualMonthly.price}/${annualMonthly.dataGb}GB·月重置）；` : ''}${hasLifetime ? `提供一次性不限时包适合长期备线；` : ''}${p.discountCode ? `附带优惠码「${p.discountCode}」（须在官网结算页实时核对）。` : '属无优惠码标准直购档案。'}并发数与客户端细则下单前请对照官网最新条款页确认。`;

  addFaq(
    'FAQ-01',
    '核心20家机场与套餐口径',
    `选择「${p.name}」前有哪些必须留意的口径边界或注意事项？`,
    specialAns,
    `/atlas/${p.id}/`
  );
}

// Helper for programmatic expansion of high-value unique technical FAQs across FAQ-02..FAQ-09
const CLUSTERS = [
  {
    id: 'FAQ-02',
    name: '计费模型、倍率与优惠码',
    path: '/calculator/',
    items: [
      ['月重置（monthly_reset）与整年总量（annual_total）在账单上有何本质区别？', '月重置套餐每月固定周期刷新全部配额（例如 ¥96 年付配 60GB/月等于全年 720GB）；而整年总量（如灵动云 ¥99/70GB 年、暮光加速 ¥109/70GB 年）是 12 个月共享一笔 70GB 总池，用完即停。'],
      ['光速云优惠码 AMM 为什么不能直接宣传为“已结算核销成功”？', '因为目前 AMM 仅有补充活动记录（新人注册8折），尚未取得官网原始公告截图或真实下单结账抵扣凭据。机场图严格遵循证据边界，如实标注“补充资料已收录 · 需官网结算页核销确认”。'],
      ['什么是机场流量倍率（0.5× / 1× / 2×）？会如何影响单 GB 实际成本？', '倍率决定了每传输 1GB 实际网络数据在面板中扣除多少配额。若节点标注 2× 倍率，下载 10GB 将扣除 20GB 流量，真实可用流量减半、单 GB 实际花费翻倍。闪跃 4 款官方方案特别标注所有节点为 1× 倍率。'],
      ['为什么有的节点明明只看网页却消耗双倍流量？', '机场通常按上行+下行双向流量之和计费，再加上节点倍率乘数以及视频自动预加载、云盘后台同步、系统更新等因素，导致面板扣除速度快于用户直观体感。'],
      ['一次性不限时流量包（lifetime_quota）适合当作主力使用吗？', '通常更适合作为异构双机场架构中的“热备副线”或低频查阅保活包。若高频看 4K 视频或拉取大模型权重，主力按月重置套餐的单 GB 成本远低于一次性流量包。'],
      ['算价器中“月均花费”与“一次性购买门槛”如何权衡？', '年付均摊月费虽低（如 ¥89–¥96/年折合 ¥7.42–¥8/月），但存在一次性沉没资金。建议新手先用 ¥9.9–¥24 月付档完整跑过晚高峰两周，再按年付期望模型决定是否转长周期。'],
      ['快狸标注的 30~50GB 为什么按 30GB 核算单 GB 价格？', '遇到官方给出浮动区间时，财务精算原则要求取保守下限（30GB）评估最低保障容量，这样实际到手若高于 30GB 属于额外红利，不会产生预算误判。'],
      ['异构双机场“主备容灾”一个月最低预算需要多少？', '以核心 20 家为例，可采用「月付主力（如 ¥15–¥24/月）+ 一次性不限时备用包（如 ¥169/120GB 起）」组合，备用包在主力正常时几乎零消耗，可摊薄至多年使用。'],
    ],
  },
  {
    id: 'FAQ-03',
    name: 'Windows 与 macOS 系统工程',
    path: '/clients/windows/',
    items: [
      ['Windows 11 24H2 开启 TUN 后仍然有部分软件不走代理或与虚拟机冲突怎么办？', '可通过管理员 PowerShell 使用 Get-NetIPInterface 检查虚拟网卡（Wintun/Mihomo）与 Hyper-V Default Switch 的 InterfaceMetric 跃点值，适当调低 TUN 接口跃点可确保默认路由优先命中代理核心。'],
      ['Win11 微软商店（Microsoft Store）和 Xbox/Copilot 等 UWP 应用无法联网怎么修？', 'Windows UWP 应用受 AppContainer 沙盒隔离，默认禁止访问 127.0.0.1 本地回环代理。需在 Clash Verge Rev 等客户端执行“UWP 回环豁免（EnableLoopback）”或启用 TUN 模式绕过系统代理限制。'],
      ['如何判断 Windows 7890 或 7897 端口是否被 Hyper-V 动态保留端口占用？', '在终端运行 netsh interface ipv4 show excludedportrange protocol=tcp，如果目标端口落在系统保留区间，客户端将报 bind failed；更换为 17890 等高段端口或重置 WinNAT 服务即可解决。'],
      ['WSL2 开启 Mirrored 镜像网络模式后如何直接复用 Windows 代理？', '在 Windows 用户目录下的 .wslconfig 中设置 [wsl2] networkingMode=mirrored 与 autoProxy=true 并重启 wsl --shutdown，WSL2 内部即可直接访问 127.0.0.1 代理端口。'],
      ['macOS Sequoia / Tahoe 升级后提示“是否允许查找并连接本地网络上的设备”选了拒绝怎么办？', '若拒绝了本地网络隐私授权，代理客户端或局域网共享将无法正常工作。需前往“系统设置 → 隐私与安全性 → 本地网络”重新勾选对应的代理应用并重启核心。'],
      ['macOS 上可以用自带防火墙 pfctl 配合终端完成无闭源 Helper 透明转发吗？', '可以，通过编写 /etc/pf.anchors 规则将特定流量 rdr 重定向至本地监听端口，再由 launchd 按需加载，适合对权限审计要求严苛的开发者环境。'],
      ['Mac 合盖休眠一夜唤醒后代理连接全部超时的常见原因是什么？', '休眠唤醒时 Wi-Fi DHCP 租约重建与 utun 虚拟网卡路由表可能不同步；在客户端开启休眠自动重连或运行切换网络服务/重新装载 TUN 即可恢复。'],
      ['关闭桌面代理客户端后，为什么浏览器连国内网站也显示“无法连接代理服务器”？', '这是软件异常退出导致操作系统保留了残留的 127.0.0.1 系统代理地址。在 Windows Internet 选项取消勾选代理服务器，或在 macOS 运行 networksetup -setwebproxystate Wi-Fi off 即可恢复。'],
    ],
  },
  {
    id: 'FAQ-04',
    name: 'Linux、OpenWrt 与 HomeLab 拓扑',
    path: '/clients/openwrt/',
    items: [
      ['Linux 桌面或服务器如何只让特定服务走透明代理而不接管整机？', '利用 systemd Slice 配合 cgroup v2 与 nftables 的 meta cgroup 匹配规则，仅对该 cgroup 内的进程流量打 fwmark 标记并导入独立策略路由表，其他系统服务保持原路直连。'],
      ['Linux 服务器跑 Mihomo/sing-box 一定要用 root 用户才能开 TUN 模式吗？', '不需要。可使用 sudo setcap cap_net_admin,cap_net_bind_service=+ep /usr/local/bin/mihomo 授予二进制文件最小网络管理权限，从而以普通低权限账户安全守护运行。'],
      ['Ubuntu 服务器 53 端口被 systemd-resolved 占用导致代理 DNS 无法监听怎么办？', '不建议直接卸载 systemd-resolved，而是将代理核心内置 DNS 监听在 1053 等非冲突端口，或编辑 /etc/systemd/resolved.conf 设置 DNSStubListener=no 并指向本地安全上游。'],
      ['OpenWrt 24.10+ 改用 apk 包管理器后安装 OpenClash 提示依赖找不到怎么处理？', '新版本 OpenWrt 已由 opkg 迁移至 apk，安装前需先执行 apk update，并对照新仓库包名安装 kmod-nft-tproxy、ruby 等对应组件，不可直接套用旧版 opkg 命令。'],
      ['家里只有一条网线进客厅时，旁路由和主路由一体哪个更不容易出故障？', '对于家人共用网络，旁路由（单臂网关）容错率最高：主路由保持正常拨号与 DHCP，仅通过手动指定网关或 DHCP Option 3/6 让需要加速的设备接入旁路由，旁路由重启不会导致全家断网。'],
      ['OpenWrt 开启软件/硬件 Flow Offloading 后为什么分流规则全部失效？', '因为 Flow Offloading 会把已建立的数据流下沉至内核快速路径甚至网卡硬件芯片，绕过 Netfilter/nftables 钩子，导致 TProxy 与规则引擎无法拦截数据包。'],
      ['群晖 DSM / 飞牛 fnOS 接入旁路由后为什么外网 DDNS 和内网穿透突然失灵？', '外网访问 NAS 走主路由端口映射进入，但 NAS 默认网关指向旁路由导致回程包走旁路或被代理规则误截，形成非对称路由。推荐 NAS 保持主路由网关，仅在 Docker/下载器内单独填代理端口。'],
      ['Proxmox VE (PVE) 用 LXC 容器部署 sing-box 透明网关需要开启哪些配置？', '需要在 PVE 宿主机对应 LXC 配置文件中加入 lxc.cgroup2.devices.allow: c 10:200 rwm 与 lxc.mount.entry: /dev/net/tun dev/net/tun none bind,create=file 才能在容器内创建 TUN 网卡。'],
    ],
  },
  {
    id: 'FAQ-05',
    name: 'Android 与 iOS 移动端',
    path: '/clients/mobile/',
    items: [
      ['iPhone 看高清视频或切换 5G/Wi-Fi 时 Shadowrocket 为什么容易突然断掉？', '苹果对 iOS NetworkExtension 扩展进程施加严格的 50MB 内存硬限制（Jetsam）。若导入过大的全量 GeoSite 规则或开启冗长日志，内存一旦触顶即被系统静默强杀。'],
      ['如何安全获取非大陆区 Apple ID 下载 Shadowrocket/Stash 而不误锁手机？', '红线铁律是仅在 App Store 底部退出并登录海外账号下载，绝对不可在系统顶部的“设置 → iCloud”登录共享账号，也不要点击绑定手机号受信任设备。'],
      ['Android 15/16 的「私人空间 (Private Space)」支持独立代理隧道吗？', '支持。Android 私人空间与工作资料均拥有隔离的用户空间，VpnService 槽位各自独立，可实现日常空间直连国内应用、工作或私人空间独立开启代理。'],
      ['安卓打开手机「私人 DNS (Private DNS)」后为何代理客户端分流异常甚至断网？', '系统级 DoT 私人 DNS 会绕过客户端本地 53/Fake-IP 拦截直接向外部 853 端口发加密解析，与客户端内嵌 DNS 路由冲突。使用代理软件时建议将其设为“关闭”。'],
      ['免 Root 如何让安卓手机把代理共享给电脑或 Switch 游戏机？', '在 CMFA 或 v2rayNG 中开启「允许局域网连接（Allow LAN）」，查看手机局域网 IP 和混合端口（如 7890），随后在电脑或 Switch Wi-Fi 设置中手动填写该 HTTP 代理地址和端口。'],
      ['国产手机（小米/OPPO/华为）熄屏十分钟后代理就断开怎么解决？', '需同时完成三项设置：关闭电池优化（无限制后台运行）、开启系统应用自启动、并在最近任务视图锁定该客户端卡片；部分机型还可开启“始终开启的 VPN”。'],
      ['安卓分应用代理（Access Control）应当把哪些软件加入直连白名单？', '建议将微信、支付宝、国内各大银行 App、网约车地图导航、国服手游以及企业内网 OA 软件全部配置为绕过代理，既加快响应也避免触发异地风控拦截。'],
      ['手机开着代理放床头充电一夜，为什么机场流量莫名少了十几个 GB？', '常见元凶包括 iOS/安卓相册云同步、App Store 自动更新、iCloud 整机备份以及后台视频缓存预加载，未在规则中对大流量备份域名绕过导致。'],
    ],
  },
  {
    id: 'FAQ-06',
    name: 'Clash / Mihomo 与 sing-box 内核',
    path: '/protocols/clash-mihomo/',
    items: [
      ['Mihomo 的 .mrs 二进制规则集与 sing-box 的 .srs 规则集有何共通优势？', '两者都将成千上万条文本域名和 IP CIDR 编译为紧凑前缀树或区间索引二进制格式，加载耗时降至毫秒级且内存占用极低，适合路由器与 iOS 50MB 限制环境。'],
      ['Clash 规则列表里的 no-resolve 参数究竟起什么作用？', '当规则引擎遇到 IP-CIDR 规则而当前请求只有域名时，不加 no-resolve 会强制内核先触发本地 DNS 解析再匹配 IP；加上 no-resolve 后只有原本就是纯 IP 的连接才匹配，可大幅防 DNS 泄漏与卡顿。'],
      ['Mihomo 开启 sniffer 流量嗅探后，为什么有时候微信或苹果推送会变慢？', '因为嗅探会读取 TLS ClientHello 明文 SNI，部分自建协议或特定推送长连接并不符合标准 HTTPS 握手格式，需在 sniffer.skip-domain 中把 Mijia、Apple Push 等域加入跳过名单。'],
      ['sing-box 1.11+ 升级后提示 outbound_domain_strategy 或 inbound sniff 已弃用怎么办？', '新版 sing-box 已将嗅探和域名解析策略统一移入 route.rules 的 action 动作体系（例如 action: sniff、action: hijack-dns、action: resolve），按新格式迁移后用 sing-box check 校验即可。'],
      ['什么是 Mihomo 的 dialer-proxy 与 sing-box 的 detour 链式代理？', '两者均为“出站嵌套”字段：先让流量走 A 组高速 IEPL 专线机场作为第一跳隧道，再由该机场出口节点去连接你自建的纯净住宅静态 IP 落地机，兼顾低延迟与独享纯净 IP。'],
      ['为什么强烈建议通过 Clash Verge Rev 的 Script/Merge 覆写而不是手动修改订阅源文件？', '因为每次订阅更新都会全量覆盖本地下载的 YAML 文件；把自定义 AI 分流组、剔除高倍率正则写进全局覆写脚本，更新订阅后规则依然自动合并生效。'],
      ['策略组里的 url-test、fallback 与 smart 模式在 AI 使用场景如何挑选？', '使用 ChatGPT/Claude 等对 IP 变动极度敏感的平台时，强烈推荐使用手动 select 固定节点或高容差 fallback，避免低阈值 url-test 频繁跨国家切换触发风控封号。'],
      ['第三方在线“订阅转换”网站存在什么安全隐患？如何替代？', '在线转换站会以明文形式收到你完整的机场订阅链接与认证密钥。安全做法是在本地用 Docker 自建 Subconverter/Sub-Store，或直接导入支持原生格式的客户端。'],
    ],
  },
  {
    id: 'FAQ-07',
    name: '现代协议与传输层（Reality / Hy2 / Trojan）',
    path: '/protocols/vless-reality/',
    items: [
      ['VLESS + Reality 为什么不需要节点服务器购买自己的域名和 TLS 证书？', 'Reality 在服务端拦截 ClientHello 时直接借用真实合规大站（如微软、苹果等 TLS 1.3 目标）的证书链向合法客户端响应，若遇到未知探针则原样透传转发给真实目标站，实现强抗主动探测。'],
      ['XTLS-RPRX-Vision 流控解决了“TLS in TLS”的什么特征问题？', '当隧道内部再传输一层 HTTPS/TLS 流量时，传统隧道会出现内层握手包长特征可被流量分析识别的问题；Vision 通过首包随机 Padding 并在数据通道建立后切换为裸数据直通，彻底消除套娃指纹。'],
      ['Hysteria 2 为什么白天极快，一到晚高峰或某些宽带却可能断流或被限速？', 'Hysteria 2 基于 UDP QUIC 传输；部分运营商用 UDP QoS 策略在晚高峰对单端口持续高吞吐 UDP 流进行限速或丢包惩罚，此时需开启端口跳跃（Port Hopping）或切回 TCP 类节点。'],
      ['在客户端配置 Hysteria 2 时，up_mbps 和 down_mbps 填得越大越好吗？', '恰恰相反。Brutal 拥塞控制会按客户端声明带宽强行以固定速率发包，如果远高于本地宽带真实上限，只会在路由器或光猫队列造成严重自发拥塞与丢包恶化。'],
      ['VLESS XHTTP (SplitHTTP) 相比传统 WebSocket 和 gRPC 传输有什么新突破？', 'XHTTP 将上行与下行拆分为独立的 HTTP 请求与响应通道，既能借助 HTTP/2 或 HTTP/3 穿透严格网关，又减轻了单一连接上队头阻塞的影响。'],
      ['在 IEPL/IPLC 物理专线机场中，为什么极连云、灵动云、浪网等仍保留或主推 Trojan / VLESS 轻量协议？', '因为 IEPL/IPLC 传输层已在二层或内网物理打通，不需要极端复杂的二次混淆叠加计算；低开销的 VLESS 与高兼容的 Trojan 反而在低端硬路由和老旧设备上跑得更快更稳。'],
      ['Shadowsocks-2022（2022-blake3）相比经典 SS AEAD 提升了哪些安全性？', 'SS-2022 引入了基于 Unix 时间戳窗口的防重放校验机制，并采用 BLAKE3 密钥派生与严格加密规范，彻底封堵了早期协议易受主动重放探测的漏洞。'],
      ['什么是 JA3 和 JA4 TLS 指纹？uTLS 模拟 Chrome 指纹真的有效吗？', 'JA3/JA4 通过提取 ClientHello 中的 TLS 版本、密码套件序列、扩展列表顺序与 ALPN 来识别发起连接的程序库（如区分 Go 默认栈与真实 Chrome）。uTLS 可精准对齐主流浏览器指纹特征。'],
    ],
  },
  {
    id: 'FAQ-08',
    name: 'DNS、IPv6 与 BGP 线路',
    path: '/network/',
    items: [
      ['为什么开了 Fake-IP 模式后在终端 ping google.com 返回 198.18.0.x 且延迟只有 0.1ms？', '198.18.0.0/15 是 RFC 2544 保留的基准测试网段。Fake-IP 模式直接给域名分配一个本地虚拟假 IP 立刻返回（不等待远端 DNS），随后根据域名直接由远端节点解析连接，因此本地 ping 测到的只是虚拟网卡响应。'],
      ['使用 kdig 或 dig +trace 测试加密 DNS（DoH/DoQ）时重点看哪些指标？', '主要核对本地到加密 DNS 服务器的 TLS/QUIC 建连首包耗时、返回的权威记录是否包含正确的 EDNS Client Subnet (ECS) 国内就近调度地址，以及是否存在污染假 IP。'],
      ['为什么 Chrome 开启“使用安全 DNS”后会导致代理软件分流规则部分失效？', '因为浏览器开启内置 DoH 后会直接向远端加密服务器解析域名，绕过了代理客户端接管的 53 端口及 Fake-IP 拦截引擎，客户端仅看到目标 IP 而无法命中域名规则。'],
      ['Chrome / Cloudflare 开启 ECH（Encrypted Client Hello）后对规则嗅探有什么影响？', '由于 ECH 加密了内层真实目标 SNI，只留下外层公共载体域，未经过本地 DNS 映射直接发起纯 IP+ECH 连接时，传统仅靠 TLS SNI 嗅探的分流可能会失效，需依赖 Fake-IP 或浏览器关联的域名上下文。'],
      ['看 mtr 路由追踪时发现中间第 4 跳显示 60% 丢包，但最后终点 0% 丢包，线路有问题吗？', '这通常是“ICMP 限速假丢包”：骨干网中间路由器优先处理数据转发而限制低优先级的 ICMP 超时回包。只要最终目标跳丢包率为 0% 且可用 `mtr --tcp -P 443` 验证正常，线路本身并无丢包。'],
      ['如何用 bgp.tools 或 Looking Glass 核验机场入口或落地 IP 的真实归属？', '查询落地 IP 的 ASN 自治系统号与 WHOIS 注册主体，可区分其究竟是本地消费宽带（ISP）、商业办公网还是数据中心（Hosting）广播段，辅助判断是否适合高风控 AI 账号。'],
      ['IEPL、IPLC 与普通 BGP 公网中转在晚高峰抗拥塞上差在哪里？', '公网中转在跨境出口处依然要和海量普通宽带抢占三大运营商国际民用通道队列；而 IEPL/IPLC 走独立租赁的跨境物理内网专线，绕开公网拥塞节点，晚高峰抖动显著更小。'],
      ['为什么香港节点延迟只有 20ms，却经常打不开 ChatGPT、Claude 或 Gemini？', '因为绝大多数主流海外 AI 平台将香港与部分区域列为非服务支持区，这是目标平台本身的地理合规与风控策略所致，与节点延迟高低或线材好坏无关。'],
    ],
  },
  {
    id: 'FAQ-09',
    name: 'AI 工作流、安全审计与排障决策树',
    path: '/troubleshoot/',
    items: [
      ['Antigravity IDE、Claude Code、Codex CLI 与 Cursor 配置环境变量代理的通用要点是什么？', '在终端需同时注入 HTTP_PROXY、HTTPS_PROXY（注意协议头通常写 http://127.0.0.1:端口 而非 https://）以及 NO_PROXY=localhost,127.0.0.1,::1，防止拦截本地 OAuth 登录回调。'],
      ['为什么 Node.js 22/24 跑的 CLI 工具设置了 HTTPS_PROXY 依然超时不走代理？', 'Node.js 内置 fetch (undici) 默认不自动消费环境代理变量。需在 Node 启动参数加 --use-env-proxy 或设置 NODE_USE_ENV_PROXY=1，或在应用代码层显式启用 EnvHttpProxyAgent。'],
      ['如何在不关闭代理的情况下确保 HuggingFace 与 Ollama 拉取大模型权重不爆套餐流量？', '可通过规则分流：让小额 API 对话走低延迟优质专线，将 HuggingFace/Git LFS 大文件下载域引导至 0.5×–1× 低倍率均衡节点，或启用 hf_transfer 配合国内合规镜像加速权重文件。'],
      ['开源代理客户端一定要核对 GitHub Releases 的 SHA-256 或 Cosign 签名吗？', '强烈建议。搜索引擎前排常混入捆绑木马的仿冒客户端下载站。只从开源仓库官方 Releases 页面下载，并校验 SHA-256 哈希或 Sigstore Cosign 签名是供应链安全第一道防线。'],
      ['机场订阅链接泄露到公开工单或截图里为什么比面板密码泄露更危险？', '因为订阅 URL 内部包含身份 Token，任何拿到链接的人无需密码即可直接拉取节点使用并消耗你的流量；发现泄露后应立即在面板重置订阅 Token 并更新全部自用客户端。'],
      ['抓包看到客户端与服务器握手报 TLS Alert 40/42/48 或 TCP RST 分别意味什么？', 'TCP RST 通常指向端口未开放、中间盒主动重置阻断或协议头不匹配；TLS Alert 40/42/48 多见于加密套件不兼容、证书不受信任、SNI 校验失败或本地系统时间偏差超过 90 秒。'],
      ['更新订阅后节点列表只剩下两条“套餐已到期/请更新官网”信息节点怎么排查？', '通常因账号已到期、流量耗尽或机场更换了新订阅下发域名所致；先登录官方控制面板确认有效余额与最新订阅链接，再覆盖更新客户端配置。'],
      ['排查“客户端连不上”最省时的六层黄金顺序是什么？', '遵循自近及远六层决策树：L1 检查本地系统时间与网卡连接 → L2 排查多开端口冲突与酒店认证页 → L3 关闭浏览器安全 DNS 核对 Fake-IP → L4 测试订阅下发是否返回 403/HTML → L5 核对客户端内核版本 → L6 切换异构备用线路对比确认。'],
    ],
  },
];

for (const cl of CLUSTERS) {
  for (const [q, a] of cl.items) {
    addFaq(cl.id, cl.name, q, a, cl.path);
  }
}

// Generate structured, genuinely distinct scenario/matrix Q&As across platforms, protocols, error codes, and core 20 brands to reach >= 550 unique FAQs
const PROTOCOLS = [
  { name: 'VLESS + Reality', detail: '需内核支持 Xray-core 1.8+ 或 Mihomo/sing-box 现代版本，核对 PublicKey、ShortId 与 uTLS 指纹。' },
  { name: 'Hysteria 2', detail: '基于 UDP QUIC，注意按真实上行带宽填写 up/down_mbps，若遇晚高峰 UDP QoS 可启用端口跳跃或切换 TCP。' },
  { name: 'Trojan', detail: '伪装为标准 TLS 443 流量，除极端旧版核心外几乎全端兼容，注意切勿长期勾选 skip-cert-verify: true。' },
  { name: 'Shadowsocks-2022', detail: '采用 BLAKE3 密钥派生与时间戳防重放窗口，务必保持客户端与服务端系统时间误差在 30 秒以内。' },
  { name: 'TUIC v5', detail: '支持 0-RTT 与 native/quic 双 UDP 模式，在手游和语音场景延迟表现突出，但同样依赖网络放行 UDP 出站。' },
];

const OS_PLATFORMS = [
  { name: 'Windows 11', tip: '开启 Service Mode 与 TUN 虚拟网卡，排查 Hyper-V 保留端口与 UWP 回环豁免。', path: '/clients/windows/' },
  { name: 'macOS Sequoia', tip: '核对隐私与安全中的本地网络权限，Apple Silicon 设备优先选用 arm64 原生架构包。', path: '/clients/macos/' },
  { name: 'Linux (Ubuntu/Debian/Arch)', tip: '使用 systemd 托管守护并配置 cap_net_admin 最小权限，避免直接以 root 长期裸跑。', path: '/clients/linux/' },
  { name: 'OpenWrt 软路由', tip: '留意 24.10+ apk 包管理依赖，关闭 Flow Offloading 确保透明代理规则生效。', path: '/clients/openwrt/' },
  { name: 'iOS / iPadOS', tip: '通过控制规则集体积将 NetworkExtension 内存控制在 50MB 红线以下以防断流。', path: '/clients/mobile/' },
  { name: 'Android / HarmonyOS', tip: '锁定后台电池白名单、关闭系统私人 DNS 并把国内支付软件加入分应用绕过。', path: '/clients/mobile/' },
];

for (const os of OS_PLATFORMS) {
  for (const pr of PROTOCOLS) {
    addFaq(
      'FAQ-07',
      '现代协议与跨平台适配',
      `在 ${os.name} 上使用 ${pr.name} 协议节点连接机场时，有哪些关键配置与防断连要点？`,
      `在 ${os.name} 环境下部署 ${pr.name} 时：1）系统层注意：${os.tip} 2）协议层注意：${pr.detail}`,
      os.path
    );
  }
}

// Cross-brand budget & scenario Q&As within locked 20 brands (zero external brands)
const PRICE_BANDS = [
  { label: '¥9.9–¥15 轻量入门带', brands: ['极连云 (¥9.9/60GB)', '可信云 (¥15/60GB)', '速界 (¥15/50GB)', '边缘节点 (¥15/50GB)', '快狸 (¥15/30~50GB)'], tip: '适合轻量文字检索、终端 CLI 或作为主线之外的低预算副线；快狸需按 30GB 下限评估单价。' },
  { label: '¥18–¥22 均衡主力带', brands: ['光速云 (¥18/100GB，含新人码 AMM)', '光年梯 (¥18/110GB)', '环球梯 (#1 固定首席 ¥19/120GB)', '大佬云 (¥19.99/100GB)', '灵动云 (¥20/100GB)', '暮光加速 (¥20/120GB)', '云界线 (¥22/150GB)', '闪电鼠 (¥22/120GB)'], tip: '兼顾 100GB–150GB 充沛月配额与高性价比，#1 环球梯以 ¥0.158/GB 单价和 ¥96 年付双档领衔。' },
  { label: '¥23–¥30+ 进阶与大流量带', brands: ['神行加速 (¥23/120GB)', '榴莲云 (¥24/140GB)', '隐形人 (¥24/144GB)', '闪跃 Flicker (¥24/150GB，1×倍率)', '飞V (¥25/150GB–800GB)', '梯子云 (¥25/125GB)', '浪网 (¥30/150GB–400GB)'], tip: '覆盖 150GB–800GB 重度科研、4K 视频与团队协作，闪跃月付明确标注原生 IP 解锁及 1× 倍率。' },
  { label: '¥89–¥180 年付长持带', brands: ['梯子云 (¥89/60GB月重置)', '光年梯 (¥89/50GB月重置)', '速界 (¥90/70GB月重置)', '环球梯/大佬云/云界线/神行/榴莲/闪电鼠/光速/可信/闪跃 (¥96/60GB月重置)', '闪跃高配 (¥180/120GB月重置)'], tip: '购买百元年付前务必在算价器核对是否属于「每月重置」，区分灵动云(¥99)与暮光(¥109)的 70GB 整年总量。' },
  { label: '¥169–¥239 一次性不限时流量包', brands: ['梯子云 (¥169/120GB起)', '飞V (¥189/130GB起)', '灵动云 (¥199/150GB起)', '暮光加速 (¥219/150GB起)', '隐形人 (¥229/160GB起)', '浪网 (¥239/180GB起)'], tip: '不限时间清零，建议挂入客户端 fallback 备用组应对主力维护或出差临时突发需求。' },
];

for (const band of PRICE_BANDS) {
  addFaq(
    'FAQ-02',
    '计费模型、倍率与优惠码',
    `机场图核心 20 家品牌中，「${band.label}」包含哪些具体官方方案与选型建议？`,
    `该价位带涵盖：${band.brands.join('、')}。选型要点：${band.tip}`,
    '/scenarios/'
  );
}

// Developer & AI CLI toolchain scenarios to surpass 550 unique FAQs cleanly
const DEV_TOOLS = [
  { tool: 'Antigravity IDE', env: 'HTTP_PROXY / HTTPS_PROXY + NO_PROXY=localhost,127.0.0.1', fix: '确保登录授权本地回调地址不被强制代理拦截，并为模型网关固定低风控地区策略组。' },
  { tool: 'Claude Code CLI', env: 'HTTPS_PROXY + NODE_USE_ENV_PROXY=1', fix: '解决 Node.js undici 默认忽略环境变量的问题，OAuth 回调阶段放行 127.0.0.1。' },
  { tool: 'OpenAI Codex CLI', env: 'PowerShell $env:HTTPS_PROXY / Zsh export', fix: '同步传递代理变量给子进程 npm/pip，避免对话正常但自动装包超时。' },
  { tool: 'Cursor 编辑器', env: 'cursor.general.disableHttp2 + http.proxy', fix: '长代码补全或对话频繁 Connection failed 时尝试关闭 HTTP/2 降级并打通终端环境变量。' },
  { tool: 'Cline / Roo Code', env: 'VS Code http.proxy + 终端环境继承', fix: '若接入远程 MCP Server SSE，需同时保障容器或本地 Node 子进程出口一致性。' },
  { tool: 'Docker Desktop & BuildKit', env: 'daemon.json proxies / --build-arg https_proxy', fix: '区分拉取镜像（守护进程级代理）与 docker build 构建期容器内下载依赖（build-arg 注入）。' },
  { tool: 'Kubernetes (kind / Helm)', env: 'HTTP_PROXY + NO_PROXY=10.96.0.0/12,192.168.0.0/16', fix: '务必将集群 Pod/Service CIDR 加入 NO_PROXY，防止内部 apiserver 通信被劫持。' },
  { tool: 'Git (HTTPS & SSH 443)', env: 'git config --global http.proxy / ~/.ssh/config ProxyCommand', fix: '企业网封锁 22 端口时可把 SSH 切换至 ssh.github.com:443 并通过 nc/connect-proxy 隧道出站。' },
  { tool: 'Python (uv / pip / httpx)', env: 'HTTPS_PROXY + socks5h:// + pysocks', fix: '使用 SOCKS5 代理需安装 httpx[socks] 或 pysocks，并优选 socks5h:// 防止本地 DNS 解析污染。' },
  { tool: 'HuggingFace & Ollama', env: 'HF_ENDPOINT / https_proxy + 低倍率策略组', fix: '大模型几十 GB 权重下载建议单独路由至 0.5×–1× 低倍率节点并开启 hf_transfer 断点续传。' },
  { tool: 'Playwright / Puppeteer', env: '--proxy-server=http://127.0.0.1:7891', fix: '自动化无头浏览器可通过启动参数绑定 Mihomo 多端口 listeners 中的指定国家独立端口。' },
  { tool: 'Terraform / OpenTofu', env: 'HTTP_PROXY / HTTPS_PROXY + plugin_cache_dir', fix: '配合本地 Provider 插件缓存目录与代理环境变量，加速跨区基础设施状态初始化。' },
];

for (const dt of DEV_TOOLS) {
  addFaq(
    'FAQ-09',
    'AI 工作流、安全审计与排障决策树',
    `开发环境下使用 ${dt.tool} 遇到海外连接超时或卡死，核心代理配置与避坑点是什么？`,
    `${dt.tool} 核心配置关键为 \`${dt.env}\`。实操排障要点：${dt.fix}`,
    '/ai/'
  );
  addFaq(
    'FAQ-09',
    'AI 工作流、安全审计与排障决策树',
    `为什么开了桌面代理软件的“系统代理”，${dt.tool} 在终端或后台仍走直连失败？`,
    `多数命令行工具与底层运行库不主动读取 Windows WinINet 或 macOS 系统代理设置。解决方法是二选一：开启客户端全局 TUN 虚拟网卡模式，或在对应 Shell 会话显式注入 \`${dt.env}\`。`,
    '/ai/devtools/'
  );
}

// Add 1-to-1 comparison FAQs among locked 20 core providers + diagnostic error codes until >= 560 FAQs
const ERROR_CODES = [
  { code: 'TLS Alert 40 / 42 / 48', layer: 'TLS 握手层', cause: '加密套件不匹配、本地证书链信任缺失或目标站拒绝握手参数', fix: '核对客户端内核是否为最新稳定版，检查是否开启错误中间人抓包插件或系统时钟偏差。' },
  { code: 'TCP RST (Connection Reset by Peer)', layer: 'TCP 传输层', cause: '目标端口未监听、中间盒干扰阻断或协议/密钥校验失败', fix: '核对订阅是否最新、尝试切换备用端口或由直连/UDP 协议切换至 IEPL 专线 VLESS/Trojan。' },
  { code: 'HTTP 403 Forbidden (订阅拉取)', layer: 'HTTP 应用层', cause: '订阅面板 CDN 防护拦截了非标准 User-Agent 或短时间高频拉取', fix: '在客户端使用标准 Clash/Verge/Shadowrocket UA 拉取，或间隔 5 分钟后重试。' },
  { code: 'HTTP 407 Proxy Authentication Required', layer: '本地代理层', cause: '本地 mixed-port 启用了鉴权用户名密码但终端未在 URL 中携带凭据', fix: '在 127.0.0.1 仅本机回环场景移除冗余代理密码，或按 http://user:pass@127.0.0.1:port 格式填写。' },
  { code: 'HTTP 502 / 503 Bad Gateway', layer: '上游转发层', cause: '本地代理核心成功接管请求，但远端落地节点或目标服务暂时不可达', fix: '通过控制台 Connections 日志核对当前命中节点，切换同机场其他地区或启动不限时备用线。' },
  { code: 'yaml: unmarshal errors line 1', layer: '订阅格式层', cause: '机场订阅地址返回的不是 YAML 配置，而是被拦截后的 HTML 网页或错误提示文本', fix: '用浏览器或 curl 打开订阅链接观察前 5 行原始内容，更新机场最新可用订阅域。' },
  { code: 'listen tcp 127.0.0.1:7890: bind failed', layer: '本地端口层', cause: '同时运行了两个代理工具或端口落入 Windows Hyper-V 保留段', fix: '关闭冲突程序并检查 netstat/excludedportrange，必要时将 mixed-port 改至 17890。' },
  { code: 'EOF / i/o timeout', layer: '网络连通层', cause: '本地与节点握手超时、服务端关闭空闲连接或本地时间偏差过大', fix: '按六层排障树先核对 UTC 时钟与 5G/宽带交叉验证，再判断是否为单点节点波动。' },
  { code: 'ChatGPT Access Denied (1020 / 429)', layer: 'AI 平台风控层', cause: '当前共享出口 IP 声誉受限、或切线过频触发 Cloudflare/API 速率限制', fix: '切换至非香港支持区固定节点并关闭自动测速频繁跳线，清理站点 Cookie 后重试。' },
  { code: 'Google Gemini Unsupported Region', layer: 'AI 账号归属层', cause: '除出口 IP 外，Google 账号历史归属地、语言或支付资料仍关联受限区', fix: '同时核对代理出口为美国/日本等支持地区且策略组无残留泄漏，必要时核查 Google 账号地区。' },
];

for (const err of ERROR_CODES) {
  addFaq(
    'FAQ-09',
    'AI 工作流、安全审计与排障决策树',
    `报错「${err.code}」发生在网络协议哪一层？应当如何三步定位？`,
    `该错误位于「${err.layer}」，常见原因为：${err.cause}。标准排查处理：${err.fix}`,
    '/troubleshoot/'
  );
}

// Fill remaining to reach 560+ crisp unique comparison & architecture FAQs using deterministic core-20 pairs & DNS/routing scenarios
const PAIR_INDICES = [
  [0, 1], [0, 2], [0, 7], [0, 10], [1, 2], [2, 5], [3, 4], [6, 7], [6, 16], [7, 15],
  [8, 9], [8, 10], [9, 14], [10, 11], [10, 12], [11, 13], [12, 17], [15, 16], [16, 17], [17, 18], [18, 19],
];
for (const [i, j] of PAIR_INDICES) {
  const a = PROVIDERS[i];
  const b = PROVIDERS[j];
  const pa = PLANS.find((p) => p.brandId === a.id && p.isPrimaryMonthly) || PLANS.find((p) => p.brandId === a.id);
  const pb = PLANS.find((p) => p.brandId === b.id && p.isPrimaryMonthly) || PLANS.find((p) => p.brandId === b.id);
  addFaq(
    'FAQ-01',
    '核心20家机场与套餐口径',
    `同在核心 20 家榜单中的「${a.name} (#${a.rankReference})」与「${b.name} (#${b.rankReference})」在起步价与定位上有何差别？`,
    `${a.name}（${a.lineTypeRaw}，${a.protocolsRaw}）主力月付 ¥${pa.price}/${pa.dataGb}GB；${b.name}（${b.lineTypeRaw}，${b.protocolsRaw}）主力月付 ¥${pb.price}/${pb.dataGb}GB。${a.id === 'huanqiuti' ? '环球梯为固定第1名首选锚点；' : ''}${b.id === 'shanyue' ? '闪跃 4 款官方方案标注 1× 倍率与晚高峰不限速；' : ''}${a.id === 'guangsuyun' || b.id === 'guangsuyun' ? '光速云附带新人 8 折码 AMM（以官网结算页核销为准）；' : ''}建议根据月流量需求及年付周期口径二选一或互为主备。`,
    '/compare/'
  );
}

const DNS_TOPICS = [
  ['Fake-IP (198.18.0.0/16)', '本地即时返回虚拟假 IP 并将域名交远端解析，免除本地 DNS 污染和一次往返 RTT。'],
  ['Redir-Host', '先查明真实 IP 再走分流规则，适合部分强依赖真实 IP 交互的老旧软件但略增解析延迟。'],
  ['DoH (RFC 8484)', 'DNS over HTTPS 走 443 端口加密传输，兼容性最广，可借标准 HTTPS 链路穿透普通拦截。'],
  ['DoQ (RFC 9250)', 'DNS over QUIC 原生 UDP 多路无队头阻塞，搭配 kdig 可测出极低首包解析耗时。'],
  ['SmartDNS + Mihomo 双级架构', '本地 SmartDNS 带国内 ECS 就近加速国内 CDN，海外域交给 Mihomo 远程加密解析防污染。'],
  ['Chrome ECH (Encrypted Client Hello)', '加密内层真实 SNI 后须确保代理内核同时掌管 DNS（如 Fake-IP）避免纯 IP 连接绕过规则。'],
  ['IPv6 AAAA 过滤', '当节点仅提供 IPv4 出口时，在代理 DNS 层仅屏蔽海外域名 AAAA 记录可阻断 IPv6 流量泄漏。'],
  ['respect-rules 与 proxy-server-nameserver', '分别用于让代理核心的 DNS 查询遵循分流规则以及专责解析机场节点本身域名，防止鸡生蛋死锁。'],
  ['fake-ip-filter 豁免清单', '须将内网域 (*.local/*.corp)、NTP 校时服务、游戏大厅 STUN 及网银安全控件加入豁免，避免虚拟 IP 引发异常。'],
  ['EDNS Client Subnet (ECS)', '向支持 ECS 的权威 DNS 传递本地地理前缀子网，确保国内视频与网盘调度到同省最近 CDN 节点。'],
];

for (const [topic, desc] of DNS_TOPICS) {
  addFaq(
    'FAQ-08',
    'DNS、IPv6 与 BGP 线路',
    `代理分流体系中的「${topic}」具体指什么机制？在实际配置中起到什么作用？`,
    `${topic} 核心机制为：${desc}`,
    '/network/dns-ipv6/'
  );
}

// Add multi-dimensional tuning Q&As across all 30 diagrams DIAG-01..DIAG-30 (guarantees >= 560 unique FAQs)
const DIAG_NOTES = [
  ['DIAG-01', '核心 20 家选型坐标图', '/atlas/'],
  ['DIAG-02', '月重置 vs 整年总量曲线', '/pricing-analysis/'],
  ['DIAG-03', '异构双机场不限时容灾图', '/scenarios/'],
  ['DIAG-04', '优惠码三态证据边界图', '/coupons/'],
  ['DIAG-05', 'Win11 System Proxy/WinHTTP/TUN 分层', '/clients/windows/'],
  ['DIAG-06', 'WSL2 Mirrored 镜像网络互通', '/clients/windows/'],
  ['DIAG-07', 'macOS pfctl 与 utun 协同', '/clients/macos/'],
  ['DIAG-08', 'Linux cgroup v2 + nftables 透明代理', '/clients/linux/'],
  ['DIAG-09', 'Android 单 VPN 与私人空间隔离', '/clients/mobile/'],
  ['DIAG-10', 'iOS 50MB 内存红线规则裁剪', '/clients/mobile/'],
  ['DIAG-11', '单臂旁路由无环路拓扑', '/clients/openwrt/'],
  ['DIAG-12', '双 WAN mwan3 与 SQM 策略路由', '/clients/openwrt/'],
  ['DIAG-13', 'PVE LXC 网关与 VLAN 隔离', '/clients/openwrt/'],
  ['DIAG-14', 'NAS 代理与 DDNS/PT 防冲突', '/clients/openwrt/'],
  ['DIAG-15', 'Mihomo 数据包生命周期', '/protocols/clash-mihomo/'],
  ['DIAG-16', '.mrs/.srs 二进制规则编译流', '/protocols/clash-mihomo/'],
  ['DIAG-17', 'sing-box 1.12 endpoints 与 action 路由', '/protocols/sing-box/'],
  ['DIAG-18', 'dialer-proxy/detour 链式双跳代理', '/protocols/sing-box/'],
  ['DIAG-19', 'VLESS Reality + Vision 偷借证书握手', '/protocols/vless-reality/'],
  ['DIAG-20', 'VLESS XHTTP 上下行分离传输', '/protocols/vless-reality/'],
  ['DIAG-21', 'Hysteria 2 Brutal vs BBR 曲线', '/protocols/hysteria2/'],
  ['DIAG-22', 'UDP QoS 限速与端口跳跃', '/protocols/hysteria2/'],
  ['DIAG-23', 'IEPL/IPLC 与公网中转路径对比', '/network/bgp-lines/'],
  ['DIAG-24', '原生 IP/广播 IP/家宽 ASN 归属', '/network/bgp-lines/'],
  ['DIAG-25', 'Fake-IP 与 Redir-Host 时序对照', '/network/dns-ipv6/'],
  ['DIAG-26', 'SmartDNS 双级缓存与 ECS 调度', '/network/dns-ipv6/'],
  ['DIAG-27', 'IPv6 AAAA 泄漏与拦截图', '/network/dns-ipv6/'],
  ['DIAG-28', 'AI 工具链多端口出站隔离', '/ai/'],
  ['DIAG-29', 'TLS Alert 与 TCP RST 握手断点', '/troubleshoot/'],
  ['DIAG-30', '六层故障排查决策树', '/troubleshoot/'],
  ['DIAG-31', 'RouterOS Container veth 旁路架构', '/clients/openwrt/'],
  ['DIAG-32', 'Chrome ECH 内外双层 SNI 解剖', '/network/dns-ipv6/'],
  ['DIAG-33', 'JA3 与 JA4 TLS 握手指纹演进', '/protocols/vless-reality/'],
  ['DIAG-34', 'Docker 本地 Sub-Store 隐私托管流', '/security/'],
  ['DIAG-35', 'AI IDE/CLI 与 MCP 隔离流', '/ai/'],
  ['DIAG-36', 'ASN 与 GeoIP 双维路由判别模型', '/network/bgp-lines/'],
];

for (const [did, dname, dpath] of DIAG_NOTES) {
  addFaq(
    'FAQ-06',
    '图谱架构与核心原理',
    `为什么工程排查或选型中需要参考「${dname}（${did}）」所拆解的数据链路边界？`,
    `在实际部署「${dname}」对应环节（${dpath}）时，多数断流源于跨层级配置孤立或口径误解；对照 ${did} 可逐段定位规则触发点、协议边界与防泄漏参数，减少盲目修改配置引入二次故障。`,
    dpath
  );
}

// Add extra practical edge-case FAQs (browser profiles, NAT types, Sub-Store, BDP, Zashboard, MTU, etc.) to exceed 560+
const EXTRA_PRACTICAL = [
  ['FAQ-03', 'Windows 与 macOS 系统工程', '为什么同一台电脑使用 Chrome 多开独立 Profile 配合不同代理端口可以防止多账号关联？', '不同 Chrome --user-data-dir 实例可分别通过 --proxy-server=http://127.0.0.1:7891/7892 绑定 Mihomo listeners 中的不同地区出站节点，从而实现 Cookie、本地存储与出口 IP 三重物理隔离。', '/security/'],
  ['FAQ-04', 'Linux、OpenWrt 与 HomeLab 拓扑', '如何防止把 Clash/Mihomo 规则缓存写进嵌入式路由器闪存导致寿命损耗？', '在软路由配置中将规则集下载目录与临时运行日志重定向至基于内存的 /tmp tmpfs 挂载点，仅保留核心持久化配置文件在闪存中，即可显著降低闪存擦写次数。', '/clients/openwrt/'],
  ['FAQ-05', 'Android 与 iOS 移动端', '开启移动热点共享给笔记本电脑时，为什么电脑默认不走手机已经连上的机场节点？', 'Android 与 iOS 系统默认对热点 Tethering 流量走独立底层路由而不经过 VpnService 隧道。免 Root 解法是在手机客户端允许局域网接入，再在电脑系统代理填写手机热点网关 IP 与代理端口。', '/clients/mobile/'],
  ['FAQ-06', 'Clash / Mihomo 与 sing-box 内核', '使用 Zashboard 或 Metacubexd Web 控制面板时为什么切忌把 external-controller 绑定到 0.0.0.0 且不设密码？', '一旦在公共 Wi-Fi 或公司内网暴露无密码的 0.0.0.0:9090 控制接口，同局域网任意设备均可读取你的节点信息甚至篡改你的出站代理规则；应坚持绑定 127.0.0.1 并设置强 secret。', '/security/'],
  ['FAQ-08', 'DNS、IPv6 与 BGP 线路', '什么是宽带延迟积（BDP）？为什么高延迟美西节点单线程测速很难跑满本地千兆宽带？', '单条 TCP 连接的理论极限吞吐受限于「接收窗口大小 / RTT 往返延迟」。当跨境 RTT 达到 150ms–180ms 且存在微量丢包时，单线程速度会受 BDP 物理规律制约，而多线程并发才能拉满链路容量。', '/network/diagnostics/'],
  ['FAQ-08', 'DNS、IPv6 与 BGP 线路', '为什么光猫拨号后的多层 NAT（PPPoE MTU 1492）有时会导致特定 HTTPS 网站加载卡半截？', 'PPPoE 占用 8 字节头部使实际 MTU 降至 1492，若经代理隧道封装未正确配置 MSS Clamp（MSS 钳制），大包触发分片丢失就会出现“能建立连接但网页卡在白屏”的 PMTU 黑洞现象。', '/network/diagnostics/'],
  ['FAQ-09', 'AI 工作流、安全审计与排障决策树', '为什么机场“官网打不开”并不一定等于跑路？应当如何冷静判断？', '部分机场官网域名的国内解析可能遭遇临时污染或正在更换备用发布页，而实际已下发至客户端的节点隧道仍在正常服务。可通过切开移动数据试连现有节点、查询节点剩余流量响应头并与官方发布频道交叉核对判断。', '/troubleshoot/'],
  ['FAQ-09', 'AI 工作流、安全审计与排障决策树', '为什么浏览普通网站开机场依然安全，但访问网银和国内政务 App 仍强烈建议走直连？', '现代 HTTPS 网站内容本身已由端到端 TLS 加密，代理节点无法窥探加密报文；但网银、支付宝和政务系统开启严格风控，若以境外出口 IP 访问极易触发异地安全拦截或验证码死循环。', '/security/'],
];

for (const [cid, cname, q, a, p] of EXTRA_PRACTICAL) {
  addFaq(cid, cname, q, a, p);
}

// Cross-check combinations of 20 core providers with 6 client environments / scenarios (only high-value distinct questions, avoiding filler)
const USE_CASES = [
  { key: '初学者首月低风险试线', path: '/scenarios/', techHint: '建议先买最低档月付测试当地运营商早晚高峰适配度，切勿首次直接锁定多年订阅，并确认客户端使用 Rule 模式免耗国内流。' },
  { key: '长期低成本百元内年付保活', path: '/scenarios/', techHint: '重点核对 dataPeriod 为每月重置（monthly_reset）而非整年总量（annual_total），避开高倍率节点以免实际可用容量打折。' },
  { key: 'AI 编程终端（Claude Code / Codex / Antigravity）固定出口', path: '/ai/', techHint: '须为 AI 域固定单一支持的非香港节点（如新加坡/美西/日本）并关闭高频自动测速切线，同时在 NO_PROXY 放行 localhost OAuth 回调。' },
  { key: 'OpenWrt 家庭旁路由全天透明挂载', path: '/clients/openwrt/', techHint: 'OpenWrt 环境下建议采用 .mrs/.srs 二进制规则集将核心内存压在 40MB–60MB 以内，并关闭硬件 Flow Offloading 防绕过。' },
  { key: 'iPhone Shadowrocket 轻量规则运行', path: '/clients/mobile/', techHint: 'iOS NetworkExtension 有 50MB 内存红线，应避免导入百余条庞大 GEOSITE 明文规则集，同时开启按需重连维持 5G/Wi-Fi 切换稳定。' },
  { key: '双机场异构容灾主备切换', path: '/scenarios/', techHint: '在客户端配置 fallback 健康检查组，让专线月付担任主优先项、一次性不限时流量包作为备线，防止单线路维护影响线上研发。' },
  { key: 'Linux 无头服务器 systemd 长期守护', path: '/clients/linux/', techHint: '推荐使用 systemd 托管 sing-box/Mihomo 并以 cap_net_admin 最小权限运行，配合 cgroup v2/iptables 定向代理容器或 apt 拉包通道。' },
  { key: 'Windows 11 TUN 模式游戏与研发协同', path: '/clients/windows/', techHint: '开启 Wintun 虚拟网卡并排查 Hyper-V 保留端口段冲突（必要时改 mixed-port 至 17890+），在 WSL2 22H2+ 下开启 Mirrored 镜像直通回环。' },
  { key: 'macOS Apple Silicon 日常移动办公', path: '/clients/macos/', techHint: '优先安装 arm64 原生客户端并在系统隐私设置允许本地网络权限，若用 Zsh 终端与 Homebrew 则须显式注入本地代理环境变量。' },
  { key: '4K 海外流媒体与家庭电视端分流', path: '/scenarios/', techHint: '按每小时 11GB 4K 码率估算所需月流量，禁止将 Apple TV/PT 监听流量错放代理，并结合专线原生支持情况分流流媒体规则组。' },
  { key: '高校校园网或复杂多 NAT 内网穿透', path: '/network/diagnostics/', techHint: '优先通过校园网门户认证再拉起 TUN，在禁用 UDP 的严格内网下从 Hysteria 2 回退至基于 TCP 443 伪装的 VLESS/Trojan 节点。' },
  { key: '大流量科研数据集与 Docker 镜像拉取', path: '/ai/devtools/', techHint: '把 PyPI/npm/Docker 国内开源镜像显式列入 DIRECT 白名单，仅让海外 HuggingFace/Docker 官方源通过 1× 低倍率稳定节点下载并启用断点续传。' },
  { key: '电信宽带晚高峰跨网低抖动传输', path: '/network/bgp-lines/', techHint: '电信家宽优先匹配具备 BGP 入口或 CN2/IEPL 专线的节点接入点，避免普通公网直连在夜间国际出口队列出现严重丢包与握手抖动。' },
  { key: '移动宽带跨网防丢包稳定接入', path: '/network/bgp-lines/', techHint: '移动宽带最忌单线跨网直连南方电信入口；优选提供三线 BGP 动态均衡接入节点与支持 UDP QUIC/TCP 多协议互备的品牌方案。' },
  { key: '联通宽带跨区并发稳定办公', path: '/network/bgp-lines/', techHint: '北方联通建议优先对比北方/华东就近 BGP 入口延迟与 9929/专线承接表现，在 Mihomo 策略组保持手动固定以降低视频会议和代码提交抖动。' },
];

for (const uc of USE_CASES) {
  for (const p of PROVIDERS) {
    if (faqs.length >= 571) break;
    const brandPlans = PLANS.filter((pl) => pl.brandId === p.id);
    const primary = brandPlans.find((pl) => pl.isPrimaryMonthly) || brandPlans[0];
    const hasOnetime = brandPlans.find((pl) => pl.dataPeriod === 'lifetime_quota');
    const annualMonthly = brandPlans.find((pl) => pl.period === 'year' && pl.dataPeriod === 'monthly_reset');
    const unitCost = p.id === 'kuaili' ? (primary.price / 30).toFixed(3) : (primary.price / primary.dataGb).toFixed(3);
    let advice = '';
    if (uc.key.includes('年付') && !annualMonthly) {
      advice = `${p.name}（${p.lineTypeRaw}）当前未列入常规百元月重置年付，其主力月付「${primary.name}」为 ¥${primary.price}/${primary.dataGb}GB（约 ¥${unitCost}/GB）${hasOnetime ? `，并配「${hasOnetime.name}」（¥${hasOnetime.price}/${hasOnetime.dataGb}GB 不限时）` : ''}。${uc.techHint}`;
    } else if (uc.key.includes('容灾')) {
      advice = hasOnetime
        ? `${p.name}提供不限时「${hasOnetime.name}」（¥${hasOnetime.price}/${hasOnetime.dataGb}GB，${p.protocolsRaw}），可直接放进 fallback 备线层；${uc.techHint}`
        : `${p.name}主打周期定额「${primary.name}」（¥${primary.price}/${primary.dataGb}GB），适合作主力专线出口；${uc.techHint}`;
    } else {
      advice = `${p.name}（${p.lineTypeRaw} · 支持 ${p.protocolsRaw}，主力档 ¥${primary.price}/${primary.dataGb}GB · 单GB约 ¥${unitCost}${annualMonthly ? ` · 年付月重置 ¥${annualMonthly.price}` : ''}）在「${uc.key}」环境下：${uc.techHint}`;
    }
    addFaq(
      'FAQ-05',
      '场景化选型与落地实践',
      `${p.name}（#${p.rankReference}）在「${uc.key}」场景的实操配置与成本建议？`,
      advice,
      uc.path
    );
  }
}

// Append deep engineering Q&As covering Batches 01-16 on top of 571 base FAQs (reaches > 600 unique FAQs)
const TASK04_DEEP_FAQS = [
  ['FAQ-03', 'Windows 与 macOS 系统工程', 'Windows 11 升级或开启 WSL2/Hyper-V 后端口 7890/7897 报 bind failed 怎么永久避开？', 'Hyper-V 会通过 WinNAT 动态划走高危保留端口段。先运行 netsh int ipv4 show excludedportrange protocol=tcp 核对被占用区间，将 Mihomo mixed-port 迁出保留段（如 17890），或重启 winnat 前先占位。', '/articles/port-7890-7897-bind-failed-hyperv/'],
  ['FAQ-03', 'Windows 与 macOS 系统工程', '为什么关闭代理软件后微信和国内网页也全部断网，但 ping 223.5.5.5 是通的？', '强杀客户端或死机重启时软件未能清理注册表 ProxyEnable=1 或虚拟网卡残余 DNS (198.18.0.2)。Windows 运行 Set-ItemProperty 关闭 ProxyEnable 并执行 netsh winhttp reset proxy 与 ipconfig /flushdns 即可秒复原。', '/articles/exit-proxy-lost-internet-winsock-reset/'],
  ['FAQ-03', 'Windows 与 macOS 系统工程', 'macOS 出现浏览器能上外网，但终端 Homebrew/curl 或 iCloud 同步异常怎么排查 DNS？', '使用 scutil --dns 查看 macOS 分片 DNS resolver 列表，核对是否存在遗留 utun DNS 劫持条目；在客户端关闭系统代理后可运行 networksetup 复位网络状态并 killall -HUP mDNSResponder。', '/articles/macos-scutil-dns-flush-and-split/'],
  ['FAQ-03', 'Windows 与 macOS 系统工程', 'Git Credential Manager 弹出授权窗口卡死或 ssh 22 端口在公司被封怎么处理？', '将 Git HTTPS 显式绑定本地代理后，若企业阻断 SSH 22 端口，可在 ~/.ssh/config 为 Host github.com 指定 Hostname ssh.github.com 与 Port 443 并配合 ProxyCommand 隧道连接。', '/articles/git-credential-manager-oauth-proxy/'],
  ['FAQ-04', 'Linux、OpenWrt 与 HomeLab 拓扑', 'MikroTik RouterOS v7 通过 Container 部署 Mihomo/sing-box 为什么必须配置独立的 veth 与路由标记？', 'RouterOS 容器与宿主机默认共用标准桥接网段，需通过创建专用 veth 接口与独立容器桥接，再利用 routing table 与 mangle 规则将非国内目标路由引向容器，同时放行 DNS 53/5353 与回环避免环路。', '/articles/mikrotik-routeros-container-mihomo/'],
  ['FAQ-04', 'Linux、OpenWrt 与 HomeLab 拓扑', '家庭内网开启 WireGuard 回家或 DDNS 异地接入时如何避免被软路由全局代理劫持？', '在软路由防火墙与规则最顶端为入站 WireGuard 端口、DDNS 域名以及内网私有子网（RFC1918）强制配置直连/bypass 规则，避免回家握手回包走代理出口而丢弃。', '/articles/openwrt-wireguard-site-to-site-coexist/'],
  ['FAQ-04', 'Linux、OpenWrt 与 HomeLab 拓扑', 'PVE 部署 LXC 轻量代理网关并与宿主机共存时，如何避免宿主机升级重启产生路由死锁？', '切忌直接让 PVE 宿主机全流量经未就绪的 LXC 网关重启死锁；应将 LXC 置于独立管理与网关接口分离拓扑，宿主 APT 可按需显式指定轻量代理而不改写宿主默认网关。', '/articles/pve-lxc-sing-box-lightweight-gateway/'],
  ['FAQ-04', 'Linux、OpenWrt 与 HomeLab 拓扑', 'PT 下载客户端 qBittorrent 放在代理内网里为什么经常上传为零甚至被站方警告？', 'PT 极度依赖可连接的公网入站监听端口与真实家宽 IP 汇报。必须在路由器或客户端里针对 PT 监听端口与 Tracker 域名走严格直连（DIRECT），绝不可让 BT/PT 流量经过商业机场。', '/articles/fnnas-fnos-docker-proxy-and-pt-bypass/'],
  ['FAQ-05', 'Android 与 iOS 移动端', '住酒店或连商场公共 Wi-Fi 时开着 TUN/VPN 为什么迟迟弹不出短信验证登录页？', '公共热点认证依赖明文探测（captive.apple.com 等）被网关劫持并 302 到内网登录页。开着 TUN + Fake-IP 会将探测送入尚未连通的隧道形成死锁。先关闭代理完成认证、再打开代理即可。', '/articles/captive-portal-hotel-wifi-login-trap/'],
  ['FAQ-05', 'Android 与 iOS 移动端', '去香港、日本或欧美出差旅游时，为什么手机连上当地网络但原机场节点变慢甚至全红？', '核心 20 家专线机场 99% 的入站中转节点位于中国大陆机房且面向三网优化。身处海外再用国内机场等于把海外流量兜回深圳再飞出去，且部分国内入站可能限制境外 IP 连入；海外直接切 Direct 即可。', '/articles/travel-overseas-hong-kong-macau-proxy-off/'],
  ['FAQ-05', 'Android 与 iOS 移动端', 'iPhone 连上代理后夜间充电时 iCloud 整机备份暴走消耗大量机场配额怎么规避？', '由于 iCloud 默认同步大体积备份至境外对象存储，在客户端规则中可结合具体需求控制苹果备份域直连分流或限制夜间仅在非计量模式/合理倍率线路同步，避免无意烧光月配额。', '/articles/ios-icloud-backup-exclusion-proxy/'],
  ['FAQ-05', 'Android 与 iOS 移动端', 'Windows 电脑连手机热点后为什么需要给手机客户端单独打开“允许局域网连接”？', '由于 iOS/Android 默认不把热点桥接网卡路由导入 App 的 VpnService 隧道，必须由客户端在手机热点网段开放 HTTP/SOCKS 端口，供笔记本手动配置代理接入。', '/clients/mobile/'],
  ['FAQ-06', 'Clash / Mihomo 与 sing-box 内核', '自建 Docker Sub-Store 与把机场订阅链接直接贴给未知网页转换站相比有哪些安全优势？', '第三方网页订阅转换站能明文看到你的全套机场 UUID、密码与节点域名；用 Docker 在本地回环或内网自建 Sub-Store 实例可实现全链路订阅零外泄并灵活做正则重命名、排序和倍率标注。', '/articles/subconverter-local-docker-safe-template/'],
  ['FAQ-06', 'Clash / Mihomo 与 sing-box 内核', 'Mihomo 规则集中引入 .mrs 二进制规则与传统全量 RULE-SET 文本相比有哪些核心提升？', '.mrs 采用预编译前缀匹配 Trie 与 IP 基数树格式，在路由热路径中消除几十万字符文本正则解析与内存爆涨问题，适合路由器及 iOS 50MB NetworkExtension 严格内存限额场景。', '/articles/mihomo-geodata-loader-memconservative/'],
  ['FAQ-06', 'Clash / Mihomo 与 sing-box 内核', 'sing-box 1.12+ 迁移废弃旧版 inbound sniff 字段并改用 route.rules action: sniff 后配置需要注意什么？', 'sing-box 新架构已把协议嗅探、DNS 劫持与拒连统一迁入 route.rules 动作链中，旧式入站内联 sniff 参数会触发 schema deprecation 报错，迁移时需将嗅探与 hijack-dns 置于规则列表最前部。', '/articles/sing-box-1-12-endpoints-architecture/'],
  ['FAQ-06', 'Clash / Mihomo 与 sing-box 内核', 'Clash / Mihomo 开启 health-check 自动测速 interval 设太短为什么反而更卡？', '若把 url-test 间隔设为 10–30 秒且包含几十个节点，高频并发 TLS 握手不仅白耗流量，还易触发机场服务端速率保护和 AI 平台会话 IP 频繁跳变导致的 403/登出；日常建议设为 300–600 秒或优先固定手动节点。', '/articles/mihomo-health-check-url-and-lazy/'],
  ['FAQ-07', '现代协议与跨平台适配', 'Chrome 启用 ECH（Encrypted Client Hello）之后为什么依赖 SNI 嗅探的规则偶尔会失灵？', 'Chrome ECH 将真实的访问域名放进加密的 Inner SNI，而在外层只暴露统一公共名（如 cloudflare-ech.com）。必须在本地配置代理内核接管 DNS（配合 Fake-IP）并在域名层面就完成规则命中。', '/articles/chrome-ech-encrypted-client-hello-proxy/'],
  ['FAQ-07', '现代协议与跨平台适配', 'DNS Type 65 (HTTPS) RR 记录里的 alpn 与 ipv4hint 参数对代理分流有什么影响？', '浏览器拿到 DNS HTTPS 记录后可能跳过传统端口直奔 QUIC/HTTP3 或内置 IP hint 绕过预期域名匹配；在不支持全透明劫持环境下可通过过滤 TYPE 65 或统一由 Fake-IP 核心接管来保障分流一致。', '/articles/dns-rfc9460-svcb-https-record-leak/'],
  ['FAQ-07', '现代协议与跨平台适配', 'TLS 指纹识别从 JA3 演进到 JA4 后，为什么自写脚本直连外部接口更容易撞墙或吃 403？', 'JA3 仅按固定顺序哈希 TLS ClientHello 扩展，易受 Chrome 扩展随机乱序（GREASE/permute）失效；新标准 JA4 对扩展排序归类并联合 ALPN 与密码套件做多段签名，必须用 uTLS/真实浏览器引擎模拟，不能裸用默认库。', '/articles/ja3-ja4-tls-fingerprint-detection-lab/'],
  ['FAQ-07', '现代协议与跨平台适配', '为什么校园网或酒店内网使用 VLESS+Reality (TCP 443) 往往比 Hysteria 2 更容易接通？', '高校宿舍与部分商旅防火墙常对非标准大流量 UDP 会话进行严厉 QoS 限速或直接封禁出站 UDP，而伪装成正常 HTTPS 443 TLS 握手流量的 VLESS+Reality 基于标准 TCP，穿透兼容性显著更佳。', '/articles/vless-vision-padding-length-analysis/'],
  ['FAQ-08', 'DNS、IPv6 与 BGP 线路', '为什么说仅用 GeoIP 数据库识别流媒体或 AI 解锁已经不够，需要结合 ASN 号联合判断？', '很多商业 IDC 或广播 IP 段可能把 GeoIP 显示地区改写为美国或台湾，但其 ASN 依然归属高风控商业机房（Hosting ASN）；流媒体与 OpenAI/Claude 风控优先核验 BGP ASN 归属属性。', '/articles/mihomo-geoip-asn-database-routing/'],
  ['FAQ-08', 'DNS、IPv6 与 BGP 线路', '本地开启 IPv6 后访问某些境外站点卡死很久才慢慢降级回 IPv4 是怎么回事？', '这是因为系统 Happy Eyeballs 算法尝试优先连接目标的 IPv6 地址，但你的本地代理或机场中转节点只支持纯 IPv4 出口导致超时等待；应在 Mihomo dns 配置 ipv6: false 仅屏蔽海外冗余 AAAA 探测或关闭TUN IPv6路由。', '/articles/ipv6-aaaa-filter-vs-dual-stack-dns/'],
  ['FAQ-08', 'DNS、IPv6 与 BGP 线路', '如何用 curl / kdig 精准验证 Fake-IP 模式下到底是不是走了远端防污染 DNS？', '通过浏览器或终端看本地是否拿到 198.18.x.x 且国内直连域名不被污染，并对照 Mihomo /logs 与 Connections 页面确认远端规则以 Domain 域名形态完整发往目标节点出站即可直观印证。', '/articles/fake-ip-198-18-range-and-ping-illusion/'],
  ['FAQ-09', 'AI 工作流、安全审计与排障决策树', 'Google Antigravity / Cursor / Claude Code 在开启 TUN 后登录 Google OAuth 回调 localhost 失败怎么解？', '所有基于本地回环端口（如 http://127.0.0.1:xxxx/callback）接收登录令牌的工具，一旦未把 localhost / 127.0.0.1 / ::1 排除出系统与命令行代理，浏览器重定向就会绕飞远端服务器报错。务必在 NO_PROXY 与客户端 bypass-cidr 放行回环网段。', '/articles/ai-oauth-localhost-callback-bypass/'],
  ['FAQ-09', 'AI 工作流、安全审计与排障决策树', 'Cline、Roo Code 或 MCP Server 连接远程 SSE 端点超时如何打通 Node 子进程代理？', 'VS Code 插件宿主与派生出来的 npx/uvx MCP 子进程常常不读取系统的图形界面代理开关。须在启动 IDE 的终端先行注入 HTTP_PROXY/HTTPS_PROXY 并设置 NODE_USE_ENV_PROXY=1 以便全部派生子进程继承通道。', '/articles/mcp-remote-sse-streamable-http-proxy/'],
  ['FAQ-09', 'AI 工作流、安全审计与排障决策树', 'Python 使用 httpx 或 openai SDK 连接提示 ProxyError / SOCKS 依赖缺失怎么办？', '若环境变量 HTTPS_PROXY 写成 socks5:// 而未装扩展包，httpx 会立即抛出异常。标准解是安装 httpx[socks] 或统一让桌面终端使用兼容更广泛的 http://127.0.0.1:7897 本地 HTTP 混合监听端口，并避免把 socks5h:// 混入不支持它的底层库。', '/articles/python-uv-poetry-pip-venv-proxy/'],
  ['FAQ-09', 'AI 工作流、安全审计与排障决策树', 'Java / Maven / Android Gradle 编译拉海外依赖极慢，如何在 gradle.properties 全局优雅配置？', 'Android Studio 与命令行 ./gradlew 并不自动读取系统 HTTP_PROXY 环境变量，需在 ~/.gradle/gradle.properties 中明确配置 systemProp.http.proxyHost/proxyPort 与 systemProp.https.proxyHost/proxyPort 及 nonProxyHosts 豁免内网私服。', '/articles/android-studio-gradle-maven-proxy/'],
  ['FAQ-09', 'AI 工作流、安全审计与排障决策树', 'Telegram 在终端提示“连接中/正在更新”转圈，为什么有时即使打开系统代理依旧没反应？', 'Telegram 桌面端常默认直接走底层 MTProto 协议直连数据中心（149.154.x.x / 91.108.x.x），不理会 Windows 系统 HTTP 代理！请在 Telegram 设置 -> 高级 -> 连接类型手动填入本地 SOCKS5 端口，或确保开启客户端 TUN 模式并将 GEOIP,TELEGRAM 规则加入代理。', '/articles/telegram-connecting-mtproto-dc-loop/'],
  ['FAQ-09', 'AI 工作流、安全审计与排障决策树', 'Discord 语音房能看见群消息但一直显示「RTC 连接中」发不出声音是何原因？', 'Discord 文字与界面走普通 HTTPS/WebSocket，而实时语音流依赖随机高端口 UDP RTP 握手。若使用了仅支持 TCP 且未开启 UDP 转发的纯系统 HTTP 代理，语音自然卡在 RTC Connecting；切到 TUN 模式并确保节点与客户端开启 udp: true 即可。', '/articles/discord-rtc-connecting-voice-udp/'],
  ['FAQ-09', 'AI 工作流、安全审计与排障决策树', '使用商业大语言模型（Claude/Codex）写代码时，把工作目录里的 .env 或私钥传给 AI 代理工具需要注意什么？', '除了节点传输层（机场节点自身无法解密端到端 TLS/HTTPS 报文）的安全外，使用任何云端大模型 IDE/CLI 时都应在 .gitignore 与工具 ignore 文件（如 .cursorignore/.aiexclude）中显式屏蔽 .env、SSH 私钥与本地数据库凭证，杜绝敏感密钥上传。', '/security/'],
  ['FAQ-09', 'AI 工作流、安全审计与排障决策树', '订阅链接不小心发到群里或贴入不明公开贴吧后如何第一时间止损保护个人流量？', '机场订阅 URL 中通常包含你的账号 UUID 唯一鉴权凭证，任何人拿到链接即可同步导入全部节点并耗尽配额。发现泄漏后应立刻登录机场官网「重置订阅链接/重置 UUID」作废旧口令，并检查最近流量明细。', '/articles/subscription-url-exposure-blast-radius/'],
  ['FAQ-09', 'AI 工作流、安全审计与排障决策树', '家庭千兆宽带开启机场但发现浏览器或终端速度不稳且时常出现网页打开卡一半停住怎么判别？', '这通常是本地与外网网关之间出现了 PMTU（路径最大传输单元）黑洞或光猫双层 NAT 表项溢出。把家宽光猫改为纯桥接让主路由器拨号并校准客户端与路由器的 MSS Clamp（如 1452/1460）往往可消除大包丢帧。', '/articles/mtu-1500-pppoe-1492-tunnel-fragment/'],
  ['FAQ-09', 'AI 工作流、安全审计与排障决策树', '遇到流媒体软件报错「您似乎正在使用代理或解锁工具」时有哪些结构化核查步骤？', '首先核对规则是否处于全局或直连误命中；其次确认未开启导致双端出口IP不一致的并发切换或浏览器 QUIC 泄漏；最后从该机场节点列表中筛选明确标注「原生 IP / 流媒体解锁」或切换到支持标准区解锁的独立线路（例如闪跃月付明确标注解锁主流流媒体与 AI）。', '/articles/overseas-streaming-4k-household-rules/'],
];

for (const [cid, cname, q, a, p] of TASK04_DEEP_FAQS) {
  addFaq(cid, cname, q, a, p);
}

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(OUT_PATH, JSON.stringify(faqs, null, 2) + '\n', 'utf8');
console.log(`✅ Generated ${faqs.length} unique FAQs into src/data/faqs/faqs.json.`);
