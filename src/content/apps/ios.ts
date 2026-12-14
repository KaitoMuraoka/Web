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
    slug: "osushi-mobile",
    platform: "ios",
    distribution: "external",
    name: "Osushi Mobile",
    tagline: "iOS Osushi に投稿された記事を読めるアプリ",
    description:
      "iOS Osushi のモバイルアプリ版です。iOS Osushi に投稿された記事の閲覧が可能です。お気に入り登録するとオフラインでも閲覧ができます。",
    status: "active",
    featured: false,
    order: 2,
    // TODO(owner): 公開日（YYYY-MM-DD）を記入する
    publishedAt: undefined,
    tags: ["iOS Osushi", "記事", "オフライン"],
    icon: "/images/apps/osushi-mobile/icon.png",
    thumbnail: "/images/apps/osushi-mobile/thumbnail.png",
    // TODO(owner): アプリのイメージカラーに合わせる
    themeColor: "#e8766a",
    // TODO(owner): 使用技術を記入する。空のあいだは表示しない
    techStack: [],
    screenshots: [
      "/images/apps/osushi-mobile/screenshot-1.png",
      "/images/apps/osushi-mobile/screenshot-2.png",
    ],
    appStoreId: "6480398872",
    appStoreUrl: "https://apps.apple.com/jp/app/osushi/id6480398872",
    externalUrl: "https://ios-osushi.github.io",
    // TODO(owner): 対応デバイスを記入する。空のあいだは表示しない
    devices: [],
    links: [
      { label: "iOS Osushi 公式サイト", url: "https://ios-osushi.github.io", kind: "official" },
      { label: "GitHub", url: "https://github.com/ios-osushi/Osushi-iOS", kind: "github" },
    ],
    // コミュニティ（ios-osushi）のアプリなので、support と privacy は設定しない
  },
];
