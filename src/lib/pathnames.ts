export const locales = ["cs", "en"] as const;

export type Locale = (typeof locales)[number];

export function hasLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function withLocale(locale: Locale, pathname = "/") {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

export function replaceLocaleInPath(pathname: string, locale: Locale) {
  const parts = pathname.split("/");

  if (parts[1] && hasLocale(parts[1])) {
    parts[1] = locale;
  } else {
    parts.splice(1, 0, locale);
  }

  const nextPath = parts.join("/").replace(/\/{2,}/g, "/");
  return nextPath === "" ? `/${locale}` : nextPath;
}
