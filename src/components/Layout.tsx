"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Toc from "./Toc";
import type { TocItem } from "@/lib/toc";

type LayoutProps = {
  navItems: Array<{ title: string; href: string }>;
  toc: TocItem[];
  children: React.ReactNode;
  versions: string[];
  currentVersion: string;
  currentSlug: string[];
  searchItems: Array<{ title: string; href: string; content: string }>;
};

export default function Layout({
  navItems,
  toc,
  children,
  versions,
  currentVersion,
  currentSlug,
  searchItems,
}: LayoutProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <Header
        versions={versions}
        currentVersion={currentVersion}
        currentSlug={currentSlug}
        searchItems={searchItems}
      />
      <div className="flex">
        <Sidebar
          items={navItems}
          collapsed={collapsed}
          onToggle={() => setCollapsed((prev) => !prev)}
        />
        <main className="flex-1 px-6 py-8">
          <div className="mx-auto flex max-w-5xl gap-10">
            <article className="flex-1">{children}</article>
            <Toc items={toc} />
          </div>
        </main>
      </div>
    </div>
  );
}
