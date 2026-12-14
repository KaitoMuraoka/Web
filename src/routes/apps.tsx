import { Link, useLocation } from "react-router";
import { AppGrid } from "../components/AppCard";
import { NotFound } from "../components/NotFound";
import { PageHeader } from "../components/PageHeader";
import { apps, appsOfPlatform } from "../content/catalog";
import type { AppPlatform } from "../content/types";
import { appPlatforms, platformByListPath } from "../platforms/registry";
import { notFoundMeta, pageMeta } from "../site/meta";
import { platformsWithApps } from "../site/pages";
import { paths } from "../site/paths";
import type { Route } from "./+types/apps";

/**
 * /apps/ と、プラットフォーム別の一覧（/apps/ios/ など）。
 * routes.ts でプラットフォームごとに同じモジュールを登録しており、URL からプラットフォームを決める。
 */
function platformFromPath(pathname: string): AppPlatform | undefined | null {
  const segment = pathname.split("/").filter(Boolean)[1];
  if (!segment) return undefined; // /apps/
  return platformByListPath(segment) ?? null;
}

export const meta = ({ location }: Route.MetaArgs) => {
  const platform = platformFromPath(location.pathname);
  if (platform === null || (platform && appsOfPlatform(platform).length === 0)) return notFoundMeta();
  if (!platform) {
    return pageMeta({ title: "Apps", description: "とんとんぼが作ったアプリ（iOS アプリ・Web アプリ）の一覧です。", path: paths.apps() });
  }
  const def = appPlatforms[platform];
  return pageMeta({
    title: `${def.listTitle} | Apps`,
    description: `とんとんぼが作った${def.listTitle}の一覧です。`,
    path: paths.appsPlatform(def.listPath),
  });
};

export default function AppsRoute() {
  const { pathname } = useLocation();
  const platform = platformFromPath(pathname);
  if (platform === null) return <NotFound />;
  const list = platform ? appsOfPlatform(platform) : apps;
  if (platform && list.length === 0) return <NotFound />;
  const filters = platformsWithApps();

  return (
    <div className="tinted">
      <div className="container page">
        <PageHeader title={platform ? appPlatforms[platform].listTitle : "Apps"} lead={<p>個人で開発・公開しているアプリです。</p>} />
        {filters.length > 0 && (
          <nav className="filter" aria-label="プラットフォームで絞り込む">
            <ul className="filter__list">
              <li>
                <Link to={paths.apps()} className="filter__link" aria-current={platform ? undefined : "page"}>
                  すべて<span className="filter__count">{apps.length}</span>
                </Link>
              </li>
              {filters.map((p) => (
                <li key={p}>
                  <Link
                    to={paths.appsPlatform(appPlatforms[p].listPath)}
                    className="filter__link"
                    aria-current={platform === p ? "page" : undefined}
                  >
                    {appPlatforms[p].label}
                    <span className="filter__count">{appsOfPlatform(p).length}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <AppGrid apps={list} headingLevel={2} />
      </div>
    </div>
  );
}
