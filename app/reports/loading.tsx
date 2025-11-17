export default function ReportsLoading() {
  return (
    <div className="flex min-h-[200px] items-center justify-center" aria-live="polite">
      <span className="animate-pulse text-sm text-muted-foreground">리포트를 불러오는 중...</span>
    </div>
  );
}
