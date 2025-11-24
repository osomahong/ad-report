'use client';

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { ReportRow } from '@/lib/types';
import { motion } from 'framer-motion';

type ChartType = 'line' | 'bar';
type MetricKey = 'spend' | 'conversions' | 'clicks' | 'impressions' | 'roas' | 'ctr';

type TimeSeriesChartProps = {
  data: ReportRow[];
  title?: string;
  metrics?: MetricKey[];
  chartType?: ChartType;
  currency?: string;
  groupBy?: 'campaign' | 'adset' | 'ad' | 'total';
};

export const TimeSeriesChart = ({
  data,
  title = '일별 성과 추이',
  metrics = ['spend', 'conversions'],
  chartType = 'line',
  currency,
  groupBy = 'total',
}: TimeSeriesChartProps) => {
  // 날짜별로 데이터 그룹핑
  const groupedData = data.reduce((acc, row) => {
    const date = row.date;
    if (!acc[date]) {
      acc[date] = {
        date,
        spend: 0,
        conversions: 0,
        clicks: 0,
        impressions: 0,
        roas: 0,
        ctr: 0,
        count: 0,
      };
    }

    acc[date].spend += row.spend;
    acc[date].conversions += row.conversions;
    acc[date].clicks += row.clicks;
    acc[date].impressions += row.impressions;
    acc[date].count += 1;

    return acc;
  }, {} as Record<string, any>);

  // 평균 계산 및 정렬
  const chartData = Object.values(groupedData)
    .map((item: any) => ({
      date: item.date,
      spend: item.spend,
      conversions: item.conversions,
      clicks: item.clicks,
      impressions: item.impressions,
      roas: item.spend > 0 ? (item.conversions * 10000) / item.spend : 0, // 임시 ROAS 계산
      ctr: item.impressions > 0 ? item.clicks / item.impressions : 0,
    }))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const metricConfig: Record<
    MetricKey,
    { label: string; color: string; yAxisId: 'left' | 'right'; format: (v: number) => string }
  > = {
    spend: {
      label: '지출',
      color: '#22d3ee', // cyan-400
      yAxisId: 'left',
      format: (v) => {
        const code = currency?.toUpperCase() || 'USD';
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: code,
          notation: 'compact',
          maximumFractionDigits: 0,
        }).format(v);
      },
    },
    conversions: {
      label: '전환수',
      color: '#a78bfa', // violet-400
      yAxisId: 'left',
      format: (v) => v.toFixed(0),
    },
    clicks: {
      label: '클릭수',
      color: '#fb923c', // orange-400
      yAxisId: 'left',
      format: (v) => v.toFixed(0),
    },
    impressions: {
      label: '노출수',
      color: '#34d399', // emerald-400
      yAxisId: 'left',
      format: (v) => {
        return new Intl.NumberFormat('en-US', {
          notation: 'compact',
          maximumFractionDigits: 1,
        }).format(v);
      },
    },
    roas: {
      label: 'ROAS',
      color: '#f472b6', // pink-400
      yAxisId: 'right',
      format: (v) => v.toFixed(2),
    },
    ctr: {
      label: 'CTR',
      color: '#fbbf24', // amber-400
      yAxisId: 'right',
      format: (v) => `${(v * 100).toFixed(2)}%`,
    },
  };

  const hasRightAxis = metrics.some((m) => metricConfig[m].yAxisId === 'right');

  const Chart = chartType === 'line' ? LineChart : BarChart;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="group relative overflow-hidden rounded-3xl border border-border/30 bg-gradient-to-br from-card via-card to-card/50 p-8 shadow-lg shadow-black/20 backdrop-blur-xl transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20"
    >
      {/* 배경 그라디언트 */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-primary/10 to-transparent opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
      
      <div className="relative space-y-3">
        <div className="flex items-center gap-3">
          <div className="h-1 w-12 rounded-full bg-gradient-to-r from-primary to-accent" />
          <h3 className="font-display text-xl font-black tracking-tight text-foreground">{title}</h3>
        </div>
        <p className="text-xs text-muted-foreground/80">날짜별 성과 변화를 확인하세요</p>
      </div>

      <div className="relative mt-6 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <Chart data={chartData} margin={{ top: 5, right: hasRightAxis ? 30 : 10, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(71,85,105,0.3)" />
            <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#94a3b8' }} stroke="#475569" />
            <YAxis
              yAxisId="left"
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              stroke="#475569"
              tickFormatter={(value) => {
                const firstMetric = metrics.find((m) => metricConfig[m].yAxisId === 'left');
                return firstMetric ? metricConfig[firstMetric].format(value) : value.toString();
              }}
            />
            {hasRightAxis && (
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{ fontSize: 12, fill: '#94a3b8' }}
                stroke="#475569"
                tickFormatter={(value) => {
                  const firstMetric = metrics.find((m) => metricConfig[m].yAxisId === 'right');
                  return firstMetric ? metricConfig[firstMetric].format(value) : value.toString();
                }}
              />
            )}
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '12px',
              }}
              formatter={(value: number, name: string) => {
                const metric = metrics.find((m) => metricConfig[m].label === name);
                if (metric) {
                  return [metricConfig[metric].format(value), name];
                }
                return [value, name];
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />

            {metrics.map((metric) => {
              const config = metricConfig[metric];
              if (chartType === 'line') {
                return (
                  <Line
                    key={metric}
                    yAxisId={config.yAxisId}
                    type="monotone"
                    dataKey={metric}
                    stroke={config.color}
                    strokeWidth={2}
                    name={config.label}
                    dot={{ fill: config.color, r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                );
              } else {
                return (
                  <Bar
                    key={metric}
                    yAxisId={config.yAxisId}
                    dataKey={metric}
                    fill={config.color}
                    name={config.label}
                    radius={[8, 8, 0, 0]}
                  />
                );
              }
            })}
          </Chart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
