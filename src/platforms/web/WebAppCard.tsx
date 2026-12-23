import { useMessages } from "../../i18n";
import { ChipList } from "../../components/ChipList";
import { EntryCard } from "../../components/EntryCard";
import type { HeadingLevel } from "../../components/Heading";
import { NewBadge } from "../../components/NewBadge";
import { StatusBadge } from "../../components/StatusBadge";
import type { WebApp } from "../../content/types";
import { paths } from "../../site/paths";

/** Web アプリのカード：16:9 のサムネイル、名前、一言説明、主な技術 */
export function WebAppCard({ app, headingLevel }: { app: WebApp; headingLevel: HeadingLevel }) {
  const t = useMessages();
  return (
    <EntryCard
      href={paths.app(app.slug)}
      headingLevel={headingLevel}
      media={<img className="card__thumbnail" src={app.thumbnail} alt="" width={640} height={360} loading="lazy" />}
      cornerBadge={<NewBadge addedAt={app.addedAt} />}
      title={app.name}
      badges={<StatusBadge status={app.status} />}
      tagline={app.tagline}
      meta={<ChipList items={app.techStack.slice(0, 4)} label={t.app.mainTech} />}
    />
  );
}
