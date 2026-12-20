import { LegalDocument } from "../components/LegalDocument";
import { NotFound } from "../components/NotFound";
import { findApp } from "../content/catalog";
import { notFoundMeta, pageMeta } from "../site/meta";
import { paths } from "../site/paths";
import type { Route } from "./+types/app-privacy";

/*
 * アプリ別のプライバシーポリシー（本文は src/content/apps/*.ts の privacy）。
 * ⚠️ 法的な文面は、オーナーが確認するまで下書き扱いです。
 */

export const meta = ({ params }: Route.MetaArgs) => {
  const app = findApp(params.slug);
  if (!app?.privacy) return notFoundMeta();
  return pageMeta({
    title: `${app.name} プライバシーポリシー`,
    description: `${app.name} のプライバシーポリシーです。アプリが扱う情報とその使い道を説明しています。`,
    path: paths.appPrivacy(app.slug),
  });
};

export default function AppPrivacyRoute({ params }: Route.ComponentProps) {
  const app = findApp(params.slug);
  if (!app?.privacy) return <NotFound />;
  const { privacy } = app;
  return (
    <LegalDocument
      app={app}
      title="プライバシーポリシー"
      establishedAt={privacy.establishedAt}
      lastUpdated={privacy.lastUpdated}
      intro={privacy.intro}
      sections={privacy.sections}
      footnote={privacy.footnote}
    />
  );
}
