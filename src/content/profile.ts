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

/** 技術スタック。items はその技術の内訳（例: iOS → Swift, UIKit, SwiftUI） */
export type TechStackGroup = {
  name: string;
  items?: string[];
};

export type Talk = {
  title: string;
  description: string;
  links: { label: string; url: string }[];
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

export const profile = {
  name: "とんとんぼ",
  fullName: "Kaito Muraoka",
  profession: "Mobile Developer",
  avatar: "/images/tonfly.png",
  bio: [
    "2023年4月からモバイルアプリエンジニアとして、iOS と Android のアプリを開発しています。得意なのは iOS アプリの開発です。",
    "モバイルアプリの力で社会課題を解決し、より楽しくより便利になるような世の中を作りたいと思い、日々活動しています。",
  ],
} as const;

/** 連絡先の X。サイト内の「ご連絡は X からどうぞ」はすべてここを参照する */
export const contactX = {
  label: "X（@Ktombow1110）",
  url: "https://x.com/Ktombow1110",
} as const;

export const socialLinks: SocialLink[] = [
  { key: "x", label: "X", url: contactX.url, note: "主にここに生息しています" },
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

export const techStack: TechStackGroup[] = [
  { name: "iOS", items: ["Swift", "UIKit", "SwiftUI"] },
  { name: "Android", items: ["Java", "Kotlin"] },
  { name: "Flutter" },
  { name: "GitHub Actions" },
  { name: "Firebase" },
];

export const talks: Talk[] = [
  {
    title: "Swift 愛好会 vol.74@オンライン",
    description: "社会人になって初めての登壇でした。「JSONEncoderで詰まった話」についてお話ししました。",
    links: [
      { label: "イベントページ（connpass）", url: "https://love-swift.connpass.com/event/283601/" },
      { label: "登壇レポート（note）", url: "https://note.com/ktombow1110/n/n5bc336fd1287" },
    ],
  },
  {
    title: "集まれSwift好き！Swift愛好会スピンオフ WWDC24セッション要約会 @ DeNA",
    description: "Swift愛好会スピンオフの WWDC24 の要約会に Xcode16 について登壇しました。",
    links: [
      { label: "イベントページ（connpass）", url: "https://love-swift.connpass.com/event/319801/" },
      { label: "登壇レポート（note）", url: "https://note.com/ktombow1110/n/n09c900e6e125" },
    ],
  },
];

/**
 * 職歴。About ページの Work History に、開始月の新しい順に並べて表示する（配列の順番は問わない）。
 * 追加・編集はこの配列だけを変更すればよい。
 */
export const workHistory: WorkHistoryItem[] = [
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
