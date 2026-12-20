import type { AppPrivacy, AppSupport, AppTerms } from "../types";

/**
 * MeetCuckoo のサポート・プライバシーポリシー・利用規約。
 *
 * プライバシーポリシーは、旧ポートフォリオサイト（ktombow-product.netlify.app）の MeetCuckoo のページから文面をそのまま移したもの。
 * 要約・言い換え・追記はしていない（1 行目の見出し「MeetCuckoo プライバシーポリシー」はページの見出しに置き換えた）。
 *
 * ⚠️ 法的な文面は、オーナーが確認するまで下書き扱い。
 * TODO(owner): 要確認。移行元の「最終更新日」は、ページを開いた日の日付が JavaScript で表示されるだけで、実際の日付が無かった。
 *   lastUpdated は移行した日（2026-12-20）にしている。制定日が分かれば establishedAt に入れる。
 * TODO(owner): 要確認。移行元のポリシーには、次の事項が書かれていない。必要なら追記する（このリポジトリでは追記していない）。
 *   - 通知の権限など、カレンダー以外に扱うデータの有無
 *   - 第三者との共有の有無
 *   - データの保存期間・削除の方法（アクセス許可の取り消し方を含む）
 *   - 具体的なお問い合わせ先（移行元は「サポートチームまでご連絡ください」だけ。ページの末尾にサポートページへのリンクを出している）
 */

export const meetcuckooPrivacy: AppPrivacy = {
  source: "https://ktombow-product.netlify.app/meetcuckoo/privacy",
  // TODO(owner): 実際の最終更新日・制定日（移行元には無い）
  lastUpdated: "2026-12-20",
  sections: [
    {
      heading: "はじめに",
      body: `MeetCuckoo（以下「私たち」）は、あなたのミーティング管理を支援するアプリです。 本ポリシーでは、データの取り扱いについて説明します。`,
    },
    {
      heading: "カレンダーへのアクセス",
      body: `MeetCuckooは、予定されているミーティングを表示するために、Macのカレンダーへのアクセスを必要とします。 このデータはMac上でローカルに処理され、私たちのサーバーへ送信されることは**一切ありません**。`,
    },
    {
      heading: "データの保存",
      body: `カレンダーのイベントや個人情報を外部サーバーに保存することはありません。`,
    },
    {
      heading: "お問い合わせ",
      body: `ご質問がございましたら、サポートチームまでご連絡ください。`,
    },
  ],
};

/** 独自の利用規約は無いので、Apple の標準 EULA を使う */
export const meetcuckooTerms: AppTerms = { kind: "apple-standard" };

/**
 * サポートページの FAQ。移行元にサポートページや FAQ は無かったので、アプリの詳細ページと旧ポートフォリオサイトの文面をそのまま回答にし、質問の文だけを新たに書いた。
 * TODO(owner): 要確認。FAQ の内容を確認する。旧サイトの動作環境は「macOS Tahoe+」、このサイトは「macOS 15.0 以降」で食い違うので、動作環境の FAQ は載せていない。
 */
export const meetcuckooSupport: AppSupport = {
  faq: [
    {
      q: "どうやって使い始めますか？",
      a: `MeetCuckooはmacOSで利用可能です。AppStoreでインストール後、カレンダーと同期して、次の会議を表示します。`,
    },
    {
      q: "どのカレンダーを表示できますか？",
      a: `Mac のカレンダーアプリに登録した iCloud、Google、Exchange などのカレンダーから、表示したいものだけを選べます。`,
    },
    {
      q: "カレンダーの情報は外部に送信されますか？",
      a: `カレンダーの情報は Mac の中だけで処理し、外部のサーバーには送信しません。`,
    },
  ],
};
