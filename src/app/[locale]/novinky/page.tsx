import { Newspaper } from "lucide-react";
import { notFound } from "next/navigation";

import { PageIntro } from "@/components/ui/page-intro";
import { getDictionary } from "@/lib/i18n";
import { hasLocale } from "@/lib/pathnames";

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(locale)) {
    notFound();
  }

  const dictionary = await getDictionary(locale);

  return (
    <div className="space-y-8">
      <PageIntro
        eyebrow={dictionary.pages.news.eyebrow}
        title={dictionary.pages.news.title}
        description={dictionary.pages.news.description}
      />

      <section className="grid gap-4 lg:grid-cols-3">
        {dictionary.pages.news.items.map((item) => (
          <article
            key={item.title}
            className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-300/12 text-orange-200">
              <Newspaper className="h-5 w-5" />
            </div>
            <h2 className="font-display text-3xl text-white">{item.title}</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-300">{item.excerpt}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
