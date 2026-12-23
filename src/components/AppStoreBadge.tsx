import { useLocale, useMessages } from "../i18n";

/**
 * Apple 公式のダウンロードバッジ（黒。日本語版と英語版）。
 * 画像は Apple が配布している SVG を改変せずに置いている（public/badges/）。
 * https://developer.apple.com/jp/app-store/marketing/guidelines/
 * width / height は各 SVG の viewBox の縦横比に合わせている。表示する高さは CSS の .app-store-badge img で決める。
 */
const badges = {
  "app-store": {
    storeName: "App Store",
    image: {
      ja: { src: "/badges/app-store-ja.svg", width: 109, height: 40 },
      en: { src: "/badges/app-store-en.svg", width: 120, height: 40 },
    },
  },
  "mac-app-store": {
    storeName: "Mac App Store",
    image: {
      ja: { src: "/badges/mac-app-store-ja.svg", width: 140, height: 40 },
      en: { src: "/badges/mac-app-store-en.svg", width: 156, height: 40 },
    },
  },
} as const;

export type AppStoreKind = keyof typeof badges;

export function AppStoreBadge({ href, appName, store = "app-store" }: { href: string; appName: string; store?: AppStoreKind }) {
  const t = useMessages();
  const { storeName, image } = badges[store];
  return (
    <a className="app-store-badge" href={href} rel="noopener">
      <img {...image[useLocale()]} alt={t.app.downloadAlt(storeName, appName)} />
    </a>
  );
}
