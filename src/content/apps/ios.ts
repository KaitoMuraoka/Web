import { hashdpotatoGuide, hashdpotatoGuideEn, hashdpotatoPrivacy, hashdpotatoSupport, hashdpotatoSupportEn, hashdpotatoTerms } from "../docs/hashdpotato";
import { tekuruPrivacy, tekuruSupport, tekuruSupportEn, tekuruTerms } from "../docs/tekuru";
import type { IosApp, Translatable } from "../types";

/**
 * iOS アプリのデータ。
 * 事実が分からない項目は推測で埋めず、`TODO(owner):` を付けて残している。
 * アイコンとスクリーンショットは App Store のもの。差し替え方法は README の「画像の差し替え」を参照。
 */
export const iosApps: Translatable<IosApp>[] = [
  {
    slug: "hashdpotato",
    platform: "ios",
    distribution: "own",
    name: "HashdPotato",
    tagline: "よく使うハッシュタグをワンタップで入力できるキーボードアプリ",
    description:
      "HashdPotato は、よく使うハッシュタグをワンタップで入力できるカスタムキーボードアプリです。Instagram、X、TikTok、YouTube、Facebook など、どの SNS アプリでもキーボードを切り替えるだけで使えます。メモアプリからコピペする手間も、タイプミスの心配もありません。\n\nキーボードに並んだタグをタップすると「#タグ 」が入力されます。タグの追加・削除・並び替えはアプリ内ですぐにでき、登録したタグの中からキーボードに表示するタグを切り替えられます。初回セットアップで使っている SNS を選ぶと、その SNS 向けのおすすめタグが提案されます。\n\nキーボードは「フルアクセス」を必要とせず、入力内容を収集・送信することはありません。",
    status: "active",
    order: 2,
    publishedAt: "2025-09-27",
    addedAt: "2026-12-19",
    tags: ["キーボード", "ハッシュタグ", "SNS"],
    icon: "/images/apps/hashdpotato/icon.png",
    thumbnail: "/images/apps/hashdpotato/thumbnail.png",
    themeColor: "#f1c30b",
    // TODO(owner): 使用技術を記入する（例: ["Swift", "SwiftUI"]）。空のあいだは表示しない
    techStack: [],
    screenshots: [
      "/images/apps/hashdpotato/screenshot-1.png",
      "/images/apps/hashdpotato/screenshot-2.png",
      "/images/apps/hashdpotato/screenshot-3.png",
      "/images/apps/hashdpotato/screenshot-4.png",
    ],
    appStoreId: "6752958728",
    appStoreUrl: "https://apps.apple.com/jp/app/hashdpotato/id6752958728",
    devices: ["iPhone", "iPad", "Mac"],
    // 旧公式サイト（hashdpotato.netlify.app）は閉鎖予定で、内容はすべてこのサイトに移したので、リンクは載せない
    links: [],
    // サポート・プライバシーポリシー・利用規約・使い方は旧公式サイトから移した（src/content/docs/hashdpotato.ts）
    support: hashdpotatoSupport,
    privacy: hashdpotatoPrivacy,
    terms: hashdpotatoTerms,
    guide: hashdpotatoGuide,
    en: {
      tagline: "A keyboard app that inserts your favorite hashtags with a single tap",
      description:
        "HashdPotato is a custom keyboard that lets you insert your favorite hashtags with a single tap. It works in Instagram, X, TikTok, YouTube, Facebook, and any other app: just switch keyboards. No more copying from your notes app, and no more typos.\n\nTap a tag on the keyboard to insert \"#tag \". You can add, delete, and reorder tags in the app, and choose which of your saved tags appear on the keyboard. Pick the social platforms you use during setup, and you'll get suggested hashtags tailored to them.\n\nThe keyboard does not require Full Access, and it never collects or sends what you type.",
      tags: ["Keyboard", "Hashtags", "Social media"],
      appStoreUrl: "https://apps.apple.com/app/hashdpotato/id6752958728",
      // プライバシーポリシーと利用規約は、原文が英語なので本体のものをそのまま使う
      support: hashdpotatoSupportEn,
      guide: hashdpotatoGuideEn,
    },
  },
  {
    slug: "tekuru",
    platform: "ios",
    distribution: "own",
    name: "tekuru",
    tagline: "いまいる場所から出発して戻ってくる散歩ルートを自動で作るアプリ",
    description:
      "tekuru（テクル）は、いまいる場所から出発して、いまいる場所に戻ってくる散歩ルートを自動で作るアプリです。「今日はあと 3km 歩きたい」「あと 2,000 歩」「30 分だけ」「ムーブリングを閉じたい」。そんな目標を選ぶだけで、ちょうどいい長さの周回ルートを地図上に用意します。\n\n目標は距離・歩数・時間・アクティビティリングの 4 つから選べます。同じ道を往復するだけの部分が多いルートは避け、ぐるっと一周できるルートを作ります。気に入らなければ「別ルート」で、向きを変えたルートをすぐに作り直せます。\n\n散歩中は、次の曲がり角までの距離と向きを大きく表示し、曲がり角の手前で音声と振動で知らせます。画面を閉じていても案内が続くので、音楽を聴きながらでも使えます。歩いた距離・歩数・経過時間はその場で確認でき、ゴールすると結果をふり返れます。\n\n位置情報・ヘルスケア・モーションのデータはすべて端末の中だけで使い、外部に送信しません。",
    status: "active",
    order: 1,
    publishedAt: "2026-12-09",
    addedAt: "2026-12-19",
    tags: ["散歩", "ウォーキング", "ルート", "ヘルスケア"],
    icon: "/images/apps/tekuru/icon.png",
    thumbnail: "/images/apps/tekuru/thumbnail.png",
    themeColor: "#35c759",
    // TODO(owner): 使用技術を記入する（例: ["Swift", "SwiftUI", "MapKit"]）。空のあいだは表示しない
    techStack: [],
    screenshots: [
      "/images/apps/tekuru/screenshot-1.png",
      "/images/apps/tekuru/screenshot-2.png",
      "/images/apps/tekuru/screenshot-3.png",
      "/images/apps/tekuru/screenshot-4.png",
    ],
    appStoreId: "6839616863",
    appStoreUrl: "https://apps.apple.com/jp/app/tekuru/id6839616863",
    devices: ["iPhone", "Mac"],
    links: [],
    // プライバシーポリシーは Qiita の記事から移した。サポートページと利用規約（Apple 標準 EULA）は新設（src/content/docs/tekuru.ts）
    support: tekuruSupport,
    privacy: tekuruPrivacy,
    terms: tekuruTerms,
    en: {
      tagline: "Creates walking routes that start where you are and bring you right back",
      description:
        "tekuru creates walking routes that start where you are and bring you right back. \"I want to walk 3 more km today.\" \"2,000 more steps.\" \"Just 30 minutes.\" \"I need to close my Move ring.\" Choose a goal like that, and tekuru prepares a loop of just the right length on the map.\n\nSet your goal by distance, steps, time, or Activity rings. tekuru avoids routes that mostly retrace the same streets, so you get a real loop. Not a fan of the route? Tap \"Another Route\" to get a fresh one heading in a different direction.\n\nDuring your walk, tekuru shows the distance and direction to your next turn in large type, and alerts you with voice and haptics just before each turn. Guidance continues with the screen locked, so you can use it while listening to music. Check the distance walked, steps, and elapsed time as you go, and review your results when you finish.\n\nLocation, Health, and motion data is used only on your device and is never sent anywhere.",
      tags: ["Walking", "Routes", "Health"],
      // 英語版の App Store に載せているスクリーンショット
      screenshots: [
        "/images/apps/tekuru/screenshot-en-1.png",
        "/images/apps/tekuru/screenshot-en-2.png",
        "/images/apps/tekuru/screenshot-en-3.png",
        "/images/apps/tekuru/screenshot-en-4.png",
      ],
      appStoreUrl: "https://apps.apple.com/app/tekuru/id6839616863",
      // プライバシーポリシーは、原文が英語なので本体のものをそのまま使う
      support: tekuruSupportEn,
    },
  },
  {
    slug: "osushi-mobile",
    platform: "ios",
    distribution: "external",
    name: "Osushi Mobile",
    tagline: "iOS 関連のニュースを定期的に配信するサイト「iOS Osushi」の記事を読めるアプリ",
    description:
      "iOS Osushi のモバイルアプリ版です。iOS Osushi に投稿された記事の閲覧が可能です。お気に入り登録するとオフラインでも閲覧ができます。\n\nこのアプリは OSS です。ソースコードは GitHub のリポジトリで公開しており、閲覧や貢献ができます。",
    status: "active",
    order: 4,
    publishedAt: "2024-05-27",
    addedAt: "2024-10-15",
    tags: ["iOS Osushi", "記事", "オフライン", "OSS"],
    icon: "/images/apps/osushi-mobile/icon.png",
    thumbnail: "/images/apps/osushi-mobile/thumbnail.png",
    themeColor: "#c72323",
    techStack: ["Swift", "SwiftUI", "SwiftData"],
    screenshots: [
      "/images/apps/osushi-mobile/screenshot-1.png",
      "/images/apps/osushi-mobile/screenshot-2.png",
      "/images/apps/osushi-mobile/screenshot-3.png",
    ],
    appStoreId: "6480398872",
    appStoreUrl: "https://apps.apple.com/jp/app/osushi/id6480398872",
    externalUrl: "https://ios-osushi.github.io",
    devices: ["iPhone", "iPad", "Mac"],
    links: [
      { label: "iOS Osushi 公式サイト", url: "https://ios-osushi.github.io", kind: "official" },
      { label: "GitHub", url: "https://github.com/ios-osushi/Osushi-iOS", kind: "github" },
    ],
    // コミュニティ（ios-osushi）のアプリなので、support と privacy は設定しない
    en: {
      tagline: "Read articles from iOS Osushi, a site that regularly delivers iOS-related news",
      description:
        "This is the mobile app version of iOS Osushi. You can read the articles posted on iOS Osushi, and articles you add to your favorites are available offline.\n\nThe app is open source. The source code is published on GitHub, where you can read it and contribute.",
      tags: ["iOS Osushi", "Articles", "Offline", "Open source"],
      appStoreUrl: "https://apps.apple.com/app/osushi/id6480398872",
      links: [
        { label: "iOS Osushi official site", url: "https://ios-osushi.github.io", kind: "official" },
        { label: "GitHub", url: "https://github.com/ios-osushi/Osushi-iOS", kind: "github" },
      ],
    },
  },
];
