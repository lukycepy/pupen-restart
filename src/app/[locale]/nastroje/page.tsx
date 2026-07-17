import { BookOpenText, Camera, Compass, HandHeart } from "lucide-react";
import { notFound } from "next/navigation";

import { PageIntro } from "@/components/ui/page-intro";
import { getDictionary } from "@/lib/i18n";
import { hasLocale } from "@/lib/pathnames";

const icons = [HandHeart, BookOpenText, Compass, Camera];

export default async function ToolsPage({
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
        eyebrow={dictionary.pages.tools.eyebrow}
        title={dictionary.pages.tools.title}
        description={dictionary.pages.tools.description}
      />

      <section className="grid gap-4 lg:grid-cols-2">
        {dictionary.pages.tools.cards.map((card, index) => {
          const Icon = icons[index];

          return (
            <article
              key={card.title}
              className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-300/14 text-emerald-200">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="font-display text-3xl text-white">{card.title}</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-300">{card.description}</p>
            </article>
          );
        })}
      </section>
    </div>
  );
}
