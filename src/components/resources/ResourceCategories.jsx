import Link from "next/link";

const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "javascript", label: "JavaScript" },
  { key: "react", label: "React" },
  { key: "nextjs", label: "Next.js" },
  { key: "css", label: "CSS" },
];

export default function ResourceCategories({
  selectedCategory = "all",
  basePath = "resources",
}) {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 pb-16 sm:px-6">
      <h2 className="text-lg font-semibold tracking-tight text-white">
        Browse by category
      </h2>

      <ul className="mt-4 flex flex-wrap items-center gap-2">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category.key;
          return (
            <li key={category.key}>
              <Link
                href={
                  category.key === "all"
                    ? basePath
                    : `${basePath}?category=${category.key}`
                }
                className={`inline-block rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-white text-slate-950 shadow-sm hover:bg-slate-200"
                    : "border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {category.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
