"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeSwitcher() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  if (!mounted) {
    return null;
  }

  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        data-testid="theme-toggle"
        onClick={() => setTheme(isDark ? "light" : "dark")}
        className="inline-flex items-center gap-2 rounded-md border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-700 shadow-sm transition hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-200 dark:hover:border-zinc-700"
        aria-label="Toggle theme"
      >
        {isDark ? "Dark" : "Light"}
      </button>
      <button
        type="button"
        data-testid="theme-switcher"
        onClick={() => setTheme(isDark ? "light" : "dark")}
        className="sr-only"
        aria-label="Toggle theme (compat)"
      >
        Toggle theme
      </button>
    </div>
  );
}
