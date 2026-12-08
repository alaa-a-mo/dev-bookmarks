export default function ResourceStats({ resources }) {
  const resourceCount = resources.length;

  const categoryCount = new Set(
    resources.map((resource) => resource.category.toLowerCase()),
  ).size;

  const stats = [
    { label: "Resources", value: resourceCount },
    { label: "Categories", value: categoryCount },
  ];

  return (
    <section
      aria-label="Resource statistics"
      className="mx-auto w-full max-w-5xl px-4 pb-16 sm:px-6"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col rounded-lg border border-slate-800 bg-slate-900/60 p-6"
          >
            <span className="text-3xl font-bold tracking-tight text-white">
              {stat.value}
            </span>
            <span className="mt-1 text-sm font-medium text-slate-400">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}