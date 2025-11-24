'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ReportRow } from '@/lib/types';

type PerformanceChartProps = {
  data: ReportRow[];
  title?: string;
  metric?: 'spend' | 'conversions' | 'roas' | 'clicks';
  topN?: number;
  currency?: string;
};

export const PerformanceChart = ({
  data,
  title = '캠페인별 성과',
  metric = 'spend',
  topN = 10,
  currency,
}: PerformanceChartProps) => {
  const metricLabels = {
    spend: '지출',
    conversions: '전환수',
    roas: 'ROAS',
    clicks: '클릭수',
  };

  const metricColors = {
    spend: '#22d3ee', // cyan-400
    conversions: '#a78bfa', // violet-400
    roas: '#f472b6', // pink-400
    clicks: '#fb923c', // orange-400
  };

  const sortedData = [...data]
    .sort((a, b) => b[metric] - a[metric])
    .slice(0, topN)
    .map((row) => ({
      name: row.campaignName || row.adsetName || row.adName || 'Unknown',
      value: row[metric],
    }));

  const formatValue = (value: number) => {
    const code = currency?.toUpperCase() || 'USD';
    if (metric === 'spend') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: code,
        maximumFractionDigits: 0,
      }).format(value);
    }
    if (metric === 'roas') {
      return value.toFixed(2);
    }
    const locale = code === 'KRW' ? 'ko-KR' : 'en-US';
    return new Intl.NumberFormat(locale).format(value);
  };

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
      <p className="text-xs text-gray-500">상위 {topN}개 항목의 {metricLabels[metric]} 비교</p>
      
      <div className="mt-6 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={sortedData}
            margin={{ top: 5, right: 30, left: 20, bottom: 80 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(71,85,105,0.3)" />
            <XAxis 
              dataKey="name" 
              angle={-45}
              textAnchor="end"
              height={100}
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              stroke="#475569"
            />
            <YAxis 
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              stroke="#475569"
              tickFormatter={(value) => {
                const code = currency?.toUpperCase() || 'USD';
                const locale = code === 'KRW' ? 'ko-KR' : 'en-US';
                if (metric === 'spend') {
                  return new Intl.NumberFormat(locale, {
                    notation: 'compact',
                    compactDisplay: 'short',
                  }).format(value);
                }
                return value.toFixed(0);
              }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '12px'
              }}
              formatter={(value: number) => [formatValue(value), metricLabels[metric]]}
            />
            <Bar 
              dataKey="value" 
              fill={metricColors[metric]}
              radius={[8, 8, 0, 0]}
              name={metricLabels[metric]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
