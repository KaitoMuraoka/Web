import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { Markdown } from "../components/Markdown";
import { Link } from "../components/LocaleLink";
import { NotFound } from "../components/NotFound";
import { PageHeader } from "../components/PageHeader";
import { findApp } from "../content/catalog";
import { contactX } from "../content/profile";
import { PREFILL_FIELDS, SUPPORT_TYPES, supportFormName } from "../content/support";
import { messages, useLocale, useMessages } from "../i18n";
import { localeFromPath, localizePath } from "../i18n/locale";
import { notFoundMeta, pageMeta } from "../site/meta";
import { paths } from "../site/paths";
import type { Route } from "./+types/app-support";

/** URL クエリから hidden 項目に入れる値の最大長 */
const MAX_PREFILL_LENGTH = 100;

export const meta = ({ params, location }: Route.MetaArgs) => {
  const locale = localeFromPath(location.pathname);
  const t = messages[locale];
  const app = findApp(params.slug, locale);
  if (!app?.support) return notFoundMeta(locale);
  return pageMeta({
    locale,
    title: t.support.title(app.name),
    description: t.support.description(app.name),
    path: paths.appSupport(app.slug),
    image: app.thumbnail,
  });
};

export default function AppSupportRoute({ params }: Route.ComponentProps) {
  const t = useMessages();
  const locale = useLocale();
  const app = findApp(params.slug, locale);
  const { search } = useLocation();
  const formRef = useRef<HTMLFormElement>(null);

  // フォームの送信は通常の HTML フォームの POST に任せる（React で横取りしない）。
  // JavaScript が動く場合だけ、URL クエリの値を hidden 項目に入れる（言語を切り替えると空に戻るので、入れ直す）。
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const query = new URLSearchParams(search);
    for (const name of PREFILL_FIELDS) {
      const value = query.get(name);
      const input = form.elements.namedItem(name);
      if (value && input instanceof HTMLInputElement) {
        input.value = value.slice(0, MAX_PREFILL_LENGTH);
      }
    }
  }, [search, locale]);

  if (!app?.support) return <NotFound />;
  const formName = supportFormName(app.slug);

  return (
    <div className="container page page--narrow">
      <PageHeader
        eyebrow={<Link to={paths.app(app.slug)}>{app.name}</Link>}
        title={t.support.title(app.name)}
        lead={<p>{t.support.lead(app, Boolean(app.guide))}</p>}
      />

      <section className="support-section" aria-labelledby="faq">
        <h2 id="faq">{t.support.faq}</h2>
        {app.support.faq.length > 0 ? (
          <dl className="faq">
            {app.support.faq.map(({ q, a }) => (
              <div key={q} className="faq__item">
                <dt>{q}</dt>
                <dd>
                  <Markdown source={a} />
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p>{t.support.noFaq}</p>
        )}
      </section>

      <section className="support-section" aria-labelledby="contact-form">
        <h2 id="contact-form">{t.support.form}</h2>
        <p>{t.support.formLead}</p>
        <form
          ref={formRef}
          className="form"
          name={formName}
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          action={localizePath(locale, paths.appSupportThanks(app.slug))}
        >
          <input type="hidden" name="form-name" value={formName} />
          {PREFILL_FIELDS.map((name) => (
            <input key={name} type="hidden" name={name} defaultValue="" />
          ))}
          {/* ハニーポット: 人には見えず、ボットだけが入力する項目 */}
          <div className="honeypot" aria-hidden="true">
            <label>
              {t.support.honeypot}
              <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div className="form__field">
            <label htmlFor="support-email">
              {t.support.email}
              <span className="form__required">{t.support.required}</span>
            </label>
            <input id="support-email" type="email" name="email" required autoComplete="email" inputMode="email" />
          </div>

          <div className="form__field">
            <label htmlFor="support-type">{t.support.type}</label>
            <select id="support-type" name="type" defaultValue={SUPPORT_TYPES[0].value}>
              {SUPPORT_TYPES.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label[locale]}
                </option>
              ))}
            </select>
          </div>

          <div className="form__field">
            <label htmlFor="support-message">
              {t.support.message}
              <span className="form__required">{t.support.required}</span>
            </label>
            <textarea id="support-message" name="message" required rows={8} />
          </div>

          <p className="form__note">{t.support.privacyNote(app, Boolean(app.privacy))}</p>

          <button type="submit" className="button button--primary">
            {t.support.submit}
          </button>
        </form>
      </section>

      <p className="support-x-note">
        {t.support.fallback(
          <a href={contactX[locale].url} rel="noopener">
            {contactX[locale].label}
          </a>,
        )}
      </p>
    </div>
  );
}
