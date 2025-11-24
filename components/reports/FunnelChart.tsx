'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { motion } from 'framer-motion';

type FunnelData = {
  impressions: number;
  clicks: number;
  linkClicks?: number;
  addToCart?: number;
  initiateCheckout?: number;
  conversions: number;
  leads?: number;
};

type FunnelChartProps = {
  data: FunnelData;
  title?: string;
};

export const FunnelChart = ({ data, title = '전환 퍼널' }: FunnelChartProps) => {
  const funnelSteps = [
    { name: '노출', value: data.impressions, color: '#34d399' }, // emerald-400
    { name: '클릭', value: data.clicks, color: '#22d3ee' }, // cyan-400
  ];

  if (data.linkClicks && data.linkClicks > 0) {
    funnelSteps.push({ name: '링크 클릭', value: data.linkClicks, color: '#a78bfa' }); // violet-400
  }

  if (data.addToCart && data.addToCart > 0) {
    funnelSteps.push({ name: '장바구니', value: data.addToCart, color: '#fb923c' }); // orange-400
  }

  if (data.initiateCheckout && data.initiateCheckout > 0) {
    funnelSteps.push({ name: '결제 시작', value: data.initiateCheckout, color: '#fbbf24' }); // amber-400
  }

  if (data.conversions > 0) {
    funnelSteps.push({ name: '구매 전환', value: data.conversions, color: '#f472b6' }); // pink-400
  }

  if (data.leads && data.leads > 0) {
    funnelSteps.push({ name: '리드', value: data.leads, color: '#c084fc' }); // purple-400
  }

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('ko-KR').format(value);
  };

  const calculateConversionRate = (current: number, previous: number) => {
    if (!previous) return 0;
    return ((current / previous) * 100).toFixed(2);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="group relative overflow-hidden rounded-3xl border border-border/50 bg-card p-8 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
    >
      {/* 배경 그라디언트 */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      
      <div className="relative space-y-2">
        <h3 className="font-display text-lg font-bold tracking-tight text-foreground">{title}</h3>
        <p className="text-xs text-muted-foreground">사용자 여정의 각 단계별 전환율을 확인하세요</p>
      </div>
      
      <div className="relative mt-6 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={funnelSteps} 
            layout="vertical"
            margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(71,85,105,0.3)" />
            <XAxis 
              type="number"
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              stroke="#475569"
              tickFormatter={formatNumber}
            />
            <YAxis 
              type="category"
              dataKey="name"
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              stroke="#475569"
              width={90}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '12px'
              }}
              formatter={(value: number) => [formatNumber(value), '수량']}
            />
            <Bar dataKey="value" radius={[0, 8, 8, 0]}>
              {funnelSteps.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="relative mt-6 grid grid-cols-2 gap-4 text-xs sm:grid-cols-3">
        {funnelSteps.map((step, index) => {
          if (index === 0) return null;
          const prevStep = funnelSteps[index - 1];
          const rate = calculateConversionRate(step.value, prevStep.value);
          
          return (
            <div
              key={step.name}
              className="group/rate relative overflow-hidden rounded-2xl border border-border/30 bg-gradient-to-br from-secondary/50 to-secondary/30 p-5 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover/rate:opacity-100" />
              <p className="relative text-2xs font-bold uppercase tracking-wider text-muted-foreground/80">
                {prevStep.name} → {step.name}
              </p>
              <p className="relative mt-3 bg-gradient-to-r from-primary via-primary/90 to-accent bg-clip-text font-display text-3xl font-black text-transparent">
                {rate}%
              </p>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};
