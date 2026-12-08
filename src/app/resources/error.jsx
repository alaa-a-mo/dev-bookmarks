"use client";

import Link from "next/link";

export default function Error() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-xl rounded-lg border border-red-900/50 bg-slate-900/60 p-6 sm:p-8">
        <span className="inline-flex items-center rounded-full border border-red-800/60 bg-red-950/60 px-3 py-1 font-mono text-xs font-medium text-red-300">
          Error
        </span>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Something went wrong
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          An unexpected error occurred while loading this page.
        </p>

        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-950 transition-colors hover:bg-slate-200"
          >
            Go home
          </Link>
        </div>
      </div>
    </section>
  );
}
