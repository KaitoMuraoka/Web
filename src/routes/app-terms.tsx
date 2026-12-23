import { LegalDocument } from "../components/LegalDocument";
import { NotFound } from "../components/NotFound";
import { findApp } from "../content/catalog";
import { messages, useLocale, useMessages } from "../i18n";
import { localeFromPath } from "../i18n/locale";
import { notFoundMeta, pageMeta } from "../site/meta";
import { paths } from "../site/paths";
import type { Route } from "./+types/app-terms";

/*
 * アプリ別の利用規約（src/content/apps/*.ts の terms）。
 * - apple-standard: Apple の標準 EULA が適用される旨とリンクだけを載せる（Apple の文面は転載しない）
 * - custom: アプリ独自の利用規約
 * ⚠️ 法的な文面は、オーナーが確認するまで下書き扱いです。
 */

export const meta = ({ params, location }: Route.MetaArgs) => {
  const locale = localeFromPath(location.pathname);
  const t = messages[locale];
  const app = findApp(params.slug, locale);
  if (!app?.terms) return notFoundMeta(locale);
  return pageMeta({
    locale,
    title: t.doc.termsTitle(app.name),
    description: t.doc.termsDescription(app.name),
    path: paths.appTerms(app.slug),
  });
};

export default function AppTermsRoute({ params }: Route.ComponentProps) {
  const t = useMessages();
  const locale = useLocale();
  const app = findApp(params.slug, locale);
  if (!app?.terms) return <NotFound />;
  const { terms } = app;
  if (terms.kind === "custom") {
    return (
      <LegalDocument
        app={app}
        title={t.terms}
        establishedAt={terms.establishedAt}
        lastUpdated={terms.lastUpdated}
        intro={terms.intro}
        sections={terms.sections}
        footnote={terms.footnote}
      />
    );
  }
  return (
    <LegalDocument app={app} title={t.terms}>
      <section className="doc__section">{t.doc.appleEula(app.name)}</section>
    </LegalDocument>
  );
}
