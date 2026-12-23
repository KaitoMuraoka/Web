import type { Locale } from "./locale";

/** 表示する言語を覚えておく localStorage のキー（自動判定の結果か、切り替えリンクで選んだ言語） */
const STORAGE_KEY = "locale";

/** 切り替えリンクで選んだ言語を覚える。次に訪れたときは、自動判定よりこちらを優先する */
export function rememberLocale(locale: Locale): void {
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // 保存できない環境では振り分けもしない（下のスクリプトを参照）ので、何もしなくてよい
  }
}

/**
 * 訪れた人の言語に合わせて、日本語版（接頭辞なし）と英語版（/en/）を振り分けるスクリプト。
 * 本文が表示される前に動くよう、全ページの <head> にそのまま埋め込む（src/root.tsx）。
 *
 * - 初回はブラウザの言語設定（navigator.languages）に ja があれば日本語、なければ英語にして、結果を覚える
 * - 2 回目からは、覚えている言語にする
 * - 振り分けるのは外から入ってきたときだけ。サイト内の移動や再読み込みでは、開いているページの言語のままにする
 * - 検索エンジンなどのクローラーは振り分けない。Googlebot は英語環境で JavaScript を実行するので、
 *   振り分けると日本語ページが英語へのリダイレクトとして扱われ、検索結果に載らなくなるおそれがある
 * - localStorage が使えないときは、手動で切り替えても戻されてしまうので、振り分けない
 */
export const localeRedirectScript = `(function () {
  try {
    if (/bot|crawl|spider|slurp|google-inspectiontool|googleother|lighthouse/i.test(navigator.userAgent)) return;
    var entered = sessionStorage.getItem("${STORAGE_KEY}-checked");
    sessionStorage.setItem("${STORAGE_KEY}-checked", "1");
    if (entered || document.referrer.indexOf(location.origin + "/") === 0) return;
    var saved = localStorage.getItem("${STORAGE_KEY}");
    var languages = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    var locale = saved === "ja" || saved === "en" ? saved : languages.some(function (l) { return /^ja(-|$)/i.test(l); }) ? "ja" : "en";
    localStorage.setItem("${STORAGE_KEY}", locale);
    var path = location.pathname;
    var isEnglish = /^\\/en(\\/|$)/.test(path);
    if (isEnglish === (locale === "en")) return;
    location.replace((isEnglish ? path.slice(3) || "/" : "/en" + path) + location.search + location.hash);
  } catch (e) {}
})();`;
