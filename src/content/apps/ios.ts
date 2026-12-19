import type { IosApp } from "../types";

/**
 * iOS アプリのデータ。
 * 事実が分からない項目は推測で埋めず、`TODO(owner):` を付けて残している。
 * 画像はプレースホルダー。差し替え方法は README の「画像の差し替え」を参照。
 */
export const iosApps: IosApp[] = [
  {
    slug: "passwordbox",
    platform: "ios",
    distribution: "own",
    name: "PasswordBox",
    tagline: "パスワードを生成・管理するアプリ",
    description:
      "パスワードを生成・管理することができるアプリです。既存のパスワードマネージャアプリは、パスワードを管理する機能しかないことに気づき、ユーザーが自由にパスワードを管理した方が良いのではないかと考え作成しました。",
    status: "active",
    featured: true,
    order: 1,
    // TODO(owner): 公開日（YYYY-MM-DD）を記入する
    publishedAt: undefined,
    tags: ["パスワード"],
    icon: "/images/apps/passwordbox/icon.png",
    thumbnail: "/images/apps/passwordbox/thumbnail.png",
    // TODO(owner): アプリのイメージカラーに合わせる（現在はサイトのブランドカラー）
    themeColor: "#7acdee",
    // TODO(owner): 使用技術を記入する（例: ["Swift", "SwiftUI"]）。空のあいだは表示しない
    techStack: [],
    screenshots: [
      "/images/apps/passwordbox/screenshot-1.png",
      "/images/apps/passwordbox/screenshot-2.png",
    ],
    appStoreId: "6520392403",
    appStoreUrl: "https://apps.apple.com/jp/app/passwordbox/id6520392403",
    // TODO(owner): 対応デバイスを記入する（例: ["iPhone"]）。空のあいだは表示しない
    devices: [],
    links: [
      { label: "GitHub", url: "https://github.com/KaitoMuraoka/PasswordBox", kind: "github" },
      { label: "Qiita の記事", url: "https://qiita.com/KaitoMuraoka/items/3834482dac0a860a6b44", kind: "article" },
    ],
    support: {
      faq: [
        {
          q: "TODO(owner): よくある質問を記入する",
          a: "TODO(owner): 回答を記入する",
        },
      ],
    },
    privacy: {
      // 空配列にすると「このアプリは、利用者の情報を収集しません」と表示されるので、確認するまで TODO を残す
      dataCollected: ["TODO(owner): アプリが収集・送信するデータを記入する（収集しない場合は、この要素を消して配列を空にする）"],
      // 空配列にすると「第三者のサービスを利用していません」と表示されるので、確認するまで TODO を残す
      thirdPartyServices: [
        {
          name: "TODO(owner): 利用している第三者のサービス・SDK 名",
          purpose: "TODO(owner): 利用目的（利用していない場合は、この要素を消して配列を空にする）",
          policyUrl: "",
        },
      ],
      notes: "TODO(owner): 補足があれば記入する（例: データの保存場所）。不要なら notes を削除する",
      lastUpdated: "TODO(owner): 最終更新日（YYYY-MM-DD）",
    },
  },
  {
    slug: "hashdpotato",
    platform: "ios",
    distribution: "own",
    name: "HashdPotato",
    tagline: "よく使うハッシュタグをワンタップで入力できるキーボードアプリ",
    description:
      "HashdPotato は、よく使うハッシュタグをワンタップで入力できるカスタムキーボードアプリです。Instagram、X、TikTok、YouTube、Facebook など、どの SNS アプリでもキーボードを切り替えるだけで使えます。メモアプリからコピペする手間も、タイプミスの心配もありません。\n\nキーボードに並んだタグをタップすると「#タグ 」が入力されます。タグの追加・削除・並び替えはアプリ内ですぐにでき、登録したタグの中からキーボードに表示するタグを切り替えられます。初回セットアップで使っている SNS を選ぶと、その SNS 向けのおすすめタグが提案されます。\n\nキーボードは「フルアクセス」を必要とせず、入力内容を収集・送信することはありません。",
    status: "active",
    featured: false,
    order: 2,
    publishedAt: "2025-09-27",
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
    links: [{ label: "公式サイト", url: "https://hashdpotato.netlify.app", kind: "official" }],
    // サポートとプライバシーポリシーは公式サイト（hashdpotato.netlify.app）にあるので、support と privacy は設定しない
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
    featured: false,
    order: 3,
    publishedAt: "2026-12-09",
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
    // TODO(owner): App Store のサポート URL がサイトのトップ（/）になっている。サポートページを作る場合は support と privacy を設定し、
    //   App Store Connect のサポート URL を /apps/tekuru/support/ に変える
  },
  {
    slug: "osushi-mobile",
    platform: "ios",
    distribution: "external",
    name: "Osushi Mobile",
    tagline: "iOS Osushi に投稿された記事を読めるアプリ",
    description:
      "iOS Osushi のモバイルアプリ版です。iOS Osushi に投稿された記事の閲覧が可能です。お気に入り登録するとオフラインでも閲覧ができます。\n\nこのアプリは OSS です。ソースコードは GitHub のリポジトリで公開しており、閲覧や貢献ができます。",
    status: "active",
    featured: false,
    order: 5,
    publishedAt: "2024-05-27",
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
  },
];
