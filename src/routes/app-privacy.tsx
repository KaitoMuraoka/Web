import { Link } from "react-router";
import { ExternalLink } from "../components/ExternalLink";
import { NotFound } from "../components/NotFound";
import { PageHeader } from "../components/PageHeader";
import { CommonPolicy } from "../components/PolicyContent";
import { findApp } from "../content/catalog";
import { notFoundMeta, pageMeta } from "../site/meta";
import { paths } from "../site/paths";
import type { Route } from "./+types/app-privacy";

/*
 * アプリ別のプライバシーポリシー。共通の方針の後に、アプリ固有の情報（src/content/apps/*.ts の privacy）を追記する。
 * ⚠️ 法的な文面は下書きです。公開前にオーナーによる確認が必要です。
 */

export const meta = ({ params }: Route.MetaArgs) => {
  const app = findApp(params.slug);
  if (!app?.privacy) return notFoundMeta();
  return pageMeta({
    title: `${app.name} のプライバシーポリシー`,
    description: `${app.name} のプライバシーポリシーです。`,
    path: paths.appPrivacy(app.slug),
  });
};

export default function AppPrivacyRoute({ params }: Route.ComponentProps) {
  const app = findApp(params.slug);
  if (!app?.privacy) return <NotFound />;
  const { privacy } = app;
  return (
    <div className="container page page--narrow">
      <PageHeader eyebrow={<Link to={paths.app(app.slug)}>{app.name}</Link>} title={`${app.name} のプライバシーポリシー`} />

      <section aria-labelledby="common-policy">
        <h2 id="common-policy">共通の方針</h2>
        <CommonPolicy headingLevel={3} />
      </section>

      <section className="prose" aria-labelledby="app-policy">
        <h2 id="app-policy">{app.name} に固有の事項</h2>

        <h3>アプリが扱うデータ</h3>
        {privacy.dataCollected.length > 0 ? (
          <ul>
            {privacy.dataCollected.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>このアプリは、利用者の情報を収集しません。</p>
        )}

        <h3>利用している第三者のサービス</h3>
        {privacy.thirdPartyServices.length > 0 ? (
          <ul>
            {privacy.thirdPartyServices.map((service) => (
              <li key={service.name}>
                <strong>{service.name}</strong>：{service.purpose}
                {service.policyUrl && (
                  <>
                    （<ExternalLink href={service.policyUrl}>プライバシーポリシー</ExternalLink>）
                  </>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p>このアプリは、第三者のサービスを利用していません。</p>
        )}

        {privacy.notes && (
          <>
            <h3>補足</h3>
            <p>{privacy.notes}</p>
          </>
        )}

        <p className="policy-date">{app.name} に固有の事項の最終更新日：{privacy.lastUpdated}</p>
      </section>

      {app.support && (
        <p>
          このアプリについてのお問い合わせは、<Link to={paths.appSupport(app.slug)}>{app.name} のサポートページ</Link>からお送りください。
        </p>
      )}
    </div>
  );
}
