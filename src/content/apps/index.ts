import type { App } from "../types";
import { iosApps } from "./ios";
import { macApps } from "./macos";
import { webApps } from "./web";

/**
 * 全アプリ。プラットフォームを追加したら、そのデータファイルをここに足す。
 * 並び順は src/content/catalog.ts の sortEntries で決まるので、ここでの順番は関係ない。
 */
export const allApps: App[] = [...iosApps, ...macApps, ...webApps];
