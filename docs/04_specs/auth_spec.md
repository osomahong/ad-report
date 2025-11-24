# 인증 스펙

## 1. 목적
- Google OAuth 기반으로 세션을 생성해 보고 화면 접근과 사용자 식별을 제공한다.
- 로그인 UI(`/auth/signin`)와 NextAuth 설정, 클라이언트 인증 버튼의 동작을 정의한다.

## 2. 구성 요소
- NextAuth 라우트: `app/api/auth/[...nextauth]/route.ts` → `authOptions` 사용, `dynamic = 'force-dynamic'`.
- `authOptions` (`lib/auth.ts`)
  - Provider: Google (Client ID/Secret 필수)
  - Session: JWT 전략
  - Pages: `signIn` → `/auth/signin`
  - Callbacks: 세션 반환 시 `token.email/name`을 `session.user`에 복사
- UI
  - `SignInPanel`: Google 로그인 버튼, 에러 코드 표시, 콜백 URL 전달.
  - `AuthButton`: 헤더/리포트 화면에서 로그인/로그아웃 상태 표시 및 액션 제공.

## 3. 플로우
1) 비로그인 사용자가 `/auth/signin` 접근 → Google OAuth 버튼 클릭.  
2) 로그인 성공 시 `callbackUrl`(기본 `/reports`)로 이동.  
3) 세션 유지: JWT 기반; 클라이언트에서 `useSession`으로 상태 확인.  
4) 로그아웃 시 NextAuth `signOut` 호출.

## 4. 오류 처리
- 필수 환경변수 미설정 시 서버 런타임에서 throw → 500 발생 (`GOOGLE_CLIENT_ID/SECRET`).
- OAuth 실패 시 NextAuth가 `/auth/signin?error=...`로 리디렉션, 패널에서 코드에 따라 메시지 노출 가능.

## 5. 보안
- HTTPS 전제, Google OAuth만 허용.
- 세션 JWT 서명 키는 NextAuth 기본 시크릿 사용(환경 변수로 설정 권장).
- 리포트 API 접근 제한 미구현 → 추후 미들웨어로 세션 검사 필요.

## 6. 환경 변수
- 필수: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.
- 권장: `NEXTAUTH_SECRET`(JWT 서명), 배포 시 `NEXTAUTH_URL`.

## 7. 백로그
- `/reports`에 서버 보호 미적용 → RSC 레벨 혹은 Middleware로 보호.
- 조직 단위 접근 제어(도메인 화이트리스트) 옵션 추가.
