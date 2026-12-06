import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { notFound } from "next/navigation";
import { isLang } from "@/lib/i18n";
import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";

// Each product folder is a root folder: a tab with its own sidebar.
export default async function DocsRootLayout({ params, children }: LayoutProps<"/[lang]/[...slug]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <DocsLayout {...baseOptions(lang)} tree={source.getPageTree(lang)} tabMode="top">
      {children}
    </DocsLayout>
  );
}
