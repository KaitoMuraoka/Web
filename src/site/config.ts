import type { Localized } from "../i18n/locale";

/**
 * サイト全体の設定。サイト名やキャッチコピーなど、言語で変わる文言は src/i18n/ にある。
 * 独自ドメインへ移るときは SITE_URL だけを書き換える。canonical、OGP、sitemap、robots.txt、
 * 構造化データの URL はすべてここから作られる。末尾にスラッシュは付けない。
 */
export const SITE_URL = "https://tontonbo.netlify.app";

/** OGP の既定画像（public/ 以下のパス） */
export const DEFAULT_OG_IMAGE: Localized<string> = { ja: "/images/og-default.png", en: "/images/og-default-en.png" };

export const COPYRIGHT_HOLDER = "Kaito Muraoka";

/** パス（/apps/ など）を絶対 URL にする */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

/** Apple の標準使用許諾契約（EULA）。独自の利用規約が無いアプリの /apps/:slug/terms/ からリンクする */
export const APPLE_STANDARD_EULA_URL = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";
