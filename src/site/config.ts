/**
 * サイト全体の設定。
 * 独自ドメインへ移るときは SITE_URL だけを書き換える。canonical、OGP、sitemap、robots.txt、
 * 構造化データの URL はすべてここから作られる。末尾にスラッシュは付けない。
 */
export const SITE_URL = "https://tontonbo.netlify.app";

export const SITE_NAME = "とんとんぼ";

/**
 * キャッチコピーの文節。トップでは文節の途中で改行しないよう、ここで区切った位置でだけ折り返す
 * （「す」の 1 文字だけが次の行に落ちるのを防ぐ）。つなげると SITE_TAGLINE になる。
 */
export const SITE_TAGLINE_PHRASES = ["アプリと ", "AI エージェントのスキルを", "作っています"] as const;

export const SITE_TAGLINE = SITE_TAGLINE_PHRASES.join("");

export const SITE_DESCRIPTION =
  "個人開発者「とんとんぼ（Kaito Muraoka）」のポートフォリオ。iOS アプリ・Web アプリと、AI エージェント用のスキルを紹介しています。";

/** OGP の既定画像（public/ 以下のパス） */
export const DEFAULT_OG_IMAGE = "/images/og-default.png";

export const COPYRIGHT_HOLDER = "Kaito Muraoka";

/** パス（/apps/ など）を絶対 URL にする */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

/** Apple の標準使用許諾契約（EULA）。独自の利用規約が無いアプリの /apps/:slug/terms/ からリンクする */
export const APPLE_STANDARD_EULA_URL = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";
