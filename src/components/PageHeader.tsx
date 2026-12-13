import type { ReactNode } from "react";

export function PageHeader({ title, lead, eyebrow }: { title: string; lead?: ReactNode; eyebrow?: ReactNode }) {
  return (
    <header className="page-header">
      {eyebrow && <p className="page-header__eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {lead && <div className="page-header__lead">{lead}</div>}
    </header>
  );
}
