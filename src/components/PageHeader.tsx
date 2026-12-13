import type { ReactNode } from "react";

/** 一覧・サポート・プライバシーなどのページ見出し（旧サイトの中央寄せの見出しと同じ見た目） */
export function PageHeader({ title, lead, eyebrow }: { title: string; lead?: ReactNode; eyebrow?: ReactNode }) {
  return (
    <header className="page-header">
      {eyebrow && <p className="page-header__eyebrow">{eyebrow}</p>}
      <div className="section-title">
        <h1 className="section-title__text">{title}</h1>
      </div>
      {lead && <div className="page-header__lead">{lead}</div>}
    </header>
  );
}
