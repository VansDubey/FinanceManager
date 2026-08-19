export default function Loading() {
  return (
    <div className="app-container min-h-screen animate-pulse space-y-6 pb-16 pt-32">
      <div className="h-8 w-52 rounded-lg bg-muted" />
      <div className="h-48 rounded-2xl bg-muted" />
      <div className="grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((item) => <div key={item} className="h-28 rounded-2xl bg-muted" />)}
      </div>
    </div>
  );
}
