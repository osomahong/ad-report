'use client';

import { useMemo, useState } from 'react';
import useSWR from 'swr';
import { motion } from 'framer-motion';
import { ReportFilters } from '@/components/reports/ReportFilters';
import { KpiCardGrid } from '@/components/reports/KpiCardGrid';
import { ReportDataTable } from '@/components/reports/ReportDataTable';
import { TrendChart, TrendDataPoint } from '@/components/reports/TrendChart';
import { FunnelChart } from '@/components/reports/FunnelChart';
import { TimeSeriesChart } from '@/components/reports/TimeSeriesChart';
import { MultiLineChart } from '@/components/reports/MultiLineChart';
import { KpiCardSkeleton, ChartSkeleton, TableSkeleton } from '@/components/reports/ReportSkeleton';
import { SlideUp } from '@/components/ui/animated-card';
import { AuthButton } from '@/components/auth/auth-components';
import { DateRange, ReportLevel, ReportApiResponse } from '@/lib/types';

const fetcher = async (url: string) => {
  const response = await fetch(url);
  if (!response.ok) {
    const errorPayload = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(errorPayload.error || 'Request failed');
  }
  return response.json();
};

const defaultDateRange: DateRange = {
  startDate: new Date().toISOString().slice(0, 10),
  endDate: new Date().toISOString().slice(0, 10),
};

const envAccountId = process.env.NEXT_PUBLIC_META_AD_ACCOUNT_ID?.replace(/^act_/, '') ?? '';

const adAccountOptions = envAccountId
  ? [{ label: 'Primary Meta Account', value: envAccountId }]
  : [
      { label: 'Demo Account 1', value: '1234567890' },
      { label: 'Demo Account 2', value: '0987654321' },
    ];

export default function ReportsPage() {
  const [filters, setFilters] = useState({
    adAccountId: adAccountOptions[0]?.value ?? '',
    dateRange: defaultDateRange,
    level: 'campaign' as ReportLevel,
  });
  const [activeFilters, setActiveFilters] = useState(filters);

  const queryKey = useMemo(() => {
    if (!activeFilters.adAccountId) return null;
    const params = new URLSearchParams({
      ad_account_id: activeFilters.adAccountId,
      start_date: activeFilters.dateRange.startDate,
      end_date: activeFilters.dateRange.endDate,
      level: activeFilters.level,
    });
    return `/api/reports?${params.toString()}`;
  }, [activeFilters]);

  const { data, error, isLoading } = useSWR<ReportApiResponse>(queryKey, fetcher);

  const handleSubmit = () => setActiveFilters(filters);

  const trendData = useMemo<TrendDataPoint[]>(() => {
    if (!data?.rows) return [];
    
    const dailyData = new Map<string, TrendDataPoint>();
    
    data.rows.forEach(row => {
      const existing = dailyData.get(row.date);
      if (!existing) {
        dailyData.set(row.date, {
          date: row.date,
          spend: row.spend,
          roas: row.roas,
          conversions: row.conversions,
          clicks: row.clicks,
          impressions: row.impressions,
        });
      } else {
        existing.spend += row.spend;
        existing.conversions += row.conversions;
        existing.clicks = (existing.clicks ?? 0) + row.clicks;
        existing.impressions = (existing.impressions ?? 0) + row.impressions;
        existing.roas = existing.spend > 0 ? row.revenue / existing.spend : 0;
      }
    });
    
    return Array.from(dailyData.values()).sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }, [data]);

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-7xl space-y-10 p-6 lg:p-10">
        {/* 헤더 */}
        <header className="relative overflow-hidden rounded-3xl border border-border/30 bg-gradient-to-br from-card via-card/95 to-card/80 p-8 shadow-2xl shadow-black/20 backdrop-blur-xl">
          {/* 배경 그라디언트 */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent" />
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
          
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 animate-pulse rounded-full bg-success shadow-lg shadow-success/50" />
                <span className="text-2xs font-bold uppercase tracking-[0.3em] text-success">
                  Live
                </span>
              </div>
              <h1 className="bg-gradient-to-r from-foreground via-foreground/90 to-foreground/70 bg-clip-text font-display text-5xl font-black tracking-tighter text-transparent">
                실시간 광고 리포트
              </h1>
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="inline-block h-1 w-1 rounded-full bg-primary" />
                Meta Marketing API 기반 실시간 데이터
                <span className="inline-block h-1 w-1 rounded-full bg-muted-foreground/50" />
                마지막 업데이트: {new Date().toLocaleTimeString('ko-KR')}
              </p>
            </div>
            <AuthButton />
          </div>
        </header>

      <ReportFilters
        adAccountId={filters.adAccountId}
        dateRange={filters.dateRange}
        level={filters.level}
        accountOptions={adAccountOptions}
        onAdAccountChange={(value) => setFilters((prev) => ({ ...prev, adAccountId: value }))}
        onDateRangeChange={(range) => setFilters((prev) => ({ ...prev, dateRange: range }))}
        onLevelChange={(value) => setFilters((prev) => ({ ...prev, level: value }))}
        onSubmit={handleSubmit}
        isLoading={isLoading}
      />

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error.message}
        </motion.div>
      )}

      {isLoading && (
        <div className="space-y-6">
          <KpiCardSkeleton />
          <div className="grid gap-6 lg:grid-cols-2">
            <ChartSkeleton />
            <ChartSkeleton />
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <ChartSkeleton />
            <ChartSkeleton />
          </div>
          <TableSkeleton />
        </div>
      )}

        {data && !isLoading && (
          <div className="space-y-8">
            {/* KPI 카드 */}
            <KpiCardGrid summary={data.summary} currency={data.currency} />

            {/* 전환 퍼널 */}
            <SlideUp delay={0.3}>
              <FunnelChart data={data.summary} title="전환 퍼널 분석" />
            </SlideUp>

            {/* 날짜 기반 차트 섹션 */}
            {data.rows.length > 0 && (
              <>
                <SlideUp delay={0.4}>
                  <div className="grid gap-6 lg:grid-cols-2">
                    <TimeSeriesChart
                      data={data.rows}
                      title="일별 지출 & 전환수 추이"
                      metrics={['spend', 'conversions']}
                      chartType="bar"
                      currency={data.currency}
                    />
                    <TimeSeriesChart
                      data={data.rows}
                      title="일별 ROAS & CTR 추이"
                      metrics={['roas', 'ctr']}
                      chartType="line"
                      currency={data.currency}
                    />
                  </div>
                </SlideUp>

                <SlideUp delay={0.5}>
                  <div className="grid gap-6 lg:grid-cols-2">
                    <MultiLineChart
                      data={data.rows}
                      title={`${data.level === 'campaign' ? '캠페인' : data.level === 'adset' ? '광고세트' : '광고'}별 일별 지출 추이`}
                      metric="spend"
                      currency={data.currency}
                      topN={5}
                    />
                    <MultiLineChart
                      data={data.rows}
                      title={`${data.level === 'campaign' ? '캠페인' : data.level === 'adset' ? '광고세트' : '광고'}별 일별 전환수 추이`}
                      metric="conversions"
                      currency={data.currency}
                      topN={5}
                    />
                  </div>
                </SlideUp>
              </>
            )}

            <SlideUp delay={0.6}>
              <ReportDataTable rows={data.rows} level={data.level} />
            </SlideUp>
          </div>
        )}
      </div>
    </main>
  );
}
