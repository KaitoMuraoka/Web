import type { ComponentType } from "react";
import { NotFound } from "../components/NotFound";
import { findApp } from "../content/catalog";
import type { App } from "../content/types";
import { platformOf } from "../platforms/registry";
import type { PlatformInfo } from "../platforms/types";
import { absoluteUrl } from "../site/config";
import { messages, useLocale } from "../i18n";
import { localeFromPath, localizePath, type Locale } from "../i18n/locale";
import { notFoundMeta, pageMeta } from "../site/meta";
import { paths } from "../site/paths";
import type { Route } from "./+types/app-detail";

export const meta = ({ params, location }: Route.MetaArgs) => {
  const locale = localeFromPath(location.pathname);
  const t = messages[locale];
  const app = findApp(params.slug, locale);
  if (!app) return notFoundMeta(locale);
  const platform = platformOf(app);
  const extraMeta = platform.extraMeta as ((app: App) => ReturnType<typeof notFoundMeta>) | undefined;
  const structuredData = platform.structuredData as (app: App, url: string, locale: Locale) => Record<string, unknown>;
  return pageMeta({
    locale,
    title: t.withNote(app.name, platform.listTitle[locale]),
    description: t.app.description(app.name, app.tagline),
    path: paths.app(app.slug),
    image: app.thumbnail,
    jsonLd: structuredData(app, absoluteUrl(localizePath(locale, paths.app(app.slug))), locale),
    extra: extraMeta?.(app) ?? [],
  });
};

export default function AppDetailRoute({ params }: Route.ComponentProps) {
  const locale = useLocale();
  const app = findApp(params.slug, locale);
  if (!app) return <NotFound />;
  const { label, listPath, listTitle, Detail } = platformOf(app);
  const DetailComponent = Detail as ComponentType<{ app: App; platform: PlatformInfo }>;
  return (
    <div className="container page">
      <DetailComponent app={app} platform={{ label, listPath, listTitle }} />
    </div>
  );
}
