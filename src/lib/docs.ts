import fs from "fs";
import path from "path";
import matter from "gray-matter";

export type DocMeta = {
  title: string;
  description?: string;
  locale: string;
  version: string;
  slug: string[];
  href: string;
};

export type DocContent = DocMeta & {
  content: string;
};

const DOCS_DIR = path.join(process.cwd(), "_docs");

function getAllFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) {
    return [];
  }
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return getAllFiles(fullPath);
    }
    if (entry.isFile() && fullPath.endsWith(".md")) {
      return [fullPath];
    }
    return [];
  });
}

function getLocaleDir(locale: string) {
  return path.join(DOCS_DIR, locale);
}

export function getAvailableVersions(locale: string): string[] {
  const localeDir = getLocaleDir(locale);
  if (!fs.existsSync(localeDir)) {
    return [];
  }
  return fs
    .readdirSync(localeDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

export function getAllDocs(locale: string): DocMeta[] {
  const localeDir = getLocaleDir(locale);
  if (!fs.existsSync(localeDir)) {
    return [];
  }

  return getAvailableVersions(locale).flatMap((version) => {
    const versionDir = path.join(localeDir, version);
    return getAllFiles(versionDir).map((filePath) => {
      const relative = path.relative(versionDir, filePath).replace(/\\/g, "/");
      const slug = relative.replace(/\.md$/, "").split("/");
      const raw = fs.readFileSync(filePath, "utf8");
      const { data } = matter(raw);
      const title = (data.title as string) ?? slug.join(" ");
      const description = data.description as string | undefined;

      return {
        title,
        description,
        locale,
        version,
        slug,
        href: `/docs/${version}/${slug.join("/")}`,
      };
    });
  });
}

export function getDocsNav(locale: string, version: string): DocMeta[] {
  return getAllDocs(locale).filter((doc) => doc.version === version);
}

export function getDocBySlug(params: {
  locale: string;
  version: string;
  slug: string[];
}): DocContent | null {
  const { locale, version, slug } = params;
  const docPath = path.join(
    DOCS_DIR,
    locale,
    version,
    `${slug.join("/")}.md`
  );

  if (!fs.existsSync(docPath)) {
    return null;
  }

  const raw = fs.readFileSync(docPath, "utf8");
  const { data, content } = matter(raw);
  const title = (data.title as string) ?? slug.join(" ");
  const description = data.description as string | undefined;

  return {
    title,
    description,
    locale,
    version,
    slug,
    href: `/docs/${version}/${slug.join("/")}`,
    content,
  };
}

export function getAllDocSlugs(locales: string[]): Array<{
  locale: string;
  version: string;
  slug: string[];
}> {
  return locales.flatMap((locale) => {
    return getAllDocs(locale).map((doc) => ({
      locale,
      version: doc.version,
      slug: doc.slug,
    }));
  });
}

export function getSearchItems(locale: string) {
  return getAllDocs(locale).map((doc) => {
    const docContent = getDocBySlug({
      locale,
      version: doc.version,
      slug: doc.slug,
    });
    return {
      title: doc.title,
      href: doc.href,
      content: docContent?.content ?? "",
    };
  });
}
