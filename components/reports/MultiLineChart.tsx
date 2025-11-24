'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ReportRow } from '@/lib/types';
import { useMemo } from 'react';
import { motion } from 'framer-motion';

type MetricKey = 'spend' | 'conversions' | 'clicks' | 'roas';

type MultiLineChartProps = {
  data: ReportRow[];
  title?: string;
  metric: MetricKey;
  currency?: string;
  topN?: number;
};

const COLORS = [
  '#22d3ee', // cyan-400 (밝은 시안)
  '#a78bfa', // violet-400 (밝은 보라)
  '#fb923c', // orange-400 (밝은 오렌지)
  '#34d399', // emerald-400 (밝은 에메랄드)
  '#f472b6', // pink-400 (밝은 핑크)
  '#818cf8', // indigo-400 (밝은 인디고)
  '#fbbf24', // amber-400 (밝은 앰버)
  '#2dd4bf', // teal-400 (밝은 틸)
  '#fb7185', // rose-400 (밝은 로즈)
  '#c084fc', // purple-400 (밝은 퍼플)
];

export const MultiLineChart = ({
  data,
  title = '캠페인별 일별 추이',
  metric,
  currency,
  topN = 5,
}: MultiLineChartProps) => {
  const chartData = useMemo(() => {
    // 캠페인/광고세트/광고별 총합 계산하여 상위 N개 선택
    const entityTotals = data.reduce((acc, row) => {
      const entityName = row.campaignName || row.adsetName || row.adName || 'Unknown';
      if (!acc[entityName]) {
        acc[entityName] = 0;
      }
      acc[entityName] += row[metric];
      return acc;
    }, {} as Record<string, number>);

    const topEntities = Object.entries(entityTotals)
      .sort(([, a], [, b]) => b - a)
      .slice(0, topN)
      .map(([name]) => name);

    // 날짜별로 그룹핑
    const dateMap = new Map<string, Record<string, string | number>>();

    data.forEach((row) => {
      const entityName = row.campaignName || row.adsetName || row.adName || 'Unknown';
      if (!topEntities.includes(entityName)) return;

      if (!dateMap.has(row.date)) {
        dateMap.set(row.date, { date: row.date });
      }

      const dateData = dateMap.get(row.date)!;
      dateData[entityName] = ((dateData[entityName] as number) || 0) + row[metric];
    });

    return {
      chartData: Array.from(dateMap.values()).sort(
        (a, b) => new Date(a.date as string).getTime() - new Date(b.date as string).getTime()
      ),
      entities: topEntities,
    };
  }, [data, metric, topN]);

  const metricConfig: Record<MetricKey, { label: string; format: (v: number) => string }> = {
    spend: {
      label: '지출',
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
      format: (v) => v.toFixed(0),
    },
    clicks: {
      label: '클릭수',
      format: (v) => v.toFixed(0),
    },
    roas: {
      label: 'ROAS',
      format: (v) => v.toFixed(2),
    },
  };

  const config = metricConfig[metric];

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
        <p className="text-xs text-muted-foreground/80">
          상위 {topN}개 항목의 {config.label} 일별 추이
        </p>
      </div>

      <div className="relative mt-6 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData.chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(71,85,105,0.3)" />
            <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#94a3b8' }} stroke="#475569" />
            <YAxis
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              stroke="#475569"
              tickFormatter={(value) => config.format(value)}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '12px',
              }}
              formatter={(value: number) => [config.format(value), config.label]}
            />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />

            {chartData.entities.map((entity, index) => (
              <Line
                key={entity}
                type="monotone"
                dataKey={entity}
                stroke={COLORS[index % COLORS.length]}
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
