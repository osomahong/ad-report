# 데이터 시각화 개선

## 개요

Meta Ads 리포트 MVP에 고급 데이터 시각화 기능을 추가하여 사용자가 광고 성과를 더 직관적으로 이해할 수 있도록 개선했습니다.

## 추가된 차트 컴포넌트

### 1. TimeSeriesChart (시계열 차트)

**위치**: `components/reports/TimeSeriesChart.tsx`

**기능**:
- 날짜를 X축으로 하는 시계열 데이터 시각화
- 라인 차트 또는 막대 차트 선택 가능
- 여러 지표 동시 표시 (spend, conversions, clicks, impressions, roas, ctr)
- 이중 Y축 지원 (좌측: 수량, 우측: 비율)
- 날짜별 자동 그룹핑 및 집계

**사용 예시**:
```tsx
<TimeSeriesChart
  data={rows}
  title="일별 지출 & 전환수 추이"
  metrics={['spend', 'conversions']}
  chartType="bar"
  currency="USD"
/>
```

### 2. MultiLineChart (멀티라인 차트)

**위치**: `components/reports/MultiLineChart.tsx`

**기능**:
- 캠페인/광고세트/광고별 일별 추이를 한 차트에 표시
- 상위 N개 항목만 선택하여 비교
- 각 항목을 다른 색상의 라인으로 구분
- 날짜를 X축으로 하여 시간에 따른 변화 추적

**사용 예시**:
```tsx
<MultiLineChart
  data={rows}
  title="캠페인별 일별 지출 추이"
  metric="spend"
  currency="USD"
  topN={5}
/>
```

### 3. TrendChart (트렌드 차트)

**위치**: `components/reports/TrendChart.tsx`

**기능**:
- 일별 성과 추이를 라인 차트로 시각화
- 지출, ROAS, 전환수, 클릭수, 노출수 등 다양한 지표 동시 표시
- 이중 Y축 지원 (좌측: 수량, 우측: 비율)
- 인터랙티브 툴팁으로 상세 정보 제공

**사용 예시**:
```tsx
<TrendChart 
  data={trendData}
  title="일별 성과 트렌드"
  showSpend={true}
  showRoas={true}
  showConversions={true}
/>
```

### 4. FunnelChart (퍼널 차트)

**위치**: `components/reports/FunnelChart.tsx`

**기능**:
- 사용자 여정의 각 단계별 전환율 시각화
- 노출 → 클릭 → 링크 클릭 → 장바구니 → 결제 시작 → 구매 전환 흐름
- 단계별 전환율 자동 계산 및 표시
- 가로 막대 차트로 각 단계의 규모 비교

**사용 예시**:
```tsx
<FunnelChart 
  data={summary} 
  title="전환 퍼널 분석" 
/>
```

### 5. PerformanceChart (성과 순위 차트)

**위치**: `components/reports/PerformanceChart.tsx`

**기능**:
- 캠페인/광고세트/광고별 총합 기준 성과 순위 비교
- 지출, 전환수, ROAS, 클릭수 등 다양한 지표 선택 가능
- 상위 N개 항목만 표시하여 핵심 성과 집중
- 세로 막대 차트로 직관적인 비교
- 날짜가 아닌 항목명을 X축으로 사용

**사용 예시**:
```tsx
<PerformanceChart 
  data={rows}
  title="캠페인별 지출 순위"
  metric="spend"
  topN={10}
/>
```

## 확장된 Meta API 필드

### 기존 필드
- impressions, clicks, spend
- actions, conversions, purchase_roas

### 추가된 필드
- **reach**: 도달수 (광고를 본 고유 사용자 수)
- **frequency**: 빈도 (사용자당 평균 노출 횟수)
- **cpm**: 1,000회 노출당 비용
- **cpp**: 1,000명 도달당 비용
- **inline_link_clicks**: 링크 클릭수
- **video_30_sec_watched_actions**: 30초 이상 동영상 시청
- **video_p100_watched_actions**: 동영상 100% 시청
- **add_to_cart**: 장바구니 추가 액션
- **initiate_checkout**: 결제 시작 액션
- **lead**: 리드 생성 액션

## 계산 지표 추가

### KpiSummary 및 ReportRow에 추가된 계산 필드
- **cpm**: (spend / impressions) × 1000
- **cpp**: (spend / reach) × 1000
- **frequency**: impressions / reach
- **videoViewRate**: videoViews / impressions
- **costPerLead**: spend / leads

## 적용된 페이지

### 1. 데모 페이지 (`/demo`)
- 전환 퍼널 분석 차트
- 일별 지출 & 전환수 추이 (막대 차트)
- 일별 ROAS & CTR 추이 (라인 차트)
- 캠페인별 일별 지출 추이 (멀티라인, 상위 3개)
- 캠페인별 일별 전환수 추이 (멀티라인, 상위 3개)
- 자동 생성 인사이트 패널

### 2. 실제 리포트 페이지 (`/reports`)
- 전환 퍼널 분석 차트
- 일별 지출 & 전환수 추이 (막대 차트)
- 일별 ROAS & CTR 추이 (라인 차트)
- 레벨별 일별 지출 추이 (멀티라인, 상위 5개)
- 레벨별 일별 전환수 추이 (멀티라인, 상위 5개)
- 상세 데이터 테이블

## 기술 스택

### Recharts
- **버전**: ^3.5.0
- **선택 이유**: 
  - React 친화적인 선언적 API
  - 반응형 디자인 기본 지원
  - 다양한 차트 타입 제공
  - TypeScript 지원 우수
  - 커스터마이징 용이

## 성능 최적화

### useMemo 활용
- 트렌드 데이터 계산 시 useMemo로 불필요한 재계산 방지
- 일별 데이터 집계 로직 최적화

### 조건부 렌더링
- 데이터가 충분할 때만 차트 표시
- 빈 데이터 처리로 불필요한 렌더링 방지

## 접근성

### ARIA 속성
- 차트 컨테이너에 적절한 role 및 aria-label 추가 가능
- 툴팁 정보를 스크린 리더가 읽을 수 있도록 구성

### 색상 대비
- WCAG AA 기준 준수
- 색맹 사용자를 고려한 색상 팔레트 선택

## 차트 설계 원칙

### 날짜 기반 시각화
- **X축은 항상 날짜**: 시간의 흐름에 따른 변화를 직관적으로 파악
- **시계열 데이터 우선**: 트렌드와 패턴 분석에 최적화
- **자동 그룹핑**: 날짜별로 데이터를 자동 집계하여 일관된 뷰 제공

### 차트 타입 선택 가이드
- **라인 차트**: 연속적인 추세 파악 (ROAS, CTR 등 비율 지표)
- **막대 차트**: 기간별 비교 (지출, 전환수 등 절대값 지표)
- **멀티라인 차트**: 여러 항목의 추이 비교 (캠페인별 성과)
- **가로 막대 차트**: 순위 비교 (성과 순위, 퍼널 단계)

### 데이터 밀도 관리
- **상위 N개 필터링**: 너무 많은 라인은 가독성 저하
- **색상 구분**: 최대 10개 색상 팔레트로 명확한 구분
- **툴팁 활용**: 상세 정보는 호버 시 표시

## 향후 개선 사항

### 단기
- [ ] 차트 데이터 CSV 내보내기 기능
- [ ] 차트 이미지 다운로드 기능
- [ ] 날짜 범위 줌/팬 기능
- [ ] 차트 범례 클릭으로 라인 토글

### 중기
- [ ] 실시간 데이터 업데이트 (WebSocket)
- [ ] 차트 타입 전환 기능 (라인 ↔ 막대)
- [ ] 비교 기간 설정 (전주 대비, 전월 대비)
- [ ] 이상치 자동 감지 및 표시

### 장기
- [ ] 대시보드 레이아웃 커스터마이징
- [ ] 차트 조합 저장 및 공유
- [ ] AI 기반 인사이트 자동 생성
- [ ] 예측 트렌드 라인 표시

## 참고 자료

- [Recharts 공식 문서](https://recharts.org/)
- [Meta Marketing API - Insights](https://developers.facebook.com/docs/marketing-api/insights)
- [WCAG 2.1 색상 대비 가이드](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)
