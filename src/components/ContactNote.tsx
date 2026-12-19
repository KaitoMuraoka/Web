import { hasAppSupport } from "../content/catalog";
import { contactX } from "../content/profile";
import { ExternalLink } from "./ExternalLink";

/**
 * 連絡手段の案内。一般的なお問い合わせページは作らず、X で受け付ける。
 * トップのプロフィール欄・/about/ の末尾・フッターに置く。
 */
export function ContactNote({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "contact-note contact-note--compact" : "contact-note"}>
      <p>
        お仕事のご依頼やご連絡は{" "}
        <ExternalLink href={contactX.url} className="contact-note__x" showIcon={false}>
          {contactX.label}
        </ExternalLink>{" "}
        からどうぞ。
      </p>
      <p className="contact-note__sub">
        {hasAppSupport()
          ? "アプリについてのお問い合わせ（不具合・要望など）は、各アプリのサポートページからお送りください。"
          : "アプリについてのお問い合わせ（不具合・要望など）は、各アプリのページに載せている公式サイトか、X からお送りください。"}
      </p>
    </div>
  );
}
