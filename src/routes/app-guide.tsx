import { LegalDocument } from "../components/LegalDocument";
import { NotFound } from "../components/NotFound";
import { findApp } from "../content/catalog";
import { messages, useLocale, useMessages } from "../i18n";
import { localeFromPath } from "../i18n/locale";
import { notFoundMeta, pageMeta } from "../site/meta";
import { paths } from "../site/paths";
import type { Route } from "./+types/app-guide";

/** アプリの使い方（src/content/apps/*.ts の guide） */

export const meta = ({ params, location }: Route.MetaArgs) => {
  const locale = localeFromPath(location.pathname);
  const t = messages[locale];
  const app = findApp(params.slug, locale);
  if (!app?.guide) return notFoundMeta(locale);
  return pageMeta({
    locale,
    title: t.doc.guideTitle(app.name),
    description: t.doc.guideDescription(app.name),
    path: paths.appGuide(app.slug),
    image: app.thumbnail,
  });
};

export default function AppGuideRoute({ params }: Route.ComponentProps) {
  const t = useMessages();
  const locale = useLocale();
  const app = findApp(params.slug, locale);
  if (!app?.guide) return <NotFound />;
  return <LegalDocument app={app} title={t.guide} sections={app.guide.sections} />;
}
