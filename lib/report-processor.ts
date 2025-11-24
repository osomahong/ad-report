import { KpiSummary, ReportApiResponse, ReportLevel, ReportRow } from './types';

type RawInsight = {
  date_start: string;
  date_stop: string;
  campaign_id?: string;
  campaign_name?: string;
  adset_id?: string;
  adset_name?: string;
  ad_id?: string;
  ad_name?: string;
  impressions?: string;
  clicks?: string;
  spend?: string;
  actions?: Array<{ action_type: string; value: string }>;
  conversions?: Array<{ action_type: string; value: string }>;
  purchase_roas?: Array<{ action_type: string; value: string }>;
  account_currency?: string;
  // 확장 필드
  reach?: string;
  frequency?: string;
  cpm?: string;
  cpp?: string;
  cost_per_inline_link_click?: string;
  inline_link_clicks?: string;
  video_30_sec_watched_actions?: Array<{ action_type: string; value: string }>;
  video_p100_watched_actions?: Array<{ action_type: string; value: string }>;
};

const safeNumber = (value?: string) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const findMetricValue = (
  entries: Array<{ action_type: string; value: string }> | undefined,
  matchTypes: string[]
) => {
  if (!entries?.length) return 0;
  for (const type of matchTypes) {
    const entry = entries.find((item) => item.action_type === type);
    if (entry) {
      const numeric = Number(entry.value);
      if (Number.isFinite(numeric)) return numeric;
    }
  }
  return 0;
};

const buildSummary = (rows: ReportRow[]): KpiSummary => {
  const totals = rows.reduce(
    (acc, row) => {
      acc.impressions += row.impressions;
      acc.clicks += row.clicks;
      acc.spend += row.spend;
      acc.conversions += row.conversions;
      acc.revenue += row.revenue;
      acc.reach += row.reach ?? 0;
      acc.linkClicks += row.linkClicks ?? 0;
      acc.videoViews += row.videoViews ?? 0;
      acc.addToCart += row.addToCart ?? 0;
      acc.initiateCheckout += row.initiateCheckout ?? 0;
      acc.leads += row.leads ?? 0;
      return acc;
    },
    { 
      impressions: 0, 
      clicks: 0, 
      spend: 0, 
      conversions: 0, 
      revenue: 0,
      reach: 0,
      linkClicks: 0,
      videoViews: 0,
      addToCart: 0,
      initiateCheckout: 0,
      leads: 0,
    }
  );

  const ctr = totals.impressions ? totals.clicks / totals.impressions : 0;
  const cpc = totals.clicks ? totals.spend / totals.clicks : 0;
  const cpa = totals.conversions ? totals.spend / totals.conversions : 0;
  const roas = totals.spend ? totals.revenue / totals.spend : 0;
  const cpm = totals.impressions ? (totals.spend / totals.impressions) * 1000 : 0;
  const cpp = totals.reach ? (totals.spend / totals.reach) * 1000 : 0;
  const frequency = totals.reach ? totals.impressions / totals.reach : 0;
  const videoViewRate = totals.impressions ? totals.videoViews / totals.impressions : 0;
  const costPerLead = totals.leads ? totals.spend / totals.leads : 0;

  return {
    impressions: totals.impressions,
    clicks: totals.clicks,
    spend: totals.spend,
    conversions: totals.conversions,
    revenue: totals.revenue,
    ctr,
    cpc,
    cpa,
    roas,
    reach: totals.reach,
    frequency,
    cpm,
    cpp,
    linkClicks: totals.linkClicks,
    videoViews: totals.videoViews,
    videoViewRate,
    addToCart: totals.addToCart,
    initiateCheckout: totals.initiateCheckout,
    leads: totals.leads,
    costPerLead,
  };
};

const normalizeRow = (insight: RawInsight): ReportRow => {
  const impressions = safeNumber(insight.impressions);
  const clicks = safeNumber(insight.clicks);
  const spend = safeNumber(insight.spend);
  const conversions = findMetricValue(insight.conversions ?? insight.actions, [
    'offsite_conversion.purchase',
    'purchase',
  ]);
  const roasValue = findMetricValue(insight.purchase_roas, ['offsite_conversion.purchase']);
  const revenue = roasValue * spend;

  // 확장 필드 처리
  const reach = safeNumber(insight.reach);
  const frequency = safeNumber(insight.frequency);
  const cpm = safeNumber(insight.cpm);
  const cpp = safeNumber(insight.cpp);
  const linkClicks = safeNumber(insight.inline_link_clicks);
  const videoViews = findMetricValue(insight.video_p100_watched_actions, ['video_view']);
  const addToCart = findMetricValue(insight.actions, ['offsite_conversion.add_to_cart', 'add_to_cart']);
  const initiateCheckout = findMetricValue(insight.actions, ['offsite_conversion.initiate_checkout', 'initiate_checkout']);
  const leads = findMetricValue(insight.actions, ['offsite_conversion.lead', 'lead']);

  return {
    date: insight.date_start ?? '',
    campaignId: insight.campaign_id,
    campaignName: insight.campaign_name,
    adsetId: insight.adset_id,
    adsetName: insight.adset_name,
    adId: insight.ad_id,
    adName: insight.ad_name,
    impressions,
    clicks,
    spend,
    conversions,
    revenue,
    ctr: 0,
    cpc: 0,
    cpa: 0,
    roas: 0,
    reach,
    frequency,
    cpm,
    cpp,
    linkClicks,
    videoViews,
    videoViewRate: 0,
    addToCart,
    initiateCheckout,
    leads,
    costPerLead: 0,
  };
};

const groupKeyMap: Record<ReportLevel, (row: ReportRow) => string> = {
  campaign: (row) => `${row.date}:${row.campaignId ?? 'unknown'}`,
  adset: (row) => `${row.date}:${row.campaignId ?? 'unknown'}:${row.adsetId ?? 'unknown'}`,
  ad: (row) =>
    `${row.date}:${row.campaignId ?? 'unknown'}:${row.adsetId ?? 'unknown'}:${row.adId ?? 'unknown'}`,
};

export const processReportData = (
  insights: RawInsight[],
  level: ReportLevel
): ReportApiResponse => {
  const normalized = insights.map((item) => normalizeRow(item));

  // 통화 정보 추출 (첫 번째 인사이트에서)
  const currency = insights[0]?.account_currency;

  const grouped = new Map<string, ReportRow>();
  for (const row of normalized) {
    const key = groupKeyMap[level](row);
    const existing = grouped.get(key);
    if (!existing) {
      grouped.set(key, { ...row, ctr: 0, cpc: 0, cpa: 0, roas: 0 });
      continue;
    }

    existing.impressions += row.impressions;
    existing.clicks += row.clicks;
    existing.spend += row.spend;
    existing.conversions += row.conversions;
    existing.revenue += row.revenue;
    existing.reach = (existing.reach ?? 0) + (row.reach ?? 0);
    existing.linkClicks = (existing.linkClicks ?? 0) + (row.linkClicks ?? 0);
    existing.videoViews = (existing.videoViews ?? 0) + (row.videoViews ?? 0);
    existing.addToCart = (existing.addToCart ?? 0) + (row.addToCart ?? 0);
    existing.initiateCheckout = (existing.initiateCheckout ?? 0) + (row.initiateCheckout ?? 0);
    existing.leads = (existing.leads ?? 0) + (row.leads ?? 0);
  }

  const rows: ReportRow[] = Array.from(grouped.values())
    .map((row) => {
      const reach = row.reach ?? 0;
      const videoViews = row.videoViews ?? 0;
      const leads = row.leads ?? 0;
      
      return {
        ...row,
        ctr: row.impressions ? row.clicks / row.impressions : 0,
        cpc: row.clicks ? row.spend / row.clicks : 0,
        cpa: row.conversions ? row.spend / row.conversions : 0,
        roas: row.spend ? row.revenue / row.spend : 0,
        cpm: row.impressions ? (row.spend / row.impressions) * 1000 : 0,
        cpp: reach ? (row.spend / reach) * 1000 : 0,
        frequency: reach ? row.impressions / reach : 0,
        videoViewRate: row.impressions ? videoViews / row.impressions : 0,
        costPerLead: leads ? row.spend / leads : 0,
      };
    })
    .sort((a, b) => {
      const timeA = new Date(a.date).getTime();
      const timeB = new Date(b.date).getTime();
      if (timeA === timeB) return (a.campaignName ?? '').localeCompare(b.campaignName ?? '');
      return timeA - timeB;
    });

  const summary = buildSummary(rows);

  return {
    level,
    rows,
    summary,
    currency,
  };
};
