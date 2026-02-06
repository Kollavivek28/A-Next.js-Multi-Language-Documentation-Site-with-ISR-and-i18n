"use client";

import Link from "next/link";
import { useRouter } from "next/router";

type SidebarItem = {
  title: string;
  href: string;
};

type SidebarProps = {
  items: SidebarItem[];
  collapsed: boolean;
  onToggle: () => void;
};

export default function Sidebar({ items, collapsed, onToggle }: SidebarProps) {
  const router = useRouter();
  const normalizedPath = router.asPath.startsWith(`/${router.locale}`)
    ? router.asPath.replace(`/${router.locale}`, "") || "/"
    : router.asPath;

  return (
    <aside
      data-testid="sidebar"
      className={`border-r border-zinc-200 bg-white transition-all dark:border-zinc-800 dark:bg-zinc-950 ${
        collapsed ? "w-16" : "w-72"
      }`}
    >
      <div className="flex items-center justify-between px-4 py-4">
        <span className={`text-sm font-semibold text-zinc-700 dark:text-zinc-200 ${collapsed ? "sr-only" : ""}`}>
          Navigation
        </span>
        <button
          type="button"
          onClick={onToggle}
          className="rounded-md border border-zinc-200 px-2 py-1 text-xs text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:text-zinc-300"
          aria-label="Toggle sidebar"
        >
          {collapsed ? ">" : "<"}
        </button>
      </div>
      <nav
        data-testid="sidebar-navigation"
        className="px-3 pb-6"
        aria-label="Documentation"
      >
        <ul className="space-y-1">
          {items.map((item) => {
            const isActive = normalizedPath === item.href;
            const slugSegments = item.href.split("/").filter(Boolean).slice(2);
            const slug = slugSegments.length ? slugSegments.join("-") : "index";
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  data-testid={`sidebar-nav-link-${slug}`}
                  className={`block rounded-md px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-white"
                      : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-900"
                  }`}
                >
                  {collapsed ? item.title.slice(0, 1) : item.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
