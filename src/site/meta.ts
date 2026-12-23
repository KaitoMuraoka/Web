import type { MetaDescriptor } from "react-router";
import { messages } from "../i18n";
import { localeInfo, LOCALES, localizePath, type Locale } from "../i18n/locale";
import { absoluteUrl, DEFAULT_OG_IMAGE } from "./config";

/**
 * ページごとの <title>、meta description、canonical、hreflang、OGP を作る。
 * URL はすべて SITE_URL（src/site/config.ts）から作られる。
 */
export function pageMeta({
  locale,
  title,
  description = messages[locale].siteDescription,
  path,
  image = DEFAULT_OG_IMAGE[locale],
  type = "website",
  noindex = false,
  jsonLd,
  extra = [],
}: {
  locale: Locale;
  /** ページ名。undefined ならトップページ用のタイトルにする */
  title?: string;
  description?: string;
  /** canonical にするパス（src/site/paths.ts のもの。言語の接頭辞なし・末尾スラッシュあり）。省略すると canonical と og:url を出さない（404 ページ用） */
  path?: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
  jsonLd?: Record<string, unknown>;
  extra?: MetaDescriptor[];
}): MetaDescriptor[] {
  const { siteName, siteTaglinePhrases } = messages[locale];
  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} — ${siteTaglinePhrases.join("")}`;
  const urlOf = (l: Locale) => absoluteUrl(localizePath(l, path ?? "/"));
  const url = path === undefined ? undefined : urlOf(locale);
  // 検索結果に載せるページだけ、ほかの言語版があることを伝える。日本語以外の人には英語版を出すので、x-default は英語にする
  const alternates =
    path === undefined || noindex
      ? []
      : [...LOCALES.map((l) => ({ hrefLang: l as string, href: urlOf(l) })), { hrefLang: "x-default", href: urlOf("en") }];
  return [
    { title: fullTitle },
    { name: "description", content: description },
    ...(url ? [{ tagName: "link", rel: "canonical", href: url }] : []),
    ...alternates.map((alt) => ({ tagName: "link" as const, rel: "alternate", ...alt })),
    { property: "og:site_name", content: siteName },
    { property: "og:type", content: type },
    { property: "og:locale", content: localeInfo[locale].ogLocale },
    ...LOCALES.filter((l) => l !== locale).map((l) => ({ property: "og:locale:alternate", content: localeInfo[l].ogLocale })),
    { property: "og:title", content: title ?? fullTitle },
    { property: "og:description", content: description },
    { property: "og:image", content: absoluteUrl(image) },
    ...(url ? [{ property: "og:url", content: url }] : []),
    { name: "twitter:card", content: "summary_large_image" },
    ...(noindex ? [{ name: "robots", content: "noindex" }] : []),
    ...(jsonLd ? [{ "script:ld+json": jsonLd }] : []),
    ...extra,
  ];
}

export function notFoundMeta(locale: Locale): MetaDescriptor[] {
  const { title, description } = messages[locale].notFound;
  return pageMeta({
    locale,
    title,
    description,
    noindex: true,
  });
}
