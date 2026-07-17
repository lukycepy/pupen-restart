import { notFound } from "next/navigation";

import { HomePage } from "@/components/home/home-page";
import { getDictionary } from "@/lib/i18n";
import { hasLocale } from "@/lib/pathnames";

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(locale)) {
    notFound();
  }

  const dictionary = await getDictionary(locale);

  return <HomePage locale={locale} dictionary={dictionary} />;
}
