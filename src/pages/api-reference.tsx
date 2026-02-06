import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Layout from "@/components/Layout";
import { getAvailableVersions, getDocsNav, getSearchItems } from "@/lib/docs";

const SwaggerUI = dynamic(() => import("swagger-ui-react"), { ssr: false });

type ApiReferenceProps = {
  navItems: Array<{ title: string; href: string }>;
  versions: string[];
  searchItems: Array<{ title: string; href: string; content: string }>;
};

export default function ApiReference({
  navItems,
  versions,
  searchItems,
}: ApiReferenceProps) {
  const [spec, setSpec] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadSpec = async () => {
      try {
        const response = await fetch("/openapi.json");
        if (!response.ok) {
          throw new Error("Unable to load OpenAPI specification");
        }
        const json = await response.json();
        setSpec(json);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      }
    };

    loadSpec();
  }, []);

  return (
    <Layout
      navItems={navItems}
      toc={[]}
      versions={versions}
      currentVersion={versions[0] ?? "v1"}
      currentSlug={[]}
      searchItems={searchItems}
    >
      <header className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
        <h1 className="text-3xl font-semibold text-zinc-900 dark:text-white">
          API Reference
        </h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-300">
          Explore the OpenAPI specification for the platform.
        </p>
      </header>
      <div className="mt-8">
        {error ? (
          <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        ) : spec ? (
          <SwaggerUI spec={spec} />
        ) : (
          <p className="text-sm text-zinc-500">Loading API reference...</p>
        )}
      </div>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps<ApiReferenceProps> = async (
  context
) => {
  const locale = context.locale ?? "en";
  const versions = getAvailableVersions(locale);
  const navItems = getDocsNav(locale, versions[0] ?? "v1").map((item) => ({
    title: item.title,
    href: item.href,
  }));
  const searchItems = getSearchItems(locale);

  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
      navItems,
      versions,
      searchItems,
    },
  };
};
