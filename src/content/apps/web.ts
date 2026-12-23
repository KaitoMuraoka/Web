import type { WebApp, Translatable } from "../types";

/**
 * Web アプリのデータ。
 * まだ登録されていない。1 件追加すると /apps/web/ と詳細ページが生成される。
 */
export const webApps: Translatable<WebApp>[] = [];
