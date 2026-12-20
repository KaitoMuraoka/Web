import { meetcuckooPrivacy, meetcuckooSupport, meetcuckooTerms } from "../docs/meetcuckoo";
import type { MacApp } from "../types";

/**
 * macOS アプリのデータ。
 * 1 件以上あると /apps/macos/ と詳細ページが生成される。
 */
export const macApps: MacApp[] = [
  {
    slug: "meetcuckoo",
    platform: "macos",
    name: "MeetCuckoo",
    tagline: "次のミーティングまでの残り時間をメニューバーに表示するアプリ",
    description:
      "MeetCuckoo は、大切なミーティングを見逃さないための macOS メニューバーアプリです。メニューバーに次のミーティングまでの残り時間を常に表示するので、一目で確認できます。\n\nミーティング開始の 30 秒前から 5 分前に、カウントダウン付きの通知を表示します。Zoom、Google Meet、Microsoft Teams などのオンラインミーティングには、通知画面からワンクリックで参加できます。\n\nMac のカレンダーアプリに登録した iCloud、Google、Exchange などのカレンダーから、表示したいものだけを選べます。表示する期間は今後 1 時間から 48 時間の範囲で設定でき、開催中のミーティングと今後のミーティングは分けて表示します。\n\nカレンダーの情報は Mac の中だけで処理し、外部のサーバーには送信しません。",
    status: "active",
    order: 3,
    publishedAt: "2026-01-29",
    tags: ["メニューバー", "カレンダー", "ミーティング"],
    icon: "/images/apps/meetcuckoo/icon.png",
    thumbnail: "/images/apps/meetcuckoo/thumbnail.png",
    themeColor: "#0185fc",
    // TODO(owner): 使用技術を記入する（例: ["Swift", "SwiftUI", "EventKit"]）。空のあいだは表示しない
    techStack: [],
    screenshots: [
      "/images/apps/meetcuckoo/screenshot-1.png",
      "/images/apps/meetcuckoo/screenshot-2.png",
      "/images/apps/meetcuckoo/screenshot-3.png",
    ],
    appStoreId: "6757332037",
    appStoreUrl: "https://apps.apple.com/jp/app/meetcuckoo/id6757332037",
    minimumOs: "macOS 15.0 以降",
    // TODO(owner): 旧公式サイト（ktombow-product.netlify.app）を閉じたら、このリンクを消す
    links: [{ label: "公式サイト", url: "https://ktombow-product.netlify.app/meetcuckoo", kind: "official" }],
    // プライバシーポリシーは旧公式サイトから移した。サポートページと利用規約（Apple 標準 EULA）は新設（src/content/docs/meetcuckoo.ts）
    support: meetcuckooSupport,
    privacy: meetcuckooPrivacy,
    terms: meetcuckooTerms,
  },
];
