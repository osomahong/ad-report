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
  'inline-flex items-center justify-center rounded-full bg-cyan-400/90 px-7 py-3 text-sm font-semibold text-slate-950 shadow-[0_10px_40px_rgba(34,211,238,0.35)] transition hover:bg-cyan-300';

const secondaryLinkClasses =
  'inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10';

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* 배경 그라디언트 */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[50rem] w-[50rem] -translate-x-1/2 bg-primary/20 blur-[150px]" />
        <div className="absolute bottom-0 left-10 h-96 w-96 rounded-full bg-accent/20 blur-[140px]" />
        <div className="absolute right-0 top-1/3 hidden h-96 w-96 rounded-full bg-blue-500/20 blur-[160px] lg:block" />
      </div>

      <section className="relative mx-auto flex max-w-7xl flex-col items-center gap-10 px-6 pb-32 pt-40 text-center sm:px-8">
        <div className="inline-flex items-center gap-3 rounded-full border border-primary/30 bg-primary/10 px-5 py-2 backdrop-blur-xl">
          <div className="h-2 w-2 animate-pulse rounded-full bg-primary shadow-lg shadow-primary/50" />
          <span className="font-display text-xs font-bold uppercase tracking-[0.3em] text-foreground">
            Meta Ads Live Intelligence
          </span>
          <span className="text-xs font-bold text-primary">· v2.0</span>
        </div>
        
        <h1 className="max-w-5xl bg-gradient-to-br from-foreground via-foreground/95 to-foreground/80 bg-clip-text font-display text-6xl font-black leading-[1.1] tracking-tighter text-transparent sm:text-7xl lg:text-8xl">
          실시간으로 Meta 캠페인을
          <br />
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text">완벽하게 통제</span>
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          복잡한 CSV 파이프라인 없이 Meta Marketing API를 직접 연결하여
          <br className="hidden sm:block" />
          팀 전체가 동일한 데이터로 즉시 의사결정할 수 있습니다
        </p>
        
        <div className="flex flex-wrap justify-center gap-5">
          <Link
            href="/reports"
            className="group relative overflow-hidden rounded-full bg-gradient-to-r from-primary to-accent px-8 py-4 font-display text-sm font-bold uppercase tracking-wider text-white shadow-2xl shadow-primary/50 transition-all duration-300 hover:scale-105 hover:shadow-primary/70"
          >
            <span className="relative z-10">실시간 리포트 체험</span>
            <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </Link>
          <Link
            href="/demo"
            className="rounded-full border-2 border-border/50 bg-card/50 px-8 py-4 font-display text-sm font-bold uppercase tracking-wider text-foreground backdrop-blur-xl transition-all duration-300 hover:border-primary/50 hover:bg-card/80"
          >
            데모 보기
          </Link>
        </div>
        
        <p className="text-xs text-muted-foreground/60">
          ✨ 로그인 없이 데모 체험 가능 · 5분 안에 셋업 완료
        </p>
        <div className="grid w-full gap-4 sm:grid-cols-3">
          {heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-5 text-center shadow-[0_10px_50px_rgba(15,23,42,0.6)] backdrop-blur"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-white/60">{metric.label}</p>
              <p className="mt-2 text-xl font-semibold text-white">{metric.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-16 sm:px-8">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-950/60 to-slate-900/80 p-10 shadow-[0_35px_120px_rgba(14,165,233,0.25)]">
          <div className="grid gap-8 lg:grid-cols-3">
            {featureHighlights.map((feature) => (
              <article key={feature.title} className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-white/80">{feature.body}</p>
                <p className="text-xs text-white/60">{feature.detail}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
            {badgeList.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-1 text-white/70"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16 sm:px-8">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-900/40 p-10">
          <div className="grid gap-8 md:grid-cols-3">
            {sellingPoints.map((point) => (
              <div key={point.title} className="relative space-y-3">
                <span className="text-[11px] uppercase tracking-[0.3em] text-cyan-200/70">
                  {point.title}
                </span>
                <p className="text-lg font-semibold text-white">{point.description}</p>
                <div className="absolute -left-3 top-2 h-10 w-px bg-gradient-to-b from-cyan-300/70 to-transparent" />
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-white/60">
            모든 단계는 브라우저에서 끝나며, OAuth 이후 5초 내 최초 KPI 스트림을 확보합니다.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.author}
              className="rounded-3xl border border-white/5 bg-white/5 p-8 text-white shadow-[0_25px_70px_rgba(15,23,42,0.7)] backdrop-blur"
            >
              <p className="text-lg font-medium leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p>
              <footer className="mt-6 text-sm font-semibold text-white/70">
                {testimonial.author} · {testimonial.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-28 text-center sm:px-8">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-purple-600/20 px-10 py-16 shadow-[0_45px_120px_rgba(99,102,241,0.35)] backdrop-blur">
          <p className="text-[11px] font-semibold uppercase tracking-[0.5em] text-white/70">
            Ready to optimize
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white">
            지금 바로 Meta Ads 리포트를 단순화하세요
          </h2>
          <p className="mt-4 text-base text-white/80">
            모든 워크플로를 같은 스크린 안에서 통제하고, 수치가 바뀌는 순간 즉시 대응하세요. 클릭 한 번으로
            고해상도 KPI 서머리를 팀에 브로드캐스트합니다.
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.3em] text-white/70">
            데모 리포트는 로그인 없이 즉시 접근 가능
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/demo" className={ctaLinkClasses}>
              데모 리포트 보기
            </Link>
            <Link href="/auth/signin" className={secondaryLinkClasses}>
              Google 로그인
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
