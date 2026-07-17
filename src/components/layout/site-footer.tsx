import Link from "next/link";
import { Mail, MapPin, Sprout } from "lucide-react";

import { Dictionary } from "@/lib/i18n";
import { Locale, withLocale } from "@/lib/pathnames";

type SiteFooterProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function SiteFooter({ locale, dictionary }: SiteFooterProps) {
  return (
    <footer className="border-t border-white/10 bg-black/25">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr] lg:px-8">
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-300 to-orange-300 text-emerald-950">
              <Sprout className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-200/90">
                {dictionary.meta.siteTitle}
              </p>
              <p className="text-xs text-zinc-400">{dictionary.meta.tagline}</p>
            </div>
          </div>
          <p className="max-w-xl text-sm leading-7 text-zinc-300">{dictionary.footer.summary}</p>
        </div>

        <div className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-200">
            {dictionary.footer.addressTitle}
          </h2>
          <div className="flex items-start gap-3 text-sm text-zinc-300">
            <MapPin className="mt-0.5 h-4 w-4 flex-none text-emerald-300" />
            <span>{dictionary.footer.address}</span>
          </div>
          <a
            href={`mailto:${dictionary.footer.email}`}
            className="flex items-center gap-3 text-sm text-zinc-200 transition hover:text-white"
          >
            <Mail className="h-4 w-4 text-emerald-300" />
            {dictionary.footer.email}
          </a>
          <p className="text-sm text-zinc-400">{dictionary.footer.newsletterHint}</p>
        </div>

        <div className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-200">
            Pupen
          </h2>
          <div className="flex flex-wrap gap-2">
            {dictionary.footer.legal.map((item) => (
              <Link
                key={item}
                href={withLocale(locale, "/kontakt")}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-300 transition hover:bg-white/10 hover:text-white"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
