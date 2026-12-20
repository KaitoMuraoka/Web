import { ExternalLink } from "../components/ExternalLink";
import { LegalDocument } from "../components/LegalDocument";
import { NotFound } from "../components/NotFound";
import { findApp } from "../content/catalog";
import { APPLE_STANDARD_EULA_URL } from "../site/config";
import { notFoundMeta, pageMeta } from "../site/meta";
import { paths } from "../site/paths";
import type { Route } from "./+types/app-terms";

/*
 * アプリ別の利用規約（src/content/apps/*.ts の terms）。
 * - apple-standard: Apple の標準 EULA が適用される旨とリンクだけを載せる（Apple の文面は転載しない）
 * - custom: アプリ独自の利用規約
 * ⚠️ 法的な文面は、オーナーが確認するまで下書き扱いです。
 */

export const meta = ({ params }: Route.MetaArgs) => {
  const app = findApp(params.slug);
  if (!app?.terms) return notFoundMeta();
  return pageMeta({
    title: `${app.name} 利用規約`,
    description: `${app.name} の利用規約（使用許諾契約）です。`,
    path: paths.appTerms(app.slug),
  });
};

export default function AppTermsRoute({ params }: Route.ComponentProps) {
  const app = findApp(params.slug);
  if (!app?.terms) return <NotFound />;
  const { terms } = app;
  if (terms.kind === "custom") {
    return (
      <LegalDocument
        app={app}
        title="利用規約"
        establishedAt={terms.establishedAt}
        lastUpdated={terms.lastUpdated}
        intro={terms.intro}
        sections={terms.sections}
        footnote={terms.footnote}
      />
    );
  }
  return (
    <LegalDocument app={app} title="利用規約">
      <section className="doc__section">
        <h2>使用許諾契約（EULA）</h2>
        <p>
          {app.name} には、Apple が定める標準の使用許諾契約（Licensed Application End User License Agreement、以下「標準
          EULA」）が適用されます。本アプリ独自の利用規約はありません。
        </p>
        <p>
          標準 EULA の内容は、Apple のウェブサイトでご確認ください。
          <br />
          <ExternalLink href={APPLE_STANDARD_EULA_URL}>Apple 標準使用許諾契約（Licensed Application End User License Agreement）</ExternalLink>
        </p>
      </section>
    </LegalDocument>
  );
}
