import { paths } from "../site/paths";
import { apps, hasAppSupport } from "./catalog";
import { contactX } from "./profile";
import { SUPPORT_TYPES } from "./support";

/**
 * サイトと全作品に共通のプライバシーポリシー。
 *
 * ⚠️ これは下書きです。法的な文面として公開する前に、オーナーによる確認が必要です。
 * TODO(owner): 内容を確認し、問題がなければ lastUpdated を確認した日付に更新する。
 *
 * サポートページ（お問い合わせフォーム）を持つアプリが無いあいだは、フォームに関する記述を出さない。
 */

const withForms = hasAppSupport();
/** アプリ別のプライバシーポリシーがあるアプリ */
const appsWithPrivacy = apps.filter((app) => app.privacy);

export type PolicyBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  /** サイト内のページへのリンクの箇条書き */
  | { type: "links"; items: { label: string; to: string }[] };

export type PolicySection = {
  heading: string;
  blocks: PolicyBlock[];
};

export const commonPrivacyPolicy: { lastUpdated: string; intro: string; sections: PolicySection[] } = {
  lastUpdated: "2026-12-20",
  intro:
    "このプライバシーポリシーは、個人開発者「とんとんぼ（Kaito Muraoka）」（以下「私」）が運営するこのウェブサイト（以下「本サイト」）と、私が公開しているアプリ・AI エージェント用スキルなどの作品に共通して適用される方針です。アプリごとの追加事項がある場合は、各アプリのプライバシーポリシーのページに記載します。",
  sections: [
    {
      heading: "運営者",
      blocks: [
        {
          type: "p",
          text: "本サイトと作品は、法人ではなく個人の開発者である「とんとんぼ（Kaito Muraoka）」が運営・開発しています。",
        },
      ],
    },
    ...(withForms
      ? ([
          {
            heading: "サポートフォームで受け取る情報",
            blocks: [
              { type: "p", text: "各アプリのサポートページにあるお問い合わせフォームでは、次の情報を受け取ります。" },
              {
                type: "ul",
                items: [
                  "メールアドレス",
                  `お問い合わせの種類（${SUPPORT_TYPES.join("／")}）`,
                  "お問い合わせの内容",
                  "アプリのバージョン、OS のバージョン、端末の機種（アプリの中からサポートページを開いた場合に、自動で入力されます）",
                ],
              },
              {
                type: "p",
                text: "これらの情報は、お問い合わせへの回答と、アプリの不具合の調査・改善のためだけに使います。メールアドレスは、お問い合わせへの回答のためにだけ使い、それ以外の連絡（お知らせや広告など）には使いません。",
              },
            ],
          },
        ] satisfies PolicySection[])
      : []),
    ...(appsWithPrivacy.length > 0
      ? ([
          {
            heading: "アプリごとの情報の取り扱い",
            blocks: [
              {
                type: "p",
                text: "各アプリが扱うデータ（位置情報、ヘルスケア、カレンダーなど）の取り扱いについては、各アプリのプライバシーポリシーをご覧ください。",
              },
              {
                type: "links",
                items: appsWithPrivacy.map((app) => ({ label: `${app.name} のプライバシーポリシー`, to: paths.appPrivacy(app.slug) })),
              },
            ],
          },
        ] satisfies PolicySection[])
      : []),
    {
      heading: "情報の使い道",
      blocks: [
        {
          type: "p",
          text: `${withForms ? "受け取った情報" : "お問い合わせで受け取った情報"}は、お問い合わせへの回答と、アプリの不具合の調査・改善のためだけに使います。広告や営業の目的には使いません。`,
        },
        {
          type: "p",
          text: "法令に基づく場合を除き、受け取った情報をご本人の同意なく第三者に提供することはありません。",
        },
      ],
    },
    {
      heading: "利用しているサービス",
      blocks: [
        {
          type: "p",
          text: `本サイトは Netlify, Inc. が提供するホスティングサービス「Netlify」で配信しています。${withForms ? "サポートフォームの送信内容は、Netlify の機能（Netlify Forms）を通じて受信・保存されます。また、" : ""}Netlify はサイトの配信にあたってアクセスログ（IP アドレスなど）を処理することがあります。Netlify における情報の取り扱いは、Netlify のプライバシーポリシー（https://www.netlify.com/privacy/）をご覧ください。`,
        },
        {
          type: "p",
          text: "本サイトでは、アクセス解析ツールや広告配信のための Cookie は使用していません。",
        },
      ],
    },
    {
      heading: "情報の保管と削除",
      blocks: [
        {
          type: "p",
          text: "受け取った情報は、お問い合わせへの対応に必要な期間だけ保管します。ご自身の情報の確認や削除を希望される場合は、下記のお問い合わせ先までご連絡ください。",
        },
      ],
    },
    {
      heading: "お問い合わせ先",
      blocks: [
        {
          type: "ul",
          items: [
            withForms
              ? "アプリについて（不具合・要望など）：各アプリのサポートページのお問い合わせフォーム"
              : `アプリについて：各アプリのページに載せている公式サイト、または ${contactX.label} ${contactX.url}`,
            `お仕事のご依頼・そのほかのご連絡：${contactX.label} ${contactX.url}`,
          ],
        },
      ],
    },
    {
      heading: "改定",
      blocks: [
        {
          type: "p",
          text: "このプライバシーポリシーは、必要に応じて改定することがあります。改定した場合は、このページで最終更新日とあわせてお知らせします。",
        },
      ],
    },
  ],
};
