import type { ReactNode } from "react";
import { ExternalLink } from "../components/ExternalLink";
import { Link } from "../components/LocaleLink";
import type { Status } from "../content/types";
import { APPLE_STANDARD_EULA_URL } from "../site/config";
import { paths } from "../site/paths";

type AppRef = { slug: string; name: string };
type Contact = { label: string; url: string };

/** 画面の文言（日本語）。項目を増やすと en.tsx がコンパイルエラーになるので、翻訳漏れに気づける */
export const ja = {
  siteName: "とんとんぼ",
  /**
   * キャッチコピーの文節。トップでは文節の途中で改行しないよう、ここで区切った位置でだけ折り返す
   * （「す」の 1 文字だけが次の行に落ちるのを防ぐ）。つなげるとキャッチコピーになる。
   */
  siteTaglinePhrases: ["アプリと ", "AI エージェントのスキルを", "作っています"] as readonly string[],
  siteDescription:
    "個人開発者「とんとんぼ（Kaito Muraoka）」のポートフォリオ。iOS アプリ・Web アプリと、AI エージェント用のスキルを紹介しています。",
  /** 補足をかっこに入れる。例: とんとんぼ（Kaito Muraoka） */
  withNote: (text: string, note: string) => `${text}（${note}）`,
  note: (text: string) => `（${text}）`,
  withColon: (label: string) => `${label}：`,
  joinPair: (a: string, b: string) => `${a} ／ ${b}`,
  externalSite: "（外部サイト）",

  skipToContent: "本文へ移動",
  mainNav: "メイン",
  privacyPolicy: "プライバシーポリシー",
  terms: "利用規約",
  guide: "使い方",
  contact: "お問い合わせ",
  viewAll: "すべて見る",
  viewAllNote: (name: string) => `（${name} の一覧）`,
  backToHome: "トップへ戻る",
  lastUpdated: "最終更新日",
  established: "制定日",
  /** YYYY-MM-DD → 2026年12月20日 */
  formatDate: (date: string) => {
    const [y, m, d] = date.split("-").map(Number);
    return `${y}年${m}月${d}日`;
  },

  error: {
    title: "エラーが発生しました",
    body: "ページを表示できませんでした。時間をおいて再度お試しください。",
  },
  notFound: {
    title: "ページが見つかりません",
    description: "お探しのページは見つかりませんでした。",
    body: "お探しのページは移動または削除されたか、URL が間違っている可能性があります。",
  },

  home: {
    appsSub: "アプリ" as string | undefined,
    skillsSub: "AI エージェント（Claude など）で使うスキル",
    moreProfile: "プロフィールを詳しく見る",
  },

  about: {
    description: (name: string) => `${name}の自己紹介。技術スタックと職歴を紹介しています。`,
    techStackSub: "技術スタック" as string | undefined,
    workHistorySub: "職歴" as string | undefined,
    contactSub: "ご連絡" as string | undefined,
    avatarAlt: (name: string) => `${name} のアバター（とんぼのイラスト）`,
    periodTo: "から",
    techUsed: (name: string) => `${name} の使用技術`,
    projectsOf: (name: string) => `${name} のプロジェクト`,
  },

  contactNote: {
    work: (x: ReactNode) => <>お仕事のご依頼やご連絡は {x} からどうぞ。</>,
    apps: (link: (text: string) => ReactNode) => (
      <>アプリについてのお問い合わせ（不具合・要望など）は、{link("各アプリのサポートページ")}からお送りください。</>
    ),
    appsWithoutSupport:
      "アプリについてのお問い合わせ（不具合・要望など）は、各アプリのページに載せている公式サイトか、X からお送りください。",
  },

  apps: {
    description: "とんとんぼが作ったアプリ（iOS アプリ・Web アプリ）の一覧です。",
    platformDescription: (listTitle: string) => `とんとんぼが作った${listTitle}の一覧です。`,
    lead: "個人で開発・公開しているアプリです。",
    filterLabel: "プラットフォームで絞り込む",
    all: "すべて",
  },

  app: {
    status: { active: "公開中", beta: "ベータ版", "in-development": "開発中", archived: "公開終了" } as Record<Status, string>,
    description: (name: string, tagline: string) => `${name}：${tagline}`,
    about: "このアプリについて",
    screenshots: "スクリーンショット",
    screenshotsLabel: (name: string) => `${name} のスクリーンショット（横にスクロールできます）`,
    screenshotAlt: (name: string, n: number) => `${name} のスクリーンショット ${n}`,
    iconAlt: (name: string) => `${name} のアイコン`,
    imageAlt: (name: string) => `${name} のイメージ`,
    info: "情報",
    platform: "プラットフォーム",
    techStack: "技術スタック",
    mainTech: "主な技術",
    tags: "タグ",
    publishedAt: "公開日",
    devices: "対応デバイス",
    minimumOs: "動作環境",
    links: "関連リンク",
    support: "サポート",
    officialSite: "公式サイトへ",
    officialSiteNotice: "このアプリの最新情報やサポートについては、公式サイトをご覧ください。",
    openSite: "サイトを開く",
    unpublished: {
      active: "現在、公開 URL を準備中です。",
      beta: "現在、ベータ版の公開を準備中です。",
      "in-development": "現在開発中です。公開までお待ちください。",
      archived: "このアプリは公開を終了しました。",
    } as Record<Status, string>,
    downloadAlt: (store: string, name: string) => `${store} で ${name} をダウンロード`,
  },

  support: {
    title: (name: string) => `${name} のサポート`,
    description: (name: string) => `${name} のよくある質問と、不具合・要望のお問い合わせフォームです。`,
    lead: (app: AppRef, hasGuide: boolean) => (
      <>
        よくある質問
        {hasGuide && (
          <>
            や<Link to={paths.appGuide(app.slug)}>使い方</Link>
          </>
        )}
        をご確認のうえ、解決しない場合は下のフォームからお問い合わせください。
      </>
    ),
    faq: "よくある質問",
    noFaq: "現在、よくある質問はありません。",
    form: "お問い合わせフォーム",
    formLead: "不具合のご報告やご要望をお送りください。返信が必要な場合は、入力いただいたメールアドレスにご連絡します。",
    honeypot: "この項目は入力しないでください",
    email: "メールアドレス",
    type: "お問い合わせの種類",
    message: "内容",
    required: "（必須）",
    privacyNote: (app: AppRef, hasPrivacy: boolean) => (
      <>
        入力された情報（メールアドレス・お問い合わせの種類と内容のほか、アプリから開いた場合はアプリと OS のバージョン、端末の機種）は、お問い合わせへの回答と、アプリの不具合の調査・改善のためだけに使います。詳しくは
        {hasPrivacy && (
          <>
            <Link to={paths.appPrivacy(app.slug)}>{app.name} のプライバシーポリシー</Link>と
          </>
        )}
        <Link to={paths.privacy()}>サイト共通のプライバシーポリシー</Link>をご覧ください。
      </>
    ),
    submit: "送信する",
    fallback: (x: ReactNode) => <>フォームが使えない場合は {x} でもご連絡いただけます。</>,
  },

  thanks: {
    title: "送信しました",
    metaTitle: (name: string) => `送信しました（${name} のサポート）`,
    description: (name: string) => `${name} へのお問い合わせを受け付けました。`,
    body: (name: string) =>
      `${name} へのお問い合わせありがとうございます。内容を確認し、必要に応じて入力いただいたメールアドレスにご連絡します。`,
    backToApp: (name: string) => `${name} のページへ戻る`,
  },

  doc: {
    contactTitle: "お問い合わせ先",
    contactSupport: (app: AppRef) => (
      <>
        {app.name} についてのお問い合わせは、<Link to={paths.appSupport(app.slug)}>{app.name} のサポートページ</Link>
        のお問い合わせフォームからお送りください。
      </>
    ),
    contactApp: (app: AppRef) => (
      <>
        お問い合わせは、<Link to={paths.app(app.slug)}>{app.name} のページ</Link>に記載の連絡先からお送りください。
      </>
    ),
    /** 翻訳した文書の冒頭に出す案内。日本語版は原文なので出さない */
    translationNotice: undefined as ((original: (text: string) => ReactNode) => ReactNode) | undefined,
    privacyTitle: (name: string) => `${name} プライバシーポリシー`,
    privacyDescription: (name: string) => `${name} のプライバシーポリシーです。アプリが扱う情報とその使い道を説明しています。`,
    termsTitle: (name: string) => `${name} 利用規約`,
    termsDescription: (name: string) => `${name} の利用規約（使用許諾契約）です。`,
    guideTitle: (name: string) => `${name} の使い方`,
    guideDescription: (name: string) => `${name} の使い方です。`,
    commonPrivacyDescription: "とんとんぼのサイトと、公開しているアプリ・スキルに共通のプライバシーポリシーです。",
    appleEula: (name: string) => (
      <>
        <h2>使用許諾契約（EULA）</h2>
        <p>
          {name} には、Apple が定める標準の使用許諾契約（Licensed Application End User License Agreement、以下「標準
          EULA」）が適用されます。本アプリ独自の利用規約はありません。
        </p>
        <p>
          標準 EULA の内容は、Apple のウェブサイトでご確認ください。
          <br />
          <ExternalLink href={APPLE_STANDARD_EULA_URL}>Apple 標準使用許諾契約（Licensed Application End User License Agreement）</ExternalLink>
        </p>
      </>
    ),
  },

  skills: {
    description: "とんとんぼが作った AI エージェント（Claude など）用スキルの一覧です。",
    listName: "AI エージェント用スキル",
    lead: "AI エージェント（Claude など）で使うスキルです。各カードから公開先（GitHub など）へ移動します。",
    contact: (x: Contact) => (
      <>
        スキルについてのお問い合わせは、各スキルの公開先（GitHub の Issues など）か <ExternalLink href={x.url}>{x.label}</ExternalLink>{" "}
        で受け付けています。
      </>
    ),
    targets: "対応ツール",
  },
};

export type Messages = typeof ja;
