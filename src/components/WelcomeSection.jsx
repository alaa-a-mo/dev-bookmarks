import Link from "next/link";

export default function WelcomeSection() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Your developer library.
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-400">
          Keep your favorite learning resources organized in one place.
        </p>
        <div className="mt-8 flex items-center gap-3">
          <Link
            href="/resources/new"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-medium text-slate-950 shadow-sm transition-colors hover:bg-slate-200"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add Resource
          </Link>
        </div>
      </div>
    </section>
  );
}
