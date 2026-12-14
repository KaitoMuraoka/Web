import type { ComponentType } from "react";
import type { App } from "../content/types";
import { platformOf } from "../platforms/registry";
import type { HeadingLevel } from "./Heading";

/** アプリのカード。プラットフォームに応じたカードをレジストリから選ぶ */
export function AppCard({ app, headingLevel }: { app: App; headingLevel: HeadingLevel }) {
  const Card = platformOf(app).Card as ComponentType<{ app: App; headingLevel: HeadingLevel }>;
  return <Card app={app} headingLevel={headingLevel} />;
}

/** カードのグリッド。件数が増えても列数が自動で変わる */
export function AppGrid({ apps, headingLevel }: { apps: readonly App[]; headingLevel: HeadingLevel }) {
  return (
    <ul className="card-grid">
      {apps.map((app) => (
        <li key={app.slug}>
          <AppCard app={app} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
