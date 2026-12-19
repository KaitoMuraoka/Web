/**
 * Apple 公式のダウンロードバッジ（日本語版・黒）。
 * 画像は Apple が配布している SVG を改変せずに置いている（public/badges/）。
 * https://developer.apple.com/jp/app-store/marketing/guidelines/
 * width / height は各 SVG の viewBox の縦横比に合わせている。表示する高さは CSS の .app-store-badge img で決める。
 */
const badges = {
  "app-store": { src: "/badges/app-store-ja.svg", storeName: "App Store", width: 109, height: 40 },
  "mac-app-store": { src: "/badges/mac-app-store-ja.svg", storeName: "Mac App Store", width: 140, height: 40 },
} as const;

export type AppStoreKind = keyof typeof badges;

export function AppStoreBadge({ href, appName, store = "app-store" }: { href: string; appName: string; store?: AppStoreKind }) {
  const badge = badges[store];
  return (
    <a className="app-store-badge" href={href} rel="noopener">
      <img src={badge.src} alt={`${badge.storeName} で ${appName} をダウンロード`} width={badge.width} height={badge.height} />
    </a>
  );
}
