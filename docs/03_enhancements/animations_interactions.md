# 애니메이션 & 인터랙션

## 개요

Framer Motion과 React CountUp을 활용하여 프리미엄 느낌의 애니메이션과 마이크로 인터랙션을 구현했습니다. 사용자 경험을 향상시키고 데이터를 더 생동감 있게 표현합니다.

## 설치된 라이브러리

```bash
npm install framer-motion react-countup clsx tailwind-merge
```

- **framer-motion**: React 애니메이션 라이브러리
- **react-countup**: 숫자 카운트업 애니메이션
- **clsx + tailwind-merge**: 조건부 클래스 네임 유틸리티

## 구현된 애니메이션

### 1. KPI 카드 애니메이션

#### 카드 등장 애니메이션
- **Fade-in + Slide-up**: 투명도 0 → 1, Y축 20px → 0
- **Staggered Animation**: 각 카드가 0.05초 간격으로 순차 등장
- **Hover Effect**: 마우스 오버 시 카드가 4px 위로 lift-up, 그림자 강화

```tsx
<AnimatedCard delay={index * 0.05}>
  <Card className="border-0 shadow-sm transition-shadow hover:shadow-md">
    {/* 카드 내용 */}
  </Card>
</AnimatedCard>
```

#### 숫자 카운트업 애니메이션
- **0에서 실제 값까지 카운트업**: 2-2.5초 동안 부드럽게 증가
- **Intersection Observer**: 화면에 보일 때만 애니메이션 시작 (성능 최적화)
- **타입별 포맷팅**:
  - 통화: `$0 → $1,234,567`
  - 퍼센트: `0% → 2.45%`
  - ROAS: `0.00 → 3.45`
  - 일반 숫자: `0 → 1,234`

```tsx
<AnimatedNumber
  value={1234567}
  decimals={0}
  prefix="$"
  duration={2.5}
  className="text-2xl font-semibold"
/>
```

### 2. 차트 애니메이션

#### 등장 애니메이션
- **Fade-in + Slide-up**: 모든 차트가 부드럽게 등장
- **Duration**: 0.5초
- **Easing**: Cubic bezier (0.25, 0.1, 0.25, 1)

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  {/* 차트 내용 */}
</motion.div>
```

#### Recharts 내장 애니메이션
- 라인/막대가 그려지는 애니메이션 자동 적용
- 툴팁 등장 시 부드러운 fade-in

### 3. 섹션별 순차 등장

```tsx
<SlideUp delay={0.3}>
  <FunnelChart />
</SlideUp>

<SlideUp delay={0.4}>
  <TimeSeriesChart />
</SlideUp>

<SlideUp delay={0.5}>
  <MultiLineChart />
</SlideUp>
```

- 각 섹션이 0.1초 간격으로 순차 등장
- 사용자의 시선을 자연스럽게 유도

### 4. 로딩 스켈레톤

#### Shimmer 효과
```tsx
<Skeleton className="h-8 w-32" />
```

- **Pulse 애니메이션**: 밝기가 주기적으로 변화
- **Tailwind animate-pulse**: 기본 제공 애니메이션 활용
- **레이아웃 유지**: 실제 콘텐츠와 동일한 크기로 CLS 방지

#### 스켈레톤 컴포넌트
- `KpiCardSkeleton`: 6개 KPI 카드 스켈레톤
- `ChartSkeleton`: 차트 영역 스켈레톤
- `TableSkeleton`: 테이블 행 스켈레톤

### 5. 에러 메시지 애니메이션

```tsx
<motion.div
  initial={{ opacity: 0, y: -10 }}
  animate={{ opacity: 1, y: 0 }}
  className="rounded-md border border-red-200 bg-red-50 p-4"
>
  {error.message}
</motion.div>
```

- 위에서 아래로 슬라이드 다운
- 부드러운 fade-in

## 마이크로 인터랙션

### 1. 버튼 인터랙션

#### AnimatedButton
```tsx
<AnimatedButton>
  클릭하세요
</AnimatedButton>
```

- **Hover**: 2% 확대
- **Click**: 98% 축소 (눌리는 느낌)
- **Duration**: 0.1초 (즉각적인 반응)

#### RippleButton
```tsx
<RippleButton onClick={handleClick}>
  리포트 조회
</RippleButton>
```

- **Ripple Effect**: 클릭 위치에서 원형 파동 확산
- **Duration**: 0.6초
- **Material Design 스타일**

### 2. 카드 Hover 효과

```tsx
whileHover={{
  y: -4,
  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
  transition: { duration: 0.2 },
}}
```

- 4px 위로 lift-up
- 그림자 강화로 입체감 표현
- 0.2초 부드러운 전환

### 3. 차트 툴팁

```tsx
<Tooltip
  contentStyle={{
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '12px',
  }}
/>
```

- 반투명 배경
- 부드러운 모서리
- 자동 fade-in/out

## 성능 최적화

### 1. Intersection Observer
```tsx
useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
      }
    },
    { threshold: 0.1 }
  );
  // ...
}, []);
```

- 화면에 보일 때만 애니메이션 시작
- 불필요한 렌더링 방지

### 2. CSS Transform 사용
- `transform: translateY()` 사용 (GPU 가속)
- `top/left` 대신 `transform` 사용으로 성능 향상

### 3. Will-change 힌트
```css
.animated-card {
  will-change: transform, opacity;
}
```

- 브라우저에게 애니메이션 예고
- 레이어 최적화

## 애니메이션 타이밍

### Easing Functions
```tsx
ease: [0.25, 0.1, 0.25, 1] // Cubic bezier
```

- **Ease-out**: 빠르게 시작, 천천히 끝
- **자연스러운 감속**: 물리적 움직임 모방

### Duration 가이드
- **마이크로 인터랙션**: 0.1-0.2초 (즉각적)
- **카드 등장**: 0.4-0.6초 (부드러움)
- **숫자 카운트업**: 2-2.5초 (임팩트)
- **페이지 전환**: 0.3-0.5초 (자연스러움)

## 접근성 고려사항

### Prefers-reduced-motion
```tsx
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

const duration = prefersReducedMotion ? 0 : 0.5;
```

- 사용자가 애니메이션 감소를 선호하면 즉시 표시
- 접근성 설정 존중

### Focus Indicators
- 키보드 네비게이션 시 명확한 포커스 표시
- 애니메이션이 포커스를 방해하지 않도록 설계

## 사용 예시

### 리포트 페이지
```tsx
<div className="space-y-6">
  {/* KPI 카드 - 순차 등장 + 카운트업 */}
  <KpiCardGrid summary={data.summary} currency={data.currency} />

  {/* 차트 - 순차 등장 */}
  <SlideUp delay={0.3}>
    <FunnelChart data={data.summary} />
  </SlideUp>

  <SlideUp delay={0.4}>
    <TimeSeriesChart data={data.rows} />
  </SlideUp>
</div>
```

### 로딩 상태
```tsx
{isLoading && (
  <div className="space-y-6">
    <KpiCardSkeleton />
    <ChartSkeleton />
    <TableSkeleton />
  </div>
)}
```

## 브라우저 호환성

- **Framer Motion**: 모든 모던 브라우저 지원
- **Intersection Observer**: IE 제외 모든 브라우저
- **CSS Animations**: 모든 브라우저 지원

## 향후 개선 사항

### 단기
- [ ] 성과 개선 시 초록색 펄스 효과
- [ ] 목표 달성 시 confetti 애니메이션
- [ ] 차트 데이터 포인트 클릭 애니메이션

### 중기
- [ ] 페이지 전환 애니메이션
- [ ] 드래그 앤 드롭 인터랙션
- [ ] 제스처 기반 네비게이션 (모바일)

### 장기
- [ ] 3D 변환 효과
- [ ] 패럴랙스 스크롤
- [ ] 물리 기반 애니메이션 (스프링)

## 참고 자료

- [Framer Motion 공식 문서](https://www.framer.com/motion/)
- [React CountUp](https://github.com/glennreyes/react-countup)
- [Material Design Motion](https://material.io/design/motion)
- [Web Animation Best Practices](https://web.dev/animations/)
