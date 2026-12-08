import Link from "next/link";
import { getResourceById } from "@/lib/resources";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const resource = await getResourceById(id);

  if (!resource) {
    return {
      title: "Resource Not Found | DevBookmarks",
    };
  }

  return {
    title: `${resource.title} | DevBookmarks`,
    description: resource.description,
  };
}

export default async function ResourceDetails({ params }) {
  const { id } = await params;
  const resource = await getResourceById(id);

  if (!resource) {
    notFound();
  }

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/resources"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Back to resources
      </Link>

      <article className="mt-6 max-w-3xl rounded-lg border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-slate-700/80 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-300">
            {resource.category}
          </span>
          <span className="font-mono text-xs text-slate-400">
            {resource.domain}
          </span>
        </div>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {resource.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-300">
          {resource.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-6">
          <span className="truncate font-mono text-xs text-slate-500">
            {resource.url}
          </span>

          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-950 transition-colors hover:bg-slate-200"
          >
            Visit resource
            <svg
              className="h-4 w-4"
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
    </section>
  );
}
