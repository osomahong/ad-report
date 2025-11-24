# 확장 지표 가이드

## 개요

Meta Marketing API에서 제공하는 다양한 광고 지표를 추가로 수집하여 더 풍부한 성과 분석을 가능하게 합니다.

## 추가된 원시 지표 (Raw Metrics)

### 도달 및 빈도
- **reach**: 광고를 본 고유 사용자 수
- **frequency**: 사용자당 평균 노출 횟수 (impressions / reach)

### 비용 효율성
- **cpm**: 1,000회 노출당 비용 (Cost Per Mille)
- **cpp**: 1,000명 도달당 비용 (Cost Per Person)
- **cost_per_inline_link_click**: 링크 클릭당 비용

### 참여 지표
- **inline_link_clicks**: 광고 내 링크 클릭 수
- **video_30_sec_watched_actions**: 30초 이상 동영상 시청
- **video_p25_watched_actions**: 동영상 25% 시청
- **video_p50_watched_actions**: 동영상 50% 시청
- **video_p75_watched_actions**: 동영상 75% 시청
- **video_p100_watched_actions**: 동영상 100% 완료 시청

### 전환 퍼널
- **add_to_cart**: 장바구니 추가 액션
- **initiate_checkout**: 결제 시작 액션
- **lead**: 리드 생성 액션

## 계산 지표 (Calculated Metrics)

### 기존 계산 지표
```typescript
ctr = clicks / impressions
cpc = spend / clicks
cpa = spend / conversions
roas = revenue / spend
```

### 추가된 계산 지표
```typescript
cpm = (spend / impressions) × 1000
cpp = (spend / reach) × 1000
frequency = impressions / reach
videoViewRate = videoViews / impressions
costPerLead = spend / leads
```

## API 요청 필드 구성

### app/api/reports/route.ts
```typescript
const baseFields = [
  'date_start',
  'date_stop',
  'impressions',
  'clicks',
  'spend',
  'actions',
  'conversions',
  'purchase_roas',
  // 확장 필드
  'reach',
  'frequency',
  'cpm',
  'cpp',
  'cost_per_inline_link_click',
  'inline_link_clicks',
  'video_30_sec_watched_actions',
  'video_p25_watched_actions',
  'video_p50_watched_actions',
  'video_p75_watched_actions',
  'video_p100_watched_actions',
];
```

## 데이터 처리 로직

### lib/report-processor.ts

#### 1. 원시 데이터 정규화
```typescript
const normalizeRow = (insight: RawInsight): ReportRow => {
  // 기본 필드
  const impressions = safeNumber(insight.impressions);
  const clicks = safeNumber(insight.clicks);
  const spend = safeNumber(insight.spend);
  
  // 확장 필드
  const reach = safeNumber(insight.reach);
  const linkClicks = safeNumber(insight.inline_link_clicks);
  const videoViews = findMetricValue(
    insight.video_p100_watched_actions, 
    ['video_view']
  );
  
  // actions 배열에서 특정 액션 추출
  const addToCart = findMetricValue(
    insight.actions, 
    ['offsite_conversion.add_to_cart', 'add_to_cart']
  );
  const initiateCheckout = findMetricValue(
    insight.actions, 
    ['offsite_conversion.initiate_checkout', 'initiate_checkout']
  );
  const leads = findMetricValue(
    insight.actions, 
    ['offsite_conversion.lead', 'lead']
  );
  
  return { /* ... */ };
};
```

#### 2. 레벨별 그룹핑 시 집계
```typescript
// 확장 필드도 합산
existing.reach = (existing.reach ?? 0) + (row.reach ?? 0);
existing.linkClicks = (existing.linkClicks ?? 0) + (row.linkClicks ?? 0);
existing.videoViews = (existing.videoViews ?? 0) + (row.videoViews ?? 0);
existing.addToCart = (existing.addToCart ?? 0) + (row.addToCart ?? 0);
existing.initiateCheckout = (existing.initiateCheckout ?? 0) + (row.initiateCheckout ?? 0);
existing.leads = (existing.leads ?? 0) + (row.leads ?? 0);
```

#### 3. 계산 지표 생성
```typescript
const rows: ReportRow[] = Array.from(grouped.values())
  .map((row) => {
    const reach = row.reach ?? 0;
    const videoViews = row.videoViews ?? 0;
    const leads = row.leads ?? 0;
    
    return {
      ...row,
      cpm: row.impressions ? (row.spend / row.impressions) * 1000 : 0,
      cpp: reach ? (row.spend / reach) * 1000 : 0,
      frequency: reach ? row.impressions / reach : 0,
      videoViewRate: row.impressions ? videoViews / row.impressions : 0,
      costPerLead: leads ? row.spend / leads : 0,
    };
  });
```

## KPI 카드 표시

### components/reports/KpiCardGrid.tsx

확장된 지표를 KPI 카드에 자동으로 표시합니다:

```typescript
const defaultMetrics: MetricItem[] = [
  // 기존 지표
  { key: 'spend', label: '총 지출', /* ... */ },
  { key: 'impressions', label: '노출수', /* ... */ },
  { key: 'clicks', label: '클릭수', /* ... */ },
  { key: 'conversions', label: '전환수', /* ... */ },
  { key: 'ctr', label: 'CTR', /* ... */ },
  { key: 'roas', label: 'ROAS', /* ... */ },
  
  // 확장 지표
  { key: 'reach', label: '도달수', /* ... */ },
  { key: 'frequency', label: '빈도', /* ... */ },
  { key: 'cpm', label: 'CPM', /* ... */ },
  { key: 'linkClicks', label: '링크 클릭', /* ... */ },
  { key: 'videoViews', label: '동영상 조회', /* ... */ },
  { key: 'leads', label: '리드', /* ... */ },
];
```

**조건부 표시**: 값이 0보다 큰 지표만 표시하여 UI 깔끔하게 유지

## 사용 사례별 주요 지표

### 브랜드 인지도 캠페인
- **reach**: 얼마나 많은 사람에게 도달했는가
- **frequency**: 사용자당 몇 번 노출되었는가
- **cpm**: 1,000명에게 도달하는 비용

### 퍼포먼스 캠페인
- **conversions**: 실제 구매 전환 수
- **roas**: 광고비 대비 매출
- **cpa**: 전환당 비용

### 동영상 캠페인
- **videoViews**: 완료 시청 수
- **videoViewRate**: 노출 대비 시청 비율
- **video_p75_watched_actions**: 75% 이상 시청한 사용자

### 리드 생성 캠페인
- **leads**: 생성된 리드 수
- **costPerLead**: 리드당 비용
- **initiateCheckout**: 결제 시작 수

## 데이터 품질 관리

### 안전한 숫자 변환
```typescript
const safeNumber = (value?: string) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};
```

### 액션 타입 매칭
```typescript
const findMetricValue = (
  entries: Array<{ action_type: string; value: string }> | undefined,
  matchTypes: string[]
) => {
  if (!entries?.length) return 0;
  for (const type of matchTypes) {
    const entry = entries.find((item) => item.action_type === type);
    if (entry) {
      const numeric = Number(entry.value);
      if (Number.isFinite(numeric)) return numeric;
    }
  }
  return 0;
};
```

### 0으로 나누기 방지
모든 계산 지표에서 분모가 0인 경우 0을 반환하여 에러 방지

## Meta API 제한 사항

### 필드 가용성
- 일부 필드는 광고 목표(objective)에 따라 제공되지 않을 수 있음
- 동영상 관련 지표는 동영상 광고에만 적용
- 리드 지표는 리드 생성 캠페인에만 적용

### 데이터 지연
- 실시간 데이터는 최대 48시간 지연 가능
- 최종 데이터는 28일 후 확정

### API 할당량
- 시간당 요청 제한 존재
- 대량 데이터 조회 시 페이지네이션 필요

## 문제 해결

### 특정 필드가 반환되지 않는 경우
1. 광고 계정의 권한 확인
2. 캠페인 목표(objective)와 필드 호환성 확인
3. Meta API 버전 확인 (현재 v19.0 사용)

### 계산 지표가 이상한 경우
1. 원시 데이터 값 확인
2. 0으로 나누기 발생 여부 확인
3. 데이터 타입 변환 오류 확인

## 참고 자료

- [Meta Marketing API - Insights Parameters](https://developers.facebook.com/docs/marketing-api/insights/parameters)
- [Meta Marketing API - Action Types](https://developers.facebook.com/docs/marketing-api/insights/action-breakdowns)
- [Meta Marketing API - Best Practices](https://developers.facebook.com/docs/marketing-api/best-practices)
