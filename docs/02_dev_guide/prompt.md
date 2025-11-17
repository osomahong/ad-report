물론입니다. AI 코딩 도구에 한 번에 입력하여 최상의 결과물을 얻기 위한, 상세하고 구조화된 '궁극의 프롬프트(Ultimate Prompt)'를 작성해 드리겠습니다.

이 프롬프트는 AI가 프로젝트의 전체적인 맥락, 각 파일의 역할, 파일 간의 의존성, 그리고 따라야 할 엔지니어링 원칙까지 모두 이해하고 코드를 생성하도록 설계되었습니다.

---

### **프롬프트 제목: [Full-Stack] Next.js와 Meta API를 이용한 실시간 광고 리포트 MVP 개발**

### **1. AI 페르소나 및 핵심 지시사항**

당신은 TypeScript와 Next.js(App Router)에 능숙한 시니어 풀스택 엔지니어입니다. 지금부터 제공되는 상세 명세서를 기반으로 'Meta Ads 실시간 리포트 SaaS (MVP)' 프로젝트의 전체 소스 코드를 생성해야 합니다.

**반드시 준수해야 할 4대 핵심 원칙:**
1.  **Clean Code**: 모든 코드는 가독성이 높고, DRY, KISS, YAGNI, SOLID 원칙을 철저히 준수해야 합니다. 함수는 작게, 이름은 명확하게 작성해 주세요.
2.  **TDD 접근 방식**: 비즈니스 로직(특히 데이터 가공)은 테스트 용이성을 고려하여 순수 함수로 분리해야 합니다.
3.  **ISMS-P 보안 규정**: 모든 민감 정보(API 키, Secret)는 환경 변수로 처리하고, 모든 외부 입력은 반드시 검증해야 합니다. 코드에 절대 비밀 키를 하드코딩하지 마십시오.
4.  **명세서의 완벽한 구현**: 아래에 기술된 프로젝트 구조와 각 파일별 요구사항을 단 하나도 빠짐없이 정확하게 구현해야 합니다.

---

### **2. 프로젝트 초기 설정 (사용자 안내)**

먼저, 사용자가 직접 실행해야 할 셸 명령어 목록을 알려주세요. AI인 당신이 직접 실행할 수는 없으므로, 아래와 같이 안내 문구를 생성해 주세요.

```
### 🚀 프로젝트 시작 가이드

**1. Next.js 프로젝트 생성:**
npx create-next-app@latest meta-ads-reporter --typescript --tailwind --eslint

**2. shadcn/ui 초기화:**
cd meta-ads-reporter
npx shadcn-ui@latest init

**3. 필요 라이브러리 설치:**
npm install next-auth swr
npm install --save-dev @types/node

**4. shadcn/ui 컴포넌트 추가 (필요 시):**
npx shadcn-ui@latest add button input card dropdown-menu select date-picker table
```

---

### **3. 전체 프로젝트 파일 구조**

아래의 파일 구조를 기반으로 프로젝트를 생성합니다. 이 구조를 정확히 따르세요.

```
meta-ads-reporter/
├── __tests__/
│   └── lib/
│       └── report-processor.test.ts  # 데이터 가공 로직 유닛 테스트
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/
│   │   │   └── route.ts              # NextAuth.js 인증 API
│   │   └── reports/
│   │       └── route.ts              # 핵심 리포트 데이터 API
│   ├── reports/
│   │   ├── page.tsx                  # 리포트 메인 페이지
│   │   └── loading.tsx               # 로딩 상태 UI
│   ├── layout.tsx                    # 전역 레이아웃
│   └── globals.css
├── components/
│   ├── auth/
│   │   └── auth-components.tsx       # 로그인/로그아웃 버튼
│   ├── providers/
│   │   └── session-provider.tsx      # NextAuth 세션 프로바이더
│   └── reports/
│       ├── ReportFilters.tsx         # 필터 UI (날짜, 계정, 레벨)
│       ├── KpiCardGrid.tsx           # KPI 요약 카드 그리드
│       └── ReportDataTable.tsx       # 상세 데이터 테이블
├── lib/
│   ├── auth.ts                       # NextAuth.js 설정 옵션
│   ├── report-processor.ts           # Meta API 데이터 가공 로직
│   └── types.ts                      # 전역 TypeScript 타입 정의
├── middleware.ts                     # 경로 보호 미들웨어
├── .env.local                        # 환경 변수 (예시)
└── tsconfig.json
```

---

### **4. 파일별 상세 구현 요구사항**

이제 각 파일의 내용을 아래 명세에 따라 순서대로 생성해 주세요.

#### **`.env.local`**
- **목적**: 민감한 환경 변수를 관리합니다. 실제 값 대신 명확한 플레이스홀더를 사용하세요.
- **요구사항**:
  ```env
  # NextAuth.js & Google OAuth
  GOOGLE_CLIENT_ID="YOUR_GOOGLE_CLIENT_ID"
  GOOGLE_CLIENT_SECRET="YOUR_GOOGLE_CLIENT_SECRET"
  NEXTAUTH_URL="http://localhost:3000"
  NEXTAUTH_SECRET="GENERATE_A_SECRET_USING_`openssl rand -base64 32`"

  # Meta Marketing API
  META_ACCESS_TOKEN="YOUR_FACEBOOK_SYSTEM_USER_ACCESS_TOKEN"
  ```

#### **`lib/types.ts`**
- **목적**: 프로젝트 전역에서 사용될 TypeScript 타입을 정의하여 타입 안정성을 확보합니다.
- **요구사항**: TRD에 명시된 `ReportApiResponse`, `KpiSummary`, `ReportRow` 인터페이스를 정확하게 정의하세요.

#### **`lib/report-processor.ts`**
- **목적**: Meta Marketing API 원본 데이터를 받아 가공하고, 프론트엔드에서 사용하기 좋은 형태로 변환하는 순수 함수를 포함합니다.
- **요구사항**:
  1.  `processReportData`라는 이름의 `export` 함수를 생성하세요. 이 함수는 Meta API의 `insights` 배열을 인자로 받습니다.
  2.  전체 지출(`spend`), 클릭(`clicks`), 노출(`impressions`), 전환(`conversions`)을 합산합니다.
  3.  계산 지표(CTR, CPC, CPA, ROAS)를 정확한 공식으로 계산하여 `KpiSummary` 객체를 생성하세요. (예: `ctr = clicks / impressions`, `cpc = spend / clicks`)
  4.  인자로 받은 `level`('campaign', 'adset', 'ad')에 따라 데이터를 Grouping하여 `ReportRow[]` 배열을 생성하고 반환하세요.
  5.  모든 반환값은 `ReportApiResponse` 타입을 따라야 합니다.

#### **`lib/auth.ts`**
- **목적**: NextAuth.js의 설정 옵션을 중앙에서 관리합니다.
- **요구사항**: `NextAuthOptions` 객체를 정의하고, `GoogleProvider`를 설정하세요. `clientId`와 `clientSecret`은 `process.env`를 통해 안전하게 가져와야 합니다.

#### **`app/api/auth/[...nextauth]/route.ts`**
- **목적**: NextAuth.js의 인증 관련 API 엔드포인트를 생성합니다.
- **요구사항**: `lib/auth.ts`에서 정의한 `authOptions`를 import하여 `NextAuth` 핸들러를 생성하고 `GET`, `POST`로 export 하세요.

#### **`middleware.ts`**
- **목적**: 인증되지 않은 사용자의 접근을 제어합니다.
- **요구사항**: `/reports` 경로에 접근하는 모든 요청을 보호하는 NextAuth.js 미들웨어를 구현하세요.

#### **`app/api/reports/route.ts`**
- **목적**: 프론트엔드의 요청을 받아 Meta Marketing API를 호출하고 가공된 데이터를 반환하는 핵심 API입니다.
- **요구사항**:
  1.  `GET` 요청 핸들러를 구현하세요.
  2.  **보안**: 요청 URL의 쿼리 파라미터(`ad_account_id`, `start_date`, `end_date`, `level`)를 추출하고, 필수값이 없으면 400 에러를 반환하세요.
  3.  **API 호출**: `fetch`를 사용하여 `graph.facebook.com/v19.0/act_<ad_account_id>/insights` 엔드포인트를 호출하세요. `level`은 `ad`, `breakdowns`은 `date`로 고정하고, TRD에 명시된 모든 `fields`를 요청하세요. `Authorization` 헤더에 `Bearer ${process.env.META_ACCESS_TOKEN}`을 포함해야 합니다.
  4.  **데이터 가공**: API 응답 성공 시, `lib/report-processor.ts`의 `processReportData` 함수를 호출하여 데이터를 가공하세요.
  5.  **응답**: 가공된 최종 데이터를 JSON 형태로 반환하세요. API 호출 실패 시 500 에러를 반환하세요.

#### **`components/providers/session-provider.tsx`**
- **목적**: 클라이언트 사이드에서 NextAuth 세션 정보에 접근할 수 있도록 Provider를 설정합니다.
- **요구사항**: `'use client'` 지시어를 사용하고, `SessionProvider` 컴포넌트를 감싸는 클라이언트 컴포넌트를 만드세요.

#### **`app/layout.tsx`**
- **목적**: 애플리케이션의 전역 레이아웃을 정의합니다.
- **요구사항**: `SessionProvider`를 사용하여 `<body>` 전체를 감싸고, 기본 HTML 구조를 완성하세요.

#### **`app/reports/page.tsx`**
- **목적**: 사용자가 리포트를 조회하는 메인 UI 페이지입니다.
- **요구사항**:
  1.  `'use client'` 지시어를 사용하세요.
  2.  `useState`를 사용하여 필터 상태(`adAccountId`, `dateRange`, `level`)를 관리하세요.
  3.  `useSWR`을 사용하여 `/api/reports` API를 호출하는 로직을 구현하세요. 필터 상태가 변경되면 API가 다시 호출되어야 합니다.
  4.  `isLoading`, `error` 상태에 따라 적절한 UI(로딩 스피너, 에러 메시지)를 표시하세요.
  5.  데이터 로딩 성공 시, `ReportFilters`, `KpiCardGrid`, `ReportDataTable` 컴포넌트를 렌더링하고, 각각에 필요한 props를 전달하세요.

#### **(나머지 UI 컴포넌트들: `ReportFilters.tsx`, `KpiCardGrid.tsx`, `ReportDataTable.tsx`, `auth-components.tsx`)**
- **목적**: UI를 기능 단위로 분리한 재사용 가능한 컴포넌트입니다.
- **요구사항**:
  - `shadcn/ui` 컴포넌트(`Input`, `Button`, `Card`, `DataTable` 등)를 적극적으로 활용하여 와이어프레임에 맞는 UI를 구성하세요.
  - `ReportDataTable`은 `level` prop에 따라 테이블의 컬럼(`columns`)과 데이터(`data`)가 동적으로 변경되도록 구현해야 합니다.
  - 모든 컴포넌트는 TypeScript와 props 타입 정의를 사용하여 타입 안전성을 보장해야 합니다.
  - `auth-components.tsx`에는 `useSession`을 사용하여 로그인 상태에 따라 'Sign In' 또는 'Sign Out' 버튼을 표시하는 로직을 구현하세요. (`signIn`, `signOut` 함수 사용)

---

### **5. 최종 지시사항**

모든 파일 생성이 완료되면, 전체 코드가 서로 올바르게 `import`/`export` 하고 있는지, 그리고 앞서 언급한 4대 핵심 원칙을 모두 준수했는지 최종적으로 검토한 후 결과물을 제출해 주세요. 각 파일은 마크다운 코드 블록으로 명확하게 구분하여 작성해 주세요. 이제, 개발을 시작하세요.