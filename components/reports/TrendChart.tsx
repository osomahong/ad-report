'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export type TrendDataPoint = {
  date: string;
  spend: number;
  roas: number;
  conversions: number;
  clicks?: number;
  impressions?: number;
};

type TrendChartProps = {
  data: TrendDataPoint[];
  title?: string;
  showSpend?: boolean;
  showRoas?: boolean;
  showConversions?: boolean;
  showClicks?: boolean;
  showImpressions?: boolean;
  currency?: string;
};

export const TrendChart = ({
  data,
  title = '7일 트렌드',
  showSpend = true,
  showRoas = true,
  showConversions = true,
  showClicks = false,
  showImpressions = false,
  currency,
}: TrendChartProps) => {
  const formatCurrency = (value: number) => {
    const code = currency?.toUpperCase() || 'USD';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: code,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    const code = currency?.toUpperCase() || 'USD';
    const locale = code === 'KRW' ? 'ko-KR' : 'en-US';
    return new Intl.NumberFormat(locale).format(value);
  };

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
      <p className="text-xs text-gray-500">일별 성과 추이를 확인하세요</p>
      
      <div className="mt-6 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              stroke="#94a3b8"
            />
            <YAxis 
              yAxisId="left"
              tick={{ fontSize: 12 }}
              stroke="#94a3b8"
              tickFormatter={formatNumber}
            />
            <YAxis 
              yAxisId="right" 
              orientation="right"
              tick={{ fontSize: 12 }}
              stroke="#94a3b8"
              tickFormatter={(value) => value.toFixed(2)}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '12px'
              }}
              formatter={(value: number, name: string) => {
                if (name === 'ROAS') return [value.toFixed(2), name];
                if (name === '지출') return [formatCurrency(value), name];
                return [formatNumber(value), name];
              }}
            />
            <Legend 
              wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
            />
            
            {showSpend && (
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="spend" 
                stroke="#0f172a" 
                strokeWidth={2}
                name="지출"
                dot={{ fill: '#0f172a', r: 4 }}
                activeDot={{ r: 6 }}
              />
            )}
            
            {showRoas && (
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="roas" 
                stroke="#06b6d4" 
                strokeWidth={2}
                name="ROAS"
                dot={{ fill: '#06b6d4', r: 4 }}
                activeDot={{ r: 6 }}
              />
            )}
            
            {showConversions && (
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="conversions" 
                stroke="#8b5cf6" 
                strokeWidth={2}
                name="전환수"
                dot={{ fill: '#8b5cf6', r: 4 }}
                activeDot={{ r: 6 }}
              />
            )}
            
            {showClicks && (
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="clicks" 
                stroke="#f59e0b" 
                strokeWidth={2}
                name="클릭수"
                dot={{ fill: '#f59e0b', r: 4 }}
                activeDot={{ r: 6 }}
              />
            )}
            
            {showImpressions && (
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="impressions" 
                stroke="#10b981" 
                strokeWidth={2}
                name="노출수"
                dot={{ fill: '#10b981', r: 4 }}
                activeDot={{ r: 6 }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
