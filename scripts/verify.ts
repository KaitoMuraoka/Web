/**
 * ビルド結果（build/client）の検証。`npm run build` の後に `npm run verify` で実行する。
 *
 * - 作品データの検証（slug の重複・予約語との衝突など）
 * - 作品データから決まる全ページが、本文入りの静的 HTML として出力されていること
 * - スキル一覧に全スキルの名前と公開先へのリンクがあること（スキルの詳細ページが無いこと）
 * - サポートが有効なアプリのページに Netlify Forms のフォーム（support-{slug}）があること
 * - アプリ別のプライバシーポリシー・利用規約・使い方が出力され、本文がすべて HTML に含まれていること（JavaScript なしで読める）
 * - アプリの詳細ページの「サポート」欄から、生成したページへのリンクがあること
 * - 移行した文書とアプリの詳細ページに、移行元のサイト（閉鎖予定）へのリンクが残っていないこと
 * - 共通のプライバシーポリシーの本文と、各アプリのプライバシーポリシーへのリンクが HTML に含まれていること
 * - 0 件のプラットフォーム・カテゴリのページが出力されていないこと
 * - 「NEW」の表示期間の判定が正しく、静的 HTML に「NEW」が含まれていないこと（閲覧時にブラウザが判定する）
 * - 言語ごとに、ほかの言語版へのリンク（hreflang と切り替え）があり、サイト内リンクが同じ言語を指していること
 * - 英語のページに日本語が残っていないこと
 * - sitemap.xml / robots.txt / 404.html があること
 *
 * 失敗した項目があれば終了コード 1 で終わる。`TODO(owner)` が残っている箇所は警告として一覧表示する。
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { apps as appsByLocale, appsOfPlatform, skills as skillsByLocale } from "../src/content/catalog";
import { commonPrivacyPolicy as commonPrivacyPolicyByLocale } from "../src/content/privacy";
import { contactX as contactXByLocale } from "../src/content/profile";
import { PREFILL_FIELDS, SUPPORT_TYPES, supportFormName } from "../src/content/support";
import type { App, DocSection } from "../src/content/types";
import { messages } from "../src/i18n";
import { localeRedirectScript } from "../src/i18n/detect";
import { DEFAULT_LOCALE, LOCALES, localizePath, stripLocale, type Locale, type Localized } from "../src/i18n/locale";
import { appPlatforms, platformKeys } from "../src/platforms/registry";
import { APPLE_STANDARD_EULA_URL, SITE_URL, absoluteUrl } from "../src/site/config";
import { markdownLinks, markdownTexts } from "../src/site/markdown";
import { isNew } from "../src/site/newness";
import { getSitePages, type SitePage } from "../src/site/pages";
import { paths } from "../src/site/paths";
import { findContentErrors } from "../src/site/validate";

const ROOT = join(import.meta.dirname, "..");
const OUT_DIR = join(ROOT, "build", "client");
const PUBLIC_DIR = join(ROOT, "public");

const failures: string[] = [];
let passed = 0;

function check(condition: unknown, message: string): void {
  if (condition) passed++;
  else failures.push(message);
}

/** src/site/paths.ts の各関数が、その言語の URL を返すようにしたもの */
function localizedPaths(locale: Locale): typeof paths {
  return Object.fromEntries(
    Object.entries(paths).map(([key, build]) => [key, (arg: string) => localizePath(locale, (build as (arg: string) => string)(arg))]),
  ) as unknown as typeof paths;
}

/** React が HTML に出力するときと同じエスケープ */
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

function htmlPath(urlPath: string): string {
  return join(OUT_DIR, urlPath, "index.html");
}

function readPage(urlPath: string): string | undefined {
  const file = htmlPath(urlPath);
  return existsSync(file) ? readFileSync(file, "utf8") : undefined;
}

/** <main> の中身からタグを除いた本文 */
function mainText(html: string): string {
  const main = /<main[^>]*>([\s\S]*?)<\/main>/.exec(html)?.[1] ?? "";
  return main
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function includesText(html: string, text: string): boolean {
  return html.includes(escapeHtml(text));
}

/** 比較用に、空白をすべて取り除く */
function squash(text: string): string {
  return text.replace(/\s+/g, "");
}

/** <main> の本文から、タグを取り除いて（間に空白を入れずに）エンティティを戻したもの。空白は取り除く */
function mainPlainText(html: string): string {
  const main = /<main[^>]*>([\s\S]*?)<\/main>/.exec(html)?.[1] ?? "";
  return squash(
    main
      .replace(/<script[\s\S]*?<\/script>/g, "")
      .replace(/<span class="visually-hidden">[^<]*<\/span>/g, "")
      .replace(/<[^>]+>/g, "")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#x27;/g, "'")
      .replace(/&amp;/g, "&"),
  );
}

/** 文書の見出しと本文（Markdown を表示した文字）がすべてページに含まれているか。含まれていないものを返す */
function missingDocTexts(html: string, sections: readonly DocSection[]): string[] {
  const text = mainPlainText(html);
  const missing: string[] = [];
  for (const section of sections) {
    for (const fragment of [...(section.heading ? [section.heading] : []), ...markdownTexts(section.body)]) {
      if (!text.includes(squash(fragment))) missing.push(fragment);
    }
  }
  return missing;
}

/** 移行元のサイトのホスト名（文書の source から集める） */
const sourceHosts = new Set(
  LOCALES.flatMap((l) => appsByLocale[l]).flatMap((app) =>
    [app.privacy?.source, app.terms?.kind === "custom" ? app.terms.source : undefined, app.guide?.source]
      .filter((url): url is string => url !== undefined)
      .map((url) => new URL(url).host),
  ),
);

/**
 * 文書ページ（サポート・プライバシーポリシー・利用規約・使い方）の本文（<main>）に、移行元のサイトへのリンクが残っていないか。
 * フッターの SNS リンク（Qiita のプロフィールなど）は対象外。
 */
function checkNoSourceLinks(app: App, urlPath: string, html: string, sections: readonly DocSection[] = []): void {
  const main = /<main[^>]*>([\s\S]*?)<\/main>/.exec(html)?.[1] ?? "";
  for (const host of sourceHosts) {
    check(!main.includes(`//${host}`), `${urlPath}: 移行元のサイト（${host}）へのリンクが本文に残っています`);
    for (const section of sections) {
      for (const link of markdownLinks(section.body)) {
        check(!link.includes(host), `apps/${app.slug}: 「${section.heading}」に移行元のサイトへのリンク ${link} が残っています`);
      }
    }
  }
}

// ---------- 1. 作品データ ----------
const contentErrors = findContentErrors();
for (const e of contentErrors) failures.push(`作品データ: ${e}`);
if (contentErrors.length === 0) passed++;

for (const app of LOCALES.flatMap((l) => appsByLocale[l])) {
  for (const image of [app.thumbnail, ...app.screenshots, ...(app.platform === "ios" || app.platform === "macos" ? [app.icon] : [])]) {
    check(existsSync(join(PUBLIC_DIR, image)), `apps/${app.slug}: 画像 public${image} がありません`);
  }
}
for (const skill of skillsByLocale[DEFAULT_LOCALE]) {
  if (skill.icon) check(existsSync(join(PUBLIC_DIR, skill.icon)), `skills/${skill.slug}: 画像 public${skill.icon} がありません`);
}

if (!existsSync(OUT_DIR)) {
  console.error(`build/client がありません。先に npm run build を実行してください。`);
  process.exit(1);
}

/** 言語の対応（ほかの言語版へのリンク、サイト内リンクの言語、翻訳漏れ） */
function checkLanguage(page: SitePage, html: string): void {
  const basePath = stripLocale(page.path);
  check(html.includes(`<script>${localeRedirectScript}</script>`), `${page.path}: 言語を振り分けるスクリプトがありません`);
  if (page.inSitemap) {
    for (const l of LOCALES) {
      const href = absoluteUrl(localizePath(l, basePath));
      check(html.includes(`<link rel="alternate" hrefLang="${l}" href="${href}"/>`), `${page.path}: hreflang="${l}"（${href}）がありません`);
    }
  }
  if (page.inSitemap) {
    const href = absoluteUrl(localizePath("en", basePath));
    check(html.includes(`<link rel="alternate" hrefLang="x-default" href="${href}"/>`), `${page.path}: hreflang="x-default"（${href}）がありません`);
  }
  const switchTo = basePath === paths.notFound() ? paths.home() : basePath;
  for (const l of LOCALES.filter((l) => l !== page.locale)) {
    check(new RegExp(`<a[^>]*href="${localizePath(l, switchTo)}"[^>]*>`).test(html), `${page.path}: ${l} 版への切り替えリンクがありません`);
  }
  // hrefLang の付いたリンク（言語の切り替えと、翻訳から原文へのリンク）以外は、同じ言語のページへリンクする
  for (const [tag, href] of html.matchAll(/<(?:a|form)\b[^>]*?(?:href|action)="(\/[^"]*)"[^>]*>/g)) {
    if (tag.includes("hrefLang=")) continue;
    check(localizePath(page.locale, stripLocale(href)) === href, `${page.path}: ほかの言語のページ ${href} へリンクしています`);
  }
  if (page.locale === "en") {
    const text = html
      .replace(/<script[\s\S]*?<\/script>/g, "")
      .replace(/<a\b[^>]*lang="ja"[^>]*>[\s\S]*?<\/a>/g, "")
      // お問い合わせの種類は、送信される値だけ日本語（src/content/support.ts）
      .replace(/<option value="[^"]*"/g, "<option");
    const leftover = /[^<>"]{0,20}[\u3000-\u30ff\u4e00-\u9fff\uff01-\uff60][^<>"]{0,20}/.exec(text)?.[0];
    check(!leftover, `${page.path}: 英語のページに日本語が残っています: ${leftover}`);
  }
}

// ---------- 2. 全ページが本文入りで出力されていること ----------
for (const page of getSitePages()) {
  const html = readPage(page.path);
  check(html, `${page.path}: ${relative(ROOT, htmlPath(page.path))} が出力されていません`);
  if (!html) continue;
  check(html.includes(`<html lang="${page.locale}"`), `${page.path}: <html lang="${page.locale}"> がありません`);
  checkLanguage(page, html);
  check(/<title>[^<]+<\/title>/.test(html), `${page.path}: <title> がありません`);
  check(html.includes('name="description"'), `${page.path}: meta description がありません`);
  if (stripLocale(page.path) === paths.notFound()) {
    // 404 ページは存在しないすべての URL で返すので、canonical と og:url を出さない
    check(!html.includes(`rel="canonical"`), `${page.path}: 404 ページに canonical があります`);
    check(!html.includes(`property="og:url"`), `${page.path}: 404 ページに og:url があります`);
    check(html.includes(`name="robots" content="noindex"`), `${page.path}: 404 ページに noindex がありません`);
  } else {
    check(
      html.includes(`<link rel="canonical" href="${absoluteUrl(page.path)}"/>`),
      `${page.path}: canonical が ${absoluteUrl(page.path)} になっていません`,
    );
  }
  for (const prop of ["og:title", "og:description", "og:image", ...(stripLocale(page.path) === paths.notFound() ? [] : ["og:url"])]) {
    check(html.includes(`property="${prop}"`), `${page.path}: ${prop} がありません`);
  }
  check(mainText(html).length >= 40, `${page.path}: <main> に本文がありません（JavaScript なしで読めない可能性があります）`);
}

/** 共通のプライバシーポリシーに書いてあるべき、サポートフォームで受け取る情報 */
const supportFormItems: Localized<string[]> = {
  ja: ["メールアドレス", "お問い合わせの内容", "アプリのバージョン", "OS のバージョン", "端末の機種"],
  en: ["Email address", "Message", "App version", "OS version", "device model"],
};

// ---------- 3〜6 は言語ごとに確認する ----------
function checkLocale(locale: Locale): void {
  const apps = appsByLocale[locale];
  const skills = skillsByLocale[locale];
  const contactX = contactXByLocale[locale];
  const commonPrivacyPolicy = commonPrivacyPolicyByLocale[locale];
  const paths = localizedPaths(locale);
  const t = messages[locale];

  // ---------- 3. アプリの詳細ページ ----------
  for (const app of apps) {
    const html = readPage(paths.app(app.slug)) ?? "";
    check(includesText(html, app.name), `${paths.app(app.slug)}: アプリ名がありません`);
    check(includesText(html, app.tagline), `${paths.app(app.slug)}: 一言説明がありません`);
    check(html.includes("application/ld+json"), `${paths.app(app.slug)}: 構造化データ（JSON-LD）がありません`);
    check(
      html.includes(`property="og:image" content="${absoluteUrl(app.thumbnail)}"`),
      `${paths.app(app.slug)}: og:image がアプリのサムネイルになっていません`,
    );
    if (app.platform === "ios") {
      if (app.appStoreId) {
        check(
          html.includes(`<meta name="apple-itunes-app" content="app-id=${app.appStoreId}"/>`),
          `${paths.app(app.slug)}: Smart App Banner がありません`,
        );
      }
      if (app.distribution === "external" && app.externalUrl) {
        check(html.includes(`href="${app.externalUrl}"`) && includesText(html, t.app.officialSite), `${paths.app(app.slug)}: 公式サイトへの誘導がありません`);
      }
    }
    if (app.platform === "macos" && app.appStoreUrl) {
      check(
        html.includes(`href="${app.appStoreUrl}"`) && html.includes(`/badges/mac-app-store-${locale}.svg`),
        `${paths.app(app.slug)}: Mac App Store へのリンクがありません`,
      );
    }
    if (app.platform === "web" && app.url) {
      check(html.includes(`href="${app.url}"`) && includesText(html, t.app.openSite), `${paths.app(app.slug)}: 「サイトを開く」がありません`);
    }

    // 詳細ページの「サポート」欄から、生成したページへのリンクがあること
    const supportSection = /<section[^>]*aria-labelledby="app-support"[\s\S]*?<\/section>/.exec(html)?.[0] ?? "";
    const docPages: [boolean, string, string][] = [
      [Boolean(app.support), paths.appSupport(app.slug), "お問い合わせ"],
      [Boolean(app.privacy), paths.appPrivacy(app.slug), "プライバシーポリシー"],
      [Boolean(app.terms), paths.appTerms(app.slug), "利用規約"],
      [Boolean(app.guide), paths.appGuide(app.slug), "使い方"],
    ];
    for (const [enabled, docPath, label] of docPages) {
      if (enabled) {
        check(supportSection.includes(`href="${docPath}"`), `${paths.app(app.slug)}: 「サポート」欄に${label}（${docPath}）へのリンクがありません`);
      } else {
        check(!readPage(docPath), `${docPath}: 設定していないのに${label}のページが出力されています`);
      }
    }
    if (app.support || app.privacy || app.terms || app.guide) {
      // 旧サイト（移行元）は閉鎖予定なので、詳細ページの本文からリンクしない（フッターの SNS リンクは対象外）
      const detailMain = /<main[^>]*>([\s\S]*?)<\/main>/.exec(html)?.[1] ?? "";
      for (const host of sourceHosts) {
        check(!detailMain.includes(`//${host}`), `${paths.app(app.slug)}: 移行元のサイト（${host}）へのリンクが残っています`);
      }
      // 共通の /privacy/ と X は「サポート」欄に出さない（各アプリのページに置き換えた）
      check(!supportSection.includes(`href="${paths.privacy()}"`), `${paths.app(app.slug)}: 「サポート」欄に共通のプライバシーポリシーが残っています`);
    }

    // サポート
    if (app.support) {
      const supportPath = paths.appSupport(app.slug);
      const formName = supportFormName(app.slug);
      const s = readPage(supportPath) ?? "";
      check(s.includes(`<form`) && s.includes(`name="${formName}"`), `${supportPath}: <form name="${formName}"> がありません`);
      check(new RegExp(`<form[^>]*name="${formName}"[^>]*data-netlify="true"`).test(s), `${supportPath}: フォームに data-netlify="true" がありません`);
      check(new RegExp(`<form[^>]*method="POST"`).test(s), `${supportPath}: フォームが method="POST" になっていません`);
      check(s.includes(`netlify-honeypot="bot-field"`) && s.includes(`name="bot-field"`), `${supportPath}: ハニーポットがありません`);
      check(s.includes(`<input type="hidden" name="form-name" value="${formName}"/>`), `${supportPath}: hidden の form-name がありません`);
      check(s.includes(`action="${paths.appSupportThanks(app.slug)}"`), `${supportPath}: action が送信完了ページになっていません`);
      const emailInput = /<input[^>]*name="email"[^>]*>/.exec(s)?.[0] ?? "";
      check(emailInput.includes('type="email"') && emailInput.includes("required"), `${supportPath}: メールアドレス（必須）がありません`);
      const messageInput = /<textarea[^>]*name="message"[^>]*>/.exec(s)?.[0] ?? "";
      check(messageInput.includes("required"), `${supportPath}: 内容（必須）がありません`);
      for (const type of SUPPORT_TYPES) {
        check(s.includes(`<option value="${type.value}"`), `${supportPath}: お問い合わせの種類「${type.value}」がありません`);
      }
      for (const field of PREFILL_FIELDS) {
        check(new RegExp(`<input type="hidden" name="${field}"`).test(s), `${supportPath}: hidden 項目 ${field} がありません`);
      }
      for (const { q, a } of app.support.faq) {
        check(missingDocTexts(s, [{ heading: q, body: a }]).length === 0, `${supportPath}: FAQ「${q}」の本文がありません`);
      }
      if (app.privacy) check(s.includes(`href="${paths.appPrivacy(app.slug)}"`), `${supportPath}: アプリのプライバシーポリシーへのリンクがありません`);
      check(s.includes(`href="${contactX.url}"`), `${supportPath}: X へのリンクがありません`);
      checkNoSourceLinks(app, supportPath, s, app.support.faq.map(({ q, a }) => ({ heading: q, body: a })));

      const thanks = readPage(paths.appSupportThanks(app.slug)) ?? "";
      check(thanks, `${paths.appSupportThanks(app.slug)}: 送信完了ページがありません`);
      check(
        thanks.includes(`href="${paths.app(app.slug)}"`) && thanks.includes(`href="${paths.home()}"`),
        `${paths.appSupportThanks(app.slug)}: アプリのページとトップへ戻るリンクがありません`,
      );
    }

    // プライバシーポリシー・利用規約・使い方
    type Doc = { intro?: string; sections: readonly DocSection[]; footnote?: string; lastUpdated?: string; establishedAt?: string };
    const docs: [string, Doc | undefined][] = [
      [paths.appPrivacy(app.slug), app.privacy],
      [paths.appTerms(app.slug), app.terms?.kind === "custom" ? app.terms : undefined],
      [paths.appGuide(app.slug), app.guide],
    ];
    for (const [docPath, doc] of docs) {
      if (!doc) continue;
      const d = readPage(docPath) ?? "";
      // 前文と注記も本文として確認する（見出しなしの節として扱う）
      const allSections: DocSection[] = [
        ...(doc.intro ? [{ heading: "", body: doc.intro }] : []),
        ...doc.sections,
        ...(doc.footnote ? [{ heading: "", body: doc.footnote }] : []),
      ];
      const missing = missingDocTexts(d, allSections);
      check(missing.length === 0, `${docPath}: 本文の一部が HTML にありません: ${missing.slice(0, 3).join(" / ")}`);
      check(includesText(d, app.name), `${docPath}: アプリ名がありません`);
      if (doc.lastUpdated) check(d.includes(`dateTime="${doc.lastUpdated}"`), `${docPath}: 最終更新日がありません`);
      if (doc.establishedAt) check(d.includes(`dateTime="${doc.establishedAt}"`), `${docPath}: 制定日がありません`);
      if (app.support) check(d.includes(`href="${paths.appSupport(app.slug)}"`), `${docPath}: 末尾にサポートページへのリンクがありません`);
      checkNoSourceLinks(app, docPath, d, allSections);
    }
    if (app.terms?.kind === "apple-standard") {
      const eula = readPage(paths.appTerms(app.slug)) ?? "";
      check(eula.includes(`href="${APPLE_STANDARD_EULA_URL}"`), `${paths.appTerms(app.slug)}: Apple 標準 EULA へのリンクがありません`);
      check(eula.includes("Licensed Application End User License Agreement"), `${paths.appTerms(app.slug)}: Apple 標準 EULA が適用される旨がありません`);
    }
  }

  // ---------- 4. プラットフォーム別の一覧 ----------
  for (const p of platformKeys) {
    const listPath = paths.appsPlatform(appPlatforms[p].listPath);
    const html = readPage(listPath);
    const count = appsOfPlatform(p, locale).length;
    if (count > 0) {
      check(html, `${listPath}: 一覧ページがありません`);
      for (const app of appsOfPlatform(p, locale)) {
        check(html?.includes(`href="${paths.app(app.slug)}"`), `${listPath}: ${app.name} へのリンクがありません`);
      }
      check(readPage(paths.apps())?.includes(`href="${listPath}"`), `${paths.apps()}: 絞り込み ${listPath} へのリンクがありません`);
    } else {
      check(!html, `${listPath}: アプリが 0 件なのに一覧ページが出力されています`);
      check(!readPage(paths.apps())?.includes(`href="${listPath}"`), `${paths.apps()}: アプリが 0 件の ${listPath} が絞り込みに表示されています`);
    }
  }
  const appsHtml = readPage(paths.apps()) ?? "";
  for (const app of apps) {
    check(appsHtml.includes(`href="${paths.app(app.slug)}"`), `${paths.apps()}: ${app.name} へのリンクがありません`);
  }

  // ---------- 5. スキル ----------
  const skillsHtml = readPage(paths.skills());
  const homeHtml = readPage(paths.home()) ?? "";
  if (skills.length > 0) {
    const s = skillsHtml ?? "";
    check(skillsHtml, `${paths.skills()}: スキル一覧がありません`);
    for (const skill of skills) {
      check(includesText(s, skill.name), `${paths.skills()}: スキル「${skill.name}」の名前がありません`);
      check(s.includes(`href="${escapeHtml(skill.url)}"`), `${paths.skills()}: スキル「${skill.name}」の公開先 ${skill.url} へのリンクがありません`);
      check(s.includes(`id="${skill.slug}"`), `${paths.skills()}: スキル「${skill.name}」に id="${skill.slug}" がありません`);
    }
    check(s.includes('"@type":"ItemList"'), `${paths.skills()}: 構造化データ ItemList がありません`);
    check(homeHtml.includes(`href="${paths.skills()}"`), `/: Skills へのリンクがありません`);
  } else {
    check(!skillsHtml, `${paths.skills()}: スキルが 0 件なのに一覧ページが出力されています`);
    check(!homeHtml.includes(`href="${paths.skills()}"`), `/: スキルが 0 件なのに Skills が表示されています`);
  }
  // スキルには詳細ページを作らない
  const skillsDir = join(OUT_DIR, paths.skills());
  if (existsSync(skillsDir)) {
    const subdirs = readdirSync(skillsDir).filter((name) => statSync(join(skillsDir, name)).isDirectory());
    check(subdirs.length === 0, `${paths.skills()} 以下に詳細ページが出力されています: ${subdirs.join(", ")}`);
  }

  // ---------- 6. プライバシー・連絡手段 ----------
  const privacyHtml = readPage(paths.privacy()) ?? "";
  check(includesText(privacyHtml, commonPrivacyPolicy.intro), `${paths.privacy()}: プライバシーポリシーの本文がありません`);
  for (const section of commonPrivacyPolicy.sections) {
    check(includesText(privacyHtml, section.heading), `${paths.privacy()}: 見出し「${section.heading}」がありません`);
  }
  for (const app of apps.filter((a) => a.privacy)) {
    check(privacyHtml.includes(`href="${paths.appPrivacy(app.slug)}"`), `${paths.privacy()}: ${app.name} のプライバシーポリシーへのリンクがありません`);
  }
  for (const item of supportFormItems[locale]) {
    if (apps.some((a) => a.support)) check(privacyHtml.includes(item), `${paths.privacy()}: サポートフォームで受け取る情報「${item}」の記載がありません`);
  }
  const aboutHtml = readPage(paths.about()) ?? "";
  for (const app of apps.filter((a) => a.support)) {
    check(aboutHtml.includes(`href="${paths.appSupport(app.slug)}"`), `${paths.about()}: ${app.name} のサポートページへの案内がありません`);
  }
  check(!includesText(homeHtml + aboutHtml, t.contactNote.appsWithoutSupport), `トップ・/about/・フッターに古い案内（公式サイトか X）が残っています`);
  check(!existsSync(join(OUT_DIR, localizePath(locale, "/contact/"))), `/contact/ が出力されています（一般的なお問い合わせページは作らない）`);
  for (const page of [paths.home(), paths.about()]) {
    check(readPage(page)?.includes(`href="${contactX.url}"`), `${page}: X への案内がありません`);
  }
  check(/<footer[\s\S]*?href="https:\/\/x\.com\/Ktombow1110"[\s\S]*?<\/footer>/.test(homeHtml), `フッターに X への案内がありません`);
}
for (const locale of LOCALES) checkLocale(locale);

// ---------- NEW バッジ ----------
const newBadgeCases: [string, string, boolean][] = [
  ["2026-12-22", "2026-12-21T23:59:59+09:00", false],
  ["2026-12-22", "2026-12-22T00:00:00+09:00", true],
  ["2026-12-22", "2027-03-21T23:59:59+09:00", true],
  ["2026-12-22", "2027-03-22T00:00:00+09:00", false],
  // 3 か月後に同じ日が無いときは、その月の末日
  ["2026-11-30", "2027-02-27T23:59:59+09:00", true],
  ["2026-11-30", "2027-02-28T00:00:00+09:00", false],
];
for (const [addedAt, now, expected] of newBadgeCases) {
  check(isNew(addedAt, Date.parse(now)) === expected, `NEW: addedAt ${addedAt} の ${now} 時点の判定が ${expected} になっていません`);
}
for (const page of getSitePages()) {
  check(!readPage(page.path)?.includes("badge--new"), `${page.path}: 静的 HTML に NEW が含まれています（期間が過ぎても残る可能性があります）`);
}

// ---------- 7. Netlify 用のファイル ----------
for (const l of LOCALES) {
  const file = localizePath(l, "/404.html");
  check(existsSync(join(OUT_DIR, file)), `${file} がありません`);
}
const sitemap = existsSync(join(OUT_DIR, "sitemap.xml")) ? readFileSync(join(OUT_DIR, "sitemap.xml"), "utf8") : "";
check(sitemap, `sitemap.xml がありません`);
for (const page of getSitePages().filter((p) => p.inSitemap)) {
  check(sitemap.includes(`<loc>${absoluteUrl(page.path)}</loc>`), `sitemap.xml に ${page.path} がありません`);
}
const robots = existsSync(join(OUT_DIR, "robots.txt")) ? readFileSync(join(OUT_DIR, "robots.txt"), "utf8") : "";
check(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`), `robots.txt に sitemap の URL がありません`);

// ---------- 結果 ----------
const todos: string[] = [];
function collectTodos(dir: string): void {
  for (const name of readdirSync(dir)) {
    const file = join(dir, name);
    if (statSync(file).isDirectory()) collectTodos(file);
    else if (name.endsWith(".html")) {
      const count = readFileSync(file, "utf8").split("TODO(owner)").length - 1;
      if (count > 0) todos.push(`${relative(OUT_DIR, file)}（${count} 件）`);
    }
  }
}
collectTodos(OUT_DIR);
if (todos.length > 0) {
  console.warn(`⚠️  TODO(owner) が残っているページ（公開前にオーナーが埋めること）:\n${todos.map((t) => `   - ${t}`).join("\n")}\n`);
}

if (failures.length > 0) {
  console.error(`❌ verify: ${failures.length} 件の失敗（成功 ${passed} 件）\n${failures.map((f) => `   - ${f}`).join("\n")}`);
  process.exit(1);
}
console.log(`✅ verify: ${passed} 件のチェックにすべて成功しました（アプリ ${appsByLocale[DEFAULT_LOCALE].length} 件、スキル ${skillsByLocale[DEFAULT_LOCALE].length} 件、${LOCALES.length} 言語）`);
