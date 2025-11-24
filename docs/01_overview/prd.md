# 📘 PRD — Meta Ads 실시간 리포트 SaaS (MVP)

## 문서 버전

*   **Version**: 1.2
*   **Last Updated**: 2025-11-17
*   **Author**: 홍승협

---

# 1. 🎯 프로젝트 개요

Meta 광고 데이터를 조회하기 위해 반복적으로 리포트를 확인하는 과정을 간소화하고, 필요한 데이터를 즉시 시각화하여 볼 수 있는 **내부용 간단한 SaaS MVP**를 구축한다.

본 프로젝트는 **실시간 리포트/시각화 기능**에 집중하며, 사용자가 UI에서 조회 조건을 선택하면 Meta Marketing API를 직접 호출하여 데이터를 화면에 즉시 표시한다. 데이터 저장소(DB)를 사용하지 않아 아키텍처를 최대한 단순화한다.

---

# 2. 🧩 MVP 주요 기능

## 2.1 기능 요약

| 기능 | 설명 |
| --- | --- |
| **① 메타 광고 데이터 실시간 리포트/시각화** | UI에서 날짜 및 계정을 선택하면 Meta API를 실시간으로 호출하여, 캠페인/세트/광고 단위의 성과를 테이블 및 요약 카드로 즉시 제공 |
| **② 로그인 없이 확인 가능한 데모 리포트** | `/demo` 경로에서 더미 데이터를 사용해 UI/워크플로우를 미리 체험하고, 실제 계정 연결 전 이해관계자에게 화면을 공유할 수 있음 |

---

# 3. 🔧 기술 스택

*   **Frontend / Backend**: Next.js (App Router)
*   **Language**: TypeScript
*   **Deployment**: Vercel
*   **Auth**: Google OAuth 기반 로그인 (Google 계정 연동)
*   **UI 컴포넌트 / 디자인 시스템**: shadcn/ui
*   **API**: Meta Marketing API

---

# 4. 🏛️ 시스템 아키텍처 (MVP)

```
[Meta Ads API]
      ▲
      │ (리포트 조회 시 실시간 API 호출)
      │
[Next.js App on Vercel]
   - /reports UI
   - /api/reports      ← Meta API 직접 호출 후 데이터 가공 및 응답
      │
      ▼
[User's Browser]
   - 리포트 및 시각화 데이터 렌더링
```

---

# 5. 📂 데이터 모델 (DB 스키마)

MVP 단계에서는 별도의 데이터베이스를 사용하지 않으므로 해당 사항 없음.

---

# 6. 🔄 기능 상세 요구사항

# 6.1 기능 ① 실시간 리포트 / 시각화 (Reporting)

## 6.1.1 목표

UI에서 광고 계정, 날짜, 레벨 등 조회 조건을 선택하면, Meta Marketing API를 실시간으로 호출하여 Neon DB에 저장된 Meta advertising 데이터를 캠페인 / 광고세트 / 광고 레벨로 조회하고 요약·테이블 형태로 시각화한다.

## 6.1.2 사용자 플로우

1.  사용자가 `/reports` 페이지에 접속한다. (Google OAuth 인증 필수)
2.  광고 계정을 선택한다.
3.  조회할 날짜 또는 날짜 범위를 선택한다.
4.  리포트 레벨을 선택한다 (campaign / adset / ad).
5.  `[리포트 조회]` 버튼을 클릭한다.
6.  백엔드에서는 Meta Marketing API를 직접 호출하여 데이터를 가져온다.
7.  화면에 KPI 요약 카드와 상세 데이터 테이블이 표시된다.

> **Note**: 로그인 없이 제품 UI를 살펴보고 싶은 사용자는 `/demo`에서 미리보기 데이터를 확인한 후 `/reports`로 진입한다.

---

## 6.1.3 Reports UI 요구사항

### 필터 및 컨트롤

*   광고 계정 선택 드롭다운
*   start\_date / end\_date date picker
*   리포트 레벨 선택 드롭다운 (캠페인 / 광고세트 / 광고)
*   "리포트 조회" 버튼

### 상단 KPI 카드

*   총 지출(Spend)
*   총 전환수
*   총 클릭수 / CTR
*   총 CPC
*   총 CPA
*   매출 / ROAS

### 상세 테이블

*   사용자가 선택한 레벨(Level)에 따라 데이터를 Grouping하여 보여준다.

| 레벨 | Group key |
| --- | --- |
| campaign | date, campaign\_id |
| adset | date, campaign\_id, adset\_id |
| ad | date, campaign\_id, adset\_id, ad\_id |

---

## 6.1.4 Reports API (`GET /api/reports`)

### 요청 파라미터

```
ad_account_id: string
start_date: string
end_date: string
level: 'campaign' | 'adset' | 'ad'```

### 처리 로직

1.  요청 파라미터를 기반으로 Meta Marketing API 호출을 위한 매개변수(parameter)를 구성한다.
2.  Meta Marketing API (`/act_<ad_account_id>/insights`)를 직접 호출하여 데이터를 가져온다.
3.  API 응답 데이터를 기반으로 CTR, CPC, CPA, ROAS 등 필요한 계산 지표를 추가 가공한다.
4.  최종 데이터를 JSON 형태로 클라이언트에게 반환한다.

---

## 6.1.5 Meta Marketing API 요구사항

*   Endpoint: `/act_<ad_account_id>/insights` 사용
*   `level`: **ad** (가장 상세한 레벨로 데이터를 받아와 서버에서 유연하게 가공)
*   `fields`:
    *   impressions, clicks, spend, actions, conversions, purchase\_roas 등 성과 분석에 필요한 핵심 지표
*   `time_range`: UI에서 선택한 start\_date ~ end\_date

---

# 7. 🎨 UX / UI 와이어프레임 (텍스트 스케치)

> 실제 UI 구현 시 버튼, 입력 필드, 모달 등 공통 요소는 `shadcn/ui` 컴포넌트를 활용해 일관된 디자인을 유지한다.

## /reports

```
[광고 계정 선택 ▼]  [시작 날짜] ~ [종료 날짜]  [레벨 선택 ▼]  [ 조회 버튼 ]

--- KPI Summary ---
지출: ₩000,000
클릭: 0, CTR: 0%
전환수: 0, CPA: ₩000
매출: ₩000, ROAS: 0.00

--- 상세 테이블 ---
(선택된 Level에 따라 컬럼 및 데이터가 동적으로 표시됨)
| 캠페인 | 노출수 | 클릭수 | 지출 | 전환 | ROAS |
| ...    | ...    | ...    | ...  | ...  | ...  |
```

## / (Landing)

```
Hero: "실시간 Meta 광고 리포트를 한 페이지로" — 설명 문단 + CTA 2개(리포트 보기, Google 로그인)
Value Props: 초단위 KPI, 계층형 맥락, ISMS-P 준수 보안을 강조한 3열 카드
How it works: 로그인 → 필터 설정 → 리포트 공유 3단계 설명
Testimonials: 퍼포먼스 리더들의 인용구 2개 이상
Final CTA: Meta Ads 리포트 단순화를 재차 권유하는 섹션
```

랜딩 페이지는 서비스 가치와 마케팅 메시지를 충분히 전달하고, `/demo`(무 로그인 체험)와 `/reports`(실제 데이터) 모두로 자연스럽게 유도해야 한다.

## 6.2 기능 ② 로그인 없는 데모 리포트

| 항목 | 요구사항 |
| --- | --- |
| 경로 | `/demo` (공개, 인증 불필요) |
| 데이터 | 고정된 더미 데이터 세트(캠페인/광고세트/광고 레벨 3종)를 제공하여 UI와 테이블 구조를 동일하게 재현 |
| 목적 | 이해관계자에게 로그인 없이 제품을 시연하고, 디자인/카피 변경 시 빠르게 검증할 수 있는 샌드박스 제공 |
| 시각 요소 | KPI 카드 + 상세 테이블 외에 7일 Spend/ROAS 트렌드 차트와 자동 생성 인사이트 블록을 포함 |
| CTA 연결 | 랜딩 페이지의 `데모 리포트 보기` 버튼 및 Hero 안내 문구가 `/demo`로 이동 |
| 구분 | 페이지 상단에 `Demo Mode` 라벨 및 안내문을 노출하여 실제 데이터와 혼동되지 않도록 명시 |

### 6.2.1 사용자 플로우 (/demo)

1. 사용자가 랜딩 CTA 또는 직접 URL 로 `/demo`에 접근한다.
2. 상단 안내문을 통해 더미 데이터임을 확인한다.
3. 레벨 전환(캠페인/광고세트/광고) 버튼을 사용해 동일한 데이터 세트를 다른 해상도로 살펴본다.
4. KPI 카드 + 테이블 UI를 스크롤하며 기능 구성을 확인한다.
5. 실제 데이터를 확인하려면 페이지 내 CTA로 `/auth/signin` → `/reports` 흐름을 진행한다.

## /auth/signin (Dedicated Login)

*   `Google 로그인` 버튼을 클릭하면 랜딩 페이지 우측 패널에서가 아니라 **완전히 분리된 `/auth/signin` 전체 페이지**로 이동해야 한다.
*   로그인 화면은 좌측에 브랜드 메시지/비주얼, 우측에 Google OAuth 버튼 1개만 두어 랜딩 콘텐츠와 명확히 구분한다.
*   랜딩 UI 컴포넌트(Hero, Value Props 등)는 로그인 페이지에 재사용하지 말고, 대신 간결한 제목/설명과 개인정보 처리 안내만 배치한다.
*   `뒤로가기` 혹은 `메인으로 이동` 링크를 상단에 제공하여 사용자가 혼동 없이 랜딩으로 돌아올 수 있게 한다.

---

# 8. 🔒 권한 및 보안

*   로그인은 Google OAuth 기반으로 구현한다.
*   Google 계정 외 추가 로그인 방식은 MVP 범위에 포함하지 않는다.
*   Meta Access Token과 같은 민감 정보는 환경변수 또는 Vercel Secret에 안전하게 저장하여 관리한다.

---

# 9. 🚧 향후 확장 고려사항 (다음 Phase)

*   **데이터 저장 기능 추가**: 성능 및 과거 데이터 보존을 위해 Neon(Postgres) 또는 BigQuery 연동 고려
*   **데이터 수집 자동화**: Vercel Cron 또는 외부 스케줄러를 이용한 주기적 데이터 수집 기능 구현
*   **타 채널 데이터 연동**: Google Ads, GA4, Naver Ads 등 다른 광고 매체 API 연동 확장
*   고객사별 리포트 템플릿 커스터마이징 기능
*   이메일/슬랙을 통한 자동 리포트 발송 기능

---

# 10. 📅 개발 범위 및 일정 (추천 플로우)

| Phase | 기능 | 예상 기간 |
| --- | --- | --- |
| 1 | 프로젝트 초기 설정 및 Meta API 연동 테스트 | 0.5 ~ 1일 |
| 2 | Reports API 구현 (Meta API 호출 및 데이터 가공) | 2 ~ 3일 |
| 3 | Reports UI 구현 (필터, KPI 카드, 데이터 테이블) | 2 ~ 3일 |
| 4 | Google OAuth 기반 로그인 기능 구현 | 1일 |
| 5 | 전체 기능 QA 및 Vercel 배포 | 1일 |

---

# 11. ✔️ 최종 요약

*   전체 시스템은 Next.js와 Meta Marketing API를 직접 연동하는 단일 애플리케이션으로 구성된다.
*   MVP의 핵심 기능은 **'실시간 광고 데이터 리포트'** 단 하나에 집중한다.
*   별도의 데이터베이스 없이 즉시 조회 방식을 채택하여 개발 속도와 인프라 복잡도를 최소화한다.
*   Vercel을 통한 간편한 배포 및 관리를 기본으로 고려한다.
