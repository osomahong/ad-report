'use client';

import { useMemo, useState } from 'react';
import useSWR from 'swr';
import { ReportFilters } from '@/components/reports/ReportFilters';
import { KpiCardGrid } from '@/components/reports/KpiCardGrid';
import { ReportDataTable } from '@/components/reports/ReportDataTable';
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

const adAccountOptions = [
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

  return (
    <main className="mx-auto max-w-6xl space-y-8 p-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">실시간 광고 리포트</h1>
          <p className="text-sm text-muted-foreground">Meta Marketing API 기반 실시간 데이터</p>
        </div>
        <AuthButton />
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
        <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error.message}
        </div>
      )}

      {isLoading && (
        <div className="text-sm text-muted-foreground">데이터를 불러오는 중입니다...</div>
      )}

      {data && !isLoading && (
        <div className="space-y-6">
          <KpiCardGrid summary={data.summary} />
          <ReportDataTable rows={data.rows} level={data.level} />
        </div>
      )}
    </main>
  );
}
