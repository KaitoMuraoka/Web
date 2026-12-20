/**
 * ビルド結果（build/client）の検証。`npm run build` の後に `npm run verify` で実行する。
 *
 * - 作品データの検証（slug の重複・予約語との衝突など）
 * - 作品データから決まる全ページが、本文入りの静的 HTML として出力されていること
 * - スキル一覧に全スキルの名前と公開先へのリンクがあること（スキルの詳細ページが無いこと）
 * - サポートが有効なアプリのページに Netlify Forms のフォームがあること
 * - プライバシーポリシーの本文が HTML に含まれていること
 * - 0 件のプラットフォーム・カテゴリのページが出力されていないこと
 * - sitemap.xml / robots.txt / 404.html があること
 *
 * 失敗した項目があれば終了コード 1 で終わる。`TODO(owner)` が残っている箇所は警告として一覧表示する。
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { apps, appsOfPlatform, skills } from "../src/content/catalog";
import { commonPrivacyPolicy } from "../src/content/privacy";
import { contactX } from "../src/content/profile";
import { appPlatforms, platformKeys } from "../src/platforms/registry";
import { SITE_URL, absoluteUrl } from "../src/site/config";
import { getSitePages } from "../src/site/pages";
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

// ---------- 1. 作品データ ----------
const contentErrors = findContentErrors();
for (const e of contentErrors) failures.push(`作品データ: ${e}`);
if (contentErrors.length === 0) passed++;

for (const app of apps) {
  for (const image of [app.thumbnail, ...app.screenshots, ...(app.platform === "ios" || app.platform === "macos" ? [app.icon] : [])]) {
    check(existsSync(join(PUBLIC_DIR, image)), `apps/${app.slug}: 画像 public${image} がありません`);
  }
}
for (const skill of skills) {
  if (skill.icon) check(existsSync(join(PUBLIC_DIR, skill.icon)), `skills/${skill.slug}: 画像 public${skill.icon} がありません`);
}

if (!existsSync(OUT_DIR)) {
  console.error(`build/client がありません。先に npm run build を実行してください。`);
  process.exit(1);
}

// ---------- 2. 全ページが本文入りで出力されていること ----------
for (const page of getSitePages()) {
  const html = readPage(page.path);
  check(html, `${page.path}: ${relative(ROOT, htmlPath(page.path))} が出力されていません`);
  if (!html) continue;
  check(html.includes('<html lang="ja"'), `${page.path}: <html lang="ja"> がありません`);
  check(/<title>[^<]+<\/title>/.test(html), `${page.path}: <title> がありません`);
  check(html.includes('name="description"'), `${page.path}: meta description がありません`);
  if (page.path === paths.notFound()) {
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
  for (const prop of ["og:title", "og:description", "og:image", ...(page.path === paths.notFound() ? [] : ["og:url"])]) {
    check(html.includes(`property="${prop}"`), `${page.path}: ${prop} がありません`);
  }
  check(mainText(html).length >= 40, `${page.path}: <main> に本文がありません（JavaScript なしで読めない可能性があります）`);
}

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
      check(html.includes(`href="${app.externalUrl}"`) && html.includes("公式サイトへ"), `${paths.app(app.slug)}: 公式サイトへの誘導がありません`);
    }
  }
  if (app.platform === "macos" && app.appStoreUrl) {
    check(
      html.includes(`href="${app.appStoreUrl}"`) && html.includes("/badges/mac-app-store-ja.svg"),
      `${paths.app(app.slug)}: Mac App Store へのリンクがありません`,
    );
  }
  if (app.platform === "web" && app.url) {
    check(html.includes(`href="${app.url}"`) && html.includes("サイトを開く"), `${paths.app(app.slug)}: 「サイトを開く」がありません`);
  }

  // サポート
  const supportHtml = readPage(paths.appSupport(app.slug));
  if (app.support) {
    const formName = `support-${app.slug}`;
    const s = supportHtml ?? "";
    check(s.includes(`<form`) && s.includes(`name="${formName}"`), `${paths.appSupport(app.slug)}: <form name="${formName}"> がありません`);
    check(new RegExp(`<form[^>]*name="${formName}"[^>]*data-netlify="true"`).test(s), `${paths.appSupport(app.slug)}: フォームに data-netlify="true" がありません`);
    check(s.includes(`netlify-honeypot="bot-field"`) && s.includes(`name="bot-field"`), `${paths.appSupport(app.slug)}: ハニーポットがありません`);
    check(
      s.includes(`<input type="hidden" name="form-name" value="${formName}"/>`),
      `${paths.appSupport(app.slug)}: hidden の form-name がありません`,
    );
    check(s.includes(`action="${paths.appSupportThanks(app.slug)}"`), `${paths.appSupport(app.slug)}: action が送信完了ページになっていません`);
    for (const field of ["email", "type", "message", "app_version", "os_version", "device"]) {
      check(s.includes(`name="${field}"`), `${paths.appSupport(app.slug)}: 項目 ${field} がありません`);
    }
    check(existsSync(htmlPath(paths.appSupportThanks(app.slug))), `${paths.appSupportThanks(app.slug)}: 送信完了ページがありません`);
  } else {
    check(!supportHtml, `${paths.appSupport(app.slug)}: support を設定していないのにサポートページがあります`);
  }

  // アプリ別プライバシー
  const privacyHtml = readPage(paths.appPrivacy(app.slug));
  if (app.privacy) {
    const p = privacyHtml ?? "";
    check(includesText(p, commonPrivacyPolicy.intro), `${paths.appPrivacy(app.slug)}: 共通の方針の本文がありません`);
    for (const item of app.privacy.dataCollected) {
      check(includesText(p, item), `${paths.appPrivacy(app.slug)}: dataCollected「${item}」がありません`);
    }
  } else {
    check(!privacyHtml, `${paths.appPrivacy(app.slug)}: privacy を設定していないのにプライバシーページがあります`);
  }
}

// ---------- 4. プラットフォーム別の一覧 ----------
for (const p of platformKeys) {
  const listPath = paths.appsPlatform(appPlatforms[p].listPath);
  const html = readPage(listPath);
  const count = appsOfPlatform(p).length;
  if (count > 0) {
    check(html, `${listPath}: 一覧ページがありません`);
    for (const app of appsOfPlatform(p)) {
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
const skillsDir = join(OUT_DIR, "skills");
if (existsSync(skillsDir)) {
  const subdirs = readdirSync(skillsDir).filter((name) => statSync(join(skillsDir, name)).isDirectory());
  check(subdirs.length === 0, `/skills/ 以下に詳細ページが出力されています: ${subdirs.join(", ")}`);
}

// ---------- 6. プライバシー・連絡手段 ----------
const privacyHtml = readPage(paths.privacy()) ?? "";
check(includesText(privacyHtml, commonPrivacyPolicy.intro), `${paths.privacy()}: プライバシーポリシーの本文がありません`);
for (const section of commonPrivacyPolicy.sections) {
  check(includesText(privacyHtml, section.heading), `${paths.privacy()}: 見出し「${section.heading}」がありません`);
}
check(!existsSync(join(OUT_DIR, "contact")), `/contact/ が出力されています（一般的なお問い合わせページは作らない）`);
for (const page of [paths.home(), paths.about()]) {
  check(readPage(page)?.includes(`href="${contactX.url}"`), `${page}: X への案内がありません`);
}
check(/<footer[\s\S]*?href="https:\/\/x\.com\/Ktombow1110"[\s\S]*?<\/footer>/.test(homeHtml), `フッターに X への案内がありません`);

// ---------- 7. Netlify 用のファイル ----------
check(existsSync(join(OUT_DIR, "404.html")), `404.html がありません`);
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
console.log(`✅ verify: ${passed} 件のチェックにすべて成功しました（アプリ ${apps.length} 件、スキル ${skills.length} 件）`);
