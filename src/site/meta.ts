import type { MetaDescriptor } from "react-router";
import { absoluteUrl, DEFAULT_OG_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "./config";

/**
 * ページごとの <title>、meta description、canonical、OGP を作る。
 * URL はすべて SITE_URL（src/site/config.ts）から作られる。
 */
export function pageMeta({
  title,
  description = SITE_DESCRIPTION,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noindex = false,
  jsonLd,
  extra = [],
}: {
  /** ページ名。undefined ならトップページ用のタイトルにする */
  title?: string;
  description?: string;
  /** canonical にするパス（末尾スラッシュあり）。省略すると canonical と og:url を出さない（404 ページ用） */
  path?: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
  jsonLd?: Record<string, unknown>;
  extra?: MetaDescriptor[];
}): MetaDescriptor[] {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — ${SITE_TAGLINE}`;
  const url = path === undefined ? undefined : absoluteUrl(path);
  return [
    { title: fullTitle },
    { name: "description", content: description },
    ...(url ? [{ tagName: "link", rel: "canonical", href: url }] : []),
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:type", content: type },
    { property: "og:locale", content: "ja_JP" },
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

export function notFoundMeta(): MetaDescriptor[] {
  return pageMeta({
    title: "ページが見つかりません",
    description: "お探しのページは見つかりませんでした。",
    noindex: true,
  });
}
