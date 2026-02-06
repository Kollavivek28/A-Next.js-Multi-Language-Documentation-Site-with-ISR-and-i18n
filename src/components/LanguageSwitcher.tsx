"use client";

import { useRouter } from "next/router";

const LABELS: Record<string, string> = {
  en: "English",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
};

export default function LanguageSwitcher() {
  const router = useRouter();
  const locales = router.locales ?? ["en"];
  const currentLocale = router.locale ?? "en";

  return (
    <label className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-300">
      <span className="sr-only">Language</span>
      <select
        data-testid="language-switcher"
        value={currentLocale}
        onChange={(event) =>
          router.push(router.asPath, router.asPath, {
            locale: event.target.value,
          })
        }
        className="rounded-md border border-zinc-200 bg-white px-2 py-2 text-sm text-zinc-700 shadow-sm transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
        aria-label="Language"
      >
        {locales.map((locale) => (
          <option key={locale} value={locale}>
            {LABELS[locale] ?? locale.toUpperCase()}
          </option>
        ))}
      </select>
    </label>
  );
}
