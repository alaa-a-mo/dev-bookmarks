export default function Loading() {
  return (
    <section
      aria-label="Loading content"
      className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* Header skeleton */}
      <div className="max-w-md space-y-3">
        <div className="h-8 w-48 animate-pulse rounded-md bg-slate-800/80" />
        <div className="h-4 w-72 animate-pulse rounded-md bg-slate-900" />
      </div>

      {/* Cards grid skeleton */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="flex flex-col justify-between rounded-lg border border-slate-800 bg-slate-900/60 p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="h-5 w-16 animate-pulse rounded-full bg-slate-800" />
                <div className="h-4 w-24 animate-pulse rounded bg-slate-800/60" />
              </div>

              <div className="mt-4 h-5 w-3/4 animate-pulse rounded bg-slate-800" />
              <div className="mt-3 space-y-2">
                <div className="h-3.5 w-full animate-pulse rounded bg-slate-900" />
                <div className="h-3.5 w-5/6 animate-pulse rounded bg-slate-900" />
              </div>
            </div>

            <div className="mt-6 border-t border-slate-800/80 pt-4">
              <div className="h-4 w-28 animate-pulse rounded bg-slate-800" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
