# 디자인 시스템 개선

## 개요

미래지향적이고 세련된 디자인 시스템을 구축하여 프리미엄 SaaS 제품의 느낌을 구현했습니다. 타이포그래피, 색상, 간격, 그림자 등 모든 디자인 요소를 체계적으로 정리했습니다.

## 타이포그래피

### 폰트 패밀리

#### Inter (본문용)
- **용도**: 본문, 설명, 라벨
- **특징**: 가독성이 뛰어난 모던 산세리프
- **적용**: `font-sans` 클래스

#### Space Grotesk (디스플레이용)
- **용도**: 제목, 헤딩, 숫자
- **특징**: 기하학적이고 미래지향적인 느낌
- **적용**: `font-display` 클래스

```tsx
<h1 className="font-display text-4xl font-bold">
  실시간 광고 리포트
</h1>
```

### 폰트 크기 스케일

| 클래스 | 크기 | 용도 |
|--------|------|------|
| `text-2xs` | 0.625rem (10px) | 작은 라벨 |
| `text-xs` | 0.75rem (12px) | 보조 텍스트 |
| `text-sm` | 0.875rem (14px) | 본문 작은 글씨 |
| `text-base` | 1rem (16px) | 기본 본문 |
| `text-lg` | 1.125rem (18px) | 강조 텍스트 |
| `text-xl` | 1.25rem (20px) | 소제목 |
| `text-2xl` | 1.5rem (24px) | 중간 제목 |
| `text-3xl` | 1.875rem (30px) | KPI 숫자 |
| `text-4xl` | 2.25rem (36px) | 페이지 제목 |

### 폰트 무게

- **Regular (400)**: 본문
- **Medium (500)**: 강조
- **Semibold (600)**: 라벨
- **Bold (700)**: 제목, 숫자

## 색상 시스템

### 주요 색상

```css
--background: 248 250 252     /* 밝은 회색 배경 */
--foreground: 15 23 42        /* 진한 슬레이트 */
--primary: 99 102 241         /* 인디고 (브랜드 색상) */
--accent: 236 72 153          /* 핑크 (강조 색상) */
--success: 34 197 94          /* 초록 (성공) */
--warning: 251 146 60         /* 주황 (경고) */
--danger: 239 68 68           /* 빨강 (위험) */
```

### 그라디언트

#### Primary Gradient
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```
- 보라-인디고 그라디언트
- 제목, 중요 요소에 사용

#### Secondary Gradient
```css
background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
```
- 핑크-레드 그라디언트
- 액센트, CTA에 사용

#### Accent Gradient
```css
background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
```
- 블루-시안 그라디언트
- 차트, 데이터 시각화에 사용

### 그라디언트 텍스트

```tsx
<h1 className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
  실시간 광고 리포트
</h1>
```

## 간격 시스템

### Spacing Scale

| 값 | 크기 | 용도 |
|----|------|------|
| `2` | 0.5rem (8px) | 최소 간격 |
| `3` | 0.75rem (12px) | 작은 간격 |
| `4` | 1rem (16px) | 기본 간격 |
| `6` | 1.5rem (24px) | 중간 간격 |
| `8` | 2rem (32px) | 큰 간격 |
| `12` | 3rem (48px) | 섹션 간격 |

### 컴포넌트별 간격

#### KPI 카드
- 카드 간격: `gap-6` (24px)
- 내부 패딩: `p-6` (24px)
- 요소 간격: `mb-3` (12px)

#### 차트
- 차트 간격: `gap-6` (24px)
- 내부 패딩: `p-8` (32px)
- 제목-차트 간격: `mt-6` (24px)

#### 페이지 레이아웃
- 최대 너비: `max-w-7xl` (80rem)
- 페이지 패딩: `p-6 lg:p-8` (24px / 32px)
- 섹션 간격: `space-y-8` (32px)

## 모서리 반경

| 클래스 | 크기 | 용도 |
|--------|------|------|
| `rounded-lg` | 0.5rem (8px) | 작은 요소 |
| `rounded-xl` | 0.75rem (12px) | 중간 요소 |
| `rounded-2xl` | 1rem (16px) | 카드 |
| `rounded-3xl` | 1.5rem (24px) | 차트, 큰 카드 |
| `rounded-4xl` | 2rem (32px) | 특별한 요소 |

## 그림자

### Shadow Scale

```css
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05)
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1)
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1)
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1)
--shadow-glow: 0 0 20px rgba(99, 102, 241, 0.3)
```

### 사용 예시

```tsx
// 기본 카드
<div className="shadow-sm hover:shadow-xl">

// 글로우 효과
<div className="shadow-glow">
```

## 컴포넌트 디자인

### KPI 카드

```tsx
<div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-6">
  {/* 배경 그라디언트 */}
  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100" />
  
  {/* 라벨 */}
  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
    총 지출
  </p>
  
  {/* 값 */}
  <p className="text-3xl font-bold font-display bg-gradient-to-br from-primary to-primary/70 bg-clip-text text-transparent">
    $1,234,567
  </p>
  
  {/* 프로그레스 바 */}
  <div className="h-1 w-full bg-secondary rounded-full">
    <div className="h-full w-3/4 bg-gradient-to-r from-primary to-primary/60" />
  </div>
</div>
```

**특징**:
- 호버 시 배경 그라디언트 나타남
- 그라디언트 텍스트로 숫자 강조
- 하단 프로그레스 바로 시각적 피드백

### 차트 카드

```tsx
<div className="group relative overflow-hidden rounded-3xl border border-border/50 bg-card p-8">
  {/* 배경 그라디언트 */}
  <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-transparent opacity-0 group-hover:opacity-100" />
  
  {/* 제목 */}
  <h3 className="font-display text-lg font-bold tracking-tight">
    일별 성과 추이
  </h3>
  
  {/* 차트 */}
  <div className="relative mt-6 h-80">
    {/* Recharts 컴포넌트 */}
  </div>
</div>
```

**특징**:
- 더 큰 모서리 반경 (rounded-3xl)
- 넉넉한 패딩 (p-8)
- 호버 시 미묘한 배경 변화

## 레이아웃

### 페이지 구조

```tsx
<main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
  <div className="mx-auto max-w-7xl space-y-8 p-6 lg:p-8">
    {/* 헤더 */}
    <header>
      <h1 className="font-display text-4xl font-bold">
        실시간 광고 리포트
      </h1>
    </header>
    
    {/* 콘텐츠 */}
    <div className="space-y-8">
      {/* KPI 카드 그리드 */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {/* 카드들 */}
      </div>
      
      {/* 차트 그리드 */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 차트들 */}
      </div>
    </div>
  </div>
</main>
```

### 반응형 그리드

```tsx
// KPI 카드: 모바일 1열, 태블릿 2열, 데스크톱 3-4열
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

// 차트: 모바일 1열, 데스크톱 2열
<div className="grid gap-6 lg:grid-cols-2">
```

## 인터랙션

### Hover 효과

```css
/* 카드 호버 */
.card-hover {
  @apply transition-all duration-300 hover:shadow-xl hover:-translate-y-1;
}

/* 보더 호버 */
hover:border-primary/30

/* 배경 호버 */
hover:bg-secondary
```

### Transition

```css
/* 기본 전환 */
transition-all duration-300

/* 빠른 전환 */
transition-all duration-200

/* 색상만 전환 */
transition-colors duration-200
```

## 글래스모피즘

```tsx
<div className="glass">
  {/* 반투명 배경 + 블러 효과 */}
</div>
```

```css
.glass {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}
```

## 접근성

### 색상 대비
- 모든 텍스트는 WCAG AA 기준 (4.5:1) 이상
- 중요 정보는 색상만으로 구분하지 않음

### 포커스 표시
```css
focus:ring-2 focus:ring-primary focus:ring-offset-2
```

### 스크린 리더
- 의미 있는 HTML 태그 사용
- aria-label 적절히 활용

## 다크모드 준비

현재는 라이트 모드만 구현되어 있지만, CSS 변수 기반으로 설계되어 다크모드 추가가 용이합니다.

```css
@media (prefers-color-scheme: dark) {
  :root {
    --background: 9 9 11;
    --foreground: 244 244 245;
    /* ... */
  }
}
```

## 브랜드 아이덴티티

### 핵심 가치
- **미래지향적**: 기하학적 폰트, 그라디언트
- **프로페셔널**: 절제된 색상, 명확한 계층
- **데이터 중심**: 숫자 강조, 시각화 우선

### 디자인 원칙
1. **명확성**: 정보 전달이 최우선
2. **일관성**: 모든 요소가 시스템을 따름
3. **세련됨**: 디테일에 신경 씀
4. **성능**: 애니메이션도 60fps 유지

## 참고 자료

- [Tailwind CSS 공식 문서](https://tailwindcss.com/)
- [Inter 폰트](https://rsms.me/inter/)
- [Space Grotesk 폰트](https://fonts.google.com/specimen/Space+Grotesk)
- [Material Design Color System](https://material.io/design/color)
