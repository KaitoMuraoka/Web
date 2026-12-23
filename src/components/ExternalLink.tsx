import { useMessages } from "../i18n";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

/** 外部サイトへのリンク。外部であることをアイコンとスクリーンリーダー向けの文言で示す */
export function ExternalLink({
  href,
  children,
  className,
  showIcon = true,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  showIcon?: boolean;
}) {
  const t = useMessages();
  return (
    <a href={href} className={className} rel="noopener">
      {children}
      {showIcon && (
        <>
          <Icon name="external" className="icon--external" />
          <span className="visually-hidden">{t.externalSite}</span>
        </>
      )}
    </a>
  );
}
