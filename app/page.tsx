import Link from 'next/link';

const heroMetrics = [
  { label: '데이터 싱크', value: '실시간 API' },
  { label: '지원 계정', value: '무제한' },
  { label: '구축 시간', value: '5분 셋업' },
];

const featureHighlights = [
  {
    title: '초 단위 KPI 스냅샷',
    body: 'Meta Marketing API를 직접 호출해 지연 없이 spend, 클릭, 전환, ROAS를 계산합니다.',
    detail: '임시 저장소 없이 네이티브 데이터만 다루므로 수치 왜곡이 없습니다.',
  },
  {
    title: '캠페인 맥락이 보이는 스토리텔링',
    body: '캠페인/세트/광고 레벨을 넘나들며 변동 폭과 책임 구간을 명확하게 보여줍니다.',
    detail: '팀 리뷰가 필요한 KPI를 카드로 하이라이트해 우선순위를 바로 공유할 수 있습니다.',
  },
  {
    title: 'ISMS-P 지침을 반영한 보안',
    body: 'Google OAuth와 Proxy 기반 보호로 인증된 사용자만 리포트와 API에 접근할 수 있습니다.',
    detail: '접근 제어와 감사 로깅을 별도 인프라 없이 확보합니다.',
  },
];

const sellingPoints = [
  {
    title: '1. 로그인 후 계정 선택',
    description: '사전 연동된 Google Workspace 계정으로 로그인하고 담당 광고 계정을 지정합니다.',
  },
  {
    title: '2. 날짜/레벨 커스터마이징',
    description: '캠페인, 세트, 광고 레벨 중 원하는 뷰와 기간을 조합합니다.',
  },
  {
    title: '3. 5초 내 리포트 공유',
    description: '스프레드시트 없이 KPI 카드와 테이블을 팀과 바로 검토합니다.',
  },
];

const testimonials = [
  {
    quote:
      '매일 아침 다운로드하던 CSV 대신 클릭 한 번으로 실시간 ROAS를 확인합니다. 보고 시간이 70% 줄었습니다.',
    author: '이서현',
    role: 'Performance Marketing Lead',
  },
  {
    quote:
      '캠페인 책임 구간을 명확하게 알려주어 신규 AE 온보딩이 훨씬 빨라졌습니다. 마케팅-세일즈 커뮤니케이션이 정제됩니다.',
    author: '민지호',
    role: 'Growth Strategist',
  },
];

const badgeList = [
  'Meta Marketing API v19.0 정식 연동',
  'SWR 기반 데이터 캐싱',
  'Turbopack + Edge Proxy',
];

const ctaLinkClasses =
  'inline-flex items-center justify-center rounded-md bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-black/80';

const secondaryLinkClasses =
  'inline-flex items-center justify-center rounded-md border border-black px-6 py-3 text-sm font-semibold text-black transition hover:bg-black/5';

export default function LandingPage() {
  return (
    <main className="bg-gradient-to-b from-white via-white to-gray-50">
      <section className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
          Meta Ads Live Intelligence
        </p>
        <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
          실시간 Meta 광고 리포트를
          <span className="text-transparent">.</span>
          <br className="hidden sm:block" />
          한 페이지로 끝내세요
        </h1>
        <p className="max-w-3xl text-lg text-gray-600">
          데이터 팀 도움 없이도 캠페인 성과를 5초 만에 재확인하고, KPI를 바로 공유할 수 있는
          시니어 마케터 전용 대시보드입니다. 더 빠른 의사결정을 위해 필요한 모든 맥락을 한눈에
          제공합니다.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/reports" className={ctaLinkClasses}>
            실시간 리포트 체험하기
          </Link>
          <Link href="/api/auth/signin" className={secondaryLinkClasses}>
            Google 계정으로 시작
          </Link>
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
          {heroMetrics.map((metric) => (
            <div key={metric.label} className="flex flex-col items-center">
              <span className="font-semibold text-gray-900">{metric.value}</span>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border bg-white p-8 shadow-sm sm:p-12">
          <div className="grid gap-8 md:grid-cols-3">
            {featureHighlights.map((feature) => (
              <article key={feature.title} className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.body}</p>
                <p className="text-sm text-gray-500">{feature.detail}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
            {badgeList.map((badge) => (
              <span key={badge} className="rounded-full border px-3 py-1">
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-black px-6 py-10 text-white sm:px-10">
          <div className="grid gap-8 md:grid-cols-3">
            {sellingPoints.map((point) => (
              <div key={point.title} className="space-y-3">
                <p className="text-sm uppercase tracking-[0.2em] text-white/60">{point.title}</p>
                <p className="text-lg font-semibold">{point.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-white/70">
            모든 단계는 브라우저에서 끝나므로 별도 설치나 복잡한 설정이 필요 없습니다.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.author}
              className="rounded-3xl border bg-white/80 p-8 text-gray-800 shadow-sm"
            >
              <p className="text-lg font-medium leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p>
              <footer className="mt-6 text-sm font-semibold text-gray-600">
                {testimonial.author} · {testimonial.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-24 text-center sm:px-6 lg:px-8">
        <div className="rounded-3xl border bg-white px-8 py-16 shadow-sm sm:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-gray-500">
            Ready to optimize
          </p>
          <h2 className="mt-4 text-3xl font-bold text-gray-900">지금 바로 Meta Ads 리포트를 단순화하세요</h2>
          <p className="mt-4 text-base text-gray-600">
            데이터 팀 대기 없이 실시간으로 숫자를 확인하고, 전략 회의를 빠르게 시작하세요. 클릭 한 번으로
            모든 KPI가 정리된 레포트를 받게 됩니다.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/reports" className={ctaLinkClasses}>
              데모 리포트 보기
            </Link>
            <Link href="/api/auth/signin" className={secondaryLinkClasses}>
              Google 로그인
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
