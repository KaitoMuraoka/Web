import type { ComponentType } from "react";
import type { MetaDescriptor } from "react-router";
import type { Locale, Localized } from "../i18n/locale";
import type { AppOf, AppPlatform } from "../content/types";
import type { HeadingLevel } from "../components/Heading";

/** プラットフォームの表示用の情報（コンポーネントに渡す） */
export type PlatformInfo = {
  /** 表示名。例: "iOS" */
  label: string;
  /** /apps/ 直下の一覧のパス。例: "ios" → /apps/ios/。アプリの slug には使えない（予約語） */
  listPath: string;
  /** 一覧ページの見出しなど。例: "iOS アプリ" / "iOS Apps" */
  listTitle: Localized<string>;
};

export type PlatformDefinition<P extends AppPlatform> = PlatformInfo & {
  /** 一覧に並べるカード */
  Card: ComponentType<{ app: AppOf<P>; headingLevel: HeadingLevel }>;
  /** 詳細ページ（/apps/:slug/）の本体 */
  Detail: ComponentType<{ app: AppOf<P>; platform: PlatformInfo }>;
  /** 詳細ページに追加する <meta>（例: iOS の Smart App Banner） */
  extraMeta?: (app: AppOf<P>) => MetaDescriptor[];
  /** 詳細ページの構造化データ（JSON-LD） */
  structuredData: (app: AppOf<P>, pageUrl: string, locale: Locale) => Record<string, unknown>;
};
