import type { ReactNode } from "react";
import { Link } from "react-router";
import type { App, LinkKind } from "../content/types";
import type { PlatformInfo } from "../platforms/types";
import { accentStyle } from "../site/color";
import { paths } from "../site/paths";
import { ChipList } from "./ChipList";
import { ExternalLink } from "./ExternalLink";
import { Icon, type IconName } from "./Icon";
import { Screenshots } from "./Screenshots";

const statusText: Record<App["status"], string> = {
  active: "公開中",
  beta: "ベータ版",
  "in-development": "開発中",
  archived: "公開終了",
};

const linkIcons: Record<LinkKind, IconName> = {
  github: "github",
  article: "article",
  official: "link",
  other: "link",
};

/** 詳細ページの「サポート」欄のリンク。ページを生成しているものだけを返す */
export function appSupportLinks(app: App): { label: string; to: string }[] {
  return [
    ...(app.support ? [{ label: "お問い合わせ", to: paths.appSupport(app.slug) }] : []),
    ...(app.privacy ? [{ label: "プライバシーポリシー", to: paths.appPrivacy(app.slug) }] : []),
    ...(app.terms ? [{ label: "利用規約", to: paths.appTerms(app.slug) }] : []),
    ...(app.guide ? [{ label: "使い方", to: paths.appGuide(app.slug) }] : []),
  ];
}

/**
 * アプリ詳細ページの共通レイアウト。
 * プラットフォームごとに違う部分（アイコン・主な導線・対応デバイスなど）は、各プラットフォームの
 * Detail コンポーネントが heroMedia / actions / facts として渡す。
 */
export function AppDetailLayout({
  app,
  platform,
  heroMedia,
  actions,
  facts,
  notice,
}: {
  app: App;
  platform: PlatformInfo;
  heroMedia?: ReactNode;
  actions?: ReactNode;
  facts?: { label: string; value: ReactNode }[];
  notice?: ReactNode;
}) {
  const supportLinks = appSupportLinks(app);
  const paragraphs = app.description.split(/\n{2,}/).filter((p) => p.trim());
  const allFacts = [
    { label: "プラットフォーム", value: platform.label },
    ...(facts ?? []),
    ...(app.techStack.length > 0 ? [{ label: "技術スタック", value: <ChipList items={app.techStack} label="技術スタック" /> }] : []),
    ...(app.tags.length > 0 ? [{ label: "タグ", value: <ChipList items={app.tags} label="タグ" /> }] : []),
    ...(app.publishedAt ? [{ label: "公開日", value: <time dateTime={app.publishedAt}>{app.publishedAt}</time> }] : []),
  ];

  return (
    <article className={`app-detail app-detail--${app.platform}`} style={accentStyle(app.themeColor)}>
      <header className="app-hero">
        {heroMedia && <div className="app-hero__media">{heroMedia}</div>}
        <div className="app-hero__text">
          <p className="app-hero__eyebrow">
            <Link to={paths.appsPlatform(platform.listPath)}>{platform.listTitle}</Link>
          </p>
          <h1 className="app-hero__title">{app.name}</h1>
          <p className="app-hero__tagline">{app.tagline}</p>
          <p className={`badge badge--status badge--${app.status} app-hero__status`}>{statusText[app.status]}</p>
        </div>
        {actions && <div className="app-hero__actions">{actions}</div>}
        {notice && <div className="app-hero__notice">{notice}</div>}
      </header>

      <img className="app-detail__thumbnail" src={app.thumbnail} alt={`${app.name} のイメージ`} width={1200} height={675} />

      <section className="app-section" aria-labelledby="about-app">
        <h2 id="about-app">このアプリについて</h2>
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </section>

      {app.screenshots.length > 0 && (
        <section className="app-section" aria-labelledby="screenshots">
          <h2 id="screenshots">スクリーンショット</h2>
          <Screenshots images={app.screenshots} appName={app.name} />
        </section>
      )}

      <section className="app-section" aria-labelledby="app-info">
        <h2 id="app-info">情報</h2>
        <dl className="facts">
          {allFacts.map(({ label, value }) => (
            <div key={label} className="facts__row">
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {app.links.length > 0 && (
        <section className="app-section" aria-labelledby="app-links">
          <h2 id="app-links">関連リンク</h2>
          <ul className="link-list">
            {app.links.map((link) => (
              <li key={link.url}>
                <ExternalLink href={link.url} className="link-list__link">
                  <Icon name={linkIcons[link.kind]} />
                  <span>{link.label}</span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </section>
      )}

      {supportLinks.length > 0 && (
        <section className="app-section" aria-labelledby="app-support">
          <h2 id="app-support">サポート</h2>
          <ul className="link-list">
            {supportLinks.map((link) => (
              <li key={link.to}>
                <Link className="link-list__link" to={link.to}>
                  <Icon name="arrowRight" />
                  <span>{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
