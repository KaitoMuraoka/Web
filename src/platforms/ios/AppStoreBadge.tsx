/**
 * App Store バッジ。
 * TODO(owner): Apple が配布している公式バッジ（日本語版・黒）を
 *   https://developer.apple.com/jp/app-store/marketing/guidelines/ から取得し、
 *   public/badges/app-store-ja.svg を改変せずに置き換える（現在はプレースホルダー）。
 *   置き換えたら width / height を公式バッジの縦横比に合わせる。
 */
export function AppStoreBadge({ href, appName }: { href: string; appName: string }) {
  return (
    <a className="app-store-badge" href={href} rel="noopener">
      <img src="/badges/app-store-ja.svg" alt={`App Store で ${appName} をダウンロード`} width={160} height={53} />
    </a>
  );
}
