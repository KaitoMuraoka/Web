/**
 * `react-router build` の後に実行する処理。
 *   - sitemap.xml と robots.txt を作品データから生成する
 *   - /404/index.html を /404.html に、/en/404/index.html を /en/404.html にコピーする（netlify.toml から参照）
 *   - SPA 用のフォールバック HTML を削除する（全ページをプリレンダリングしているので不要）
 */
import { copyFileSync, existsSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { LOCALES, localizePath } from "../src/i18n/locale";
import { absoluteUrl } from "../src/site/config";
import { getSitePages } from "../src/site/pages";
import { paths } from "../src/site/paths";

const OUT_DIR = join(import.meta.dirname, "..", "build", "client");

function escapeXml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const urls = getSitePages()
  .filter((page) => page.inSitemap)
  .map((page) => `  <url><loc>${escapeXml(absoluteUrl(page.path))}</loc></url>`);

writeFileSync(
  join(OUT_DIR, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
);

writeFileSync(join(OUT_DIR, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl("/sitemap.xml")}\n`);

for (const locale of LOCALES) {
  const notFoundHtml = join(OUT_DIR, localizePath(locale, paths.notFound()), "index.html");
  if (!existsSync(notFoundHtml)) throw new Error(`${notFoundHtml} がありません`);
  copyFileSync(notFoundHtml, join(OUT_DIR, localizePath(locale, "/404.html")));
}

rmSync(join(OUT_DIR, "__spa-fallback.html"), { force: true });

console.log(`postbuild: sitemap.xml（${urls.length} 件）、robots.txt、404.html を出力しました`);
