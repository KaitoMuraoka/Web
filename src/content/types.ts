/**
 * 作品データの型定義。
 * サイトのすべてのページ・ルート・プリレンダリング対象・フォーム・sitemap は、この型に従うデータから生成される。
 */

export type Status = "active" | "beta" | "in-development" | "archived";

export type LinkKind = "github" | "article" | "official" | "other";

export type Link = {
  label: string;
  url: string;
  kind: LinkKind;
};

/** Apps と Skills に共通する項目 */
export type EntryBase = {
  /** カテゴリ内で一意。URL に使う（小文字英数字とハイフンのみ） */
  slug: string;
  name: string;
  /** 一覧に出す一言説明 */
  tagline: string;
  /** 詳細ページの本文。空行で段落を区切る（Markdown は使わない） */
  description: string;
  status: Status;
  /** 並び順（小さいほど先） */
  order: number;
  /** 公開日（YYYY-MM-DD） */
  publishedAt?: string;
  tags: string[];
  /** public/ 以下のパス（/images/... の形）。アプリの詳細ページと OGP 画像に使う。16:9 推奨 */
  thumbnail: string;
  /** 詳細ページのアクセント色（#rrggbb） */
  themeColor: string;
  links: Link[];
};

// ---------- Apps ----------

export type FaqItem = { q: string; a: string };

export type ThirdPartyService = {
  name: string;
  purpose: string;
  policyUrl: string;
};

export type AppSupport = {
  faq: FaqItem[];
};

export type AppPrivacy = {
  dataCollected: string[];
  thirdPartyServices: ThirdPartyService[];
  notes?: string;
  /** YYYY-MM-DD */
  lastUpdated: string;
};

/** 詳細ページの「サポート」欄に出すリンク。url が / で始まればサイト内、それ以外は外部サイトへのリンクになる */
export type SupportLink = {
  label: string;
  url: string;
};

export type AppBase = EntryBase & {
  /** 例: ["Swift", "SwiftUI"] */
  techStack: string[];
  /** public/ 以下のパス */
  screenshots: string[];
  /** 設定すると /apps/:slug/support/ とお問い合わせフォームを生成する */
  support?: AppSupport;
  /** 設定すると /apps/:slug/privacy/ を生成する */
  privacy?: AppPrivacy;
  /** 公式サイトもサポートページも無いアプリの問い合わせ先など。詳細ページの「サポート」欄に並べる */
  supportLinks?: SupportLink[];
};

export type IosDevice = "iPhone" | "iPad" | "Mac" | "Apple Watch" | "Apple Vision Pro";

export type IosApp = AppBase & {
  platform: "ios";
  /** own = 自分で配布, external = コミュニティ等のアプリ。外部の公式サイトへ誘導する */
  distribution: "own" | "external";
  /** アプリアイコン（public/ 以下のパス。正方形） */
  icon: string;
  /** Smart App Banner に使う App Store の ID（数字のみ） */
  appStoreId?: string;
  appStoreUrl?: string;
  /** distribution: "external" のときの誘導先 */
  externalUrl?: string;
  devices: IosDevice[];
};

export type WebApp = AppBase & {
  platform: "web";
  /** 公開 URL（開発中なら無し） */
  url?: string;
};

export type MacApp = AppBase & {
  platform: "macos";
  /** アプリアイコン（public/ 以下のパス。macOS のアイコンは形と影を含むので、角丸を付けずにそのまま表示する） */
  icon: string;
  /** App Store の ID（数字のみ） */
  appStoreId?: string;
  appStoreUrl?: string;
  /** 動作環境。例: "macOS 15.0 以降" */
  minimumOs?: string;
};

/**
 * アプリのユニオン型。プラットフォームを追加するときは、ここに型を 1 つ追加し、
 * src/platforms/registry.tsx の appPlatforms に登録する（登録漏れはコンパイルエラーになる）。
 */
export type App = IosApp | MacApp | WebApp;

export type AppPlatform = App["platform"];

export type AppOf<P extends AppPlatform> = Extract<App, { platform: P }>;

// ---------- Skills ----------

/** スキルは詳細ページを作らないので、詳細ページ用の項目（description、themeColor、thumbnail）は持たない */
export type Skill = Omit<EntryBase, "description" | "themeColor" | "thumbnail"> & {
  /** カードのリンク先（GitHub リポジトリなどの公開先）。必須 */
  url: string;
  /** 対応するエージェントやツール。例: ["Claude", "Claude Code"] */
  targets: string[];
  license?: string;
  /** 任意のアイコン（public/ 以下のパス）。無ければ名前の頭文字のモノグラムを表示する */
  icon?: string;
};
