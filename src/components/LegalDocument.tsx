import type { ReactNode } from "react";
import { Link } from "react-router";
import type { App, DocSection } from "../content/types";
import { paths } from "../site/paths";
import { Markdown } from "./Markdown";

/**
 * プライバシーポリシー・利用規約・使い方の文書ページ。
 * 読みやすさを優先し、装飾をつけない（本文 17px・行間 1.8。src/styles/global.css の .doc）。
 * 冒頭にアプリ名と制定日・最終更新日、末尾にお問い合わせ先（サポートページ）を出す。
 * 本文はすべてプリレンダリングされた HTML に含まれるので、JavaScript なしで読める。
 */
export function LegalDocument({
  app,
  title,
  establishedAt,
  lastUpdated,
  intro,
  sections,
  footnote,
  children,
}: {
  app: App;
  title: string;
  establishedAt?: string;
  lastUpdated?: string;
  intro?: string;
  sections?: DocSection[];
  footnote?: string;
  /** sections の代わり（または後ろ）に出す本文 */
  children?: ReactNode;
}) {
  return (
    <article className="container page page--narrow doc">
      <header className="doc__header">
        <p className="doc__app">
          <Link to={paths.app(app.slug)}>{app.name}</Link>
        </p>
        <h1 className="doc__title">{title}</h1>
        {(establishedAt || lastUpdated) && (
          <dl className="doc__dates">
            {establishedAt && (
              <div>
                <dt>制定日</dt>
                <dd>
                  <time dateTime={establishedAt}>{formatDate(establishedAt)}</time>
                </dd>
              </div>
            )}
            {lastUpdated && (
              <div>
                <dt>最終更新日</dt>
                <dd>
                  <time dateTime={lastUpdated}>{formatDate(lastUpdated)}</time>
                </dd>
              </div>
            )}
          </dl>
        )}
      </header>

      {intro && (
        <div className="doc__intro">
          <Markdown source={intro} />
        </div>
      )}
      {sections?.map((section) => (
        <section key={section.heading} className="doc__section">
          <h2>{section.heading}</h2>
          <Markdown source={section.body} />
        </section>
      ))}
      {children}
      {footnote && (
        <div className="doc__footnote">
          <Markdown source={footnote} />
        </div>
      )}

      <footer className="doc__footer">
        <h2>お問い合わせ先</h2>
        {app.support ? (
          <p>
            {app.name} についてのお問い合わせは、<Link to={paths.appSupport(app.slug)}>{app.name} のサポートページ</Link>
            のお問い合わせフォームからお送りください。
          </p>
        ) : (
          <p>
            お問い合わせは、<Link to={paths.app(app.slug)}>{app.name} のページ</Link>に記載の連絡先からお送りください。
          </p>
        )}
      </footer>
    </article>
  );
}

/** "2026-12-20" → "2026年12月20日" */
export function formatDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return `${y}年${m}月${d}日`;
}
