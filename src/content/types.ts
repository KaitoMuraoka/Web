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
  /** このサイトに追加した日（YYYY-MM-DD）。この日から 3 か月間、カードに「NEW」を自動で表示する */
  addedAt: string;
  tags: string[];
  /** public/ 以下のパス（/images/... の形）。アプリの詳細ページと OGP 画像に使う。16:9 推奨 */
  thumbnail: string;
  /** 詳細ページのアクセント色（#rrggbb） */
  themeColor: string;
  links: Link[];
};

// ---------- Apps ----------

export type FaqItem = { q: string; a: string };

/** 文書の 1 節。body は Markdown（段落・箇条書き・番号付きリスト・太字・リンク・### 小見出しに対応。src/components/Markdown.tsx） */
export type DocSection = { heading: string; body: string };

export type AppSupport = {
  faq: FaqItem[];
};

/**
 * アプリ別のプライバシーポリシー。設定すると /apps/:slug/privacy/ を生成する。
 * 移行元がある場合は、文面を要約・言い換えせずにそのまま移す。
 */
export type AppPrivacy = {
  /** 最初の見出しの前に置く前文（Markdown） */
  intro?: string;
  sections: DocSection[];
  /** 最後の節の後に小さく出す注記（Markdown） */
  footnote?: string;
  /** 制定日（YYYY-MM-DD）。分からなければ省略する */
  establishedAt?: string;
  /** 最終更新日（YYYY-MM-DD） */
  lastUpdated: string;
  /** 移行元の URL（PR とコメントでの確認用。画面には出さない） */
  source?: string;
  /** 日本語の原文を翻訳したもの。冒頭に、翻訳であることと原文へのリンクを出す */
  isTranslation?: boolean;
};

/**
 * アプリ別の利用規約。設定すると /apps/:slug/terms/ を生成する。
 * - apple-standard: Apple の標準使用許諾契約（EULA）が適用される旨と、Apple の EULA へのリンクだけを載せる（Apple の文面は転載しない）
 * - custom: アプリ独自の利用規約
 */
export type AppTerms =
  | { kind: "apple-standard" }
  | {
      kind: "custom";
      /** 最初の見出しの前に置く前文（Markdown） */
      intro?: string;
      sections: DocSection[];
      /** 最後の節の後に小さく出す注記（Markdown） */
      footnote?: string;
      /** 制定日（YYYY-MM-DD）。分からなければ省略する */
      establishedAt?: string;
      /** 最終更新日（YYYY-MM-DD） */
      lastUpdated: string;
      /** 移行元の URL（画面には出さない） */
      source?: string;
    };

/** 使い方。設定すると /apps/:slug/guide/ を生成する */
export type AppGuide = {
  sections: DocSection[];
  /** 移行元の URL（画面には出さない） */
  source?: string;
};

export type AppBase = EntryBase & {
  /** 例: ["Swift", "SwiftUI"] */
  techStack: string[];
  /** public/ 以下のパス */
  screenshots: string[];
  /** 設定すると /apps/:slug/support/ とお問い合わせフォーム（Netlify Forms、フォーム名 support-{slug}）を生成する */
  support?: AppSupport;
  /** 設定すると /apps/:slug/privacy/ を生成する */
  privacy?: AppPrivacy;
  /** 設定すると /apps/:slug/terms/ を生成する */
  terms?: AppTerms;
  /** 設定すると /apps/:slug/guide/ を生成する */
  guide?: AppGuide;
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

// ---------- 翻訳 ----------

/** 言語で変わる項目。ここに無い項目（日付・アイコン・色など）は全言語で共通 */
type TranslatedKeys =
  | "name"
  | "tagline"
  | "description"
  | "tags"
  | "links"
  | "techStack"
  | "screenshots"
  | "support"
  | "privacy"
  | "terms"
  | "guide"
  | "appStoreUrl"
  | "minimumOs";

type KeysOfUnion<T> = T extends unknown ? keyof T : never;
type PropOf<T, K extends PropertyKey> = T extends unknown ? (K extends keyof T ? T[K] : never) : never;

/**
 * 作品データ＋英語の翻訳。本体は日本語で書き、en に英語を書く。
 * tagline・description・tags は必ず翻訳する。それ以外は、省略すると本体の値をそのまま使う。
 * 翻訳漏れ（英語のデータに日本語が残っている）は src/site/validate.ts が検出してビルドを失敗させる。
 */
export type Translatable<T> = T & {
  en: Partial<{ [K in Extract<TranslatedKeys, KeysOfUnion<T>>]: PropOf<T, K> }> & {
    [K in Extract<"tagline" | "description" | "tags", KeysOfUnion<T>>]: PropOf<T, K>;
  };
};
