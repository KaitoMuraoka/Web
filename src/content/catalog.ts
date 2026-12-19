import { allApps } from "./apps";
import { skills as allSkills } from "./skills";
import type { App, AppPlatform, Skill, Status } from "./types";

type Sortable = { order: number; publishedAt?: string };

/** 並び順: order（小さい順）→ publishedAt（新しい順） */
export function sortEntries<T extends Sortable>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => {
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

export const statusLabels: Record<Status, string | null> = {
  active: null, // 公開中は特に表示しない
  beta: "ベータ版",
  "in-development": "開発中",
  archived: "公開終了",
};
