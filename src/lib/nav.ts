export interface NavSubItem {
  label: string;
  href: string;
  desc: string;
}

export interface NavItem {
  label: string;
  href: string;
  lineColor?: 'emerald' | 'violet' | 'cerulean' | 'ochre';
  children?: NavSubItem[];
}

export const SITE_NAME = '机场图';
export const SITE_DOMAIN = 'jichangtu2027.top';
export const SITE_TAGLINE = '四线地铁拓扑图谱 · 核心20家选型坐标与网络原理图站';

// 严格遵循 7 个一级导航，不设独立官网栏目
export const PRIMARY_NAV: NavItem[] = [
  {
    label: '首页',
    href: '/',
  },
  {
    label: '机场图谱',
    href: '/atlas/',
    lineColor: 'emerald',
    children: [
      { label: '核心 20 家坐标图谱', href: '/atlas/', desc: '交互坐标筛选与 1–20 固定名录' },
      { label: '锁定序列总表', href: '/rankings/', desc: '环球梯领衔，全周期参数一览' },
      { label: '三栏并排对比器', href: '/compare/', desc: '自由挑三家横向核对口径与折扣' },
      { label: '优惠代码核销台账', href: '/coupons/', desc: '光速云 AMM 核销规则与快照台账' },
      { label: '单位流量算价表', href: '/calculator/', desc: '换算倍率折损与整年总量曲线' },
      { label: '四大选型场景库', href: '/scenarios/', desc: '低门槛试线、热备包与 IPLC 专档' },
    ],
  },
  {
    label: '客户端图解',
    href: '/clients/',
    lineColor: 'violet',
    children: [
      { label: '全端装机总枢纽', href: '/clients/', desc: '桌面系统、移动设备与家庭网关' },
      { label: 'Windows 路由调优', href: '/clients/windows/', desc: 'netsh 跃点排序与 Hyper-V 兼容' },
      { label: 'macOS 防火墙转发', href: '/clients/macos/', desc: 'pfctl 透明规则与 Sequoia 权限' },
      { label: 'Linux 进程透明代理', href: '/clients/linux/', desc: 'cgroup v2 打标与 nftables 策略' },
      { label: 'Android & iOS 移动端', href: '/clients/mobile/', desc: '私人空间隔离与 50MB 内存精简' },
      { label: 'OpenWrt 与家庭实验室', href: '/clients/openwrt/', desc: '双线 mwan3、PVE LXC 与 NAS 防冲突' },
    ],
  },
  {
    label: '内核与协议',
    href: '/protocols/',
    lineColor: 'cerulean',
    children: [
      { label: '协议与内核总站', href: '/protocols/', desc: '数据包生命周期与传输伪装解析' },
      { label: 'Clash / Mihomo 工程', href: '/protocols/clash-mihomo/', desc: '二进制规则编译与多端口分流' },
      { label: 'sing-box 现代范式', href: '/protocols/sing-box/', desc: 'endpoints 双向集成与动作路由' },
      { label: 'Reality 与 XHTTP', href: '/protocols/vless-reality/', desc: '握手抓包实证与上下行通道分离' },
      { label: 'QUIC 与 Hysteria 2', href: '/protocols/hysteria2/', desc: 'Brutal 拥塞控制与动态端口跳跃' },
      { label: 'Trojan 与 SS-2022', href: '/protocols/trojan-shadowsocks/', desc: '专线轻量适配及 JA3/JA4 指纹' },
    ],
  },
  {
    label: '线路与 DNS',
    href: '/network/',
    lineColor: 'cerulean',
    children: [
      { label: '跨境骨干与解析总览', href: '/network/', desc: '物理通道结构与无污染解析链路' },
      { label: 'IEPL/IPLC 与 ASN 归属', href: '/network/bgp-lines/', desc: '二层专线原理及三网回程核验' },
      { label: '加密 DNS 与 IPv6', href: '/network/dns-ipv6/', desc: 'kdig 测试 DoQ、SmartDNS 与 ECH' },
      { label: 'MTR 路由诊断室', href: '/network/diagnostics/', desc: 'TCP 探测识别假丢包与 BDP 测算' },
    ],
  },
  {
    label: 'AI 与安全',
    href: '/ai/',
    lineColor: 'violet',
    children: [
      { label: '开发者与安全总览', href: '/ai/', desc: 'Agent 联网架构与供应链验签' },
      { label: 'AI 编程工作流配网', href: '/ai/workflows/', desc: 'Antigravity、Cline、MCP 与权重下载' },
      { label: '容器与语言工具链', href: '/ai/devtools/', desc: 'Node undici、K8s 与无头浏览器池' },
      { label: '供应链审计与隐私', href: '/security/', desc: 'Cosign 校验、WebRTC 与多开隔离' },
    ],
  },
  {
    label: '排障与图库',
    href: '/troubleshoot/',
    lineColor: 'ochre',
    children: [
      { label: '错误代码排查实验', href: '/troubleshoot/', desc: 'TLS Alert、TCP RST 与六层定位树' },
      { label: '成本模型深度拆解', href: '/pricing-analysis/', desc: '期望回本测算与闪跃 4 档解析' },
      { label: '36 张工程 SVG 图集', href: '/diagrams/', desc: '全站拓扑与时序原理图集中查阅' },
      { label: '604 问 FAQ 检索库', href: '/faq/', desc: '按关键词与主题簇实时过滤问答' },
      { label: '250 篇全站目录表', href: '/articles/', desc: '250 篇已发布原文分类索引与直达' },
    ],
  },
];

export const FOOTER_GROUPS = [
  {
    title: '图谱检索与选型工具',
    links: [
      { label: '核心 20 家坐标图谱', href: '/atlas/' },
      { label: '锁定序列总表 (1–20)', href: '/rankings/' },
      { label: '三栏并排对比器', href: '/compare/' },
      { label: '优惠代码核销台账', href: '/coupons/' },
      { label: '单位流量算价表', href: '/calculator/' },
      { label: '四大选型场景库', href: '/scenarios/' },
    ],
  },
  {
    title: '四线工程技术频道',
    links: [
      { label: '全端装机与软路由', href: '/clients/' },
      { label: '代理内核与前沿协议', href: '/protocols/' },
      { label: '跨境线路与加密 DNS', href: '/network/' },
      { label: 'AI 工作流与安全审计', href: '/ai/' },
      { label: '报错树与六层排障', href: '/troubleshoot/' },
      { label: '36 张工程 SVG 图集', href: '/diagrams/' },
    ],
  },
  {
    title: '信息边界与透明声明',
    links: [
      { label: '公开资料口径方法论', href: '/methodology/' },
      { label: '604 问 FAQ 检索库', href: '/faq/' },
      { label: '250 篇全站目录表', href: '/articles/' },
      { label: '数据与图谱更新日志', href: '/changelog/' },
      { label: '关于机场图', href: '/about/' },
      { label: '推广披露与合规边界', href: '/disclaimer/' },
    ],
  },
];
