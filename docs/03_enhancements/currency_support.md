# 다중 통화 지원

## 개요

Meta Marketing API에서 반환하는 광고 계정의 통화 정보를 자동으로 감지하여 올바른 화폐 단위와 로케일로 데이터를 표시합니다.

## 지원 통화

### 주요 통화 목록

| 통화 코드 | 통화명 | 심볼 | 로케일 |
|---------|--------|------|--------|
| USD | US Dollar | $ | en-US |
| KRW | 원 | ₩ | ko-KR |
| EUR | Euro | € | de-DE |
| GBP | British Pound | £ | en-GB |
| JPY | Japanese Yen | ¥ | ja-JP |
| CNY | Chinese Yuan | ¥ | zh-CN |
| AUD | Australian Dollar | A$ | en-AU |
| CAD | Canadian Dollar | C$ | en-CA |
| CHF | Swiss Franc | CHF | de-CH |
| HKD | Hong Kong Dollar | HK$ | zh-HK |
| SGD | Singapore Dollar | S$ | en-SG |
| INR | Indian Rupee | ₹ | en-IN |
| BRL | Brazilian Real | R$ | pt-BR |
| MXN | Mexican Peso | MX$ | es-MX |
| THB | Thai Baht | ฿ | th-TH |
| VND | Vietnamese Dong | ₫ | vi-VN |

## 구현 방식

### 1. Meta API에서 통화 정보 수집

**app/api/reports/route.ts**
```typescript
// account_currency 필드를 요청에 추가
url.searchParams.set(
  'fields',
  [...idFieldsByLevel[level], ...baseFields, 'account_currency'].join(',')
);
```

### 2. 데이터 처리 시 통화 정보 전달

**lib/report-processor.ts**
```typescript
export const processReportData = (
  insights: RawInsight[],
  level: ReportLevel
): ReportApiResponse => {
  // 첫 번째 인사이트에서 통화 정보 추출
  const currency = insights[0]?.account_currency;
  
  return {
    level,
    rows,
    summary,
    currency, // API 응답에 통화 정보 포함
  };
};
```

### 3. 통화 유틸리티 함수

**lib/currency.ts**

#### 통화 설정 정의
```typescript
export const CURRENCY_CONFIG: Record<
  string,
  { locale: string; symbol: string; name: string }
> = {
  USD: { locale: 'en-US', symbol: '$', name: 'US Dollar' },
  KRW: { locale: 'ko-KR', symbol: '₩', name: '원' },
  // ... 기타 통화
};
```

#### 포맷터 생성 함수
```typescript
// 통화 포맷터
export const createCurrencyFormatter = (
  currencyCode?: string,
  options?: Intl.NumberFormatOptions
) => {
  const code = currencyCode?.toUpperCase() || 'USD';
  const config = CURRENCY_CONFIG[code] || CURRENCY_CONFIG.USD;

  return new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency: code,
    maximumFractionDigits: 0,
    ...options,
  });
};

// 숫자 포맷터
export const createNumberFormatter = (currencyCode?: string) => {
  const code = currencyCode?.toUpperCase() || 'USD';
  const config = CURRENCY_CONFIG[code] || CURRENCY_CONFIG.USD;
  return new Intl.NumberFormat(config.locale);
};

// 퍼센트 포맷터
export const createPercentFormatter = (currencyCode?: string) => {
  const code = currencyCode?.toUpperCase() || 'USD';
  const config = CURRENCY_CONFIG[code] || CURRENCY_CONFIG.USD;
  return new Intl.NumberFormat(config.locale, {
    style: 'percent',
    maximumFractionDigits: 2,
  });
};
```

#### 간단한 헬퍼 함수
```typescript
export const formatCurrency = (value: number, currencyCode?: string) => {
  return createCurrencyFormatter(currencyCode).format(value);
};

export const formatNumber = (value: number, currencyCode?: string) => {
  return createNumberFormatter(currencyCode).format(value);
};

export const formatPercent = (value: number, currencyCode?: string) => {
  return createPercentFormatter(currencyCode).format(value);
};
```

### 4. 컴포넌트에서 통화 정보 활용

#### KpiCardGrid
```typescript
interface Props {
  summary: KpiSummary;
  currency?: string; // 통화 정보 추가
}

export const KpiCardGrid = ({ summary, currency }: Props) => {
  // 각 지표의 format 함수에 currency 전달
  const defaultMetrics: MetricItem[] = [
    {
      key: 'spend',
      label: '총 지출',
      format: (value, currency) => createCurrencyFormatter(currency).format(value),
      tone: 'negative',
    },
    // ...
  ];
};
```

#### TrendChart
```typescript
type TrendChartProps = {
  data: TrendDataPoint[];
  currency?: string; // 통화 정보 추가
  // ...
};

export const TrendChart = ({ data, currency, ... }: TrendChartProps) => {
  const formatCurrency = (value: number) => {
    const code = currency?.toUpperCase() || 'USD';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: code,
      maximumFractionDigits: 0,
    }).format(value);
  };
};
```

#### PerformanceChart
```typescript
type PerformanceChartProps = {
  data: ReportRow[];
  currency?: string; // 통화 정보 추가
  // ...
};

export const PerformanceChart = ({ data, currency, ... }: PerformanceChartProps) => {
  const formatValue = (value: number) => {
    const code = currency?.toUpperCase() || 'USD';
    if (metric === 'spend') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: code,
        maximumFractionDigits: 0,
      }).format(value);
    }
    // ...
  };
};
```

## 사용 예시

### 리포트 페이지
```tsx
// app/reports/page.tsx
{data && !isLoading && (
  <div className="space-y-6">
    <KpiCardGrid summary={data.summary} currency={data.currency} />
    
    <TrendChart
      data={trendData}
      currency={data.currency}
      // ...
    />
    
    <PerformanceChart
      data={data.rows}
      currency={data.currency}
      // ...
    />
  </div>
)}
```

### 데모 페이지
```tsx
// app/demo/page.tsx
<KpiCardGrid summary={demoSummary} currency="KRW" />

<TrendChart
  data={demoTrendSeries}
  currency="KRW"
  // ...
/>
```

## 폴백 처리

### 기본 통화
- 통화 정보가 없는 경우 **USD**를 기본값으로 사용
- 지원하지 않는 통화 코드인 경우에도 USD로 폴백

### 로케일 매핑
```typescript
const code = currency?.toUpperCase() || 'USD';
const config = CURRENCY_CONFIG[code] || CURRENCY_CONFIG.USD;
```

## Intl.NumberFormat 활용

### 장점
- 브라우저 네이티브 API로 성능 우수
- 다양한 로케일 자동 지원
- 통화 심볼, 천 단위 구분자, 소수점 처리 자동화

### 옵션 예시
```typescript
new Intl.NumberFormat('ko-KR', {
  style: 'currency',        // 통화 스타일
  currency: 'KRW',          // 통화 코드
  maximumFractionDigits: 0, // 소수점 자릿수
  notation: 'compact',      // 축약 표기 (1K, 1M 등)
  compactDisplay: 'short',  // 축약 표시 방식
});
```

## 테스트 시나리오

### 1. USD 계정
```
지출: $1,234
CPM: $5.67
```

### 2. KRW 계정
```
지출: ₩1,234,000
CPM: ₩5,670
```

### 3. EUR 계정
```
지출: €1.234
CPM: €5,67
```

### 4. JPY 계정
```
지출: ¥123,400
CPM: ¥567
```

## 주의사항

### Meta API 제한
- `account_currency` 필드는 계정 레벨에서만 제공
- 일부 오래된 계정은 통화 정보가 없을 수 있음
- API 버전에 따라 필드명이 다를 수 있음

### 브라우저 호환성
- Intl.NumberFormat은 모든 모던 브라우저에서 지원
- IE11 이하는 polyfill 필요 (현재 프로젝트는 모던 브라우저만 지원)

### 성능 고려사항
- 포맷터 객체를 재사용하여 성능 최적화
- 대량 데이터 포맷팅 시 메모이제이션 고려

## 향후 개선 사항

### 단기
- [ ] 사용자가 선호하는 통화로 변환 기능
- [ ] 환율 정보 표시
- [ ] 통화 정보를 로컬 스토리지에 캐싱

### 중기
- [ ] 실시간 환율 API 연동
- [ ] 다중 통화 비교 기능
- [ ] 통화별 예산 설정 기능

### 장기
- [ ] 통화 변환 히스토리 추적
- [ ] 통화별 성과 분석 리포트
- [ ] 글로벌 캠페인 통합 대시보드

## 참고 자료

- [MDN - Intl.NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)
- [Meta Marketing API - Currency](https://developers.facebook.com/docs/marketing-api/currencies)
- [ISO 4217 Currency Codes](https://www.iso.org/iso-4217-currency-codes.html)
