/**
 * `react-router build` の後に実行する処理。
 *   - sitemap.xml と robots.txt を作品データから生成する
 *   - /404/index.html を Netlify が自動で使う /404.html にコピーする
 *   - SPA 用のフォールバック HTML を削除する（全ページをプリレンダリングしているので不要）
 */
import { copyFileSync, existsSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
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

const notFoundHtml = join(OUT_DIR, paths.notFound(), "index.html");
if (!existsSync(notFoundHtml)) throw new Error(`${notFoundHtml} がありません`);
copyFileSync(notFoundHtml, join(OUT_DIR, "404.html"));

rmSync(join(OUT_DIR, "__spa-fallback.html"), { force: true });

console.log(`postbuild: sitemap.xml（${urls.length} 件）、robots.txt、404.html を出力しました`);
