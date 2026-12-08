import Link from "next/link";

export default function ResourceList({ title, description, resources }) {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 sm:px-6 pb-20">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-white">
          {title}
        </h2>
        <p className="mt-1 text-sm text-slate-400">{description}</p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {resources.length === 0 ? (
          <div className="mt-6 md:col-span-3 rounded-lg border border-dashed border-slate-800 bg-slate-900/40 px-6 py-12 text-center">
            {" "}
            <p className="text-sm font-medium text-white">
              No resources found.
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Try another category or add a new resource to your library.
            </p>
          </div>
        ) : (
          <>
            {resources.map((resource) => (
              <article
                key={resource.id}
                className="flex flex-col h-full justify-between rounded-lg border border-slate-800 bg-slate-900/60 p-6 transition-colors hover:border-slate-700 hover:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-slate-700/80 bg-slate-800/80 px-2.5 py-0.5 text-xs font-medium text-slate-300">
                      {resource.category}
                    </span>
                    <span className="font-mono text-xs text-slate-500">
                      {resource.domain}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold text-white">
                    <Link
                      href={`/resources/${resource.id}`}
                      className="transition-colors hover:text-orange-400"
                    >
                      {resource.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {resource.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-4">
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-slate-300"
                  >
                    Visit resource
                    <svg
                      className="h-4 w-4 text-slate-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </a>
                </div>
              </article>
            ))}
          </>
        )}
      </div>
    </section>
  );
}
