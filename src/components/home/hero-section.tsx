import Link from "next/link";
import { ArrowRight, Leaf, Sparkles } from "lucide-react";

import { buildGeneratedImageUrl } from "@/lib/image-prompts";
import { Dictionary } from "@/lib/i18n";
import { Locale, withLocale } from "@/lib/pathnames";

type HeroSectionProps = {
  locale: Locale;
  dictionary: Dictionary;
};

const heroImage = buildGeneratedImageUrl(
  "realistic cinematic spring afternoon at Czech University of Life Sciences campus in Prague Suchdol, smiling university students from agriculture and natural resources faculty talking outdoors, fresh green leaves, warm orange sunlight, modern flat-friendly composition, energetic community atmosphere, premium editorial photography",
  "landscape_16_9",
);

export function HeroSection({ locale, dictionary }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_24px_100px_rgba(0,0,0,0.36)]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(4,16,13,0.92), rgba(10,30,22,0.75) 55%, rgba(249,115,22,0.24)), url(${heroImage})`,
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(110,231,183,0.25),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(253,186,116,0.22),_transparent_30%)]" />

      <div className="relative grid gap-10 px-6 py-14 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-14 lg:py-18">
        <div className="flex flex-col gap-6">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200/15 bg-black/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-100">
            <Leaf className="h-4 w-4" />
            {dictionary.home.hero.eyebrow}
          </div>

          <h1 className="font-display max-w-4xl text-5xl leading-none text-white sm:text-6xl lg:text-7xl">
            {dictionary.home.hero.title}
          </h1>

          <p className="max-w-2xl text-base leading-8 text-zinc-100/90 sm:text-lg">
            {dictionary.home.hero.description}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={withLocale(locale, "/kontakt")}
              className="inline-flex h-12 items-center justify-center rounded-full bg-emerald-300 px-6 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-200"
            >
              {dictionary.common.join}
            </Link>
            <Link
              href={withLocale(locale, "/akce")}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/16 bg-black/20 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {dictionary.common.events}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-3 pt-2 sm:grid-cols-3">
            {dictionary.home.hero.highlights.map((highlight) => (
              <div
                key={highlight}
                className="rounded-2xl border border-white/12 bg-black/20 px-4 py-3 text-sm text-zinc-100 backdrop-blur"
              >
                {highlight}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-end justify-end">
          <div className="w-full max-w-sm rounded-[2rem] border border-white/12 bg-black/26 p-6 backdrop-blur-md">
            <div className="mb-5 flex items-center gap-3 text-emerald-100">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-300/18">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-zinc-300">
                  Studentský spolek Pupen, z.s.
                </p>
                <p className="text-sm text-zinc-100">{dictionary.header.location}</p>
              </div>
            </div>
            <div className="grid gap-4">
              {dictionary.home.hero.sideCards.map((card) => (
                <div key={card.title} className="rounded-2xl border border-white/10 bg-white/8 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-orange-200">{card.title}</p>
                  <p className="mt-2 text-sm leading-7 text-zinc-200">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
