import { Link } from "react-router";
import { apps, hasAppSupport } from "../content/catalog";
import { contactX } from "../content/profile";
import { paths } from "../site/paths";
import { ExternalLink } from "./ExternalLink";

/**
 * 連絡手段の案内。一般的なお問い合わせページは作らない。
 * お仕事のご依頼などは X で、アプリの不具合・要望は各アプリのサポートページで受け付ける。
 * /about/ の末尾（compact なし。サポートページの一覧を出す）とフッター（compact）に置く。
 */
export function ContactNote({ compact = false }: { compact?: boolean }) {
  const supportedApps = apps.filter((app) => app.support);
  return (
    <div className={compact ? "contact-note contact-note--compact" : "contact-note"}>
      <p>
        お仕事のご依頼やご連絡は{" "}
        <ExternalLink href={contactX.url} className="contact-note__x" showIcon={false}>
          {contactX.label}
        </ExternalLink>{" "}
        からどうぞ。
      </p>
      {hasAppSupport() ? (
        <>
          <p className="contact-note__sub">
            アプリについてのお問い合わせ（不具合・要望など）は、
            {compact ? <Link to={paths.apps()}>各アプリのサポートページ</Link> : "各アプリのサポートページ"}
            からお送りください。
          </p>
          {!compact && (
            <ul className="contact-note__apps">
              {supportedApps.map((app) => (
                <li key={app.slug}>
                  <Link to={paths.appSupport(app.slug)}>{app.name} のサポート</Link>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <p className="contact-note__sub">
          アプリについてのお問い合わせ（不具合・要望など）は、各アプリのページに載せている公式サイトか、X からお送りください。
        </p>
      )}
    </div>
  );
}
