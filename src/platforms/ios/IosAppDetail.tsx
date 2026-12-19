import { AppDetailLayout } from "../../components/AppDetailLayout";
import { AppStoreBadge } from "../../components/AppStoreBadge";
import { ChipList } from "../../components/ChipList";
import { ExternalLink } from "../../components/ExternalLink";
import type { IosApp } from "../../content/types";
import type { PlatformInfo } from "../types";

/** iOS アプリの詳細。App Store バッジと対応デバイスを出す。external のアプリは公式サイトを主な導線にする */
export function IosAppDetail({ app, platform }: { app: IosApp; platform: PlatformInfo }) {
  const isExternal = app.distribution === "external" && app.externalUrl;
  return (
    <AppDetailLayout
      app={app}
      platform={platform}
      heroMedia={<img className="app-icon app-icon--large" src={app.icon} alt={`${app.name} のアイコン`} width={112} height={112} />}
      actions={
        <>
          {isExternal && (
            <ExternalLink href={app.externalUrl!} className="button button--primary">
              公式サイトへ
            </ExternalLink>
          )}
          {app.appStoreUrl && <AppStoreBadge href={app.appStoreUrl} appName={app.name} />}
        </>
      }
      notice={isExternal ? <p>このアプリの最新情報やサポートについては、公式サイトをご覧ください。</p> : undefined}
      facts={app.devices.length > 0 ? [{ label: "対応デバイス", value: <ChipList items={app.devices} label="対応デバイス" /> }] : []}
    />
  );
}
