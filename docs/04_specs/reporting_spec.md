# Reporting 스펙

## 1. 목적 및 범위
- `/reports` 화면과 `/api/reports` API를 통해 Meta Marketing API 인사이트를 실시간 조회·시각화한다.
- 저장소 없이 요청 시마다 API를 호출하며, 캠페인/세트/광고 레벨 가공·집계·표시까지의 전 흐름을 포함한다.

## 2. 사용자 여정
- 진입: 인증 후 `/reports` 접근 → 기본 값으로 당일 날짜, 첫 번째 광고계정, `campaign` 레벨 선택.
- 필터 설정: 계정/날짜(시작·종료)/레벨 선택 후 `리포트 조회` 클릭 시 활성화된 필터가 확정되어 SWR 키 생성.
- 로딩/에러: SWR 로딩 동안 스켈레톤 노출, 오류 시 경고 배너(서버 메시지 표시).
- 결과: KPI 카드 → 퍼널 → 시계열/멀티라인 차트 → 테이블 순서로 표시. 데이터 없으면 테이블에서 안내 문구 노출.

## 3. UI 컴포넌트 계약
- `ReportFilters`: 필수 값(`adAccountId`, `startDate`, `endDate`, `level`)을 관리하며 제출 시 상위 상태를 갱신한다. 계정/레벨은 셀렉트, 날짜는 `<input type="date">`.
- `KpiCardGrid`: `KpiSummary`를 받아 유효·양수 값만 카드로 노출. 통화/퍼센트/소수점 형식별 애니메이션 렌더링.
- `FunnelChart`: 요약 지표 기반 퍼널 카드. (KPI 요약 객체 필요, currency optional)
- `TimeSeriesChart`: `ReportRow[]`를 날짜별 그룹핑 후 선택 메트릭(기본 spend, conversions)을 라인/바로 시각화. `currency`가 있으면 통화 축 포맷 적용.
- `MultiLineChart`: 상위 N개 엔티티(기본 5개)를 각기 다른 색상의 라인으로 표시해 비교.
- `ReportDataTable`: 레벨별 컬럼을 합성해 표 렌더링. `ctr`는 퍼센트, `spend/cpc/cpa`는 USD 포맷, `roas`는 2자리 고정. 행 키는 `date-campaignId-adsetId-adId`.
- `ReportSkeleton`: KPI/차트/테이블용 플레이스홀더 제공.

## 4. API 계약 (`GET /api/reports`)
- 요청 파라미터 (query):
  - `ad_account_id` (string, required): `act_` prefix 제외 값 전달, 서버에서 `act_` 붙여 호출.
  - `start_date` / `end_date` (YYYY-MM-DD, required)
  - `level` (enum: `campaign|adset|ad`, default `ad`)
- 응답 200: `ReportApiResponse`
  - `level`: 요청 레벨 그대로 반환
  - `rows`: 정규화·집계된 행 배열(날짜별 × 엔티티별)
  - `summary`: 합산/재계산된 KPI
  - `currency` (optional): Meta 응답의 `account_currency`
- 오류:
  - 400 잘못된 파라미터(`Invalid level`, `Missing required parameters`)
  - 500 Meta 호출 실패 또는 토큰 미설정(`META_ACCESS_TOKEN is not configured`)

## 5. 데이터 가공 규칙 (`lib/report-processor.ts`)
- 입력: Meta Insights `data[]` (날짜 단위). 문자열 숫자를 안전 변환(safeNumber).
- 주요 추출:
  - 기본 지표: `impressions`, `clicks`, `spend`, `actions/conversions`에서 구매 전환(`offsite_conversion.purchase|purchase`) 합산.
  - `purchase_roas` × `spend` → `revenue`.
  - 확장 지표: `reach`, `frequency`, `cpm`, `cpp`, `inline_link_clicks`→`linkClicks`, `video_p100_watched_actions`→`videoViews`, `add_to_cart`, `initiate_checkout`, `lead` 등을 `actions`에서 매칭.
- 그룹핑: `date` + 레벨별 ID 조합으로 Map 집계 후 CTR/CPC/CPA/ROAS/CPM/CPP/Frequency/VideoViewRate/CostPerLead 재계산.
- 정렬: 날짜 오름차순, 동일 날짜는 캠페인명 사전순.
- 요약: 전체 합계 후 파생지표 계산(CTR, CPC, CPA, ROAS, CPM, CPP, Frequency, VideoViewRate, CostPerLead).

## 6. 프론트 데이터 흐름
- 상태: `filters`(입력), `activeFilters`(실제 요청 키). `handleSubmit` 시 `activeFilters` 갱신 → SWR 키 `/api/reports?...` 생성.
- SWR fetcher: `fetch` 실패 시 JSON `error` 해석, 메시지로 throw → UI 에러 배너 표시.
- 차트/테이블 입력: `data.rows`; 퍼널/KPI 카드 입력: `data.summary`; 통화: `data.currency`.
- `trendData` 메모이제이션: 날짜별 합산 후 정렬(지출/전환/클릭/노출, ROAS 재계산).

## 7. 인증·접근 제어
- `/reports` UI는 클라이언트 컴포넌트지만 헤더의 `AuthButton`으로 로그인 상태 노출. 서버 라우트는 별도 보호 미구현이므로 배포 시 미들웨어 또는 NextAuth 세션 검증 추가 필요.
- `/api/reports`는 토큰 기반 외부 API 호출만 수행하며, 현재 내부 인증/레이트리밋 미적용 → Vercel Middleware 또는 Edge 제한 필요.

## 8. 환경 변수
- 필수: `META_ACCESS_TOKEN`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.
- 선택: `NEXT_PUBLIC_META_AD_ACCOUNT_ID`(기본 계정 설정; `act_` 제거된 값 사용).

## 9. 퍼포먼스/UX 고려사항
- SWR 캐시: 동일 키 재요청 시 캐시 사용, `cache: 'no-store'`로 서버 호출은 항상 신선.
- 로딩 경험: KPI/차트/테이블 스켈레톤 제공. 에러 시 구체 메시지 표시.
- 차트 포맷: 통화 compact, 퍼센트 2자리, 라인/바 토글 지원.

## 10. 리스크 및 백로그
- 인증 미적용 API: 외부 호출 남용 가능 → 세션 검증/레이트 리밋/프록시 필요.
- 통화 포맷: 테이블은 USD 고정 포맷, `currency` 반영 필요.
- ROAS 계산: `TimeSeriesChart` 임시 계산(`conversions*10000/spend`)과 서버 계산 불일치 가능 → 서버 계산된 `revenue/ spend` 전달 고려.
