import Link from "next/link";
import { Mail, MapPin, Sprout } from "lucide-react";
import { notFound } from "next/navigation";

import { PageIntro } from "@/components/ui/page-intro";
import { getDictionary } from "@/lib/i18n";
import { hasLocale, withLocale } from "@/lib/pathnames";

export default async function ContactPage({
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
        eyebrow={dictionary.pages.contact.eyebrow}
        title={dictionary.pages.contact.title}
        description={dictionary.pages.contact.description}
      />

      <section className="grid gap-4 lg:grid-cols-[1fr_1fr_0.9fr]">
        <article className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-300/14 text-emerald-200">
            <MapPin className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-semibold text-white">{dictionary.pages.contact.addressLabel}</h2>
          <p className="mt-4 text-sm leading-7 text-zinc-300">{dictionary.pages.contact.address}</p>
        </article>

        <article className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-300/14 text-emerald-200">
            <Mail className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-semibold text-white">{dictionary.pages.contact.emailLabel}</h2>
          <a
            href={`mailto:${dictionary.pages.contact.email}`}
            className="mt-4 inline-flex text-sm leading-7 text-zinc-200 transition hover:text-white"
          >
            {dictionary.pages.contact.email}
          </a>
        </article>

        <article className="rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-emerald-400/14 to-orange-300/12 p-6">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-black/20 text-emerald-200">
            <Sprout className="h-5 w-5" />
          </div>
          <h2 className="font-display text-3xl text-white">{dictionary.pages.contact.joinCardTitle}</h2>
          <p className="mt-4 text-sm leading-7 text-zinc-200">{dictionary.pages.contact.joinCardText}</p>
          <Link
            href={withLocale(locale, "/prihlaseni")}
            className="mt-6 inline-flex rounded-full bg-emerald-300 px-5 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-200"
          >
            {dictionary.common.login}
          </Link>
        </article>
      </section>
    </div>
  );
}
