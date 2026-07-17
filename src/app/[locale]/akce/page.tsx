import { CalendarRange } from "lucide-react";
import { notFound } from "next/navigation";

import { PageIntro } from "@/components/ui/page-intro";
import { getDictionary } from "@/lib/i18n";
import { hasLocale } from "@/lib/pathnames";

export default async function EventsPage({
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
        eyebrow={dictionary.pages.events.eyebrow}
        title={dictionary.pages.events.title}
        description={dictionary.pages.events.description}
      />

      <section className="grid gap-4 lg:grid-cols-3">
        {dictionary.pages.events.items.map((item) => (
          <article
            key={item.title}
            className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-300/14 text-emerald-200">
              <CalendarRange className="h-5 w-5" />
            </div>
            <h2 className="font-display text-3xl text-white">{item.title}</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-300">{item.excerpt}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
