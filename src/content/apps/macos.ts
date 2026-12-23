import { meetcuckooPrivacy, meetcuckooPrivacyEn, meetcuckooSupport, meetcuckooSupportEn, meetcuckooTerms } from "../docs/meetcuckoo";
import type { MacApp, Translatable } from "../types";

/**
 * macOS アプリのデータ。
 * 1 件以上あると /apps/macos/ と詳細ページが生成される。
 */
export const macApps: Translatable<MacApp>[] = [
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
    addedAt: "2026-12-19",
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
    // 旧公式サイト（ktombow-product.netlify.app）は閉鎖予定で、内容はすべてこのサイトに移したので、リンクは載せない
    links: [],
    // プライバシーポリシーは旧公式サイトから移した。サポートページと利用規約（Apple 標準 EULA）は新設（src/content/docs/meetcuckoo.ts）
    support: meetcuckooSupport,
    privacy: meetcuckooPrivacy,
    terms: meetcuckooTerms,
    en: {
      tagline: "Shows the time left until your next meeting in the menu bar",
      description:
        "MeetCuckoo is a macOS menu bar app that helps you never miss an important meeting. The time left until your next meeting is always in the menu bar, so you can check it at a glance.\n\nA notification with a countdown appears between 30 seconds and 5 minutes before a meeting starts. For online meetings on Zoom, Google Meet, Microsoft Teams, and more, you can join with one click from the notification.\n\nChoose which calendars to show from those registered in the Mac Calendar app, including iCloud, Google, and Exchange. You can set how far ahead to look, from the next 1 hour to 48 hours, and meetings in progress are shown separately from upcoming ones.\n\nYour calendar information is processed only on your Mac and is never sent to external servers.",
      tags: ["Menu bar", "Calendar", "Meetings"],
      appStoreUrl: "https://apps.apple.com/app/meetcuckoo/id6757332037",
      minimumOs: "macOS 15.0 or later",
      support: meetcuckooSupportEn,
      privacy: meetcuckooPrivacyEn,
    },
  },
];
