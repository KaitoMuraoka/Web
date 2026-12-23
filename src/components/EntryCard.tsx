import { useMessages } from "../i18n";
import type { ReactNode } from "react";
import { Heading, type HeadingLevel } from "./Heading";
import { Icon } from "./Icon";
import { Link } from "./LocaleLink";

/**
 * すべてのカード（iOS アプリ・Web アプリ・スキル）の共通の枠。
 * 余白・角丸・文字サイズはここで揃え、中身（media・meta）だけを各カードが差し替える。
 */
export function EntryCard({
  href,
  external = false,
  id,
  media,
  cornerBadge,
  eyebrow,
  title,
  badges,
  tagline,
  meta,
  headingLevel,
}: {
  href: string;
  external?: boolean;
  id?: string;
  media?: ReactNode;
  /** media の右上に重ねるバッジ。media があるときだけ表示する */
  cornerBadge?: ReactNode;
  eyebrow?: ReactNode;
  title: string;
  badges?: ReactNode;
  tagline: string;
  meta?: ReactNode;
  headingLevel: HeadingLevel;
}) {
  const t = useMessages();
  const body = (
    <>
      {media && (
        <div className="card__media">
          {media}
          {cornerBadge && <div className="card__corner">{cornerBadge}</div>}
        </div>
      )}
      <div className="card__body">
        {eyebrow && <div className="card__eyebrow">{eyebrow}</div>}
        <Heading level={headingLevel} className="card__title">
          {title}
          {external && (
            <>
              <Icon name="external" className="icon--external" />
              <span className="visually-hidden">{t.externalSite}</span>
            </>
          )}
        </Heading>
        {badges && <div className="card__badges">{badges}</div>}
        <p className="card__tagline">{tagline}</p>
        {meta && <div className="card__meta">{meta}</div>}
      </div>
    </>
  );
  return (
    <article className="card" id={id}>
      {external ? (
        <a className="card__link" href={href} rel="noopener">
          {body}
        </a>
      ) : (
        <Link className="card__link" to={href}>
          {body}
        </Link>
      )}
    </article>
  );
}
