import { useMessages } from "../../i18n";
import type { CSSProperties } from "react";
import { ChipList } from "../../components/ChipList";
import { EntryCard } from "../../components/EntryCard";
import type { HeadingLevel } from "../../components/Heading";
import { NewBadge } from "../../components/NewBadge";
import { StatusBadge } from "../../components/StatusBadge";
import type { IosApp } from "../../content/types";
import { paths } from "../../site/paths";

/** iOS アプリのカード：アプリアイコン（角丸は幅の約 22%）、名前、一言説明、対応デバイス */
export function IosAppCard({ app, headingLevel }: { app: IosApp; headingLevel: HeadingLevel }) {
  const t = useMessages();
  return (
    <EntryCard
      href={paths.app(app.slug)}
      headingLevel={headingLevel}
      media={
        <div className="card__icon-stage" style={{ "--accent": app.themeColor } as CSSProperties}>
          <img className="app-icon" src={app.icon} alt="" width={120} height={120} loading="lazy" />
        </div>
      }
      cornerBadge={<NewBadge addedAt={app.addedAt} />}
      title={app.name}
      badges={<StatusBadge status={app.status} />}
      tagline={app.tagline}
      meta={<ChipList items={app.devices} label={t.app.devices} />}
    />
  );
}
