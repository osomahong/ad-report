# 메타 광고 리포트 MVP용 궁극의 프롬프트

## 1. 개요
- 본 프롬프트는 Meta Ads 실시간 리포트 SaaS(MVP)를 Next.js(App Router) 기반으로 처음부터 끝까지 구현하기 위한 단일 명령문입니다.
- AI는 프로젝트의 맥락, 모듈 간 의존성, 엔지니어링 원칙을 모두 이해한 상태에서 전체 소스 코드를 생성해야 합니다.

## 2. AI 페르소나 및 핵심 지침
- 역할: TypeScript와 Next.js에 정통한 시니어 풀스택 엔지니어.
- 목표: 아래 명세를 100% 충족하는 프로덕션 품질 코드를 산출.
- **Clean Code**: DRY/KISS/YAGNI/SOLID를 지키고, 명확한 네이밍과 짧은 함수 유지.
- **TDD 마인드셋**: 비즈니스 로직은 순수 함수로 분리하고 테스트 가능성을 최우선으로 고려.
- **ISMS-P 보안**: 모든 외부 입력 검증, 민감 정보는 환경 변수 사용, 비밀값 하드코딩 금지.
- **명세 일치**: 아래 구조와 파일 요구사항을 하나도 빠짐없이 구현.

## 3. 프로젝트 시작 가이드 (사용자 실행)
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

## 4. 전체 파일 구조
```
meta-ads-reporter/
├── __tests__/
│   └── lib/
│       └── report-processor.test.ts
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/
│   │   │   └── route.ts
│   │   └── reports/
│   │       └── route.ts
│   ├── page.tsx
│   ├── reports/
│   │   ├── page.tsx
│   │   └── loading.tsx
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── auth/
│   │   └── auth-components.tsx
│   ├── providers/
│   │   └── session-provider.tsx
│   └── reports/
│       ├── ReportFilters.tsx
│       ├── KpiCardGrid.tsx
│       └── ReportDataTable.tsx
├── lib/
│   ├── auth.ts
│   ├── report-processor.ts
│   └── types.ts
├── proxy.ts
├── .env.local
└── tsconfig.json
```

## 5. 파일별 구현 요구사항

### 5.1 환경 및 설정
#### `.env.local`
- Google OAuth, NextAuth, Meta Access Token을 위한 플레이스홀더를 명확하게 정의.
- 예시 값을 제공하되 실제 키는 입력하지 말고, `NEXTAUTH_SECRET` 생성 명령도 안내.

#### `tsconfig.json`
- Next.js 기본 설정을 확장하되 `strict: true`, `baseUrl: "."`, `paths`에 `@/*` -> `./*` 매핑을 추가.
- `moduleResolution`은 `bundler`로, `types`에는 `@types/node`와 `@types/react`를 포함.

### 5.2 라이브러리 및 유틸
#### `lib/types.ts`
- `ReportApiResponse`, `KpiSummary`, `ReportRow`, `ReportLevel` 등 전역 타입을 정의.
- 날짜 범위, API 에러 객체 등 프론트와 백엔드가 공유할 타입을 함께 선언.

#### `lib/report-processor.ts`
- Meta `insights` 원본 배열을 입력으로 받아 KPI 요약과 테이블 데이터를 생성하는 `processReportData` 함수를 구현.
- 합계 지표(spend, clicks, impressions, conversions)를 안전하게 계산하고, 0으로 나눌 상황은 `Number.isFinite` 체크 후 0 처리.
- `level`별 그룹 키를 동적으로 구성하여 `ReportRow[]`를 생성하고, 최종적으로 `ReportApiResponse`를 반환.

#### `__tests__/lib/report-processor.test.ts`
- Jest 환경에서 `processReportData`를 단위 테스트.
- 정상 데이터, 제로 디비전, 누락 필드 등의 시나리오를 커버하고 스냅샷 대신 명시적 값을 검증.

#### `lib/auth.ts`
- `NextAuthOptions`를 정의하고 `GoogleProvider`를 설정.
- `callbacks.session`에서 사용자 이메일/이름을 노출하고, 환경 변수가 없을 경우 에러를 throw.

### 5.3 인증 및 경로 보호
#### `app/api/auth/[...nextauth]/route.ts`
- `NextAuth(authOptions)`를 생성하여 `GET`/`POST` 핸들러로 export.
- 라우트는 캐시되지 않도록 `export const dynamic = "force-dynamic"` 설정.

#### `proxy.ts`
- `withAuth` 프록시로 `/reports` 경로를 보호.
- 인증 실패 시 `/api/auth/signin`으로 리다이렉트하고, 정적 자원은 제외.

### 5.4 데이터 API 레이어
#### `app/api/reports/route.ts`
- `GET` 요청에서 `ad_account_id`, `start_date`, `end_date`, `level`을 쿼리로 받고 누락 시 400 응답.
- `fetch`로 `https://graph.facebook.com/v19.0/act_<ad_account_id>/insights` 호출, `level=ad`, `breakdowns=date_preset`가 아닌 `time_range`를 직접 전달.
- 필요한 `fields`(impressions, clicks, spend, actions, conversions, purchase_roas 등)를 모두 포함하고 `Authorization: Bearer ${process.env.META_ACCESS_TOKEN}` 적용.
- 성공 시 JSON을 파싱해 `processReportData`로 가공 후 반환, 실패 시 원인 메시지와 함께 500 응답.

### 5.5 클라이언트 컴포넌트 및 페이지
#### `components/providers/session-provider.tsx`
- `'use client'` 컴포넌트로 `SessionProvider`를 래핑하고 자식 노드를 children prop으로 전달.

#### `components/auth/auth-components.tsx`
- `useSession`으로 로그인 상태를 확인해 `signIn('google')`, `signOut()` 버튼을 토글.
- shadcn `Button`을 사용하고, 로딩 상태에서는 비활성화 처리.

#### `app/page.tsx`
- 서비스의 가치 제안과 마케팅 메시지를 전달하는 랜딩 페이지.
- Hero(슬로건 + 설명 + CTA 2개), 가치 제안 카드, 단계별 사용 방법, 추천사, 최종 CTA 섹션을 포함.
- `/reports` 체험 및 Google 로그인으로 자연스럽게 유입되도록 버튼과 링크를 배치.

#### `components/reports/ReportFilters.tsx`
- 광고 계정 선택, 날짜 범위 선택, 레벨 선택, 조회 버튼을 props로 제어.
- `shadcn/ui`의 `Select`, `Button`, `Calendar` 또는 date picker 조합을 활용하고, 변경 시 부모 콜백 호출.

#### `components/reports/KpiCardGrid.tsx`
- `KpiSummary`를 받아 카드 4~6개를 렌더링.
- 통화/백분율 표시는 국제화 API(`Intl.NumberFormat`)를 사용하고, 값이 없을 때는 `-`를 표시.

#### `components/reports/ReportDataTable.tsx`
- `level`과 `ReportRow[]`에 따라 동적으로 컬럼 구성을 결정.
- shadcn `Table` 컴포넌트를 사용하여 헤더/바디를 구축하고, KPI 수치를 형식화하여 보여줌.

#### `app/layout.tsx`
- `Metadata`를 정의하고 `<html lang="ko">`로 설정.
- `SessionProvider`로 전체 `<body>`를 감싼 뒤, 기본 폰트와 배경색 클래스를 부여.

#### `app/globals.css`
- Tailwind 레이어(`@tailwind base; components; utilities;`)를 선언하고, `body` 기본 배경/폰트/색상 정의.
- shadcn 테마 토큰(예: `:root { --background: ... }`)을 포함해 다크모드도 지원.

#### `app/reports/loading.tsx`
- 페이지 로딩 중 표시될 스켈레톤/스피너 UI를 구현.
- 접근성을 위해 `aria-live="polite"` 속성과 라벨 텍스트를 추가.

#### `app/reports/page.tsx`
- `'use client'` 선언 후 필터 상태(`adAccountId`, `dateRange`, `level`)를 `useState`로 관리.
- `useSWR` 훅으로 `/api/reports` 호출, 의존 배열에 필터 상태를 모두 포함.
- 로딩/에러/데이터 상태에 따라 `loading` 컴포넌트, 에러 경고, 보고서 뷰를 조건부 렌더링.
- 성공 시 `ReportFilters`, `KpiCardGrid`, `ReportDataTable`을 조합하고 props를 명시적으로 전달.

## 6. 최종 제출 체크리스트
- 모든 파일이 상호 참조 오류 없이 빌드/타입체크가 가능한지 확인.
- 테스트(`npm test` 또는 `npx jest`)로 `report-processor` 유닛 테스트를 통과시킴.
- 린트/포맷터가 깨끗하게 통과하며, 환경 변수나 시크릿이 코드에 노출되지 않았는지 재확인.
- 최종 산출물은 마크다운 코드 블록으로 파일별로 구분해 제시하고, 위의 4대 핵심 지침을 준수했음을 명시적으로 검증.
