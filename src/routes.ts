import { index, route, type RouteConfig, type RouteConfigEntry } from "@react-router/dev/routes";
import { DEFAULT_LOCALE, LOCALES, localizePath, type Locale } from "./i18n/locale";
import { appPlatforms, platformKeys } from "./platforms/registry";

/**
 * ルート定義。どのパスを静的 HTML として出力するかは src/site/pages.ts（作品データから自動生成）が決める。
 * /apps/ios/ などプラットフォーム別の一覧はレジストリから作る。静的なセグメントは :slug より優先される。
 *
 * 同じルートを言語ごとに登録する。日本語は接頭辞なし、英語は /en/ 以下（src/i18n/locale.ts）。
 * ルートモジュールは共通で、表示する言語は URL から決める。ID の重複を避けるため、英語のルートの ID には "en/" が付く。
 */
const localizedRoutes = (locale: Locale): RouteConfigEntry[] => {
  const id = (name: string) => ({ id: locale === DEFAULT_LOCALE ? name : `${locale}/${name}` });
  const at = (path: string) => localizePath(locale, `/${path}`).slice(1);
  const page = (path: string, name: string) => route(at(path), `routes/${name}.tsx`, id(`routes/${name}`));
  return [
    locale === DEFAULT_LOCALE ? index("routes/home.tsx") : route(locale, "routes/home.tsx", id("routes/home")),
    route(at("apps"), "routes/apps.tsx", id("apps")),
    ...platformKeys.map((p) => route(at(`apps/${appPlatforms[p].listPath}`), "routes/apps.tsx", id(`apps-${p}`))),
    page("apps/:slug", "app-detail"),
    page("apps/:slug/support", "app-support"),
    page("apps/:slug/support/thanks", "app-support-thanks"),
    page("apps/:slug/privacy", "app-privacy"),
    page("apps/:slug/terms", "app-terms"),
    page("apps/:slug/guide", "app-guide"),
    page("skills", "skills"),
    page("privacy", "privacy"),
    page("about", "about"),
    // /404/ と、存在しないすべてのパス
    page("*", "not-found"),
  ];
};

export default LOCALES.flatMap(localizedRoutes) satisfies RouteConfig;
