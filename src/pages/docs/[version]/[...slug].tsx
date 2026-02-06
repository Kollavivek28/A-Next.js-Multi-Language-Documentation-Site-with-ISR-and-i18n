import type { GetStaticPaths, GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";
import Layout from "@/components/Layout";
import Markdown from "@/components/Markdown";
import FeedbackWidget from "@/components/FeedbackWidget";
import { getAllDocSlugs, getDocBySlug, getDocsNav, getAvailableVersions, getSearchItems } from "@/lib/docs";
import { getToc } from "@/lib/toc";

type DocPageProps = {
  title: string;
  description?: string;
  content: string;
  toc: ReturnType<typeof getToc>;
  navItems: Array<{ title: string; href: string }>;
  versions: string[];
  currentVersion: string;
  currentSlug: string[];
  searchItems: Array<{ title: string; href: string; content: string }>;
};

export default function DocPage({
  title,
  description,
  content,
  toc,
  navItems,
  versions,
  currentVersion,
  currentSlug,
  searchItems,
}: DocPageProps) {
  const { t } = useTranslation("common");

  return (
    <Layout
      navItems={navItems}
      toc={toc}
      versions={versions}
      currentVersion={currentVersion}
      currentSlug={currentSlug}
      searchItems={searchItems}
    >
      <header className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
        <p className="text-sm font-semibold uppercase tracking-wide text-zinc-400">
          {currentVersion.toUpperCase()}
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-zinc-900 dark:text-white">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-300">
            {description}
          </p>
        ) : null}
      </header>
      <div className="mt-8" data-testid="doc-content">
        <Markdown content={content} />
      </div>
      <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-zinc-800">
        <a
          href="#"
          className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
        >
          {t("editPage", "Edit this page")}
        </a>
      </div>
      <FeedbackWidget />
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async ({ locales }) => {
  const availableLocales = locales ?? ["en"];
  const paths = getAllDocSlugs(availableLocales).map((doc) => ({
    params: {
      version: doc.version,
      slug: doc.slug,
    },
    locale: doc.locale,
  }));

  return {
    paths,
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps<DocPageProps> = async (context) => {
  const locale = context.locale ?? "en";
  const version = context.params?.version as string;
  const slug = (context.params?.slug as string[]) ?? ["getting-started"];

  const doc = getDocBySlug({ locale, version, slug });
  if (!doc) {
    return { notFound: true };
  }

  const toc = getToc(doc.content);
  const navItems = getDocsNav(locale, version).map((item) => ({
    title: item.title,
    href: item.href,
  }));
  const versions = getAvailableVersions(locale);
  const searchItems = getSearchItems(locale);
  const revalidate = Number(process.env.NEXT_PUBLIC_DOCS_REVALIDATE ?? 60);

  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
      title: doc.title,
      description: doc.description ?? undefined,
      content: doc.content,
      toc,
      navItems,
      versions,
      currentVersion: version,
      currentSlug: slug,
      searchItems,
    },
    revalidate,
  };
};
