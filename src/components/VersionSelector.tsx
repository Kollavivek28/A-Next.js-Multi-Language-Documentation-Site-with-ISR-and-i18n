"use client";

import { useRouter } from "next/router";

type VersionSelectorProps = {
  versions: string[];
  currentVersion: string;
  currentSlug: string[];
};

export default function VersionSelector({
  versions,
  currentVersion,
  currentSlug,
}: VersionSelectorProps) {
  const router = useRouter();

  return (
    <label className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-300">
      <span className="sr-only">Version</span>
      <select
        data-testid="version-selector"
        value={currentVersion}
        onChange={(event) => {
          const nextVersion = event.target.value;
          const slugPath = currentSlug.length ? currentSlug.join("/") : "getting-started";
          router.push(`/docs/${nextVersion}/${slugPath}`, undefined, {
            locale: router.locale,
          });
        }}
        className="rounded-md border border-zinc-200 bg-white px-2 py-2 text-sm text-zinc-700 shadow-sm transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
        aria-label="Version"
      >
        {versions.map((version) => (
          <option
            key={version}
            value={version}
            data-testid={`version-option-${version}`}
          >
            {version}
          </option>
        ))}
      </select>
    </label>
  );
}
