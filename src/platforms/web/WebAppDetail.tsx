import { useMessages } from "../../i18n";
import { AppDetailLayout } from "../../components/AppDetailLayout";
import { ExternalLink } from "../../components/ExternalLink";
import type { WebApp } from "../../content/types";
import type { PlatformInfo } from "../types";

/** Web アプリの詳細。「サイトを開く」を主な導線にする。url が無いときはボタンを出さず、ステータスを表示する */
export function WebAppDetail({ app, platform }: { app: WebApp; platform: PlatformInfo }) {
  const t = useMessages();
  return (
    <AppDetailLayout
      app={app}
      platform={platform}
      actions={
        app.url ? (
          <ExternalLink href={app.url} className="button button--primary">
            {t.app.openSite}
          </ExternalLink>
        ) : undefined
      }
      notice={app.url ? undefined : <p>{t.app.unpublished[app.status]}</p>}
      facts={app.url ? [{ label: "URL", value: <ExternalLink href={app.url}>{app.url}</ExternalLink> }] : []}
    />
  );
}
