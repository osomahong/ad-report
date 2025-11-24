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
  // 확장 필드
  reach?: number;
  frequency?: number;
  cpm?: number;
  cpp?: number;
  linkClicks?: number;
  videoViews?: number;
  videoViewRate?: number;
  addToCart?: number;
  initiateCheckout?: number;
  leads?: number;
  costPerLead?: number;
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
  // 확장 필드
  reach?: number;
  frequency?: number;
  cpm?: number;
  cpp?: number;
  linkClicks?: number;
  videoViews?: number;
  videoViewRate?: number;
  addToCart?: number;
  initiateCheckout?: number;
  leads?: number;
  costPerLead?: number;
}

export interface ReportApiResponse {
  summary: KpiSummary;
  rows: ReportRow[];
  level: ReportLevel;
  currency?: string;
}

export interface CurrencyInfo {
  code: string;
  symbol: string;
  locale: string;
}

export interface ApiError {
  error: string;
}
