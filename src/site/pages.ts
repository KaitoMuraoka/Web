import { apps, appsOfPlatform, hasSkills } from "../content/catalog";
import type { AppPlatform } from "../content/types";
import { appPlatforms, platformKeys } from "../platforms/registry";
import { paths } from "./paths";

/** アプリが 1 件以上あるプラットフォーム（レジストリの登録順） */
export function platformsWithApps(): AppPlatform[] {
  return platformKeys.filter((p) => appsOfPlatform(p).length > 0);
}

export type SitePage = {
  path: string;
  /** sitemap.xml に載せるか（送信完了ページや 404 は載せない） */
  inSitemap: boolean;
};

/** 作品データから、出力するすべてのページを列挙する */
export function getSitePages(): SitePage[] {
  const pages: SitePage[] = [
    { path: paths.home(), inSitemap: true },
    { path: paths.apps(), inSitemap: true },
    ...platformsWithApps().map((p) => ({ path: paths.appsPlatform(appPlatforms[p].listPath), inSitemap: true })),
  ];
  for (const app of apps) {
    pages.push({ path: paths.app(app.slug), inSitemap: true });
    if (app.support) {
      pages.push({ path: paths.appSupport(app.slug), inSitemap: true });
      pages.push({ path: paths.appSupportThanks(app.slug), inSitemap: false });
    }
    if (app.privacy) pages.push({ path: paths.appPrivacy(app.slug), inSitemap: true });
    if (app.terms) pages.push({ path: paths.appTerms(app.slug), inSitemap: true });
    if (app.guide) pages.push({ path: paths.appGuide(app.slug), inSitemap: true });
  }
  if (hasSkills()) pages.push({ path: paths.skills(), inSitemap: true });
  pages.push(
    { path: paths.privacy(), inSitemap: true },
    { path: paths.about(), inSitemap: true },
    { path: paths.notFound(), inSitemap: false },
  );
  return pages;
}

/** React Router の prerender に渡すパス（末尾スラッシュなし。出力は <path>/index.html になる） */
export function getPrerenderPaths(): string[] {
  return getSitePages().map(({ path }) => (path === "/" ? "/" : path.replace(/\/$/, "")));
}
