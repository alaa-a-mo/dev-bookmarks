import Link from "next/link";

export default function ResourceNotFound() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-col items-center">
        <span className="inline-flex items-center rounded-full border border-slate-700/80 bg-slate-800/80 px-3 py-1 font-mono text-xs font-medium text-slate-300">
          404
        </span>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Resource not found
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          The resource you are looking for does not exist or may have been
          removed.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/resources"
            className="inline-flex items-center justify-center rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-950 transition-colors hover:bg-slate-200"
          >
            Browse resources
          </Link>

          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-slate-800 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-white"
          >
            Go home
          </Link>
        </div>
      </div>
    </section>
  );
}
