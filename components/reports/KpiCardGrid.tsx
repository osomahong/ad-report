import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { KpiSummary } from '@/lib/types';

interface MetricItem {
  key: keyof KpiSummary;
  label: string;
  format: (value: number) => string;
}

const currencyFormatter = new Intl.NumberFormat('ko-KR', {
  style: 'currency',
  currency: 'KRW',
  maximumFractionDigits: 0,
});

const percentFormatter = new Intl.NumberFormat('ko-KR', {
  style: 'percent',
  maximumFractionDigits: 2,
});

const numberFormatter = new Intl.NumberFormat('ko-KR');

const defaultMetrics: MetricItem[] = [
  { key: 'spend', label: '총 지출', format: (value) => currencyFormatter.format(value) },
  { key: 'impressions', label: '노출수', format: (value) => numberFormatter.format(value) },
  { key: 'clicks', label: '클릭수', format: (value) => numberFormatter.format(value) },
  { key: 'conversions', label: '전환수', format: (value) => numberFormatter.format(value) },
  { key: 'ctr', label: 'CTR', format: (value) => percentFormatter.format(value) },
  { key: 'roas', label: 'ROAS', format: (value) => value.toFixed(2) },
];

interface Props {
  summary: KpiSummary;
}

export const KpiCardGrid = ({ summary }: Props) => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {defaultMetrics.map((metric) => (
      <Card key={metric.key}>
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">
            {metric.label}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-semibold">
            {Number.isFinite(summary[metric.key])
              ? metric.format(summary[metric.key])
              : '-'}
          </p>
        </CardContent>
      </Card>
    ))}
  </div>
);
