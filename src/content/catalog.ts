import { allApps } from "./apps";
import { skills as allSkills } from "./skills";
import { LOCALES, type Locale, type Localized } from "../i18n/locale";
import type { App, AppPlatform, Skill, Translatable } from "./types";

type Sortable = { order: number; publishedAt?: string };

/** 並び順: order（小さい順）→ publishedAt（新しい順） */
export function sortEntries<T extends Sortable>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order;
    return (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
  });
}

/** 翻訳（en）を反映して、その言語のデータにする。en に無い項目（日付・アイコンなど）は共通の値を使う */
function localize<T>({ en, ...entry }: Translatable<T>, locale: Locale): T {
  return (locale === "en" ? { ...entry, ...en } : entry) as T;
}

function byLocale<T>(create: (locale: Locale) => T): Localized<T> {
  return Object.fromEntries(LOCALES.map((l) => [l, create(l)])) as Localized<T>;
}

/** 並び替え済みの全アプリ・全スキル。言語ごとに apps[locale] で取り出す */
export const apps: Localized<App[]> = byLocale((l) => sortEntries(allApps.map((app) => localize<App>(app, l))));
export const skills: Localized<Skill[]> = byLocale((l) => sortEntries(allSkills.map((skill) => localize<Skill>(skill, l))));

export function findApp(slug: string | undefined, locale: Locale): App | undefined {
  return apps[locale].find((app) => app.slug === slug);
}

export function appsOfPlatform(platform: AppPlatform, locale: Locale = "ja"): App[] {
  return apps[locale].filter((app) => app.platform === platform);
}

/** サポートページ（お問い合わせフォーム）を持つアプリがあるか。連絡先の案内とプライバシーポリシーの文面を切り替える */
export function hasAppSupport(): boolean {
  return allApps.some((app) => app.support);
}

export function hasSkills(): boolean {
  return allSkills.length > 0;
}
