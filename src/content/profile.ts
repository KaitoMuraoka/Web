import type { Localized } from "../i18n/locale";

/**
 * 自己紹介（About）のデータ。旧サイト（index.html）の内容をそのまま移したもの。
 * X の URL はサイト内の連絡先として各所から参照するので、ここ 1 か所で管理する。
 */

export type SocialKey = "x" | "github" | "linkedin" | "appStore" | "qiita";

export type SocialLink = {
  key: SocialKey;
  label: string;
  url: string;
  /** 旧サイトでツールチップに出していた一言 */
  note: string;
};

/** 職歴の中のプロジェクト（1 つの会社で複数のプロジェクトに関わった場合に使う） */
export type Project = {
  name: string;
  role: string;
  team: string;
  summary: string;
  highlights: string[];
  tags: string[];
};

/**
 * 職歴の 1 項目。period は "YYYY-MM" の形で書く（現職は end を "Present" にする）。
 * summary・highlights・tags・projects の無い項目（大学卒業など）は、期間とタイトルだけの小さな表示になる。
 */
export type WorkHistoryItem = {
  period: { start: string; end: string | "Present" }; // "YYYY-MM"
  title: string;
  summary?: string;
  highlights?: string[];
  tags?: string[];
  projects?: Project[];
};

export type Profile = {
  name: string;
  fullName: string;
  profession: string;
  avatar: string;
  bio: string[];
};

const profileBase = { fullName: "Kaito Muraoka", profession: "Mobile Developer", avatar: "/images/tonfly.png" };

export const profile: Localized<Profile> = {
  ja: {
    ...profileBase,
    name: "とんとんぼ",
    bio: [
      "2023年4月からモバイルアプリエンジニアとして、iOS と Android のアプリを開発しています。得意なのは iOS アプリの開発です。",
      "モバイルアプリの力で社会課題を解決し、より楽しくより便利になるような世の中を作りたいと思い、日々活動しています。",
    ],
  },
  en: {
    ...profileBase,
    name: "Tontonbo",
    bio: [
      "I've been a mobile app engineer since April 2023, developing apps for iOS and Android. iOS app development is my specialty.",
      "I want to use mobile apps to solve social issues and help make the world more fun and more convenient. That's what I work toward every day.",
    ],
  },
};

/** 連絡先の X。サイト内の「ご連絡は X からどうぞ」はすべてここを参照する */
const CONTACT_X_URL = "https://x.com/Ktombow1110";

export const contactX: Localized<{ label: string; url: string }> = {
  ja: { label: "X（@Ktombow1110）", url: CONTACT_X_URL },
  en: { label: "X (@Ktombow1110)", url: CONTACT_X_URL },
};

const socialLinksJa: SocialLink[] = [
  { key: "x", label: "X", url: CONTACT_X_URL, note: "主にここに生息しています" },
  { key: "github", label: "GitHub", url: "https://github.com/KaitoMuraoka", note: "第2の住処" },
  { key: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/ktombow1110/", note: "LinkedIn のプロフィール" },
  {
    key: "appStore",
    label: "App Store",
    url: "https://apps.apple.com/jp/developer/kaito-muraoka/id1596462135",
    note: "App Store へのリンク",
  },
  { key: "qiita", label: "Qiita", url: "https://qiita.com/KaitoMuraoka", note: "Tech ブログ「Qiita」へのリンク" },
];

/** 英語版で変える項目（url を省略すると日本語版と同じ） */
const socialLinksEn: Record<SocialKey, { note: string; url?: string }> = {
  x: { note: "You'll mostly find me here" },
  github: { note: "My second home" },
  linkedin: { note: "My LinkedIn profile" },
  appStore: { note: "My apps on the App Store", url: "https://apps.apple.com/developer/kaito-muraoka/id1596462135" },
  qiita: { note: "My tech blog on Qiita (in Japanese)" },
};

export const socialLinks: Localized<SocialLink[]> = {
  ja: socialLinksJa,
  en: socialLinksJa.map((link) => ({ ...link, ...socialLinksEn[link.key] })),
};

/** About の Development に並べる、普段使っている・好きな技術や道具 */
const techStackCommon = ["iOS", "Android", "Ruby", "Rails", "GitHub", "Claude Code", "Vim", "Emacs"];

export const techStack: Localized<string[]> = {
  ja: [...techStackCommon, "ターミナル"],
  en: [...techStackCommon, "Terminal"],
};

/**
 * 職歴。About ページの Work History に、開始月の新しい順に並べて表示する（配列の順番は問わない）。
 * 追加・編集するときは、日本語（workHistoryJa）と英語（workHistoryEn）の両方を変更する。
 */
const workHistoryJa: WorkHistoryItem[] = [
  {
    period: { start: "2025-04", end: "Present" },
    title: "株式会社スタメン（BtoB SaaS）/ プロダクトエンジニア",
    summary: "iOSを中心に、AndroidやRuby on Railsまで領域を広げてプロダクト開発を担当。",
    highlights: [
      "社内教育やスキル測定のためのテスト機能で、新機能の追加と既存機能の拡張を担当",
      "Claude Codeを活用し、仕様からバックエンド（Ruby on Rails）・フロントエンド（Next.js）の実装まで一貫して対応",
      "iOSのLiquid Glassと、折りたたみ型のiPhone Duoに対応",
      "新機能のiOS開発からリリースまでを担当",
    ],
    tags: ["Swift", "Kotlin", "Ruby on Rails", "Next.js", "Claude Code"],
  },
  {
    period: { start: "2024-04", end: "2025-03" },
    title: "Web系受託開発企業（BtoC）/ iOS・Androidアプリエンジニア",
    summary: "BtoC向けアプリの受託開発で、新規アプリの開発と既存アプリの保守を並行して担当。",
    projects: [
      {
        name: "お部屋のコーディネート・家具検索アプリ（新規開発）",
        role: "iOSエンジニア",
        team: "チーム5名",
        summary: "他のプロジェクトと並行しながら、限られた開発期間の中で、新規iOSアプリの実装からリリースまでを担当。",
        highlights: [
          "担当機能の実装に加え、改善点やバグを自分でIssueにし、Pull Requestで修正",
          "並行していたプロジェクトに影響を出さずにリリースを完了",
        ],
        tags: ["SwiftUI", "Swift", "SPM"],
      },
      {
        name: "スポーツニュースアプリ（保守開発）",
        role: "iOS・Androidエンジニア",
        team: "エンジニア1名体制",
        summary: "設計からリリースまでの開発全般と、クライアントとのやり取りを一人で担当。",
        highlights: [
          "AndroidアプリをJavaからKotlinにリプレイスし、ユニットテストとドキュメントを整備",
          "CocoaPodsからSPMへ、R.swiftからString Catalogへ移行",
          "GitHub Actionsで自動化を導入し、社内の他プロジェクトと同じ水準の開発体制に引き上げ",
          "新卒エンジニアでも問題なく開発できる環境を構築",
        ],
        tags: ["Swift", "UIKit", "Kotlin", "Android View", "SPM", "Swift Testing", "CircleCI", "GitHub Actions"],
      },
    ],
  },
  {
    period: { start: "2023-03", end: "2023-03" },
    title: "大学卒業",
  },
];

const workHistoryEn: WorkHistoryItem[] = [
  {
    period: { start: "2025-04", end: "Present" },
    title: "Stmn, Inc. (B2B SaaS) / Product Engineer",
    summary: "Working on product development centered on iOS, and expanding into Android and Ruby on Rails.",
    highlights: [
      "Added new features to, and extended, a testing feature used for in-house training and skill assessment",
      "Used Claude Code to work end to end, from specifications to backend (Ruby on Rails) and frontend (Next.js) implementation",
      "Added support for Liquid Glass on iOS and for the foldable iPhone Duo",
      "Handled new iOS features from development through release",
    ],
    tags: ["Swift", "Kotlin", "Ruby on Rails", "Next.js", "Claude Code"],
  },
  {
    period: { start: "2024-04", end: "2025-03" },
    title: "Contract web development company (B2C) / iOS and Android App Engineer",
    summary: "Developed a new app while maintaining an existing one, in contract development of consumer apps.",
    projects: [
      {
        name: "Room styling and furniture search app (new development)",
        role: "iOS Engineer",
        team: "Team of 5",
        summary: "Took a new iOS app from implementation to release within a limited schedule, alongside other projects.",
        highlights: [
          "Beyond my assigned features, filed Issues for improvements and bugs myself and fixed them through Pull Requests",
          "Completed the release without affecting the projects running in parallel",
        ],
        tags: ["SwiftUI", "Swift", "SPM"],
      },
      {
        name: "Sports news app (maintenance)",
        role: "iOS and Android Engineer",
        team: "Sole engineer",
        summary: "Handled all development from design to release, as well as communication with the client, on my own.",
        highlights: [
          "Rewrote the Android app from Java to Kotlin, and put unit tests and documentation in place",
          "Migrated from CocoaPods to SPM, and from R.swift to String Catalog",
          "Introduced automation with GitHub Actions, bringing the development setup up to the level of the company's other projects",
          "Built an environment where even new graduate engineers can develop without trouble",
        ],
        tags: ["Swift", "UIKit", "Kotlin", "Android View", "SPM", "Swift Testing", "CircleCI", "GitHub Actions"],
      },
    ],
  },
  {
    period: { start: "2023-03", end: "2023-03" },
    title: "Graduated from university",
  },
];

export const workHistory: Localized<WorkHistoryItem[]> = { ja: workHistoryJa, en: workHistoryEn };
