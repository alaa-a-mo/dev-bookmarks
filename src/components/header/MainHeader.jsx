import Link from "next/link";
import NavLink from "./NavLink";

export default function MainHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-1.5 text-base font-bold tracking-tight text-white transition-opacity hover:opacity-80 sm:gap-2 sm:text-lg"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-slate-900 font-mono text-xs text-white">
            &lt;/&gt;
          </span>
          <span>
            Dev
            <span className="hidden text-slate-500 sm:inline">Bookmarks</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="min-w-0">
          <ul className="flex items-center gap-1 sm:gap-2">
            <li>
              <NavLink href="/">Home</NavLink>
            </li>
            <li>
              <NavLink href="/resources">Resources</NavLink>
            </li>
            <li>
              <NavLink href="/resources/new">Add Resource</NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
