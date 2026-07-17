"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Locale, replaceLocaleInPath } from "@/lib/pathnames";

type LanguageSwitcherProps = {
  locale: Locale;
};

const options: Locale[] = ["cs", "en"];

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const pathname = usePathname() ?? "/";

  return (
    <div className="inline-flex rounded-full border border-white/10 bg-black/20 p-1 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-300 backdrop-blur">
      {options.map((option) => {
        const active = option === locale;

        return (
          <Link
            key={option}
            href={replaceLocaleInPath(pathname, option)}
            className={`rounded-full px-3 py-2 transition ${
              active
                ? "bg-emerald-400 text-emerald-950 shadow-lg shadow-emerald-500/20"
                : "hover:bg-white/10 hover:text-white"
            }`}
          >
            {option}
          </Link>
        );
      })}
    </div>
  );
}
