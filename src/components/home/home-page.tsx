import Link from "next/link";
import {
  BookOpenText,
  Camera,
  Compass,
  HandHeart,
  Landmark,
  PartyPopper,
  ShieldCheck,
  Users,
} from "lucide-react";

import { HeroSection } from "@/components/home/hero-section";
import { NewsletterForm } from "@/components/home/newsletter-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { buildGeneratedImageUrl } from "@/lib/image-prompts";
import { Dictionary } from "@/lib/i18n";
import { Locale, withLocale } from "@/lib/pathnames";

type HomePageProps = {
  locale: Locale;
  dictionary: Dictionary;
};

const pillarIcons = [Users, PartyPopper, Landmark];
const toolIcons = [HandHeart, BookOpenText, Compass, Camera];

const instagramPrompts = [
  "editorial campus party photo, students laughing together outdoors, spring greenery, warm evening lights, Czech university atmosphere, energetic and authentic",
  "students around barbecue and picnic tables on university lawn, fresh green colors, community vibe, realistic editorial photography",
  "university lecture evening with students listening to guest speaker, modern room, warm accents, educational community event photography",
  "night atmosphere on Prague Suchdol campus, soft lights, green leaves, cinematic youthful mood, realistic editorial photography"
].map((prompt) => buildGeneratedImageUrl(prompt, "portrait_4_3"));

export function HomePage({ locale, dictionary }: HomePageProps) {
  return (
    <div className="space-y-8 sm:space-y-10">
      <HeroSection locale={locale} dictionary={dictionary} />

      <section className="rounded-[2rem] border border-orange-300/20 bg-orange-300/10 px-6 py-5 text-base leading-8 text-orange-50 shadow-lg shadow-orange-950/15 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-4xl">{dictionary.home.weedBanner.title}</p>
          <Link
            href={withLocale(locale, "/kontakt")}
            className="inline-flex w-fit rounded-full border border-orange-200/20 bg-black/20 px-4 py-2 text-sm font-semibold text-white transition hover:bg-black/30"
          >
            {dictionary.home.weedBanner.link}
          </Link>
        </div>
      </section>

      <section className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/5 px-6 py-10 sm:px-8">
        <SectionHeading
          eyebrow={dictionary.home.pillars.eyebrow}
          title={dictionary.home.pillars.title}
          description={dictionary.meta.tagline}
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {dictionary.home.pillars.items.map((item, index) => {
            const Icon = pillarIcons[index];

            return (
              <article
                key={item.title}
                className="rounded-[1.75rem] border border-white/10 bg-black/20 p-6 transition hover:-translate-y-1 hover:border-emerald-300/30 hover:bg-white/8"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-300/14 text-emerald-200">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-zinc-300">{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <article className="rounded-[2rem] border border-white/10 bg-white/5 p-6 sm:p-8">
          <SectionHeading
            eyebrow={dictionary.home.story.eyebrow}
            title={dictionary.home.story.title}
          />
          <div className="mt-6 space-y-4 text-base leading-8 text-zinc-300">
            {dictionary.home.story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link
            href={withLocale(locale, "/o-nas")}
            className="mt-8 inline-flex rounded-full bg-emerald-300 px-5 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-200"
          >
            {dictionary.home.story.cta}
          </Link>
        </article>

        <article className="rounded-[2rem] border border-white/10 bg-white/5 p-6 sm:p-8">
          <SectionHeading
            eyebrow={dictionary.home.tools.eyebrow}
            title={dictionary.home.tools.title}
            description={dictionary.home.tools.description}
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {dictionary.home.tools.items.map((item, index) => {
              const Icon = toolIcons[index];

              return (
                <div key={item.title} className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-300/12 text-orange-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-300">{item.description}</p>
                </div>
              );
            })}
          </div>
          <Link
            href={withLocale(locale, "/nastroje")}
            className="mt-6 inline-flex rounded-full border border-white/12 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/8"
          >
            {dictionary.home.tools.cta}
          </Link>
        </article>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-[2rem] border border-white/10 bg-white/5 p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow={dictionary.home.news.eyebrow}
              title={dictionary.home.news.title}
            />
            <Link
              href={withLocale(locale, "/novinky")}
              className="inline-flex w-fit rounded-full border border-white/12 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/8"
            >
              {dictionary.home.news.cta}
            </Link>
          </div>

          <div className="mt-6 grid gap-4">
            {dictionary.home.news.items.map((item) => (
              <article
                key={item.title}
                className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5 transition hover:border-emerald-300/30 hover:bg-white/8"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-zinc-400">
                  <span>{item.tag}</span>
                  <span className="h-1 w-1 rounded-full bg-emerald-300" />
                  <span>{item.date}</span>
                </div>
                <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-300">{item.excerpt}</p>
              </article>
            ))}
          </div>
        </article>

        <article className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-emerald-400/14 to-orange-300/12 p-6 sm:p-8">
          <SectionHeading
            eyebrow={dictionary.home.poll.eyebrow}
            title={dictionary.home.poll.title}
          />
          <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-300/16 text-emerald-200">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <p className="text-sm leading-7 text-zinc-200">{dictionary.home.poll.description}</p>
            <Link
              href={withLocale(locale, "/prihlaseni")}
              className="mt-6 inline-flex rounded-full bg-emerald-300 px-5 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-200"
            >
              {dictionary.home.poll.cta}
            </Link>
          </div>
        </article>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded-[2rem] border border-white/10 bg-white/5 p-6 sm:p-8">
          <SectionHeading
            eyebrow={dictionary.home.instagram.eyebrow}
            title={dictionary.home.instagram.title}
            description={dictionary.home.instagram.description}
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {dictionary.home.instagram.cards.map((caption, index) => (
              <a
                key={caption}
                href="https://instagram.com/pupenfappz/"
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-zinc-900"
              >
                <div
                  className="aspect-[4/3] bg-cover bg-center transition duration-300 group-hover:scale-105"
                  style={{
                    backgroundImage: `linear-gradient(180deg, transparent 20%, rgba(4,16,13,0.86) 100%), url(${instagramPrompts[index]})`,
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <div className="inline-flex items-center rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-zinc-200">
                    @pupenfappz
                  </div>
                  <p className="mt-3 text-lg font-semibold text-white">{caption}</p>
                </div>
              </a>
            ))}
          </div>
          <a
            href="https://instagram.com/pupenfappz/"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex rounded-full border border-white/12 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/8"
          >
            {dictionary.home.instagram.cta}
          </a>
        </article>

        <article className="rounded-[2rem] border border-white/10 bg-white/5 p-6 sm:p-8">
          <SectionHeading
            eyebrow={dictionary.home.newsletter.eyebrow}
            title={dictionary.home.newsletter.title}
            description={dictionary.home.newsletter.description}
          />
          <div className="mt-6">
            <NewsletterForm
              emailLabel={dictionary.home.newsletter.emailLabel}
              emailPlaceholder={dictionary.home.newsletter.emailPlaceholder}
              submitLabel={dictionary.home.newsletter.submitLabel}
              categories={dictionary.home.newsletter.categories}
              success={dictionary.home.newsletter.success}
            />
          </div>
        </article>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(52,211,153,0.22),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(251,146,60,0.22),_transparent_28%),rgba(255,255,255,0.04)] px-6 py-10 sm:px-8 sm:py-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow={dictionary.home.finalCta.eyebrow}
              title={dictionary.home.finalCta.title}
              description={dictionary.home.finalCta.description}
            />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={withLocale(locale, "/kontakt")}
              className="inline-flex h-12 items-center justify-center rounded-full bg-emerald-300 px-6 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-200"
            >
              {dictionary.common.join}
            </Link>
            <Link
              href={withLocale(locale, "/akce")}
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/12 px-6 text-sm font-semibold text-white transition hover:bg-white/8"
            >
              {dictionary.common.events}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
