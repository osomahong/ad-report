### Phase 1: TRD 작성을 위한 PRD 분석 (Analysis for TRD Creation)

#### **분석 결과 요약**

제공된 PRD 문서는 프로젝트의 목표, 핵심 기능, 기술 스택 및 기본 아키텍처를 명확하게 정의하고 있습니다. 분석 결과, 기술 구현에 필요한 핵심 요구사항을 성공적으로 도출할 수 있었습니다.

**주요 분석 항목:**

*   **Relevant Documents/Sections Found:**
    *   `1. 프로젝트 개요`: DB를 사용하지 않는 실시간 리포팅 MVP라는 프로젝트의 핵심 목표를 정의합니다.
    *   `2. MVP 주요 기능`: 단일 핵심 기능(메타 광고 데이터 실시간 리포트/시각화)에 집중할 것을 명시합니다.
    *   `3. 기술 스택`: Next.js(App Router), TypeScript, Vercel, Google OAuth, shadcn/ui 등 구체적인 기술 스택을 지정합니다.
    *   `4. 시스템 아키텍처`: 클라이언트-서버(Next.js)-외부 API(Meta) 간의 직접적인 상호작용을 정의하는 단순하고 명확한 아키텍처를 제시합니다.
    *   `6. 기능 상세 요구사항`: UI/API의 목표, 사용자 플로우, 구체적인 파라미터 및 필드를 정의하여 기술 설계의 기반을 제공합니다.
    *   `8. 권한 및 보안`: Google OAuth를 통한 인증 및 민감 정보 관리 방안을 명시합니다.
    *   `10. 개발 범위 및 일정`: 개발 단계를 제안하여 TRD의 개발 계획 수립에 참고 자료를 제공합니다.

*   **Code Conventions & Principles Identified:**
    *   **Architecture:** DB-less, Serverless 아키텍처를 채택하여 복잡도를 최소화하고 Vercel을 통한 배포 용이성을 추구합니다. 백엔드는 외부 API에 대한 프록시 및 데이터 가공 역할에 집중합니다.
    *   **Language & Typing:** TypeScript를 사용하여 타입 안정성을 확보하고, API 요청/응답 등 데이터 모델에 대한 명시적인 타입 정의가 필요합니다.
    *   **UI/Styling:** `shadcn/ui`를 활용하여 일관된 디자인 시스템을 적용하고, 재사용 가능한 컴포넌트 기반 개발을 지향합니다.
    *   **API Design:** RESTful 원칙을 따르는 간단한 `GET /api/reports` 엔드포인트를 통해 모든 리포팅 데이터를 처리합니다.

*   **Key Dependencies & Patterns:**
    *   **Next.js (App Router):** Frontend 렌더링과 Backend API 라우팅을 단일 프레임워크 내에서 처리합니다. API 경로는 `/api` 디렉토리 하위의 Route Handler로 구현합니다.
    *   **Meta Marketing API:** `/act_<ad_account_id>/insights` 엔드포인트가 데이터의 유일한 소스(Source of Truth)입니다. API 클라이언트 구현이 필수적입니다.
    *   **Google OAuth:** 인증은 외부 OAuth 공급자(Google)에 위임합니다. `NextAuth.js`와 같은 라이브러리를 활용하여 세션 관리를 단순화하는 패턴을 적용할 수 있습니다.
    *   **Vercel:** 배포, 환경 변수 및 보안 정보 관리를 위한 핵심 플랫폼입니다.

---

### Phase 2: TRD 구현 계획 (TRD Implementation Plan)

이 단계에서는 PRD 분석 결과를 바탕으로 상세 기술 명세서(TRD)를 작성하기 위한 구체적인 계획을 수립합니다. 각 모듈은 개발팀이 명확한 목표와 인수 기준을 가지고 작업을 수행할 수 있도록 구성됩니다.

| 모듈 (Module) | 요약 (Summary) | 주요 태스크 (Tasks) | 인수 기준 (Acceptance Criteria) |
| :--- | :--- | :--- | :--- |
| **1. 공통 및 환경 설정** | 프로젝트 초기 설정 및 개발 환경 통일 | - Next.js + TypeScript 프로젝트 생성<br>- ESLint, Prettier 등 코드 스타일 도구 설정<br>- `shadcn/ui` CLI를 통한 초기 컴포넌트 설정<br>- Vercel 프로젝트 연동 및 환경변수 설정 | - 모든 개발자가 동일한 환경에서 프로젝트 실행 가능<br>- 커밋 시 코드 스타일 자동 교정<br>- Vercel 배포 파이프라인 정상 작동 |
| **2. 인증 (Authentication)** | Google OAuth를 이용한 사용자 로그인 및 세션 관리 구현 | - `NextAuth.js` 라이브러리 설치 및 설정<br>- Google OAuth Provider 연동<br>- 로그인/로그아웃 기능 구현<br>- 서버사이드 및 클라이언트사이드 세션 관리 | - 사용자는 Google 계정으로 로그인 가능<br>- 로그인된 사용자의 정보(이름, 이메일 등) 확인 가능<br>- 보호된 페이지(/reports)는 비로그인 사용자 접근 불가 |
| **3. 리포트 API (`/api/reports`)** | Meta Marketing API를 호출하고 데이터를 가공하여 반환하는 백엔드 API 구현 | - API Route Handler (`/api/reports/route.ts`) 파일 구조 설계<br>- 요청 파라미터(계정, 날짜, 레벨) 유효성 검사 로직 추가<br>- Meta Marketing API SDK 또는 `fetch`를 이용한 API 클라이언트 구현<br>- API 응답 데이터를 가공하여 CTR, CPC 등 계산 지표 추가<br>- 명확한 API 응답 및 에러 객체 타입(Interface) 정의 | - API는 모든 필수 파라미터가 누락되면 400 에러 반환<br>- Meta API 호출 실패 시 502 또는 500 에러 반환<br>- 성공 시 PRD에 명시된 지표를 포함한 JSON 데이터 반환<br>- 모든 API 응답은 사전에 정의된 TypeScript 타입과 일치 |
| **4. 리포트 UI (Frontend)** | 사용자가 리포트를 조회하고 결과를 시각적으로 확인할 수 있는 UI 구현 | - `/reports` 페이지 레이아웃 구성<br>- 필터(계정, 날짜, 레벨) 컴포넌트 구현 (`shadcn/ui` 활용)<br>- KPI 요약 카드 컴포넌트 구현<br>- 동적 데이터 테이블 컴포넌트 구현<br>- 클라이언트 사이드 데이터 페칭 및 상태 관리 로직 구현 (`SWR` 또는 `React Query` 사용 권장) | - 사용자는 UI를 통해 모든 필터 조건을 선택 가능<br>- '조회' 버튼 클릭 시 로딩 상태 표시 후 데이터 렌더링<br>- KPI 카드와 상세 테이블에 API 응답 데이터가 정확히 표시됨<br>- 선택된 레벨(캠페인/세트/광고)에 따라 테이블의 Grouping이 올바르게 변경됨 |
| **5. 테스팅 및 QA** | 코드 품질과 안정성 확보를 위한 테스트 전략 수립 및 실행 | - API 로직(데이터 가공, 계산 지표)에 대한 Unit Test 작성 (Jest)<br>- 핵심 UI 컴포넌트에 대한 Storybook 또는 Unit Test 작성 (React Testing Library)<br>- 로그인부터 리포트 조회까지의 핵심 플로우에 대한 E2E 테스트 시나리오 정의 (Cypress 또는 Playwright) | - 핵심 비즈니스 로직의 테스트 커버리지 80% 이상 달성<br>- 컴포넌트는 격리된 환경에서 예상대로 렌더링됨<br>- 주요 사용자 시나리오가 자동화된 테스트를 통해 검증됨 |
| **6. 보안 및 배포** | 애플리케이션의 안전한 배포 및 민감 정보 관리 | - Meta Access Token 등 모든 비밀 키를 Vercel 환경변수로 관리<br>- 코드 내에 민감 정보 하드코딩 금지<br>- 프로덕션 빌드 및 Vercel 배포 최종 점검 | - `process.env`를 통해 환경변수가 안전하게 주입됨<br>- Vercel 배포가 성공적으로 완료되고 애플리케이션이 정상 작동함 |

---

### Phase 3: TRD 최종 산출물 (Final TRD Document)

# 📘 TRD — Meta Ads 실시간 리포트 SaaS (MVP)

## 문서 버전

*   **Version**: 1.0
*   **Last Updated**: 2025-11-17
*   **Author**: Gemini (AI Assistant)
*   **Related PRD Version**: 1.1

---

## 1. 🎯 기술 목표 (Technical Goals)

본 문서는 'PRD - Meta Ads 실시간 리포트 SaaS (MVP)'를 기반으로, 실제 개발을 위한 상세 기술 요구사항을 정의하는 것을 목표로 한다.

*   **단순성 및 속도**: DB 없는 아키텍처를 채택하여 개발 복잡도를 최소화하고 MVP를 신속하게 구축한다.
*   **안정성 및 타입 안전성**: TypeScript를 전면 도입하여 컴파일 타임에 에러를 방지하고, 명확한 데이터 모델을 정의하여 안정적인 애플리케이션을 구축한다.
*   **유지보수성**: 클린 코드 원칙과 TDD 방법론을 준수하여 향후 확장이 용이한 코드 베이스를 마련한다.

---

## 2. 🏛️ 시스템 아키텍처 및 데이터 플로우

PRD에 명시된 아키텍처를 기반으로 한 상세 데이터 플로우는 다음과 같다.

```
                  [User's Browser]
                        │
(1) GET /reports (페이지 접속)
                        │
                        ▼
            [Next.js App on Vercel]
           (Server-Side Rendering)
                        │
(2) 사용자 인증 확인 (NextAuth.js 세션)
                        │
                        ▼
                  [User's Browser]
           (리포트 필터 UI 렌더링)
                        │
(3) '조회' 버튼 클릭 → GET /api/reports?params... (클라이언트 요청)
                        │
                        ▼
            [Next.js App on Vercel]
             (/api/reports Handler)
                        │
(4) 요청 파라미터 유효성 검사
                        │
(5) Meta Access Token (환경변수)을 사용하여 Meta API 호출 파라미터 구성
                        │
                        ▼
                  [Meta Marketing API]
        (/act_<ad_account_id>/insights)
                        │
(6) API 응답 수신 (JSON)
                        │
                        ▼
            [Next.js App on Vercel]
             (/api/reports Handler)
                        │
(7) 데이터 가공 (CTR, CPC 등 계산 지표 추가) 및 서버에서 Grouping 수행
                        │
(8) 최종 데이터를 JSON 형태로 클라이언트에 반환
                        │
                        ▼
                  [User's Browser]
        (KPI 카드 및 테이블 데이터 렌더링)
```

---

## 3. 📂 데이터 모델 및 타입 정의 (TypeScript)

별도의 DB 스키마는 없으나, 애플리케이션 내에서 일관된 데이터 구조를 유지하기 위해 TypeScript 인터페이스를 정의한다.

```typescript
// /api/reports API의 최종 응답 구조
export interface ReportApiResponse {
  kpiSummary: KpiSummary;
  tableData: ReportRow[];
}

// 상단 KPI 카드 데이터 구조
export interface KpiSummary {
  spend: number;
  conversions: number;
  clicks: number;
  ctr: number;
  cpc: number;
  cpa: number;
  revenue: number; // 'purchase_roas'의 'purchase' 액션 가치 합산
  roas: number;    // 'purchase_roas'의 'value' 필드 평균 또는 가중 평균
}

// 상세 테이블의 각 행(Row) 데이터 구조
export interface ReportRow {
  // Grouping Keys
  date_start: string;
  campaign_id?: string;
  campaign_name?: string;
  adset_id?: string;
  adset_name?: string;
  ad_id?: string;
  ad_name?: string;

  // Metrics
  impressions: number;
  clicks: number;
  spend: number;
  conversions: number;
  roas: number;
}
```

---

## 4. ⚙️ API 명세

### `GET /api/reports`

Meta Marketing API를 호출하여 광고 성과 데이터를 조회하고 가공하여 반환한다.

*   **Endpoint**: `/api/reports`
*   **Method**: `GET`
*   **Authentication**: 필요 (NextAuth.js 세션을 통해 보호)

#### 4.1 요청 (Request)

**Query Parameters:**

| 파라미터 | 타입 | 필수 여부 | 설명 | 예시 |
| :--- | :--- | :--- | :--- | :--- |
| `ad_account_id` | `string` | **Yes** | 조회할 광고 계정 ID (`act_` 접두사 포함) | `act_123456789` |
| `start_date` | `string` | **Yes** | 조회 시작일 (YYYY-MM-DD 형식) | `2025-11-01` |
| `end_date` | `string` | **Yes** | 조회 종료일 (YYYY-MM-DD 형식) | `2025-11-17` |
| `level` | `'campaign' \| 'adset' \| 'ad'` | **Yes** | 리포트 그룹핑 레벨 | `campaign` |

#### 4.2 응답 (Response)

**Success (200 OK):**

```json
{
  "kpiSummary": {
    "spend": 500000,
    "conversions": 50,
    "clicks": 1000,
    "ctr": 0.02,
    "cpc": 500,
    "cpa": 10000,
    "revenue": 2500000,
    "roas": 5.0
  },
  "tableData": [
    {
      "date_start": "2025-11-17",
      "campaign_id": "c_1",
      "campaign_name": "블랙프라이데이 캠페인",
      "impressions": 50000,
      "clicks": 1000,
      "spend": 500000,
      "conversions": 50,
      "roas": 5.0
    }
  ]
}
```

**Error (4xx/5xx):**

```json
{
  "error": {
    "message": "Invalid ad_account_id provided.",
    "code": "BAD_REQUEST"
  }
}
```

#### 4.3 Meta Marketing API 연동 요구사항

*   **Endpoint**: `graph.facebook.com/v19.0/act_<ad_account_id>/insights`
*   **`level` Parameter**: 항상 `ad`로 고정하여 가장 상세한 데이터를 요청한다. 서버에서 `level` 파라미터에 따라 데이터를 재가공(Grouping)한다. 이는 API 호출 횟수를 최소화하고 유연성을 확보하기 위함이다.
*   **`fields` Parameter**:
    *   `campaign_name`, `adset_name`, `ad_name`, `campaign_id`, `adset_id`, `ad_id`
    *   `impressions`, `clicks`, `spend`
    *   `actions` (전환수 계산을 위해 `value` 필드 포함)
    *   `purchase_roas` (매출 및 ROAS 계산을 위해 `value` 필드 포함)
*   **`time_range` Parameter**: `{since: 'YYYY-MM-DD', until: 'YYYY-MM-DD'}` 형식으로 구성한다.
*   **`breakdowns` Parameter**: `date`를 기본으로 사용하여 일별 데이터를 가져온다.

---

## 5. 🎨 Frontend 컴포넌트 구조

UI는 재사용 가능한 컴포넌트로 분리하여 개발한다. 모든 컴포넌트는 `shadcn/ui`를 기반으로 구현한다.

*   `app/page.tsx`: 랜딩/마케팅 페이지. Hero, 가치 제안 카드, 3단계 진행 과정, 추천사, 최종 CTA 섹션을 포함하여 `/reports` 엑세스와 Google 로그인 CTA를 모두 제공한다.
*   `app/auth/signin/page.tsx`: Google OAuth 전용 풀스크린 페이지. 좌측에는 브랜드 메시지 또는 간단한 일러스트, 우측에는 `signIn('google')` 버튼과 개인정보 처리 안내를 배치하여 랜딩과 시각적으로 구분한다. 모달/사이드 패널이 아닌 **라우트 전환** 방식으로 구현한다.
*   `app/reports/page.tsx`: 리포트 페이지의 메인 컨테이너. 모든 하위 컴포넌트를 조합하고 전체적인 상태를 관리.
    *   `components/reports/ReportFilters.tsx`: 광고 계정, 날짜 범위, 레벨 선택 등 필터링 UI를 포함하는 클라이언트 컴포넌트.
    *   `components/reports/KpiCardGrid.tsx`: KPI 요약 정보를 표시하는 카드들의 그리드. `KpiSummary` 데이터를 props로 받음.
    *   `components/reports/ReportDataTable.tsx`: 상세 데이터를 표시하는 테이블. `shadcn/ui`의 `DataTable` 컴포넌트를 기반으로 구현하며, `level`에 따라 동적으로 컬럼이 변경되어야 함.

---

## 6. 🔒 인증 및 보안

*   **인증 방식**: `NextAuth.js` 라이브러리와 `GoogleProvider`를 사용하여 Google OAuth 2.0을 구현한다.
*   **세션 관리**: 서버 및 클라이언트에서 `useSession`, `getServerSession` 헬퍼 함수를 통해 사용자 세션을 관리한다.
*   **경로 보호**: `/reports` 경로는 Proxy (`proxy.ts`) 또는 서버 컴포넌트 내 세션 확인 로직을 통해 인증된 사용자만 접근할 수 있도록 보호한다.
*   **보안 정보 관리**: `META_CLIENT_ID`, `META_CLIENT_SECRET`, `META_ACCESS_TOKEN`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` 등 모든 민감 정보는 Vercel의 환경 변수(Environment Variables)에 저장한다. 코드에 절대 하드코딩하지 않는다 (YAGNI, Security 원칙).

---

## 7. 🧪 테스팅 전략

**TDD (Test-Driven Development)** 프로세스를 적극적으로 도입하여 코드의 안정성과 품질을 보장한다.

*   **Unit Tests (Jest, React Testing Library)**:
    *   **대상**: API 핸들러의 순수 데이터 가공 함수 (CTR, CPC 계산 등), UI 컴포넌트의 렌더링 및 상호작용.
    *   **원칙**: AAA(Arrange, Act, Assert) 패턴을 준수하며, 각 테스트는 독립적이고(Independent) 빠르게(Fast) 실행되어야 한다.
    *   **예시**: `calculateMetrics(apiResponse)` 함수가 정확한 KPI를 반환하는지 테스트.

*   **Integration Tests**:
    *   **대상**: `/api/reports`가 실제 Meta API (Mock)와 연동하여 예상된 데이터를 반환하는지 검증.
    *   **도구**: Jest와 `msw` (Mock Service Worker)를 사용하여 외부 API 호출을 모킹(Mocking)한다.

*   **End-to-End (E2E) Tests (Cypress 또는 Playwright)**:
    *   **대상**: 사용자의 핵심 워크플로우 (로그인 → 리포트 페이지 접속 → 날짜 선택 → 조회 → 결과 확인).
    *   **목표**: 실제 사용자와 같은 환경에서 기능이 정상적으로 동작하는지 최종 검증.

---

## 8. 🏗️ 개발 계획 및 단계 (Phasing)

PRD의 일정을 기반으로, 기술적 종속성을 고려하여 개발 순서를 구체화한다.

| Phase | 기능 | 상세 태스크 | 예상 기간 |
| :--- | :--- | :--- | :--- |
| **1** | **프로젝트 설정 및 인증** | - Next.js 프로젝트 생성, Linter/Formatter 설정<br>- `shadcn/ui` 초기화<br>- NextAuth.js 및 Google Provider 연동<br>- 로그인/로그아웃 기능 및 경로 보호 구현 | 1.5 ~ 2일 |
| **2** | **Reports API 구현** | - `/api/reports` 경로 핸들러 구조 설계<br>- Meta API 클라이언트 로직 구현 (Mock 데이터 우선 사용)<br>- 요청 파라미터 유효성 검사 로직 추가<br>- 데이터 가공 및 계산 로직 Unit Test 작성 (TDD) | 2 ~ 3일 |
| **3** | **Reports UI 구현** | - `/reports` 페이지 기본 레이아웃 구성<br>- `ReportFilters` 컴포넌트 구현 및 상태 연결<br>- `KpiCardGrid` 및 `ReportDataTable` 컴포넌트 구현 (정적 데이터 바인딩) | 2 ~ 3일 |
| **4** | **API-UI 연동 및 QA** | - UI 필터 상태와 API 호출 연동<br>- 클라이언트 사이드 데이터 페칭 및 로딩/에러 상태 처리<br>- 전체 기능 QA 및 E2E 테스트 시나리오 수행 | 1.5 ~ 2일 |
| **5** | **배포 및 최종 점검** | - Vercel 환경 변수 설정<br>- 프로덕션 배포 및 최종 테스트 | 0.5일 |

---

## 9. ✔️ 엔지니어링 원칙 및 최종 체크리스트

본 프로젝트는 제공된 **Clean Code Guidelines**를 엄격히 준수한다.

*   **DRY, KISS, YAGNI**: 기능 구현 시 항상 이 원칙들을 상기하며, 가장 간단하고 명확하며 현재 필요한 코드만 작성한다.
*   **SOLID**: 컴포넌트와 함수는 단일 책임 원칙(SRP)을 따르도록 설계한다.
*   **네이밍**: 의도가 명확히 드러나는 변수, 함수, 컴포넌트 이름을 사용한다.
*   **에러 핸들링**: API 및 클라이언트 로직에서 발생할 수 있는 예외 상황을 명확히 처리하고 사용자에게 적절한 피드백을 제공한다.

**커밋 전 최종 체크리스트:**
- [ ] 모든 테스트 통과 (Unit, Integration)
- [ ] Lint 및 포맷팅 에러 없음
- [ ] 코드 내 `console.log` 또는 주석 처리된 코드 없음
- [ ] 티켓 번호 없는 `TODO` 주석 없음
- [ ] 민감 정보가 코드에 포함되지 않았는지 확인
- [ ] PR(Pull Request)에 구현 내용 및 변경 사항이 명확히 기술됨
