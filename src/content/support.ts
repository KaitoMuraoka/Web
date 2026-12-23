import type { Localized } from "../i18n/locale";

/**
 * サポートフォーム（/apps/:slug/support/）の項目。共通のプライバシーポリシーと検証（scripts/verify.ts）からも参照する。
 */

/**
 * お問い合わせの種類。送信される値（value）は、届いた内容を同じ分類で見られるよう、どの言語のフォームでも日本語にする。
 */
export const SUPPORT_TYPES: { value: string; label: Localized<string> }[] = [
  { value: "不具合", label: { ja: "不具合", en: "Bug report" } },
  { value: "機能改善", label: { ja: "機能改善", en: "Improvement" } },
  { value: "新機能の要望", label: { ja: "新機能の要望", en: "Feature request" } },
  { value: "その他", label: { ja: "その他", en: "Other" } },
];

/** URL クエリから引き継ぐ hidden 項目（アプリの設定画面などから ?app_version=...&os_version=...&device=... で開く） */
export const PREFILL_FIELDS = ["app_version", "os_version", "device"] as const;

/** Netlify Forms のフォーム名。アプリごとに一意にする（同じ名前だと Netlify 上で送信内容が混ざる）。日本語版と英語版は同じフォームにまとめる */
export function supportFormName(slug: string): string {
  return `support-${slug}`;
}
