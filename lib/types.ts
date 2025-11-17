export type ReportLevel = 'campaign' | 'adset' | 'ad';

export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface ReportRow {
  date: string;
  campaignId?: string;
  adsetId?: string;
  adId?: string;
  campaignName?: string;
  adsetName?: string;
  adName?: string;
  impressions: number;
  clicks: number;
  spend: number;
  conversions: number;
  revenue: number;
  ctr: number;
  cpc: number;
  cpa: number;
  roas: number;
}

export interface KpiSummary {
  impressions: number;
  clicks: number;
  spend: number;
  conversions: number;
  revenue: number;
  ctr: number;
  cpc: number;
  cpa: number;
  roas: number;
}

export interface ReportApiResponse {
  summary: KpiSummary;
  rows: ReportRow[];
  level: ReportLevel;
}

export interface ApiError {
  error: string;
}
