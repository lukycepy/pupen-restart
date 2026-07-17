import Link from "next/link";
import { Leaf, LogIn, Sparkles } from "lucide-react";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { Dictionary } from "@/lib/i18n";
import { Locale, withLocale } from "@/lib/pathnames";

type SiteHeaderProps = {
  locale: Locale;
  dictionary: Dictionary;
};

const navKeys = ["home", "events", "news", "tools", "about", "contact"] as const;

const navPaths: Record<(typeof navKeys)[number], string> = {
  home: "/",
  events: "/akce",
  news: "/novinky",
  tools: "/nastroje",
  about: "/o-nas",
  contact: "/kontakt",
};

export function SiteHeader({ locale, dictionary }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[rgba(5,16,13,0.76)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link href={withLocale(locale)} className="group flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-300 to-orange-300 text-emerald-950 shadow-lg shadow-emerald-600/20 transition group-hover:scale-105">
              <Leaf className="h-5 w-5" />
            </div>
            <div className="space-y-0.5">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-200/90">
                {dictionary.header.badge}
              </p>
              <p className="text-xs text-zinc-400">{dictionary.header.location}</p>
            </div>
          </Link>

          <div className="hidden items-center gap-3 lg:flex">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-300">
              <Sparkles className="h-4 w-4 text-orange-300" />
              {dictionary.header.memberZone}
            </span>
            <LanguageSwitcher locale={locale} />
            <Link
              href={withLocale(locale, "/prihlaseni")}
              className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/8"
            >
              <LogIn className="h-4 w-4" />
              {dictionary.common.login}
            </Link>
            <Link
              href={withLocale(locale, "/kontakt")}
              className="inline-flex rounded-full bg-emerald-300 px-5 py-2.5 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-200"
            >
              {dictionary.common.join}
            </Link>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-2">
          {navKeys.map((key) => (
            <Link
              key={key}
              href={withLocale(locale, navPaths[key])}
              className="rounded-full border border-white/10 bg-white/4 px-4 py-2 text-sm text-zinc-200 transition hover:border-emerald-300/30 hover:bg-white/10 hover:text-white"
            >
              {dictionary.nav[key]}
            </Link>
          ))}

          <div className="ml-auto flex items-center gap-2 lg:hidden">
            <LanguageSwitcher locale={locale} />
            <Link
              href={withLocale(locale, "/prihlaseni")}
              className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-white transition hover:bg-white/10"
            >
              {dictionary.common.login}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
