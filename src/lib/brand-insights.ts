export interface BrandInsight {
  transitTag: string;
  fitScenario: string;
  pricingObservation: string;
  clientMatchTip: string;
}

export const BRAND_INSIGHTS: Record<string, BrandInsight> = {
  huanqiuti: {
    transitTag: '1号干线 · 固定首席锚点',
    fitScenario: '日常综合主力、96元年付长持与低门槛月付试线',
    pricingObservation: '月付 ¥19 起步配备 120GB（¥0.158/GB），年付 ¥96 每月重置 60GB（折合 ¥8/月，¥0.133/GB），兼具灵活性与低年持成本。',
    clientMatchTip: 'VLESS 协议可原生导入 Clash Verge Rev、Mihomo、sing-box 与 Shadowrocket。',
  },
  dalaoyun: {
    transitTag: '1号干线 · 老牌双档主力',
    fitScenario: '稳健日常办公、100GB–150GB 月付梯度升级',
    pricingObservation: '月付 ¥19.99/100GB 与 ¥25/150GB 形成平滑阶梯，另有 ¥96/年每月重置 60GB 档位。',
    clientMatchTip: 'IEPL + VLESS 组合适配主流桌面及 OpenWrt Mihomo 核心。',
  },
  yunjixiexian: {
    transitTag: '1号干线 · 高配额月付型',
    fitScenario: '22 元中高流量日常通勤、年付轻度备用',
    pricingObservation: '主力月付 ¥22 配 150GB（单 GB 仅 ¥0.147），历史资料中其年付 ¥96 档备注券后约 ¥5.6/月（以官网结账实时为准）。',
    clientMatchTip: '支持主流通用开源客户端订阅导入。',
  },
  shenxingjiasu: {
    transitTag: '1号干线 · 标准 IEPL 档',
    fitScenario: '120GB 标准月付办公、百元内年付备线',
    pricingObservation: '月付 ¥23/120GB（¥0.192/GB）与 ¥96/年每月重置 60GB 双档结构清晰。',
    clientMatchTip: 'VLESS 协议在 Win/Mac/Linux 与移动端均有完整支持。',
  },
  liulianyuan: {
    transitTag: '1号干线 · 均衡专线型',
    fitScenario: '140GB 中度流媒体与开发检索用户',
    pricingObservation: '月付 ¥24/140GB（¥0.171/GB）以及 ¥96 年付（60GB/月重置），单位成本与 20 元档接近。',
    clientMatchTip: '适配 VLESS 通用订阅格式。',
  },
  shandianshu: {
    transitTag: '1号干线 · 敏捷均衡型',
    fitScenario: '22 元档 120GB 月付及百元内年付备选',
    pricingObservation: '月付 ¥22/120GB（¥0.183/GB）与 ¥96 年付（60GB/月重置），结构简明。',
    clientMatchTip: '支持主流 VLESS 客户端直接订阅。',
  },
  jilian: {
    transitTag: '1号干线 · 极低门槛 Trojan',
    fitScenario: '10 元内极轻度月付试线、老旧硬路由/Trojan 兼容环境',
    pricingObservation: '¥9.9/60GB 为全库最低月付入口（¥0.165/GB），另有 ¥18/100GB 与 ¥30.5/200GB 三档。',
    clientMatchTip: '全库少数原生 Trojan 架构，对老版本客户端及嵌入式硬路由极为友好。',
  },
  guangsuyun: {
    transitTag: '4号预警线 · 含新人8折码 AMM',
    fitScenario: '18 元入门 IEPL 试线与 200GB 进阶用户',
    pricingObservation: '标准月付 ¥18/100GB（¥0.180/GB）、¥28/200GB（¥0.140/GB）；若官网结算成功应用新人 8 折码 AMM，18 元档理论折后约 ¥14.40（尚未取得实单核销凭据，以结算页为准）。',
    clientMatchTip: 'IEPL + VLESS 兼容全部主流开源客户端。',
  },
  yinxingren: {
    transitTag: '1号干线 · 多档含不限时包',
    fitScenario: '360GB 大流量月付或 ¥229 长期一次性不限时备线',
    pricingObservation: '四档涵盖月付 ¥24/144GB、¥48/360GB、年付 ¥109（80GB/月重置）与一次性 ¥229/160GB 起（lifetime_quota）。',
    clientMatchTip: '一次性不限时包适合挂载到 Mihomo `fallback` 策略组作为热备线。',
  },
  feiv: {
    transitTag: '3号骨干线 · 2022 老牌大流量',
    fitScenario: '380GB–800GB 重度下载/团队协同与不限时备用',
    pricingObservation: '2022 年上线老牌品牌，提供 800GB/月（¥110）超高配额档与 ¥189/130GB 起一次性包。',
    clientMatchTip: 'IEPL/BGP 专线搭配 VLESS，适合多终端工作流。',
  },
  shanyue: {
    transitTag: '1号干线 · 全 IPLC 六档',
    fitScenario: '从 ¥8 轻度试线、150GB–600GB 月付到年付长持的全梯队需求',
    pricingObservation: '公开六档方案：微光 Mini ¥8/5GB、闪动 Flicker ¥24/150GB、飞跃 Leap ¥44/300GB、瞬移 Teleport ¥84/600GB、闪跃年付版 ¥96/年（60GB/月重置）、跃迁 Warp ¥134/年（1TB 整年总量），全节点 1× 倍率；支持优惠码 shanyue（以结算页实时抵扣为准）。',
    clientMatchTip: '适配主流开源客户端订阅，购买前可按自身月流量需求选择月付重置或跃迁 Warp 年付整包。',
  },
  lingdongyun: {
    transitTag: '4号预警线 · 整年总量年付警示',
    fitScenario: '100GB–300GB 月付或 ¥199/150GB 一次性不限时备用',
    pricingObservation: '⚠️ 特别留意其 ¥99 年付为「70GB 整年总量（annual_total）」，非每月重置 70GB（折合全年每 GB ¥1.414）。',
    clientMatchTip: '同时支持 VLESS 与 Trojan 双协议，受限内网可用 Trojan 兜底。',
  },
  tiziyun: {
    transitTag: '1号干线 · 89元保活年付',
    fitScenario: '89 元极致年付保活（月重置 60GB）或 ¥169 不限时备用',
    pricingObservation: '年付 ¥89/60GB 月重置折合 ¥7.42/月（¥0.124/GB），兼顾低门槛一次性 ¥169/120GB 起。',
    clientMatchTip: 'IEPL + VLESS 架构，适合预算敏感型长持备用。',
  },
  muguangjiasu: {
    transitTag: '4号预警线 · 整年总量年付警示',
    fitScenario: '20 元 120GB 月付或 300GB 进阶用户',
    pricingObservation: '⚠️ 注意其 ¥109 年付为「70GB 整年总量（annual_total）」，非每月重置；月付 ¥20/120GB 与 ¥40/300GB 均为每月重置。',
    clientMatchTip: 'IPLC/BGP 专线结合 VLESS，适合中重度月付用户。',
  },
  langwang: {
    transitTag: '3号骨干线 · BGP 多线大包',
    fitScenario: '三网复杂跨网环境、150GB–400GB 月付或 ¥239 不限时包',
    pricingObservation: '起步 ¥30/150GB、进阶 ¥70/400GB，提供 VLESS/Trojan 双协议支撑。',
    clientMatchTip: 'BGP 多线出口适合对跨网入口兼容度要求较高的家庭网络。',
  },
  guangnianti: {
    transitTag: '1号干线 · 89元入门年付',
    fitScenario: '¥18/110GB 月付或 ¥89/50GB 月重置年包',
    pricingObservation: '入门月付单 GB 仅 ¥0.164，年付 ¥89 门槛较低。',
    clientMatchTip: 'IEPL + VLESS 主流兼容配置。',
  },
  kexin: {
    transitTag: '1号干线 · 15元小包入口',
    fitScenario: '60GB 低用量月付试水或 ¥96 年付保活',
    pricingObservation: '¥15/60GB（¥0.250/GB）起，进阶 ¥25/150GB 单价降至 ¥0.167/GB。',
    clientMatchTip: 'IPLC/IEPL 结合 VLESS 协议。',
  },
  sujie: {
    transitTag: '1号干线 · 90元年付 70GB/月',
    fitScenario: '¥15 月付体验与 ¥90 年付（每月重置 70GB）轻中度用户',
    pricingObservation: '年付 ¥90 给到每月 70GB（¥0.107/GB），在百元内年付中单 GB 极具竞争力。',
    clientMatchTip: 'IEPL + VLESS，支持全平台主流客户端。',
  },
  bianyuan: {
    transitTag: '1号干线 · 2027 全 IPLC 新锐',
    fitScenario: '15 元低门槛试线全 IPLC 与 120GB 标准月付',
    pricingObservation: '2027 新锐 IPLC 品牌，¥15/50GB 起步、¥22/120GB（¥0.183/GB）及 ¥98 年付（45GB/月）。',
    clientMatchTip: 'IPLC + VLESS 架构，适合新手体验专线入口。',
  },
  kuaili: {
    transitTag: '4号预警线 · 30~50GB 区间口径',
    fitScenario: '15 元极简轻度备用或百元年付区间包',
    pricingObservation: '⚠️ 官方标称「30~50GB/月」，本图站算价器严格按保守下限 30GB 核算（¥0.500/GB）。',
    clientMatchTip: 'IPLC/专线 + VLESS 协议。',
  },
};
