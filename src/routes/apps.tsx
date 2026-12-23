import { useLocation } from "react-router";
import { AppGrid } from "../components/AppCard";
import { Link } from "../components/LocaleLink";
import { NotFound } from "../components/NotFound";
import { PageHeader } from "../components/PageHeader";
import { apps as allApps, appsOfPlatform } from "../content/catalog";
import type { AppPlatform } from "../content/types";
import { messages, useLocale, useMessages } from "../i18n";
import { localeFromPath, stripLocale } from "../i18n/locale";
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
  const segment = stripLocale(pathname).split("/").filter(Boolean)[1];
  if (!segment) return undefined; // /apps/
  return platformByListPath(segment) ?? null;
}

export const meta = ({ location }: Route.MetaArgs) => {
  const locale = localeFromPath(location.pathname);
  const t = messages[locale];
  const platform = platformFromPath(location.pathname);
  if (platform === null || (platform && appsOfPlatform(platform).length === 0)) return notFoundMeta(locale);
  if (!platform) {
    return pageMeta({ locale, title: "Apps", description: t.apps.description, path: paths.apps() });
  }
  const def = appPlatforms[platform];
  return pageMeta({
    locale,
    title: `${def.listTitle[locale]} | Apps`,
    description: t.apps.platformDescription(def.listTitle[locale]),
    path: paths.appsPlatform(def.listPath),
  });
};

export default function AppsRoute() {
  const t = useMessages();
  const locale = useLocale();
  const apps = allApps[locale];
  const { pathname } = useLocation();
  const platform = platformFromPath(pathname);
  if (platform === null) return <NotFound />;
  const list = platform ? appsOfPlatform(platform, locale) : apps;
  if (platform && list.length === 0) return <NotFound />;
  const filters = platformsWithApps();

  return (
    <div className="tinted">
      <div className="container page">
        <PageHeader title={platform ? appPlatforms[platform].listTitle[locale] : "Apps"} lead={<p>{t.apps.lead}</p>} />
        {filters.length > 0 && (
          <nav className="filter" aria-label={t.apps.filterLabel}>
            <ul className="filter__list">
              <li>
                <Link to={paths.apps()} className="filter__link" aria-current={platform ? undefined : "page"}>
                  {t.apps.all}<span className="filter__count">{apps.length}</span>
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
