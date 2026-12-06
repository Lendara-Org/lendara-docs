import { HomeLayout } from "fumadocs-ui/layouts/home";
import { notFound } from "next/navigation";
import { isLang } from "@/lib/i18n";
import { baseOptions } from "@/lib/layout.shared";

export default async function Layout({ params, children }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <HomeLayout {...baseOptions(lang)}>{children}</HomeLayout>;
}
