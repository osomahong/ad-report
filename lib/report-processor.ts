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
      return acc;
    },
    { impressions: 0, clicks: 0, spend: 0, conversions: 0, revenue: 0 }
  );

  const ctr = totals.impressions ? totals.clicks / totals.impressions : 0;
  const cpc = totals.clicks ? totals.spend / totals.clicks : 0;
  const cpa = totals.conversions ? totals.spend / totals.conversions : 0;
  const roas = totals.spend ? totals.revenue / totals.spend : 0;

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
  };
};

const groupKeyMap: Record<ReportLevel, (row: ReportRow) => string> = {
  campaign: (row) => `${row.date}:${row.campaignId ?? 'unknown'}`,
  adset: (row) => `${row.date}:${row.campaignId ?? 'unknown'}:${row.adsetId ?? 'unknown'}`,
  ad: (row) =>
    `${row.date}:${row.campaignId ?? 'unknown'}:${row.adsetId ?? 'unknown'}:${row.adId ?? 'unknown'}`,
};

export const processReportData = (insights: RawInsight[], level: ReportLevel): ReportApiResponse => {
  const normalized = insights.map((item) => normalizeRow(item));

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
  }

  const rows: ReportRow[] = Array.from(grouped.values()).map((row) => {
    return {
      ...row,
      ctr: row.impressions ? row.clicks / row.impressions : 0,
      cpc: row.clicks ? row.spend / row.clicks : 0,
      cpa: row.conversions ? row.spend / row.conversions : 0,
      roas: row.spend ? row.revenue / row.spend : 0,
    };
  });

  const summary = buildSummary(rows);

  return {
    level,
    rows,
    summary,
  };
};
