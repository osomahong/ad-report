물론입니다. 제공된 PRD, TRD 및 여러 엔지니어링 가이드라인(Clean Code, TDD, ISMS-P)을 종합하여, 빈 폴더 상태에서 Meta Ads 리포트 MVP를 완성하기까지의 상세하고 단계적인 개발 가이드 문서를 마크다운 형식으로 작성해 드리겠습니다.

이 문서는 단순한 코드 나열이 아닌, "왜" 이렇게 해야 하는지에 대한 원칙과 근거를 함께 제시하여 시니어 소프트웨어 엔지니어의 가이드 역할을 하도록 구성되었습니다.

---

# 📘 Meta Ads 실시간 리포트 SaaS (MVP) 개발 가이드

**문서 목적**: 본 문서는 'PRD - Meta Ads 실시간 리포트 SaaS (MVP)' v1.1 및 관련 TRD v1.0을 기반으로, 프로젝트 초기 설정부터 MVP 기능 완성 및 배포까지의 전 과정을 상세히 안내합니다. 모든 개발 단계는 제공된 Clean Code, TDD, ISMS-P 보안 가이드라인을 철저히 준수합니다.

---

## Phase 0: 프로젝트 초기화 및 환경 구축

**목표**: 모든 개발자가 동일하고 안정적인 환경에서 개발을 시작할 수 있도록 프로젝트의 뼈대를 구축하고, 코드 품질을 강제하는 도구를 설정합니다.

### 1. 프로젝트 생성 (Next.js with TypeScript)

Next.js App Router를 사용하여 프로젝트를 생성합니다.

```bash
npx create-next-app@latest meta-ads-reporter --typescript --tailwind --eslint
```

> **Clean Code 원칙**: 프로젝트 이름(`meta-ads-reporter`)은 의도를 명확히 드러내도록 정합니다.

### 2. 코드 스타일 일관성 확보 (Prettier)

ESLint와의 충돌을 방지하며 코드 포맷팅을 자동화합니다.

```bash
npm install --save-dev prettier prettier-plugin-tailwindcss
```

`package.json`에 스크립트를 추가합니다.

```json
"scripts": {
  // ... existing scripts
  "format": "prettier --write \"**/*.{ts,tsx,md,json}\""
},```

프로젝트 루트에 `.prettierrc.json` 파일을 생성합니다.

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

### 3. UI 컴포넌트 시스템 초기화 (shadcn/ui)

TRD에 명시된 `shadcn/ui`를 설정합니다. 이는 재사용 가능한 컴포넌트 기반 개발을 장려합니다.

```bash
npx shadcn-ui@latest init
```

> **YAGNI 원칙**: 지금 당장 필요한 Button, Dropdown, Date Picker 등의 컴포넌트만 설치합니다. 모든 컴포넌트를 미리 설치할 필요는 없습니다.

### 4. 버전 관리 설정 (Git)

```bash
git init
git add .
git commit -m "Initial commit: Setup Next.js, TypeScript, and shadcn/ui"
```

> **버전 관리 원칙**: 커밋은 하나의 논리적 변경 단위를 가져야 합니다. "초기 설정"은 훌륭한 첫 커밋 단위입니다.

---

## Phase 1: 인증 시스템 구축 (Google OAuth)

**목표**: ISMS-P 규정을 준수하며 `NextAuth.js`를 이용해 안전한 Google OAuth 로그인 기능을 구현합니다. TDD 방법론을 적용하여 인증 로직의 안정성을 확보합니다.

### 1. 라이브러리 설치

```bash
npm install next-auth
```

### 2. TDD: 보호된 페이지 접근 테스트 (RED)

가장 먼저 "로그인하지 않은 사용자는 `/reports` 페이지에 접근할 수 없다"는 시나리오를 테스트합니다.

**Jest 및 React Testing Library 설정:**

```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom jest-environment-jsdom
```

`jest.config.js` 와 `jest.setup.js` 를 설정합니다. (공식 Next.js 문서를 참고하여 설정)

**(RED) 실패하는 테스트 작성:**
`__tests__/reports.test.tsx` (예시)

```typescript
// Arrange: 비인증 상태를 모킹합니다.
jest.mock('next-auth/react', () => ({
  useSession: jest.fn(() => ({ data: null, status: 'unauthenticated' })),
}));

it('should redirect to login page if user is not authenticated', () => {
  // Act: /reports 페이지를 렌더링하려고 시도합니다.
  // ... (라우터 모킹 및 페이지 렌더링 로직)

  // Assert: 로그인 페이지로 리디렉션되었는지 확인합니다.
  expect(mockRouter.push).toHaveBeenCalledWith('/auth/signin');
});
```

### 3. Google OAuth 구현 (GREEN)

이제 테스트를 통과시키기 위한 최소한의 코드를 작성합니다.

**환경 변수 설정:**
프로젝트 루트에 `.env` 파일을 생성합니다.

> **ISMS-P (C-2) 키 관리**: 비밀 키는 절대 코드에 하드코딩하지 않습니다. 환경 변수를 사용하고, 이 파일은 `.gitignore`에 반드시 포함되어야 합니다.

```.env
GOOGLE_CLIENT_ID="YOUR_GOOGLE_CLIENT_ID"
GOOGLE_CLIENT_SECRET="YOUR_GOOGLE_CLIENT_SECRET"
NEXTAUTH_SECRET="A_STRONG_RANDOM_SECRET" # `openssl rand -base64 32` 명령어로 생성
NEXTAUTH_URL="http://localhost:3000"
```

**NextAuth API 라우트 생성:**
`app/api/auth/[...nextauth]/route.ts`

```typescript
import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  // ... 추가 설정
});

export { handler as GET, handler as POST };
```

**Proxy를 통한 경로 보호:**
프로젝트 루트에 `proxy.ts` 파일을 생성합니다. 데모 체험용 `/demo` 경로는 인증 없이 접근해야 하므로 `matcher`에는 포함하지 않습니다.

```typescript
import { withAuth } from 'next-auth/middleware';

export const proxy = withAuth({
  pages: {
    signIn: '/auth/signin',
  },
});

export const config = { matcher: ['/reports'] };
```

이제 다시 테스트를 실행하면 통과할 것입니다. (GREEN)

### 4. 리팩토링 (REFACTOR)

- 인증 관련 설정이 복잡해질 경우, `lib/authOptions.ts`와 같은 별도 파일로 분리하여 코드의 가독성과 단일 책임 원칙(SRP)을 준수합니다.
- `SessionProvider`를 `layout.tsx`에 추가하여 전역적으로 세션 상태를 관리하도록 구조를 개선합니다.

### 5. 로그인 페이지 전용 라우트 구성

- `app/auth/signin/page.tsx`를 생성하고, 랜딩 페이지 우측 슬라이드 패널 대신 **풀스크린 라우트 전환**으로 로그인 흐름을 만든다.
- 레이아웃은 좌측 영역(브랜드 메시지, 제품 스크린샷)과 우측 영역(Headline, 짧은 설명, `signIn('google')` 버튼, 개인정보 처리 안내)으로 2열 분할한다.
- Hero/Value Props 등 랜딩 섹션을 재사용하지 말고, 로그인 화면을 최소 요소로 유지해 사용자가 현재 위치를 명확히 인지하도록 한다.
- 상단에 `Button` + `Link` 조합으로 `메인으로 돌아가기` CTA를 제공하여 혼란 없이 랜딩으로 복귀할 수 있게 한다.

---

## Phase 2: 리포트 API 구현 (`GET /api/reports`)

**목표**: TRD 명세에 따라 Meta Marketing API를 호출하고, 비즈니스 로직(CTR, CPC 계산 등)을 적용하여 최종 데이터를 반환하는 백엔드 API를 TDD로 개발합니다.

### 1. TDD: 요청 파라미터 유효성 검사 (RED → GREEN)

**(RED) 실패하는 테스트 작성:**
`__tests__/api/reports.test.ts`

```typescript
it('should return 400 Bad Request if ad_account_id is missing', async () => {
  // Arrange: 필수 파라미터가 누락된 요청 생성
  const req = createMockRequest({ query: { start_date: '...', /* ad_account_id 누락 */ } });
  
  // Act: API 핸들러 호출
  const res = await GET(req);

  // Assert: 400 상태 코드와 에러 메시지 확인
  expect(res.status).toBe(400);
});
```

**(GREEN) 유효성 검사 로직 추가:**
`app/api/reports/route.ts`

```typescript
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const adAccountId = searchParams.get('ad_account_id');

  if (!adAccountId) {
    return NextResponse.json({ error: 'ad_account_id is required' }, { status: 400 });
  }
  // ...
}
```

> **ISMS-P (D-2) 보안 코딩**: 모든 외부 입력값은 신뢰할 수 없으므로 반드시 검증해야 합니다. 이는 Injection 공격을 방어하는 첫 단계입니다.

### 2. TDD: 핵심 비즈니스 로직 테스트 (RED → GREEN → REFACTOR)

Meta API 응답을 가공하는 순수 함수를 먼저 테스트합니다.

**(RED) 실패하는 테스트 작성:**
`lib/report-processor.test.ts`

```typescript
it('should correctly calculate CTR, CPC, and CPA', () => {
  // Arrange: Meta API의 모의 응답 데이터
  const mockApiResponse = { spend: 100, clicks: 20, actions: [{ action_type: 'conversion', value: 5 }] };
  
  // Act: 데이터 가공 함수 실행
  const result = processReportData([mockApiResponse]);

  // Assert: 계산된 지표가 정확한지 확인
  expect(result.kpiSummary.cpc).toBe(5); // 100 / 20
  expect(result.kpiSummary.cpa).toBe(20); // 100 / 5
});
```

**(GREEN) 데이터 가공 로직 구현:**
`lib/report-processor.ts`

```typescript
export function processReportData(data: any[]) {
  // ... spend, clicks, conversions 등을 합산
  // ... cpc = spend / clicks
  // ... cpa = spend / conversions
  // ... 계산 로직 구현
  return { kpiSummary: { /* ... */ }, tableData: [ /* ... */ ] };
}
```

**(REFACTOR) 리팩토링:**
- 복잡한 계산 로직을 더 작은 함수로 분리합니다. (e.g., `calculateCpc`, `sumConversions`)
- TypeScript 인터페이스(`ReportApiResponse`, `KpiSummary` 등)를 사용하여 데이터 모델의 타입을 명확히 정의합니다. 이는 타입 안정성을 높이고 코드 가독성을 향상시킵니다. (Clean Code)

### 3. Meta API 연동 및 모킹(Mocking)

`msw` (Mock Service Worker) 또는 `jest.mock`을 사용하여 외부 Meta API 호출을 모킹하고, API 핸들러가 이 모의 데이터를 올바르게 처리하는지 통합 테스트를 진행합니다.

> **ISMS-P (C-2) 키 관리**: Meta Access Token은 `.env`에 `META_ACCESS_TOKEN`으로 저장하고, API 호출 시 `Authorization` 헤더에 담아 사용합니다.

---

## Phase 3: 랜딩 페이지 구현 (`/` 페이지)

**목표**: 서비스 가치를 마케팅 관점에서 설명하고 `/reports` 체험 및 Google 로그인으로 이어지는 사용자 흐름을 만든다.

- `app/page.tsx`에 Hero, 가치 제안 카드 3개 이상, 단계별 사용 방법(3스텝), 고객 추천사, 최종 CTA 섹션을 배치한다.
- CTA 버튼 2개(`리포트 보기`, `Google 로그인`)를 Hero와 마지막 섹션에 모두 제공한다.
- 복잡한 상태는 필요 없으므로 정적 배열을 정의한 뒤 `map`으로 카드/추천사를 렌더링한다.
- Tailwind 유틸 클래스로 레이아웃과 타이포그래피를 구성하고, `bg-gradient`, `rounded-3xl`, `border` 등을 활용해 SaaS 랜딩 느낌을 유지한다.
- 섹션마다 `shadcn/ui`의 `Card`, `Button`, `Badge`, `Separator`, `Avatar`, `Quote` 등 기본 컴포넌트를 조합해 일관된 톤앤매너를 유지한다. 커스텀 스타일이 필요하면 `className`을 통해 Tailwind 유틸을 덧입힌다.

### 섹션 구성 상세

1. **Hero**
   - 레이아웃: `Card` 안에 `Badge`(Beta 표기), `h1`, 짧은 설명 문단, CTA 버튼 2개(`Button` with `variant="default"`, `variant="outline"`).
   - 배경: `from-slate-900 via-indigo-900 to-slate-900` 그라디언트를 `div`에 적용하고, `Card`에는 반투명 `bg-background/90`를 적용해 대비 확보.
2. **Value Proposition**
   - `Card` 3~4개를 `Grid`로 배치하고 각 카드 내에 `Icon`(Lucide), 제목, 2줄 설명을 넣는다.
   - KPI 전달을 위해 `Badge` 또는 `Label`을 사용해 “초단위 KPI” 등의 키워드를 강조한다.
3. **How it Works**
   - 정적 배열 `[{step: 1, title: ..., desc: ...}]`을 순회하며 `Card` 리스트를 만든다.
   - `Separator`를 단계 사이에 넣어 흐름을 시각적으로 구분하고, 각 카드 상단에는 `Badge`로 Step 번호를 표기한다.
4. **Testimonials**
   - `Card` 또는 `blockquote` 요소를 `shadcn/ui`의 `Quote` 스타일로 구현하고, 하단에 `Avatar`, 이름, 직함을 배치한다.
   - `aria-label`을 부여해 보이스오버에서도 “고객 추천사” 섹션임을 알 수 있게 한다.
5. **Final CTA**
   - Hero와 동일한 컴포넌트 세트를 재사용해 UI 통일성을 유지하고, `/reports` 링크 버튼에 `Button` + `ArrowRight` 아이콘 조합을 사용한다.

### 반응형 및 접근성 체크리스트

- `max-w-6xl`, `mx-auto`, `px-6`를 기본 그리드 폭으로 사용하고, 모바일에서는 `grid-cols-1`, 데스크톱에서는 `md:grid-cols-3` 패턴을 반복한다.
- CTA 버튼에 `aria-label`을 추가하고 `Button` 컴포넌트의 `asChild` 옵션으로 `Link` 래핑을 적용한다.
- 텍스트 대비는 WCAG AA(4.5:1) 이상을 유지하며, 배경 위에 문구가 올라가는 경우 반투명 `Card` 또는 `bg-black/50` 오버레이를 추가한다.

---

## Phase 4: 리포트 UI 구현 (`/reports` 페이지)

**목표**: 구현된 `/api/reports` API와 연동하여, 사용자가 필터를 선택하고 KPI 요약 카드와 상세 데이터 테이블을 확인할 수 있는 UI를 개발합니다.

### 1. 컴포넌트 구조화 및 개발

TRD에 명시된 대로 컴포넌트를 분리하여 개발합니다.
- `components/reports/ReportFilters.tsx`: 날짜 선택(`DatePicker`), 계정 및 레벨 선택(`Select`, `DropdownMenu`) 컴포넌트를 `shadcn/ui`를 활용해 구현합니다.
- `components/reports/KpiCardGrid.tsx`: KPI 요약 정보를 표시합니다.
- `components/reports/ReportDataTable.tsx`: `shadcn/ui`의 `DataTable`을 기반으로, `level` props에 따라 동적으로 컬럼과 데이터를 렌더링하도록 구현합니다.

### 2. 클라이언트 사이드 데이터 페칭 및 상태 관리

데이터 페칭을 위해 `SWR` 또는 `React Query` 사용을 권장합니다. 이는 로딩, 에러 상태 관리를 자동화하고 캐싱을 통해 사용자 경험을 향상시킵니다.

`app/reports/page.tsx`

```typescript
'use client';

import useSWR from 'swr';
// ... 컴포넌트 import

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function ReportsPage() {
  // 1. 필터 상태 관리 (useState)
  const [filters, setFilters] = useState({ /* ... */ });
  
  // 2. SWR을 사용한 데이터 페칭
  const { data, error, isLoading } = useSWR(
    `/api/reports?ad_account_id=${filters.adAccountId}&...`,
    fetcher
  );

  // 3. 로딩 및 에러 상태 처리
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Failed to load report.</div>;

  return (
    <div>
      <ReportFilters onChange={setFilters} />
      {data && (
        <>
          <KpiCardGrid summary={data.kpiSummary} />
          <ReportDataTable data={data.tableData} level={filters.level} />
        </>
      )}
    </div>
  );
}
```

> **Clean Code 원칙**: 페이지 컴포넌트는 상태 관리와 컴포넌트 조립에 집중하고, 복잡한 UI 로직은 각 하위 컴포넌트로 위임하여 단일 책임 원칙(SRP)을 지킵니다.

---

## Phase 5: 데이터 시각화 및 확장 지표 추가

**목표**: Recharts를 활용한 고급 차트 컴포넌트를 구현하고, Meta API에서 더 많은 광고 지표를 수집합니다.

### 1. Recharts 라이브러리 설치

```bash
npm install recharts
```

### 2. 차트 컴포넌트 구현

**TrendChart (트렌드 차트)**
- 일별 성과 추이를 라인 차트로 시각화
- 지출, ROAS, 전환수 등 다중 지표 동시 표시
- 이중 Y축으로 서로 다른 스케일의 지표 비교

**FunnelChart (퍼널 차트)**
- 노출 → 클릭 → 전환 흐름 시각화
- 단계별 전환율 자동 계산
- 가로 막대 차트로 각 단계 규모 비교

**PerformanceChart (성과 비교 차트)**
- 캠페인/광고세트/광고별 순위 비교
- 상위 N개 항목 필터링
- 다양한 지표 선택 가능

### 3. Meta API 필드 확장

**추가 필드**:
- `reach`, `frequency`: 도달 및 빈도
- `cpm`, `cpp`: 비용 효율성
- `inline_link_clicks`: 링크 클릭
- `video_p100_watched_actions`: 동영상 완료 시청
- actions 배열에서 `add_to_cart`, `initiate_checkout`, `lead` 추출

### 4. 계산 지표 추가

```typescript
cpm = (spend / impressions) × 1000
cpp = (spend / reach) × 1000
frequency = impressions / reach
videoViewRate = videoViews / impressions
costPerLead = spend / leads
```

### 5. 페이지 통합

**데모 페이지 (`/demo`)**:
- 기존 SVG 차트를 Recharts로 교체
- 퍼널 차트 및 성과 비교 차트 추가

**리포트 페이지 (`/reports`)**:
- 일별 트렌드 차트 추가
- 레벨별 성과 비교 차트 추가
- 전환 퍼널 분석 추가

---

## Phase 6: 최종 통합, E2E 테스트 및 배포

**목표**: 모든 기능이 올바르게 통합되었는지 검증하고, 보안 요구사항을 최종 점검한 후 Vercel에 배포합니다.

### 1. E2E (End-to-End) 테스트

`Cypress` 또는 `Playwright`를 사용하여 사용자의 핵심 시나리오를 자동화 테스트합니다.

**테스트 시나리오:**
1.  사용자가 홈페이지에 접속한다.
2.  Google 로그인 버튼을 클릭하여 로그인한다.
3.  `/reports` 페이지로 이동한다.
4.  날짜와 광고 계정을 선택한다.
5.  '리포트 조회' 버튼을 클릭한다.
6.  KPI 카드와 데이터 테이블에 특정 데이터가 표시되는지 확인한다.

### 2. ISMS-P 기반 최종 보안 점검

배포 전 아래 항목을 반드시 점검합니다.
- `[ ]` **(A-2)**: 비밀번호 관련 로직은 없으나, `NEXTAUTH_SECRET`이 강력하고 안전하게 관리되는가?
- `[ ]` **(C-2)**: `GOOGLE_CLIENT_ID/SECRET`, `META_ACCESS_TOKEN` 등 모든 민감 정보가 Vercel 환경 변수에 안전하게 설정되었는가? 코드에 하드코딩된 부분은 없는가?
- `[ ]` **(D-2)**: `/api/reports` 엔드포인트에서 모든 입력 파라미터에 대한 유효성 검사가 수행되는가?
- `[ ]` **(D-2)**: 에러 발생 시, 사용자에게 스택 트레이스 등 민감한 내부 시스템 정보가 노출되지 않는가?
- `[ ]` **(L-1)**: Vercel의 로그 기능을 통해 주요 요청(특히 API 호출)에 대한 기록이 최소 1년 이상 보관 가능한지 확인 (Vercel 요금제 및 설정에 따라 다름).

### 3. Vercel 배포

1.  GitHub 레포지토리에 프로젝트를 Push합니다.
2.  Vercel 대시보드에서 해당 레포지토리를 Import하여 프로젝트를 생성합니다.
3.  **Settings > Environment Variables** 메뉴에서 `.env`에 있던 모든 환경 변수를 동일하게 설정합니다.
4.  Vercel이 자동으로 빌드 및 배포를 진행합니다. 배포된 URL에 접속하여 모든 기능이 정상 작동하는지 최종 확인합니다.

---

이 가이드를 순서대로 따르면, 기술적 요구사항과 보안 및 코드 품질 표준을 모두 만족하는 견고한 MVP를 성공적으로 구축할 수 있을 것입니다. 각 단계에서 TDD와 Clean Code 원칙을 습관처럼 적용하는 것이 장기적으로 유지보수하기 좋은 소프트웨어를 만드는 핵심입니다.
