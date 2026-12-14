import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { NotFound } from "../components/NotFound";
import { PageHeader } from "../components/PageHeader";
import { findApp } from "../content/catalog";
import { contactX } from "../content/profile";
import { notFoundMeta, pageMeta } from "../site/meta";
import { paths } from "../site/paths";
import type { Route } from "./+types/app-support";

/** URL クエリから引き継ぐ hidden 項目（アプリの設定画面などから ?app_version=...&os_version=...&device=... で開く） */
const PREFILL_FIELDS = ["app_version", "os_version", "device"] as const;
const MAX_PREFILL_LENGTH = 100;

export const meta = ({ params }: Route.MetaArgs) => {
  const app = findApp(params.slug);
  if (!app?.support) return notFoundMeta();
  return pageMeta({
    title: `${app.name} のサポート`,
    description: `${app.name} のよくある質問と、不具合・要望のお問い合わせフォームです。`,
    path: paths.appSupport(app.slug),
    image: app.thumbnail,
  });
};

export default function AppSupportRoute({ params }: Route.ComponentProps) {
  const app = findApp(params.slug);
  const formRef = useRef<HTMLFormElement>(null);

  // フォームの送信は通常の HTML フォームの POST に任せる（React で横取りしない）。
  // JavaScript が動く場合だけ、URL クエリの値を hidden 項目に入れる。
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const query = new URLSearchParams(window.location.search);
    for (const name of PREFILL_FIELDS) {
      const value = query.get(name);
      const input = form.elements.namedItem(name);
      if (value && input instanceof HTMLInputElement) {
        input.value = value.slice(0, MAX_PREFILL_LENGTH);
      }
    }
  }, []);

  if (!app?.support) return <NotFound />;
  const formName = `support-${app.slug}`;
  const privacyPath = app.privacy ? paths.appPrivacy(app.slug) : paths.privacy();

  return (
    <div className="container page page--narrow">
      <PageHeader
        eyebrow={<Link to={paths.app(app.slug)}>{app.name}</Link>}
        title={`${app.name} のサポート`}
        lead={<p>よくある質問をご確認のうえ、解決しない場合は下のフォームからお問い合わせください。</p>}
      />

      <section className="support-section" aria-labelledby="faq">
        <h2 id="faq">よくある質問</h2>
        {app.support.faq.length > 0 ? (
          <dl className="faq">
            {app.support.faq.map(({ q, a }) => (
              <div key={q} className="faq__item">
                <dt>{q}</dt>
                <dd>{a}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p>現在、よくある質問はありません。</p>
        )}
      </section>

      <section className="support-section" aria-labelledby="contact-form">
        <h2 id="contact-form">お問い合わせフォーム</h2>
        <p>不具合のご報告やご要望をお送りください。返信が必要な場合は、入力いただいたメールアドレスにご連絡します。</p>
        <form
          ref={formRef}
          className="form"
          name={formName}
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          action={paths.appSupportThanks(app.slug)}
        >
          <input type="hidden" name="form-name" value={formName} />
          {PREFILL_FIELDS.map((name) => (
            <input key={name} type="hidden" name={name} defaultValue="" />
          ))}
          {/* ハニーポット: 人には見えず、ボットだけが入力する項目 */}
          <div className="honeypot" aria-hidden="true">
            <label>
              この項目は入力しないでください
              <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div className="form__field">
            <label htmlFor="support-email">
              メールアドレス<span className="form__required">（必須）</span>
            </label>
            <input id="support-email" type="email" name="email" required autoComplete="email" inputMode="email" />
          </div>

          <div className="form__field">
            <label htmlFor="support-type">お問い合わせの種類</label>
            <select id="support-type" name="type" defaultValue="不具合">
              <option value="不具合">不具合</option>
              <option value="要望">要望</option>
              <option value="その他">その他</option>
            </select>
          </div>

          <div className="form__field">
            <label htmlFor="support-message">
              内容<span className="form__required">（必須）</span>
            </label>
            <textarea id="support-message" name="message" required rows={8} />
          </div>

          <p className="form__note">
            入力された情報（メールアドレス・内容のほか、アプリから開いた場合はアプリと OS のバージョン、端末の機種）は、お問い合わせへの回答と不具合の調査・改善のためだけに使います。詳しくは
            <Link to={privacyPath}>プライバシーポリシー</Link>をご覧ください。
          </p>

          <button type="submit" className="button button--primary">
            送信する
          </button>
        </form>
      </section>

      <p className="support-x-note">
        アプリに関係しないご連絡は{" "}
        <a href={contactX.url} rel="noopener">
          {contactX.label}
        </a>{" "}
        からどうぞ。
      </p>
    </div>
  );
}
