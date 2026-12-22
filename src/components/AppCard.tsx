import type { ComponentType } from "react";
import type { App } from "../content/types";
import { platformOf } from "../platforms/registry";
import type { HeadingLevel } from "./Heading";

/** アプリのカード。プラットフォームに応じたカードをレジストリから選ぶ */
export function AppCard({ app, headingLevel }: { app: App; headingLevel: HeadingLevel }) {
  const Card = platformOf(app).Card as ComponentType<{ app: App; headingLevel: HeadingLevel }>;
  return <Card app={app} headingLevel={headingLevel} />;
}

/**
 * カードのグリッド。件数が増えても列数が自動で変わる。
 * oneRow を付けると、画面幅で決まる列数を超えたカードを隠し、1行だけ表示する（トップ用）
 */
export function AppGrid({ apps, headingLevel, oneRow = false }: { apps: readonly App[]; headingLevel: HeadingLevel; oneRow?: boolean }) {
  return (
    <ul className={`card-grid${oneRow ? " card-grid--one-row" : ""}`}>
      {apps.map((app) => (
        <li key={app.slug}>
          <AppCard app={app} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
