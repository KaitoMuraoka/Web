[![Netlify Status](https://api.netlify.com/api/v1/badges/1e370238-0a58-4917-87c4-ced1bccf548a/deploy-status)](https://app.netlify.com/sites/tontonbo/deploys)

# とんとんぼ

個人開発者「とんとんぼ（Kaito Muraoka）」のポートフォリオサイトです。作ったもの（Apps / Skills）を紹介し、自分で運営しているアプリのサポートページ（FAQ ＋ お問い合わせフォーム）・プライバシーポリシー・利用規約・使い方を置いています。

- 公開 URL: https://tontonbo.netlify.app/
- 構成: Vite + React + TypeScript + React Router v7（framework mode、`ssr: false` + `prerender`）
- 出力: すべてのページを静的 HTML としてプリレンダリングし、Netlify で配信（バックエンドなし）

## 目次

- [ローカルでの開発](#ローカルでの開発)
- [ディレクトリ構成](#ディレクトリ構成)
- [URL の一覧](#url-の一覧)
- [多言語対応（日本語・英語）](#多言語対応日本語英語)
- [アプリを追加する](#アプリを追加する)
- [スキルを追加する](#スキルを追加する)
- [NEW の表示](#new-の表示)
- [職歴を追加する](#職歴を追加する)
- [画像の差し替え](#画像の差し替え)
- [アプリのプラットフォームを追加する](#アプリのプラットフォームを追加する)
- [カテゴリを追加する](#カテゴリを追加する)
- [アプリのサポート・プライバシーポリシー・利用規約](#アプリのサポートプライバシーポリシー利用規約)
- [アプリからサポートページを開く](#アプリからサポートページを開く)
- [Netlify 側の設定](#netlify-側の設定)
- [ドメインを変えるとき](#ドメインを変えるとき)

## ローカルでの開発

Node.js 22 以上と npm を使います。

```bash
npm install
```

```bash
npm run dev
```

開発サーバー（http://localhost:5173/）が起動します。

```bash
npm run build
```

`build/client/` に静的サイトを出力します。作品データに問題（slug の重複、予約語との衝突など）があると、ここで失敗します。

```bash
npm run verify
```

ビルド結果を検証します（全ページが本文入りで出力されているか、フォームがあるか、など）。`npm run build` の後に実行してください。`TODO(owner)` が残っているページは警告として表示されます。

```bash
npm run lint
```

ESLint と TypeScript の型チェックを実行します。

## ディレクトリ構成

```
src/
  content/              作品データ（サイトの単一の情報源）
    types.ts            データの型
    apps/ios.ts         iOS アプリ
    apps/macos.ts       macOS アプリ
    apps/web.ts         Web アプリ
    apps/index.ts       全アプリをまとめる
    skills.ts           AI エージェント用スキル
    profile.ts          自己紹介・SNS・技術スタック・職歴・連絡先（X）
    privacy.ts          共通のプライバシーポリシー（下書き）
    support.ts          サポートフォームの項目（お問い合わせの種類・hidden 項目・フォーム名）
    catalog.ts          並び替え・検索などのヘルパー
  i18n/
    detect.ts           訪れた人の言語による振り分け
    locale.ts           対応言語と URL の対応（日本語は接頭辞なし、英語は /en）
    ja.tsx, en.tsx      画面の文言（ボタン・見出し・フォームなど）
  platforms/
    registry.tsx        アプリのプラットフォームのレジストリ（appPlatforms）
    ios/, macos/, web/  プラットフォームごとのカードと詳細ページ
  site/
    config.ts           SITE_URL などのサイト設定
    paths.ts            URL の組み立て（末尾スラッシュあり）
    pages.ts            作品データから出力するページを列挙（prerender と sitemap に使う）
    markdown.ts         文書（プライバシーポリシーなど）の本文に使う小さな Markdown パーサー
    categories.tsx      カテゴリ（Apps / Skills）のレジストリ
    validate.ts         作品データの検証
    meta.ts             title・description・canonical・OGP
  routes.ts             ルート定義
  routes/               各ページ
  components/           共通コンポーネント
  styles/global.css     スタイル（CSS 変数でデザイントークンとダークモードを管理）
scripts/
  postbuild.ts          sitemap.xml・robots.txt・404.html を出力
  verify.ts             ビルド結果の検証
public/                 画像など（そのまま配信される）
netlify.toml            Netlify の設定
```

## URL の一覧

| URL | 内容 | 出力される条件 |
| --- | --- | --- |
| `/` | トップ | 常に |
| `/apps/` | アプリ一覧 | 常に |
| `/apps/ios/`, `/apps/macos/`, `/apps/web/` | プラットフォーム別の一覧 | そのプラットフォームのアプリが 1 件以上 |
| `/apps/:slug/` | アプリの詳細 | アプリごと |
| `/apps/:slug/support/` | サポート（FAQ ＋ フォーム） | `support` を設定したアプリ |
| `/apps/:slug/support/thanks/` | 送信完了 | `support` を設定したアプリ |
| `/apps/:slug/privacy/` | アプリ別のプライバシーポリシー | `privacy` を設定したアプリ |
| `/apps/:slug/terms/` | アプリ別の利用規約 | `terms` を設定したアプリ |
| `/apps/:slug/guide/` | 使い方 | `guide` を設定したアプリ |
| `/skills/` | スキル一覧（`/skills/#slug` で個別のスキルを指せる） | スキルが 1 件以上 |
| `/privacy/` | 共通のプライバシーポリシー | 常に |
| `/about/` | 自己紹介 | 常に |
| `/404/`（`/404.html`） | Not Found | 常に |

**一度公開した URL は変えないでください。** アプリのサポート URL・プライバシーポリシー URL・使用許諾契約（EULA）は App Store Connect に登録するためです。アプリの URL にプラットフォーム名（ios / macos / web）を含めないのも、後から別のプラットフォームで出したときに URL が変わらないようにするためです。

## 多言語対応（日本語・英語）

すべてのページを日本語と英語で出力します。日本語の URL は上の表のとおりで、英語は同じパスの前に `/en` が付きます（例: `/apps/tekuru/` → `/en/apps/tekuru/`）。言語はヘッダーとフッターのリンクで切り替えられます。

初めて訪れた人には、ブラウザの言語設定（`navigator.languages`）に `ja` があれば日本語版、なければ英語版を表示します（`src/i18n/detect.ts`）。

- 結果はブラウザの localStorage に保存し、次に訪れたときも同じ言語にします。リンクで切り替えた場合は、選んだ言語を優先します。
- 振り分けるのはサイトの外から入ってきたときだけです。サイト内の移動や再読み込みでは切り替わりません。
- 検索エンジンのクローラーは振り分けません。英語環境で JavaScript を実行する Googlebot が、日本語ページを読めるようにするためです。
- JavaScript が無効な場合は、開いた URL の言語のまま表示します。

- **画面の文言**は `src/i18n/ja.tsx` と `en.tsx` にあります。片方だけに項目を足すとコンパイルエラーになります。
- **アプリとスキルのデータ**は、本体を日本語で書き、各項目の `en` に英語を書きます。日付・アイコンなど、`en` に書かなかった項目は本体の値を使います。英語版に日本語が残っているとビルドが失敗します。
- **自己紹介・職歴**（`src/content/profile.ts`）と**共通のプライバシーポリシー**（`src/content/privacy.ts`）は、日本語と英語を並べて書いています。片方を変えたら、もう片方も合わせてください。
- 日本語の文書を翻訳したプライバシーポリシーには `isTranslation: true` を付けます。翻訳であることと原文へのリンクがページの冒頭に出ます。
- **サイト内リンク**には `react-router` の `Link` ではなく `src/components/LocaleLink.tsx` の `Link` を使います。`paths` のパスをそのまま渡せば、表示中の言語の URL になります。
- 英語版のサポートフォームは、日本語版と同じ Netlify のフォーム（`support-{slug}`）に届きます。お問い合わせの種類は、どちらの言語でも日本語の値で送信されます。

## アプリを追加する

1. **データファイルに 1 件追加する**
   iOS アプリは `src/content/apps/ios.ts`、macOS アプリは `src/content/apps/macos.ts`、Web アプリは `src/content/apps/web.ts` に追加します。項目の意味は `src/content/types.ts` のコメントを参照してください。
   - `slug` は URL になります（小文字英数字とハイフン）。Apps の中で一意にし、`ios`・`macos`・`web` などプラットフォーム一覧のパスは使えません（ビルドが失敗します）。
   - `en` に英語の `tagline`・`description`・`tags` などを書きます（[多言語対応](#多言語対応日本語英語)）。
   - 並び順は `order`（小さい順）→ `publishedAt`（新しい順）です。
   - `addedAt` にはサイトに追加した日を書きます（必須）。[「NEW」の表示](#new-の表示)に使います。
   - iOS アプリで、コミュニティなど外部のアプリは `distribution: "external"` と `externalUrl` を設定します（詳細ページで公式サイトへ誘導します）。
2. **アイコン・サムネイル・スクリーンショットを置く**（[画像の差し替え](#画像の差し替え)）
3. **自分で運営しているアプリなら `support`・`privacy`・`terms`（必要なら `guide`）を設定する**
   詳しくは[アプリのサポート・プライバシーポリシー・利用規約](#アプリのサポートプライバシーポリシー利用規約)を参照してください。コミュニティなど外部のアプリ（`distribution: "external"`）には設定できません（ビルドが失敗します）。
4. **確認してデプロイする**
   ```bash
   npm run build
   ```
   ```bash
   npm run verify
   ```
   `main` にマージすると Netlify が自動でデプロイします。
5. **App Store Connect に URL を登録する**
   - サポート URL: `https://tontonbo.netlify.app/apps/{slug}/support/`
   - プライバシーポリシー URL: `https://tontonbo.netlify.app/apps/{slug}/privacy/`
   - 使用許諾契約（EULA）: 独自の利用規約（`terms.kind: "custom"`）がある場合だけ `https://tontonbo.netlify.app/apps/{slug}/terms/` を登録する。Apple 標準 EULA を使う場合は登録不要

## スキルを追加する

1. `src/content/skills.ts` に 1 件追加します。公開先の `url`（GitHub リポジトリなど）は必須です。`targets` には対応するエージェントやツール（例: `["Claude", "Claude Code"]`）を書きます。`en` には英語の `tagline` と `tags` を書きます。`addedAt` にはサイトに追加した日を書きます（必須）。[「NEW」の表示](#new-の表示)に使います。
2. アイコン（`icon`）を使う場合は `public/images/skills/{slug}/` などに置きます。アイコンは任意で、無ければ名前の頭文字を表示します。
3. デプロイします。

スキルには詳細ページを作りません。`/skills/` の一覧のカードから公開先へ直接リンクします。最初の 1 件を追加すると、`/skills/`、ナビゲーションの「Skills」、トップの Skills セクションが自動で表示されます。

## NEW の表示

アプリとスキルのカードには、`addedAt`（サイトに追加した日）から 3 か月間、「NEW」が自動で付きます。
例えば `2026-12-22` に追加したものは、日本時間の 2027 年 3 月 21 日まで表示され、3 月 22 日 0:00 に消えます。

ページを開いた時点の日時でブラウザが判定するので、期間が過ぎたあとの編集や再デプロイは不要です。JavaScript が無効な場合は表示しません。
`addedAt` が無い場合や日付が正しくない場合は、ビルドが失敗します。期間は `src/site/newness.ts` の `NEW_PERIOD_MONTHS` で変えられます。

## 職歴を追加する

`src/content/profile.ts` の `workHistoryJa` と `workHistoryEn` に 1 件ずつ追加します。About ページの Work History（タイムライン）に自動で表示されます。

- `period` は `"YYYY-MM"` の形で書きます。現職は `end` を `"Present"` にすると、点の色と「Present」の表示で強調されます。開始と終了が同じ月なら、期間は 1 つだけ表示します。
- 並び順は開始月の新しい順に自動で決まるので、配列の順番は問いません。
- 1 つの会社で複数のプロジェクトに関わった場合は `projects` に入れると、会社のブロックの中に入れ子で表示します。
- `summary`・`highlights`・`tags`・`projects` をどれも書かない項目（大学卒業など）は、期間とタイトルだけの小さな表示になります。

## 画像の差し替え

アプリのアイコンとスクリーンショットは App Store のものを使っています。同じパスに同じ形式で上書きすれば、コードの変更は不要です（パスを変える場合はデータファイルも書き換えてください）。

| 画像 | パス | 推奨サイズ |
| --- | --- | --- |
| アプリアイコン（iOS） | `public/images/apps/{slug}/icon.png` | 512×512 の正方形（角丸はサイト側で付けるので、角丸なしの画像） |
| アプリアイコン（macOS） | `public/images/apps/{slug}/icon.png` | 512×512 の PNG。macOS のアイコンは形と影を含むので、透過 PNG をそのまま置く（サイト側では角丸を付けない） |
| サムネイル（詳細ページ・OGP 画像） | `public/images/apps/{slug}/thumbnail.png` | 1200×675（16:9）。OGP に使うので PNG か JPEG |
| スクリーンショット | `public/images/apps/{slug}/screenshot-{n}.png` | iOS は縦長の端末スクリーンショット、macOS は横長（16:10）の画面（何枚でも可。データの `screenshots` に並べる）。英語版で変えるときは `screenshot-en-{n}.png` を置き、`en.screenshots` に並べる |
| サイト既定の OGP 画像 | `public/images/og-default.png`、英語版は `og-default-en.png` | 1200×630 |
| App Store バッジ | `public/badges/app-store-{ja,en}.svg`、`public/badges/mac-app-store-{ja,en}.svg` | Apple 公式バッジ（黒）を改変せずに置いている。差し替えて縦横比が変わる場合は `src/components/AppStoreBadge.tsx` の width / height を合わせる |
| ロゴ・アバター | `public/images/tonfly.png` | 既存のとんぼの画像 |

## アプリのプラットフォームを追加する

macOS は `src/platforms/macos/` に実装済みです。同じ手順で別のプラットフォームを追加できます。例として macOS を追加したときの手順:

1. **ユニオン型に追加する**（`src/content/types.ts`）
   ```ts
   export type MacApp = AppBase & {
     platform: "macos";
     icon: string;
     appStoreUrl?: string;
   };
   export type App = IosApp | WebApp | MacApp;
   ```
   ここで止めると、`src/platforms/registry.tsx` がコンパイルエラーになります（登録漏れの検出）。
2. **レジストリに登録する**（`src/platforms/registry.tsx` の `appPlatforms`）
   ```ts
   macos: {
     label: "macOS",
     listPath: "macos",       // /apps/macos/。アプリの slug には使えなくなる
     listTitle: { ja: "macOS アプリ", en: "macOS Apps" },
     Card: MacAppCard,
     Detail: MacAppDetail,
     structuredData: (app, pageUrl, locale) => ({ ... }),
   },
   ```
3. **カードと詳細のコンポーネントを作る**（`src/platforms/macos/`）
   既存の `src/platforms/web/` をコピーして作ると早いです。カードは共通の枠 `EntryCard`、詳細は共通レイアウト `AppDetailLayout` を使うと、見た目がほかのプラットフォームと揃います。
4. **データファイルを作る**（任意）: `src/content/apps/macos.ts` を作り、`src/content/apps/index.ts` で `allApps` に足します。

ルート（`/apps/macos/`）、一覧の絞り込み、プリレンダリング、sitemap、検証はレジストリから自動で作られます。アプリが 0 件のあいだは `/apps/macos/` も絞り込みも出ません。

## カテゴリを追加する

Apps / Skills と並ぶカテゴリ（例: OSS ライブラリ）を追加する手順です。

1. **型を作る**: `src/content/types.ts` に型（例: `Library`）を追加します。`EntryBase` をもとにすると並び順やステータス表示を流用できます。
2. **データファイルを作る**: `src/content/libraries.ts` を作り、`src/content/catalog.ts` で `sortEntries` した一覧を export します。
3. **ページを作る**: `src/routes/libraries.tsx`（一覧）などを作り、`src/routes.ts` にルートを追加します。
4. **URL を足す**: `src/site/paths.ts` に URL の組み立て関数を、`src/site/pages.ts` の `getSitePages()` にページを追加します（0 件なら追加しない）。これでプリレンダリングと sitemap に載ります。
5. **カテゴリのレジストリに登録する**: `src/site/categories.tsx` の `categories` に 1 件追加し、トップに出すセクションのコンポーネント（`src/components/home/`）を作ります。ナビゲーションとトップは、作品が 1 件以上あるカテゴリだけを表示します。
6. **検証を足す**: `src/site/validate.ts` に slug の重複チェックなどを、`scripts/verify.ts` に出力のチェックを追加します。

## アプリのサポート・プライバシーポリシー・利用規約

アプリのデータ（`src/content/apps/*.ts`）に次の項目を設定すると、対応するページが生成されます（プリレンダリング・sitemap・`npm run verify` の対象にも自動で入ります）。型は `src/content/types.ts` を参照してください。

| 項目 | 生成されるページ | 内容 |
| --- | --- | --- |
| `support: { faq }` | `/apps/:slug/support/`、`/apps/:slug/support/thanks/` | FAQ と Netlify Forms のお問い合わせフォーム（フォーム名 `support-{slug}`） |
| `privacy: { sections, establishedAt?, lastUpdated, source? }` | `/apps/:slug/privacy/` | アプリ別のプライバシーポリシー |
| `terms: { kind: "apple-standard" }` | `/apps/:slug/terms/` | Apple 標準 EULA が適用される旨と、Apple の EULA へのリンク（Apple の文面は転載しない） |
| `terms: { kind: "custom", sections, establishedAt?, lastUpdated, source? }` | `/apps/:slug/terms/` | アプリ独自の利用規約 |
| `guide: { sections, source? }` | `/apps/:slug/guide/` | 使い方 |

- `sections` は `{ heading, body }` の配列で、`body` は Markdown です。段落（空行区切り。段落内の改行はそのまま改行）、`- ` / `1. ` のリスト（2 文字インデントで入れ子）、`### ` 小見出し、`**太字**`、`[文字](URL)` に対応しています（`src/site/markdown.ts`）。FAQ の回答（`a`）も同じ書き方ができます。
- `source` は移行元の URL です。画面には出しません。`npm run verify` は、文書の中に移行元のサイトへのリンクが残っていないかをこのホスト名で確認します。
- 文書ページは、冒頭にアプリ名と制定日・最終更新日、末尾にお問い合わせ先（サポートページ）を出します。本文はすべて静的 HTML に含まれるので、JavaScript なしで読めます。
- 詳細ページの「サポート」欄には、設定したページへのリンク（お問い合わせ／プライバシーポリシー／利用規約／使い方）だけが並びます。
- 法的な文面を書き換えたら `lastUpdated` を更新してください。

## アプリからサポートページを開く

サポートページは URL クエリ `app_version`・`os_version`・`device` を読み取り、フォームの hidden 項目に入れます（JavaScript が無効な場合は空のまま送信されます）。アプリの設定画面などから次のように開くと、バージョン情報が問い合わせに添付されます。iOS と macOS の両方で使えます。

```swift
import Foundation
#if canImport(UIKit)
import UIKit
#endif

enum SupportPage {
    /// 例: https://tontonbo.netlify.app/apps/tekuru/support/?app_version=1.2.0%20(45)&os_version=iOS%2018.1&device=iPhone16,2
    @MainActor
    static func url(slug: String) -> URL? {
        var components = URLComponents(string: "https://tontonbo.netlify.app/apps/\(slug)/support/")
        let info = Bundle.main.infoDictionary
        let version = info?["CFBundleShortVersionString"] as? String ?? "unknown"
        let build = info?["CFBundleVersion"] as? String ?? "unknown"
        components?.queryItems = [
            URLQueryItem(name: "app_version", value: "\(version) (\(build))"),
            URLQueryItem(name: "os_version", value: osVersion()),
            URLQueryItem(name: "device", value: deviceIdentifier()),
        ]
        // URLComponents は "+" をエンコードしないが、ページ側では "+" が空白として読まれるため明示的にエンコードする
        components?.percentEncodedQuery = components?.percentEncodedQuery?
            .replacingOccurrences(of: "+", with: "%2B")
        return components?.url
    }

    /// 例: "iOS 18.1"、"macOS 15.2.0"
    @MainActor
    private static func osVersion() -> String {
        #if os(iOS) || os(visionOS)
        return "\(UIDevice.current.systemName) \(UIDevice.current.systemVersion)"
        #else
        let v = ProcessInfo.processInfo.operatingSystemVersion
        return "macOS \(v.majorVersion).\(v.minorVersion).\(v.patchVersion)"
        #endif
    }

    /// 端末の機種 ID（例: iPhone は "iPhone16,2"、Mac は "Mac15,3"）
    private static func deviceIdentifier() -> String {
        #if os(macOS)
        var size = 0
        sysctlbyname("hw.model", nil, &size, nil, 0)
        var model = [CChar](repeating: 0, count: size)
        sysctlbyname("hw.model", &model, &size, nil, 0)
        return String(cString: model)
        #else
        var systemInfo = utsname()
        uname(&systemInfo)
        return withUnsafeBytes(of: &systemInfo.machine) { buffer in
            String(decoding: buffer.prefix(while: { $0 != 0 }), as: UTF8.self)
        }
        #endif
    }
}

// SwiftUI での使い方
// if let url = SupportPage.url(slug: "tekuru") {
//     Link("お問い合わせ", destination: url)
// }
```

## Netlify 側の設定

`netlify.toml` でビルドコマンド（`npm run build`）、公開ディレクトリ（`build/client`）、Node のバージョン、404 の扱いを設定しています。管理画面では次の作業が必要です。

1. **フォーム検出を有効にする**: Site configuration → Forms → **Enable form detection**。有効にした後のデプロイから、各アプリのフォーム（`support-{slug}`）が Forms の一覧に表示されます。表示されない場合は、有効化後にもう一度デプロイしてください。
2. **フォーム通知（メール）を設定する**: Site configuration → Notifications → Emails and webhooks → **Form submission notifications** → Add notification → Email notification。通知先のメールアドレスを入力し、フォームは「Any form」か、アプリごとのフォームを選びます。新しいアプリでサポートを有効にしたときは、「Any form」にしていない場合は通知の追加を忘れないでください。
3. （任意）Forms のスパムフィルター設定を確認する。フォームにはハニーポット（`bot-field`）を入れています。
4. デプロイ後に、末尾スラッシュなしの URL（例: `/about`）が `/about/` にリダイレクトされること、存在しない URL で 404 ページが表示されることを確認してください。

## ドメインを変えるとき

`src/site/config.ts` の `SITE_URL` だけを書き換えてください。canonical、OGP、sitemap.xml、robots.txt、構造化データの URL がすべて切り替わります。App Store Connect に登録したサポート URL・プライバシーポリシー URL・EULA も新しいドメインに更新し、旧ドメインからのリダイレクトを Netlify 側で設定してください。

## デザイン

旧サイトのデザインを引き継いでいます（`src/styles/global.css`）。

- 色: 水色 `#7acdee`（ブランドカラー）、`#2a3b47`（見出し・フッター）、`#697477`（本文）、`#fafaff`（薄い背景）
- フォント: Montserrat（英数字。`@fontsource/montserrat` で自前配信）＋日本語はシステムフォント
- トップの「HELLO.」とコーヒーカップ（`src/components/home/HelloHero.tsx`）。旧サイトの ScrollReveal と同じ動き（上から・右から 80px、2 秒）を CSS アニメーションで再現しているので、JavaScript が無効でも表示される。OS の「視差効果を減らす」設定では動かない
- 中央寄せで下に水色の線がある見出し、濃い色の 3 列のフッター。作品のカードは読みやすさを優先し、旧サイトの「CHECK!」タブや番号は付けず、枠線のシンプルなカードにしている

## クレジット

フォントは [Montserrat](https://fonts.google.com/specimen/Montserrat)（SIL Open Font License 1.1）を使用しています。

アイコンは [Remix Icon](https://remixicon.com)（Apache License 2.0）の SVG を使用しています（`src/components/iconPaths.ts`）。
