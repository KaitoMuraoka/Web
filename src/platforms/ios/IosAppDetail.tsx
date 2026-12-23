import { useMessages } from "../../i18n";
import { AppDetailLayout } from "../../components/AppDetailLayout";
import { AppStoreBadge } from "../../components/AppStoreBadge";
import { ChipList } from "../../components/ChipList";
import { ExternalLink } from "../../components/ExternalLink";
import type { IosApp } from "../../content/types";
import type { PlatformInfo } from "../types";

/** iOS アプリの詳細。App Store バッジと対応デバイスを出す。external のアプリは公式サイトを主な導線にする */
export function IosAppDetail({ app, platform }: { app: IosApp; platform: PlatformInfo }) {
  const t = useMessages();
  const isExternal = app.distribution === "external" && app.externalUrl;
  return (
    <AppDetailLayout
      app={app}
      platform={platform}
      heroMedia={<img className="app-icon app-icon--large" src={app.icon} alt={t.app.iconAlt(app.name)} width={112} height={112} />}
      actions={
        <>
          {isExternal && (
            <ExternalLink href={app.externalUrl!} className="button button--primary">
              {t.app.officialSite}
            </ExternalLink>
          )}
          {app.appStoreUrl && <AppStoreBadge href={app.appStoreUrl} appName={app.name} />}
        </>
      }
      notice={isExternal ? <p>{t.app.officialSiteNotice}</p> : undefined}
      facts={app.devices.length > 0 ? [{ label: t.app.devices, value: <ChipList items={app.devices} label={t.app.devices} /> }] : []}
    />
  );
}
