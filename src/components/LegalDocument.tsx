import type { ReactNode } from "react";
import { useMessages } from "../i18n";
import type { App, DocSection } from "../content/types";
import { paths } from "../site/paths";
import { Link } from "./LocaleLink";
import { Markdown } from "./Markdown";
import { TranslationNotice } from "./TranslationNotice";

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
  originalPath,
  children,
}: {
  app: App;
  title: string;
  establishedAt?: string;
  lastUpdated?: string;
  intro?: string;
  sections?: DocSection[];
  footnote?: string;
  /** 翻訳した文書のとき、原文（日本語版）のパス */
  originalPath?: string;
  /** sections の代わり（または後ろ）に出す本文 */
  children?: ReactNode;
}) {
  const t = useMessages();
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
                <dt>{t.established}</dt>
                <dd>
                  <time dateTime={establishedAt}>{t.formatDate(establishedAt)}</time>
                </dd>
              </div>
            )}
            {lastUpdated && (
              <div>
                <dt>{t.lastUpdated}</dt>
                <dd>
                  <time dateTime={lastUpdated}>{t.formatDate(lastUpdated)}</time>
                </dd>
              </div>
            )}
          </dl>
        )}
      </header>

      {originalPath && <TranslationNotice originalPath={originalPath} />}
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
        <h2>{t.doc.contactTitle}</h2>
        <p>{app.support ? t.doc.contactSupport(app) : t.doc.contactApp(app)}</p>
      </footer>
    </article>
  );
}
