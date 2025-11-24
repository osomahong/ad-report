'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { KpiCardGrid } from '@/components/reports/KpiCardGrid';
import { ReportDataTable } from '@/components/reports/ReportDataTable';
import { FunnelChart } from '@/components/reports/FunnelChart';
import { TimeSeriesChart } from '@/components/reports/TimeSeriesChart';
import { MultiLineChart } from '@/components/reports/MultiLineChart';
import { Button } from '@/components/ui/button';
import { demoRowsByLevel, demoSummary, demoTrendSeries } from '@/lib/demo-report';
import { ReportLevel } from '@/lib/types';

const levelOptions: Array<{ label: string; value: ReportLevel; description: string }> = [
  { label: '캠페인', value: 'campaign', description: '성과 스냅샷' },
  { label: '광고 세트', value: 'adset', description: '세그먼트 진단' },
  { label: '광고', value: 'ad', description: '크리에이티브 세부' },
];

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat('ko-KR');
const deltaFormatter = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 1 });

export default function DemoReportPage() {
  const [level, setLevel] = useState<ReportLevel>('campaign');

  const insightItems = useMemo(() => {
    const campaignRows = demoRowsByLevel.campaign;
    const topRoas = campaignRows.reduce((best, row) => (row.roas > best.roas ? row : best), campaignRows[0]);
    const topConversions = campaignRows.reduce(
      (best, row) => (row.conversions > best.conversions ? row : best),
      campaignRows[0]
    );
    const firstTrend = demoTrendSeries[0];
    const lastTrend = demoTrendSeries[demoTrendSeries.length - 1];
    const spendDeltaPct = ((lastTrend.spend - firstTrend.spend) / firstTrend.spend) * 100;

    return [
      {
        label: 'ROAS 피크 캠페인',
        highlight: topRoas.campaignName ?? '-',
        detail: `ROAS ${topRoas.roas.toFixed(2)} · 지출 ${currencyFormatter.format(topRoas.spend)}`,
      },
      {
        label: '전환 집중 구간',
        highlight: topConversions.campaignName ?? '-',
        detail: `전환 ${numberFormatter.format(topConversions.conversions)}건 · CPA ${currencyFormatter.format(
          topConversions.cpa,
        )}`,
      },
      {
        label: '7일 스펜드 추세',
        highlight: `지출 ${deltaFormatter.format(spendDeltaPct)}% ↑`,
        detail: `ROAS ${firstTrend.roas.toFixed(2)} → ${lastTrend.roas.toFixed(2)} / 전환 ${numberFormatter.format(
          lastTrend.conversions,
        )}건`,
      },
    ];
  }, []);

  return (
    <main className="mx-auto max-w-6xl space-y-8 p-6">
      <header className="flex flex-col gap-4 rounded-2xl border bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-indigo-500">
            Demo Mode
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-gray-900">로그인 없이 체험하는 Meta 리포트</h1>
          <p className="mt-2 text-sm text-gray-600">
            실제 데이터를 호출하지 않고, 제품 시연을 위해 제작된 더미 데이터입니다. 자유롭게 탐색해도
            API 사용량이나 계정 권한에 영향을 주지 않습니다.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/auth/signin">
            <Button>실제 계정으로 보기</Button>
          </Link>
          <Link href="/">
            <Button variant="outline">랜딩으로 돌아가기</Button>
          </Link>
        </div>
      </header>

      <section className="rounded-2xl border bg-slate-50 p-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <InfoChip label="광고 계정" value="Demo Suite · act_0000" />
          <InfoChip label="데이터 날짜" value="2025-11-14" />
          <InfoChip label="통화" value="KRW" />
          <InfoChip label="업데이트" value="즉시 새로고침" />
        </div>
        <p className="mt-4 text-xs text-gray-500">
          ※ 데모 데이터는 고정된 시점의 KPI를 시각적으로 확인하기 위한 용도로만 제공됩니다.
        </p>
      </section>

      <FunnelChart data={demoSummary} title="전환 퍼널 분석" />

      <section className="grid gap-6 lg:grid-cols-2">
        <TimeSeriesChart
          data={demoRowsByLevel.campaign}
          title="일별 지출 & 전환수 추이"
          metrics={['spend', 'conversions']}
          chartType="bar"
          currency="KRW"
        />
        <TimeSeriesChart
          data={demoRowsByLevel.campaign}
          title="일별 ROAS & CTR 추이"
          metrics={['roas', 'ctr']}
          chartType="line"
          currency="KRW"
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <MultiLineChart
          data={demoRowsByLevel.campaign}
          title="캠페인별 일별 지출 추이"
          metric="spend"
          currency="KRW"
          topN={3}
        />
        <MultiLineChart
          data={demoRowsByLevel.campaign}
          title="캠페인별 일별 전환수 추이"
          metric="conversions"
          currency="KRW"
          topN={3}
        />
      </section>

      <section>
        <InsightPanel items={insightItems} />
      </section>

      <section className="space-y-4 rounded-2xl border bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-800">리포트 레벨 전환</p>
            <p className="text-xs text-gray-500">캠페인부터 광고까지 동일한 데이터를 서로 다른 해상도로 확인하세요.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {levelOptions.map((option) => {
              const isActive = option.value === level;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setLevel(option.value)}
                  className={
                    'rounded-full border px-4 py-2 text-sm transition ' +
                    (isActive
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400')
                  }
                >
                  <div className="flex flex-col text-left">
                    <span className="font-semibold">{option.label}</span>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-slate-400">
                      {option.description}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        <KpiCardGrid summary={demoSummary} currency="KRW" />
        <ReportDataTable rows={demoRowsByLevel[level]} level={level} />
      </section>

      <section className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-6 text-sm text-indigo-900">
        <p className="font-semibold">데모 모드 활용 가이드</p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>데모 데이터는 정적이며, 필터 변경에 따른 API 호출 없이 UI 흐름을 검토할 수 있습니다.</li>
          <li>실제 계정 연결 시 `/reports`에서 동일한 UI 구성으로 실시간 KPI를 조회합니다.</li>
          <li>문제가 발생하면 언제든지 왼쪽 상단의 `Demo Mode` 라벨을 확인하여 실제 데이터와 혼동되지 않도록 하세요.</li>
        </ul>
      </section>
    </main>
  );
}

type InfoChipProps = {
  label: string;
  value: string;
};

const InfoChip = ({ label, value }: InfoChipProps) => (
  <div className="rounded-xl border border-white/50 bg-white p-4 shadow-sm">
    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">{label}</p>
    <p className="mt-2 text-base font-medium text-gray-900">{value}</p>
  </div>
);



type InsightItem = {
  label: string;
  highlight: string;
  detail: string;
};

const InsightPanel = ({ items }: { items: InsightItem[] }) => (
  <div className="rounded-2xl border bg-white p-6 shadow-sm">
    <p className="text-sm font-semibold text-gray-800">데이터 인사이트</p>
    <p className="text-xs text-gray-500">자동 집계된 주요 시사점을 통해 빠르게 의사결정 맥락을 얻습니다.</p>
    <ul className="mt-4 space-y-4">
      {items.map((item) => (
        <li key={item.label} className="rounded-xl border border-dashed border-gray-200 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-gray-400">{item.label}</p>
          <p className="mt-1 text-lg font-semibold text-gray-900">{item.highlight}</p>
          <p className="text-sm text-gray-600">{item.detail}</p>
        </li>
      ))}
    </ul>
  </div>
);


