import type { ComponentType } from "react";
import { NotFound } from "../components/NotFound";
import { findApp } from "../content/catalog";
import type { App } from "../content/types";
import { platformOf } from "../platforms/registry";
import type { PlatformInfo } from "../platforms/types";
import { absoluteUrl } from "../site/config";
import { notFoundMeta, pageMeta } from "../site/meta";
import { paths } from "../site/paths";
import type { Route } from "./+types/app-detail";

export const meta = ({ params }: Route.MetaArgs) => {
  const app = findApp(params.slug);
  if (!app) return notFoundMeta();
  const platform = platformOf(app);
  const extraMeta = platform.extraMeta as ((app: App) => ReturnType<typeof notFoundMeta>) | undefined;
  const structuredData = platform.structuredData as (app: App, url: string) => Record<string, unknown>;
  return pageMeta({
    title: `${app.name}（${platform.listTitle}）`,
    description: `${app.name}：${app.tagline}`,
    path: paths.app(app.slug),
    image: app.thumbnail,
    jsonLd: structuredData(app, absoluteUrl(paths.app(app.slug))),
    extra: extraMeta?.(app) ?? [],
  });
};

export default function AppDetailRoute({ params }: Route.ComponentProps) {
  const app = findApp(params.slug);
  if (!app) return <NotFound />;
  const { label, listPath, listTitle, Detail } = platformOf(app);
  const DetailComponent = Detail as ComponentType<{ app: App; platform: PlatformInfo }>;
  return (
    <div className="container page">
      <DetailComponent app={app} platform={{ label, listPath, listTitle }} />
    </div>
  );
}
