import { hasAppSupport, apps } from "../content/catalog";
import { contactX } from "../content/profile";
import { useLocale, useMessages } from "../i18n";
import { paths } from "../site/paths";
import { ExternalLink } from "./ExternalLink";
import { Link } from "./LocaleLink";

/**
 * 連絡手段の案内。一般的なお問い合わせページは作らない。
 * お仕事のご依頼などは X で、アプリの不具合・要望は各アプリのサポートページで受け付ける。
 * /about/ の末尾（compact なし。サポートページの一覧を出す）とフッター（compact）に置く。
 */
export function ContactNote({ compact = false }: { compact?: boolean }) {
  const t = useMessages();
  const locale = useLocale();
  const x = contactX[locale];
  const supportedApps = apps[locale].filter((app) => app.support);
  return (
    <div className={compact ? "contact-note contact-note--compact" : "contact-note"}>
      <p>
        {t.contactNote.work(
          <ExternalLink href={x.url} className="contact-note__x" showIcon={false}>
            {x.label}
          </ExternalLink>,
        )}
      </p>
      {hasAppSupport() ? (
        <>
          <p className="contact-note__sub">
            {t.contactNote.apps((text) => (compact ? <Link to={paths.apps()}>{text}</Link> : text))}
          </p>
          {!compact && (
            <ul className="contact-note__apps">
              {supportedApps.map((app) => (
                <li key={app.slug}>
                  <Link to={paths.appSupport(app.slug)}>{t.support.title(app.name)}</Link>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <p className="contact-note__sub">{t.contactNote.appsWithoutSupport}</p>
      )}
    </div>
  );
}
