/**
 * 対応言語と URL の対応。React に依存しないので、設定・スクリプトからも使う。
 *
 * 日本語が既定で、URL に接頭辞を付けない（App Store Connect に登録した URL を変えないため）。
 * 英語は同じパスの前に /en を付ける（/apps/tekuru/ → /en/apps/tekuru/）。
 */
export const LOCALES = ["ja", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ja";

/** 言語ごとに値を持つもの */
export type Localized<T> = Record<Locale, T>;

/** 言語切り替えに出す名前（その言語自身での表記）と、狭い画面用の短い表記、OGP の og:locale */
export const localeInfo: Localized<{ name: string; shortName: string; ogLocale: string }> = {
  ja: { name: "日本語", shortName: "JA", ogLocale: "ja_JP" },
  en: { name: "English", shortName: "EN", ogLocale: "en_US" },
};

function prefixOf(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? "" : `/${locale}`;
}

/** URL のパスから言語を決める */
export function localeFromPath(pathname: string): Locale {
  const first = pathname.split("/")[1];
  return LOCALES.find((l) => l !== DEFAULT_LOCALE && l === first) ?? DEFAULT_LOCALE;
}

/** 言語の接頭辞を外したパス。/en/apps/ → /apps/ */
export function stripLocale(pathname: string): string {
  const prefix = prefixOf(localeFromPath(pathname));
  return pathname.slice(prefix.length) || "/";
}

/** 言語の接頭辞が無いパス（src/site/paths.ts が返すもの）を、その言語の URL にする */
export function localizePath(locale: Locale, path: string): string {
  return `${prefixOf(locale)}${path}`;
}
