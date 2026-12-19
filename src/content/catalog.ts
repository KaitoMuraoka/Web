import { allApps } from "./apps";
import { skills as allSkills } from "./skills";
import type { App, AppPlatform, Skill, Status } from "./types";

type Sortable = { featured: boolean; order: number; publishedAt?: string };

/** 並び順: featured → order（小さい順）→ publishedAt（新しい順） */
export function sortEntries<T extends Sortable>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    if (a.order !== b.order) return a.order - b.order;
    return (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
  });
}

export const apps: App[] = sortEntries(allApps);
export const skills: Skill[] = sortEntries(allSkills);

export function findApp(slug: string | undefined): App | undefined {
  return apps.find((app) => app.slug === slug);
}

export function appsOfPlatform(platform: AppPlatform): App[] {
  return apps.filter((app) => app.platform === platform);
}

/** サポートページ（お問い合わせフォーム）を持つアプリがあるか。連絡先の案内とプライバシーポリシーの文面を切り替える */
export function hasAppSupport(): boolean {
  return apps.some((app) => app.support);
}

export function hasSkills(): boolean {
  return skills.length > 0;
}

export type FeaturedEntry = { type: "app"; item: App } | { type: "skill"; item: Skill };

/** トップの「注目の作品」。カテゴリをまたいで並べる */
export function featuredEntries(): FeaturedEntry[] {
  const entries: (FeaturedEntry & Sortable)[] = [
    ...apps.filter((a) => a.featured).map((item) => ({ type: "app" as const, item, ...pick(item) })),
    ...skills.filter((s) => s.featured).map((item) => ({ type: "skill" as const, item, ...pick(item) })),
  ];
  return sortEntries(entries).map(({ type, item }) => ({ type, item }) as FeaturedEntry);
}

function pick({ featured, order, publishedAt }: Sortable): Sortable {
  return { featured, order, publishedAt };
}

export const statusLabels: Record<Status, string | null> = {
  active: null, // 公開中は特に表示しない
  beta: "ベータ版",
  "in-development": "開発中",
  archived: "公開終了",
};
