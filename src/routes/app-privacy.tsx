import { LegalDocument } from "../components/LegalDocument";
import { NotFound } from "../components/NotFound";
import { findApp } from "../content/catalog";
import { messages, useLocale, useMessages } from "../i18n";
import { localeFromPath } from "../i18n/locale";
import { notFoundMeta, pageMeta } from "../site/meta";
import { paths } from "../site/paths";
import type { Route } from "./+types/app-privacy";

/*
 * アプリ別のプライバシーポリシー（本文は src/content/apps/*.ts の privacy）。
 * ⚠️ 法的な文面は、オーナーが確認するまで下書き扱いです。
 */

export const meta = ({ params, location }: Route.MetaArgs) => {
  const locale = localeFromPath(location.pathname);
  const t = messages[locale];
  const app = findApp(params.slug, locale);
  if (!app?.privacy) return notFoundMeta(locale);
  return pageMeta({
    locale,
    title: t.doc.privacyTitle(app.name),
    description: t.doc.privacyDescription(app.name),
    path: paths.appPrivacy(app.slug),
  });
};

export default function AppPrivacyRoute({ params }: Route.ComponentProps) {
  const t = useMessages();
  const locale = useLocale();
  const app = findApp(params.slug, locale);
  if (!app?.privacy) return <NotFound />;
  const { privacy } = app;
  return (
    <LegalDocument
      app={app}
      title={t.privacyPolicy}
      establishedAt={privacy.establishedAt}
      lastUpdated={privacy.lastUpdated}
      intro={privacy.intro}
      sections={privacy.sections}
      footnote={privacy.footnote}
      originalPath={privacy.isTranslation ? paths.appPrivacy(app.slug) : undefined}
    />
  );
}
