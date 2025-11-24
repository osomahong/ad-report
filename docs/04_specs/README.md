# 04_specs 개요

## 목적
- 코드베이스 기능별 스펙 문서를 한 곳에서 찾고, 상호 참조 지점을 빠르게 파악하기 위함.

## 문서 목록
- `reporting_spec.md`: `/reports` 화면, `/api/reports` 계약, 데이터 가공 규칙 및 UX 흐름.
- `auth_spec.md`: Google OAuth/NextAuth 설정, 로그인 UI, 세션 처리.
- `demo_spec.md`: `/demo` 정적 리포트 플로우와 더미 데이터 구조.
- `marketing_site_spec.md`: 랜딩 페이지 섹션 구성과 CTA 동선.

## 사용 가이드
- 기능 수정 시 해당 스펙을 우선 업데이트하고, 필요하면 PRD/TRD를 역참조해 정합성을 확인한다.
- 새 기능을 추가할 때는 `docs/04_specs`에 하위 스펙 파일을 생성하고 README 목록을 갱신한다.
- 파일명은 스네이크 케이스, 최상단은 단일 `#` 헤딩을 유지한다.
