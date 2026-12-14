import type { FeaturedEntry } from "../content/catalog";
import { platformOf } from "../platforms/registry";
import { paths } from "../site/paths";
import { EntryCard } from "./EntryCard";
import { StatusBadge } from "./StatusBadge";

/** 「注目の作品」の大きめのカード。アプリは詳細ページへ、スキルは公開先へリンクする */
export function FeaturedCard({ entry }: { entry: FeaturedEntry }) {
  const { item } = entry;
  const isApp = entry.type === "app";
  return (
    <EntryCard
      href={isApp ? paths.app(item.slug) : (entry.item as { url: string }).url}
      external={!isApp}
      headingLevel={3}
      media={<img className="card__thumbnail" src={item.thumbnail} alt="" width={1200} height={675} loading="lazy" />}
      eyebrow={<span className="card__category">{isApp ? platformOf(entry.item).listTitle : "Skill"}</span>}
      title={item.name}
      badges={<StatusBadge status={item.status} />}
      tagline={item.tagline}
    />
  );
}
