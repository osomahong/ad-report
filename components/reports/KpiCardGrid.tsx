'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AnimatedCard } from '@/components/ui/animated-card';
import { AnimatedNumber } from '@/components/ui/animated-number';
import { KpiSummary } from '@/lib/types';
import {
  createCurrencyFormatter,
  createNumberFormatter,
  createPercentFormatter,
} from '@/lib/currency';

type MetricTone = 'positive' | 'negative';

interface MetricItem {
  key: keyof KpiSummary;
  label: string;
  format: (value: number, currency?: string) => string;
  tone: MetricTone;
}

const defaultMetrics: MetricItem[] = [
  {
    key: 'spend',
    label: '총 지출',
    format: (value, currency) => createCurrencyFormatter(currency).format(value),
    tone: 'negative',
  },
  {
    key: 'impressions',
    label: '노출수',
    format: (value, currency) => createNumberFormatter(currency).format(value),
    tone: 'positive',
  },
  {
    key: 'clicks',
    label: '클릭수',
    format: (value, currency) => createNumberFormatter(currency).format(value),
    tone: 'positive',
  },
  {
    key: 'conversions',
    label: '전환수',
    format: (value, currency) => createNumberFormatter(currency).format(value),
    tone: 'positive',
  },
  {
    key: 'ctr',
    label: 'CTR',
    format: (value, currency) => createPercentFormatter(currency).format(value),
    tone: 'positive',
  },
  { key: 'roas', label: 'ROAS', format: (value) => value.toFixed(2), tone: 'positive' },
  {
    key: 'reach',
    label: '도달수',
    format: (value, currency) => createNumberFormatter(currency).format(value),
    tone: 'positive',
  },
  { key: 'frequency', label: '빈도', format: (value) => value.toFixed(2), tone: 'positive' },
  {
    key: 'cpm',
    label: 'CPM',
    format: (value, currency) => createCurrencyFormatter(currency).format(value),
    tone: 'negative',
  },
  {
    key: 'linkClicks',
    label: '링크 클릭',
    format: (value, currency) => createNumberFormatter(currency).format(value),
    tone: 'positive',
  },
  {
    key: 'videoViews',
    label: '동영상 조회',
    format: (value, currency) => createNumberFormatter(currency).format(value),
    tone: 'positive',
  },
  {
    key: 'leads',
    label: '리드',
    format: (value, currency) => createNumberFormatter(currency).format(value),
    tone: 'positive',
  },
];

interface Props {
  summary: KpiSummary;
  currency?: string;
}

export const KpiCardGrid = ({ summary, currency }: Props) => {
  const visibleMetrics = defaultMetrics.filter((metric) => {
    const value = summary[metric.key];
    return value !== undefined && value !== null && (typeof value !== 'number' || value > 0);
  });

  const getAnimatedValue = (metric: MetricItem, value: number) => {
    const key = metric.key;
    
    const baseClass = 'text-4xl font-black font-display tracking-tighter leading-none';
    const colorClass =
      metric.tone === 'positive'
        ? 'bg-gradient-to-br from-success via-success/90 to-success/70 bg-clip-text text-transparent drop-shadow-lg'
        : 'bg-gradient-to-br from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent drop-shadow-lg';

    // 통화 값
    if (key === 'spend' || key === 'cpm') {
      return (
        <AnimatedNumber
          value={value}
          decimals={0}
          prefix={currency === 'KRW' ? '₩' : '$'}
          duration={2.5}
          className={`${baseClass} ${colorClass}`}
        />
      );
    }

    // 퍼센트 값
    if (key === 'ctr') {
      return (
        <AnimatedNumber
          value={value * 100}
          decimals={2}
          suffix="%"
          duration={2}
          className={`${baseClass} ${colorClass}`}
        />
      );
    }

    // ROAS, 빈도
    if (key === 'roas' || key === 'frequency') {
      return (
        <AnimatedNumber
          value={value}
          decimals={2}
          duration={2}
          className={`${baseClass} ${colorClass}`}
        />
      );
    }

    // 일반 숫자
    return (
      <AnimatedNumber
        value={value}
        decimals={0}
        duration={2}
        className={`${baseClass} ${colorClass}`}
      />
    );
  };

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {visibleMetrics.map((metric, index) => (
        <AnimatedCard key={metric.key} delay={index * 0.05}>
          <div className="group relative overflow-hidden rounded-3xl border border-border/30 bg-gradient-to-br from-card via-card to-card/50 p-6 shadow-lg shadow-black/20 backdrop-blur-xl transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20">
            {/* 배경 애니메이션 그라디언트 */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            
            {/* 글로우 효과 */}
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-primary/20 via-accent/10 to-transparent opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
            
            {/* 상단 라벨 */}
            <div className="relative mb-4 flex items-center justify-between">
              <p className="text-2xs font-bold uppercase tracking-[0.2em] text-muted-foreground/80">
                {metric.label}
              </p>
              <div className={`h-2 w-2 rounded-full ${
                metric.tone === 'positive' ? 'bg-success' : 'bg-primary'
              } animate-pulse`} />
            </div>

            {/* 값 */}
            <div className="relative mb-4">
              {Number.isFinite(summary[metric.key]) ? (
                getAnimatedValue(metric, summary[metric.key] as number)
              ) : (
                <span className="text-4xl font-black text-muted-foreground/20">-</span>
              )}
            </div>

            {/* 하단 프로그레스 바 */}
            <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-secondary/50">
              <div
                className={`h-full transition-all duration-700 ${
                  metric.tone === 'positive'
                    ? 'bg-gradient-to-r from-success via-success/80 to-success/60'
                    : 'bg-gradient-to-r from-primary via-primary/80 to-primary/60'
                } shadow-lg ${
                  metric.tone === 'positive' ? 'shadow-success/50' : 'shadow-primary/50'
                }`}
                style={{ width: '75%' }}
              />
            </div>

            {/* 코너 액센트 */}
            <div className="absolute right-0 top-0 h-20 w-20 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </div>
        </AnimatedCard>
      ))}
    </div>
  );
};
