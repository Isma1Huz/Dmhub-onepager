import { notFound } from "next/navigation";
import { LOCALES, isLocale } from "@/lib/config";
import { buildMetadata } from "@/lib/metadata";
import { demoPath } from "@/lib/routes";
import { getDict } from "@/lib/dictionaries";
import { getDemo2 } from "@/lib/demos";
import { Demo2 } from "@/components/demos/Demo2";

type P = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale);
  // Demos are examples, not real businesses: keep them out of the index.
  return buildMetadata({ locale, page: "landing", title: getDemo2(locale).title, description: t.demo.banner, index: false, pathFor: (l) => demoPath(l, "demo-2") });
}

export default async function Page({ params }: P) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <Demo2 locale={locale} />;
}
