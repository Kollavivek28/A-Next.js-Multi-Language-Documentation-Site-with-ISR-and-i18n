"use client";

import { Index } from "flexsearch";
import { useMemo, useState } from "react";
import Link from "next/link";

type SearchItem = {
  title: string;
  href: string;
  content: string;
};

type SearchBarProps = {
  items: SearchItem[];
};

export default function SearchBar({ items }: SearchBarProps) {
  const [query, setQuery] = useState("");

  const index = useMemo(() => {
    const searchIndex = new Index({
      tokenize: "forward",
      cache: true,
    });

    items.forEach((item, id) => {
      searchIndex.add(id, `${item.title} ${item.content}`);
    });

    return searchIndex;
  }, [items]);

  const results = query
    ? index.search(query, {
        limit: Number(process.env.NEXT_PUBLIC_SEARCH_LIMIT ?? 8),
      })
    : [];

  return (
    <div className="relative w-full max-w-md">
      <input
        type="search"
        data-testid="search-input"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search docs"
        className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 shadow-sm transition focus:border-zinc-300 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
        aria-label="Search docs"
      />
      {query ? (
        <div
          data-testid="search-results"
          className="absolute z-20 mt-2 w-full rounded-md border border-zinc-200 bg-white p-2 shadow-lg dark:border-zinc-800 dark:bg-zinc-950"
        >
          {results.length > 0 ? (
            <ul className="space-y-1">
              {results.map((result) => {
                const item = items[result as number];
                if (!item) {
                  return null;
                }
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-md px-2 py-1 text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-900"
                    >
                      {item.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p
              data-testid="search-no-results"
              className="px-2 py-1 text-sm text-zinc-500 dark:text-zinc-400"
            >
              No results found.
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
