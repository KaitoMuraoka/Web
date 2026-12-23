import type { AppPrivacy, AppSupport, AppTerms } from "../types";

/**
 * tekuru のサポート・プライバシーポリシー・利用規約。
 *
 * プライバシーポリシーは、Qiita の限定共有記事（source）から文面をそのまま移したもの（英語）。
 * 要約・言い換え・追記はしていない。整形として、次の 3 点だけ変えている。
 * - 1 行目の「tekuru Privacy Policy」は、ページの見出し（アプリ名＋プライバシーポリシー）に置き換えた
 * - 2 行目の「Effective date: [Month Day], 2026」は日付が未記入（プレースホルダー）なので本文から外した。日付はページ冒頭に出す
 * - 「(1) Location」などの段落を小見出しにした
 *
 * ⚠️ 法的な文面は、オーナーが確認するまで下書き扱い。
 * TODO(owner): 要確認。移行元の「8. Contact」の連絡先は「[Contact information]」（未記入）だった。サポートページの URL を入れている。
 * TODO(owner): 要確認。移行元の制定日（Effective date）が未記入。制定日を決めて establishedAt に入れる。
 *   lastUpdated は Qiita の記事の投稿日（2026-11-29）にしている。
 * TODO(owner): 要確認。アプリの詳細ページには「位置情報・ヘルスケア・モーションのデータはすべて端末の中だけで使い、外部に送信しません」とあるが、
 *   このポリシーの「3. Third-party services」には「ルートを作るときに出発地点と経由地点の位置を Apple（MapKit）に送る」とある。表現を揃えるか確認する。
 */

export const tekuruPrivacy: AppPrivacy = {
  source: "https://qiita.com/KaitoMuraoka/private/dcce871ffc4c02444321",
  // TODO(owner): 制定日（移行元では未記入）
  lastUpdated: "2026-11-29",
  intro: `tekuru ("the App") respects your privacy. This policy explains what information the App uses and how.`,
  sections: [
    {
      heading: "1. Our approach",
      body: `The App does not send your information to the developer's servers. There are no accounts, and the App uses no advertising, analytics, or tracking.`,
    },
    {
      heading: "2. Information the App uses",
      body: `### (1) Location

- Purpose: To create walking routes that start and end at your current location, and to measure how far you've walked and detect when you go off route during guidance
- During guidance, the App uses your location in the background so guidance can continue while your screen is locked
- The App does not store a history of your location

### (2) Health data (read only)

- Data read: Activity summary (Move, Exercise, and Stand values and goals), active energy, exercise time, step count, weight, and height
- Purpose: To calculate the walking distance needed to close your rings, and to estimate your stride length and calories burned
- The App never writes any data to Health
- Health data is never used for advertising or marketing, and is never shared with third parties

### (3) Motion & Fitness

- Purpose: To count your steps during guidance

### (4) Information you enter in Settings

- Settings such as height, weight, stride length, walking speed, and whether voice guidance is on
- These are stored only on your device and are never sent anywhere`,
    },
    {
      heading: "3. Third-party services",
      body: `The App uses Apple's map service (MapKit) to find routes. When a route is created, the locations of the starting point and waypoints are sent to Apple. For details on how Apple handles this information, see Apple's Privacy Policy (https://www.apple.com/legal/privacy/).
The App does not send your information anywhere else.`,
    },
    {
      heading: "4. Sharing with third parties",
      body: `The developer does not collect your information, so it is never shared with third parties.`,
    },
    {
      heading: "5. Deleting data and revoking access",
      body: `- You can revoke access to Location, Health, and Motion & Fitness at any time in the iPhone Settings app
- Deleting the App removes all settings stored on your device`,
    },
    {
      heading: "6. Children's privacy",
      body: `The App does not collect personal information from anyone, including children.`,
    },
    {
      heading: "7. Changes to this policy",
      body: `We may update this policy as needed. When we do, we'll post the new version on this page with the updated date.`,
    },
    {
      heading: "8. Contact",
      body: `If you have questions about this policy, please contact:
[https://tontonbo.netlify.app/apps/tekuru/support/](/apps/tekuru/support/)`,
    },
  ],
};

/** 独自の利用規約は無いので、Apple の標準 EULA を使う */
export const tekuruTerms: AppTerms = { kind: "apple-standard" };

/**
 * サポートページの FAQ。移行元にサポートページは無かったので、アプリの詳細ページとプライバシーポリシーに書かれている事実から下書きした。
 * TODO(owner): 要確認。FAQ の内容（とくにデータの送信についての回答）が実際の挙動と合っているか確認する。
 */
export const tekuruSupport: AppSupport = {
  faq: [
    {
      q: "位置情報やヘルスケアのデータは外部に送信されますか？",
      a: `位置情報・ヘルスケア・モーションのデータはすべて端末の中だけで使い、外部に送信しません。

ただし、ルートを作るときは、出発地点と経由地点の位置が Apple の地図サービス（MapKit）に送られます。詳しくは[プライバシーポリシー](/apps/tekuru/privacy/)をご覧ください。`,
    },
    {
      q: "画面を閉じていても案内は続きますか？",
      a: `画面を閉じていても案内が続くので、音楽を聴きながらでも使えます。`,
    },
    {
      q: "位置情報やヘルスケアへのアクセスを取り消すには？",
      a: `iPhone の「設定」アプリから、位置情報・ヘルスケア・モーションとフィットネスへのアクセスをいつでも取り消せます。アプリを削除すると、端末に保存された設定もすべて削除されます。`,
    },
  ],
};

/** FAQ の英訳（プライバシーポリシーは原文が英語なので、翻訳は無い） */
export const tekuruSupportEn: AppSupport = {
  faq: [
    {
      q: "Is my location or Health data sent anywhere?",
      a: `Location, Health, and motion data is used only on your device and is never sent anywhere.

However, when a route is created, the locations of the starting point and waypoints are sent to Apple's map service (MapKit). For details, see the [Privacy Policy](/apps/tekuru/privacy/).`,
    },
    {
      q: "Does guidance continue when the screen is locked?",
      a: `Yes. Guidance continues with the screen locked, so you can use it while listening to music.`,
    },
    {
      q: "How do I revoke access to Location or Health?",
      a: `You can revoke access to Location, Health, and Motion & Fitness at any time in the iPhone Settings app. Deleting the app also removes all settings stored on your device.`,
    },
  ],
};
