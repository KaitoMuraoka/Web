import type { ReactNode } from "react";

export type HeadingLevel = 2 | 3;

/** 置かれる場所に応じて見出しレベルを変えられる見出し（一覧ページでは h2、トップのセクション内では h3） */
export function Heading({ level, className, children }: { level: HeadingLevel; className?: string; children: ReactNode }) {
  const Tag = level === 2 ? "h2" : "h3";
  return <Tag className={className}>{children}</Tag>;
}
