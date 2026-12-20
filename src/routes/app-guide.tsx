import { LegalDocument } from "../components/LegalDocument";
import { NotFound } from "../components/NotFound";
import { findApp } from "../content/catalog";
import { notFoundMeta, pageMeta } from "../site/meta";
import { paths } from "../site/paths";
import type { Route } from "./+types/app-guide";

/** アプリの使い方（src/content/apps/*.ts の guide） */

export const meta = ({ params }: Route.MetaArgs) => {
  const app = findApp(params.slug);
  if (!app?.guide) return notFoundMeta();
  return pageMeta({
    title: `${app.name} の使い方`,
    description: `${app.name} の使い方です。`,
    path: paths.appGuide(app.slug),
    image: app.thumbnail,
  });
};

export default function AppGuideRoute({ params }: Route.ComponentProps) {
  const app = findApp(params.slug);
  if (!app?.guide) return <NotFound />;
  return <LegalDocument app={app} title="使い方" sections={app.guide.sections} />;
}
