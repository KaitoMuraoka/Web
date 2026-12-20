/**
 * サポートフォーム（/apps/:slug/support/）の項目。共通のプライバシーポリシーと検証（scripts/verify.ts）からも参照する。
 */

/** お問い合わせの種類（送信される値と表示が同じ） */
export const SUPPORT_TYPES = ["不具合", "機能改善", "新機能の要望", "その他"] as const;

/** URL クエリから引き継ぐ hidden 項目（アプリの設定画面などから ?app_version=...&os_version=...&device=... で開く） */
export const PREFILL_FIELDS = ["app_version", "os_version", "device"] as const;

/** Netlify Forms のフォーム名。アプリごとに一意にする（同じ名前だと Netlify 上で送信内容が混ざる） */
export function supportFormName(slug: string): string {
  return `support-${slug}`;
}
