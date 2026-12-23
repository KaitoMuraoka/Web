import type { App, AppPlatform } from "../content/types";
import { profile } from "../content/profile";
import { messages } from "../i18n";
import type { Locale } from "../i18n/locale";
import { absoluteUrl } from "../site/config";
import { IosAppCard } from "./ios/IosAppCard";
import { IosAppDetail } from "./ios/IosAppDetail";
import { MacAppCard } from "./macos/MacAppCard";
import { MacAppDetail } from "./macos/MacAppDetail";
import type { PlatformDefinition } from "./types";
import { WebAppCard } from "./web/WebAppCard";
import { WebAppDetail } from "./web/WebAppDetail";

/**
 * アプリのプラットフォームのレジストリ。
 *
 * プラットフォームを追加する手順（詳しくは README）:
 *   1. src/content/types.ts のユニオン型 `App` に型を 1 つ追加する
 *   2. ここに 1 件登録する（表示名・一覧のパス・カード・詳細・構造化データ）
 *   3. src/platforms/<platform>/ にカードと詳細のコンポーネントを作る
 * 登録を忘れると、下の `satisfies` と `_exhaustiveCheck` がコンパイルエラーになる。
 * オブジェクトの登録順が、一覧の絞り込みやトップでの並び順になる。
 */
export const appPlatforms = {
  ios: {
    label: "iOS",
    listPath: "ios",
    listTitle: { ja: "iOS アプリ", en: "iOS Apps" },
    Card: IosAppCard,
    Detail: IosAppDetail,
    extraMeta: (app) => (app.appStoreId ? [{ name: "apple-itunes-app", content: `app-id=${app.appStoreId}` }] : []),
    structuredData: (app, pageUrl, locale) => ({
      ...baseStructuredData(app, pageUrl),
      "@type": "MobileApplication",
      operatingSystem: "iOS",
      ...(app.appStoreUrl ? { installUrl: app.appStoreUrl, downloadUrl: app.appStoreUrl } : {}),
      // コミュニティのアプリ（external）は作者を名乗らない
      ...(app.distribution === "own" ? { author: author(locale) } : {}),
    }),
  },
  macos: {
    label: "macOS",
    listPath: "macos",
    listTitle: { ja: "macOS アプリ", en: "macOS Apps" },
    Card: MacAppCard,
    Detail: MacAppDetail,
    structuredData: (app, pageUrl, locale) => ({
      ...baseStructuredData(app, pageUrl),
      "@type": "SoftwareApplication",
      applicationCategory: "DesktopApplication",
      operatingSystem: "macOS",
      ...(app.appStoreUrl ? { installUrl: app.appStoreUrl, downloadUrl: app.appStoreUrl } : {}),
      author: author(locale),
    }),
  },
  web: {
    label: "Web",
    listPath: "web",
    listTitle: { ja: "Web アプリ", en: "Web Apps" },
    Card: WebAppCard,
    Detail: WebAppDetail,
    structuredData: (app, pageUrl, locale) => ({
      ...baseStructuredData(app, pageUrl),
      "@type": "WebApplication",
      operatingSystem: "Web",
      browserRequirements: "Requires JavaScript",
      ...(app.url ? { url: app.url } : {}),
      author: author(locale),
    }),
  },
} satisfies { [P in AppPlatform]: PlatformDefinition<P> };

// 網羅性チェック: App に追加したプラットフォームがレジストリに無いと、ここが never にならずコンパイルエラーになる
type UnregisteredPlatform = Exclude<AppPlatform, keyof typeof appPlatforms>;
const _exhaustiveCheck: [UnregisteredPlatform] extends [never] ? true : UnregisteredPlatform = true;
void _exhaustiveCheck;

/** レジストリの登録順に並んだプラットフォーム */
export const platformKeys = Object.keys(appPlatforms) as AppPlatform[];

/** アプリのプラットフォームの定義を、そのアプリの型に合わせて取り出す */
export function platformOf<A extends App>(app: A): PlatformDefinition<A["platform"]> {
  return appPlatforms[app.platform] as unknown as PlatformDefinition<A["platform"]>;
}

export function platformByListPath(listPath: string | undefined): AppPlatform | undefined {
  return platformKeys.find((p) => appPlatforms[p].listPath === listPath);
}

function baseStructuredData(app: App, pageUrl: string) {
  return {
    "@context": "https://schema.org",
    name: app.name,
    description: app.tagline,
    url: pageUrl,
    image: absoluteUrl(app.thumbnail),
    ...(app.publishedAt ? { datePublished: app.publishedAt } : {}),
  };
}

function author(locale: Locale) {
  const { name, fullName } = profile[locale];
  return { "@type": "Person", name: messages[locale].withNote(name, fullName) };
}
