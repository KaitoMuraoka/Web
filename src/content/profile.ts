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

export type WorkHistoryItem = {
  period: string;
  title: string;
  description: string;
  highlights?: string[];
};

export const profile = {
  name: "とんとんぼ",
  fullName: "Kaito Muraoka",
  profession: "Mobile Developer",
  avatar: "/images/tonfly.png",
  bio: [
    "23年4月からモバイルアプリエンジニアとして iOSとAndroidのアプリケーションの開発をさせていただいています。主に iOS アプリケーションの開発に強みを持って開発しています。",
    "モバイルアプリの力で社会課題を解決し、より楽しくより便利になるような世の中を作りたいと思い、日々活動しています。",
  ],
} as const;

/** 連絡先の X。サイト内の「ご連絡は X からどうぞ」はすべてここを参照する */
export const contactX = {
  label: "X（@Ktombow1110）",
  url: "https://twitter.com/Ktombow1110",
} as const;

export const socialLinks: SocialLink[] = [
  { key: "x", label: "X", url: contactX.url, note: "主にここに生息しています" },
  { key: "github", label: "GitHub", url: "https://github.com/KaitoMuraoka", note: "第2の住処" },
  { key: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/ktombow1110/", note: "お仕事の連絡はこちらから" },
  {
    key: "appStore",
    label: "App Store",
    url: "https://apps.apple.com/jp/developer/kaito-muraoka/id1596462135",
    note: "AppStore へのリンク",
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

export const workHistory: WorkHistoryItem[] = [
  {
    period: "2023年3月",
    title: "大学卒業",
    description:
      "東海大学理学部物理学科を卒業。専門は物性物理学で、量子コンピュータアルゴリズムを卒業研究で修めました。物理学以外にも、数学、情報数理学、憲法学を修めました。また、趣味でプログラミングに興味を持ち、Web、機械学習、モバイルアプリ(iOS) などさまざまな分野を経験しました。",
  },
  {
    period: "2023年4月~現在",
    title: "受託系Web企業",
    description: "新卒で現在の企業に就職。iOS(Swift, UIKit, SwiftUI)、Android(Java, Kotlin, AndroidView) を経験。",
    highlights: [
      "スポーツニュースアプリの保守",
      "OMO の iOS アプリの保守",
      "AIを用いたリフォームアプリの新規開発",
      "新卒教育(iOSを担当)",
    ],
  },
];
