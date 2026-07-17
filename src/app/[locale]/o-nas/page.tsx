import { FileText, Handshake, Users } from "lucide-react";
import { notFound } from "next/navigation";

import { PageIntro } from "@/components/ui/page-intro";
import { getDictionary } from "@/lib/i18n";
import { hasLocale } from "@/lib/pathnames";

export default async function AboutPage({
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
        eyebrow={dictionary.pages.about.eyebrow}
        title={dictionary.pages.about.title}
        description={dictionary.pages.about.description}
      />

      <section className="grid gap-4 lg:grid-cols-3">
        {dictionary.pages.about.team.map((item) => (
          <article
            key={item.title}
            className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-300/14 text-emerald-200">
              <Users className="h-5 w-5" />
            </div>
            <h2 className="font-display text-3xl text-white">{item.title}</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-300">{item.description}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <article className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-300/12 text-orange-200">
            <FileText className="h-5 w-5" />
          </div>
          <h2 className="font-display text-3xl text-white">Dokumenty</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {dictionary.pages.about.documents.map((item) => (
              <div
                key={item}
                className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-zinc-200"
              >
                {item}
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-300/12 text-orange-200">
            <Handshake className="h-5 w-5" />
          </div>
          <h2 className="font-display text-3xl text-white">Partnerství</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {dictionary.pages.about.partners.map((item) => (
              <div
                key={item}
                className="flex min-h-28 items-center justify-center rounded-[1.5rem] border border-white/10 bg-black/20 p-4 text-center text-sm font-semibold text-zinc-100"
              >
                {item}
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
