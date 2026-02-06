import LanguageSwitcher from "./LanguageSwitcher";
import ThemeSwitcher from "./ThemeSwitcher";
import VersionSelector from "./VersionSelector";
import SearchBar from "./SearchBar";

type HeaderProps = {
  versions: string[];
  currentVersion: string;
  currentSlug: string[];
  searchItems: Array<{ title: string; href: string; content: string }>;
};

export default function Header({
  versions,
  currentVersion,
  currentSlug,
  searchItems,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="flex items-center gap-4">
        <div className="text-base font-semibold text-zinc-900 dark:text-white">
          Docs Portal
        </div>
        <VersionSelector
          versions={versions}
          currentVersion={currentVersion}
          currentSlug={currentSlug}
        />
      </div>
      <div className="hidden w-full max-w-md px-6 lg:block">
        <SearchBar items={searchItems} />
      </div>
      <div className="flex items-center gap-3">
        <LanguageSwitcher />
        <ThemeSwitcher />
      </div>
    </header>
  );
}
