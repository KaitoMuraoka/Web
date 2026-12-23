/**
 * サイト内の URL はすべてここで組み立てる（このファイルは他のモジュールに依存しない）。末尾スラッシュありで統一する。
 * 言語の接頭辞（/en）は付かない。リンクには components/LocaleLink.tsx、それ以外には i18n/locale.ts の localizePath を使って付ける。
 * 一度公開した URL は変えないこと（App Store Connect に登録しているため）。
 */
export const paths = {
  home: () => "/",
  apps: () => "/apps/",
  /** プラットフォーム別の一覧。listPath は appPlatforms[platform].listPath */
  appsPlatform: (listPath: string) => `/apps/${listPath}/`,
  app: (slug: string) => `/apps/${slug}/`,
  appSupport: (slug: string) => `/apps/${slug}/support/`,
  appSupportThanks: (slug: string) => `/apps/${slug}/support/thanks/`,
  appPrivacy: (slug: string) => `/apps/${slug}/privacy/`,
  appTerms: (slug: string) => `/apps/${slug}/terms/`,
  appGuide: (slug: string) => `/apps/${slug}/guide/`,
  skills: () => "/skills/",
  skill: (slug: string) => `/skills/#${slug}`,
  privacy: () => "/privacy/",
  about: () => "/about/",
  notFound: () => "/404/",
};
