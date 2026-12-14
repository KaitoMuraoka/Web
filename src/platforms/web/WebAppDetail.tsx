import { AppDetailLayout } from "../../components/AppDetailLayout";
import { ExternalLink } from "../../components/ExternalLink";
import type { WebApp } from "../../content/types";
import type { PlatformInfo } from "../types";

const unpublishedText: Record<WebApp["status"], string> = {
  active: "現在、公開 URL を準備中です。",
  beta: "現在、ベータ版の公開を準備中です。",
  "in-development": "現在開発中です。公開までお待ちください。",
  archived: "このアプリは公開を終了しました。",
};

/** Web アプリの詳細。「サイトを開く」を主な導線にする。url が無いときはボタンを出さず、ステータスを表示する */
export function WebAppDetail({ app, platform }: { app: WebApp; platform: PlatformInfo }) {
  return (
    <AppDetailLayout
      app={app}
      platform={platform}
      actions={
        app.url ? (
          <ExternalLink href={app.url} className="button button--primary">
            サイトを開く
          </ExternalLink>
        ) : undefined
      }
      notice={app.url ? undefined : <p>{unpublishedText[app.status]}</p>}
      facts={app.url ? [{ label: "URL", value: <ExternalLink href={app.url}>{app.url}</ExternalLink> }] : []}
    />
  );
}
