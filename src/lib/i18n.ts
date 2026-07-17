import "server-only";

import cs from "@/dictionaries/cs.json";
import en from "@/dictionaries/en.json";

import { Locale, hasLocale } from "@/lib/pathnames";

const dictionaries = {
  cs: () => Promise.resolve(cs),
  en: () => Promise.resolve(en),
};

export type Dictionary = typeof cs;

export async function getDictionary(locale: Locale) {
  return dictionaries[locale]();
}

export function assertLocale(value: string): Locale {
  if (!hasLocale(value)) {
    throw new Error(`Unsupported locale: ${value}`);
  }

  return value;
}
