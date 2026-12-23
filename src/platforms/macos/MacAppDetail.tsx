import { useMessages } from "../../i18n";
import { AppDetailLayout } from "../../components/AppDetailLayout";
import { AppStoreBadge } from "../../components/AppStoreBadge";
import type { MacApp } from "../../content/types";
import type { PlatformInfo } from "../types";

/** macOS アプリの詳細。Mac App Store のバッジと動作環境を出す */
export function MacAppDetail({ app, platform }: { app: MacApp; platform: PlatformInfo }) {
  const t = useMessages();
  return (
    <AppDetailLayout
      app={app}
      platform={platform}
      heroMedia={<img className="app-icon app-icon--mac app-icon--large" src={app.icon} alt={t.app.iconAlt(app.name)} width={112} height={112} />}
      actions={app.appStoreUrl ? <AppStoreBadge href={app.appStoreUrl} appName={app.name} store="mac-app-store" /> : undefined}
      facts={app.minimumOs ? [{ label: t.app.minimumOs, value: app.minimumOs }] : []}
    />
  );
}
