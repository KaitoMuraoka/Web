import type { ReactNode } from "react";

/** 旧サイトの中央寄せの見出し（下に水色の短い線）。sub は日本語の補足 */
export function SectionTitle({ id, children, sub, level = 2 }: { id?: string; children: ReactNode; sub?: string; level?: 1 | 2 }) {
  const Tag = level === 1 ? "h1" : "h2";
  return (
    <div className="section-title">
      <Tag id={id} className="section-title__text">
        {children}
      </Tag>
      {sub && <p className="section-title__sub">{sub}</p>}
    </div>
  );
}
