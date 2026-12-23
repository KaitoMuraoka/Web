import { allApps } from "../content/apps";
import { skills } from "../content/skills";
import type { App, DocSection, Skill, Translatable } from "../content/types";
import { appPlatforms, platformKeys } from "../platforms/registry";
import { isCalendarDate } from "./newness";

/**
 * 作品データの検証。ビルド（react-router.config.ts の prerender）と `npm run verify` の両方から呼ばれ、
 * 問題があれば例外を投げてビルドを失敗させる。
 */

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const COLOR_PATTERN = /^#[0-9a-fA-F]{6}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/** /apps/ 直下で、アプリの slug に使えない名前（プラットフォーム別一覧のパス） */
export function reservedAppSlugs(): string[] {
  return platformKeys.map((p) => appPlatforms[p].listPath);
}

export function findContentErrors(
  apps: readonly Translatable<App>[] = allApps,
  skillList: readonly Translatable<Skill>[] = skills,
): string[] {
  const errors: string[] = [];
  const reserved = reservedAppSlugs();

  // プラットフォームのレジストリ
  for (const dup of duplicates(reserved)) {
    errors.push(`appPlatforms: 一覧のパス "${dup}" が複数のプラットフォームで使われています`);
  }
  for (const listPath of reserved) {
    if (!SLUG_PATTERN.test(listPath)) errors.push(`appPlatforms: 一覧のパス "${listPath}" は小文字英数字とハイフンだけにしてください`);
  }

  // Apps
  for (const dup of duplicates(apps.map((a) => a.slug))) {
    errors.push(`apps: slug "${dup}" が重複しています（slug は Apps の中で一意にしてください）`);
  }
  for (const app of apps) {
    const where = `apps/${app.slug}`;
    if (!(app.platform in appPlatforms)) errors.push(`${where}: platform "${app.platform}" がレジストリに登録されていません`);
    if (reserved.includes(app.slug)) {
      errors.push(`${where}: slug "${app.slug}" は予約語です（/apps/${app.slug}/ はプラットフォーム別の一覧に使われています）`);
    }
    errors.push(...entryErrors(where, app), ...translationErrors(where, app));
    if (!COLOR_PATTERN.test(app.themeColor)) errors.push(`${where}: themeColor は #rrggbb 形式にしてください`);
    errors.push(...documentErrors(where, app), ...documentErrors(`${where} (en)`, { ...app, ...app.en } as App));
    if (app.platform === "ios") {
      if (app.distribution === "external" && (app.support || app.privacy || app.terms || app.guide)) {
        errors.push(`${where}: distribution が "external" のアプリには support・privacy・terms・guide を設定しないでください（サポートは外部の公式サイトが行うため）`);
      }
      if (app.distribution === "external" && !app.externalUrl) {
        errors.push(`${where}: distribution が "external" のときは externalUrl が必要です`);
      }
      if (app.appStoreId && !/^\d+$/.test(app.appStoreId)) errors.push(`${where}: appStoreId は数字だけにしてください`);
      for (const url of [app.appStoreUrl, app.externalUrl]) {
        if (url !== undefined && !isHttpUrl(url)) errors.push(`${where}: URL "${url}" が正しくありません`);
      }
    }
    if (app.platform === "macos") {
      if (app.appStoreId && !/^\d+$/.test(app.appStoreId)) errors.push(`${where}: appStoreId は数字だけにしてください`);
      if (app.appStoreUrl !== undefined && !isHttpUrl(app.appStoreUrl)) errors.push(`${where}: URL "${app.appStoreUrl}" が正しくありません`);
    }
    if (app.platform === "web" && app.url !== undefined && !isHttpUrl(app.url)) {
      errors.push(`${where}: url "${app.url}" が正しくありません`);
    }
  }

  // Skills
  for (const dup of duplicates(skillList.map((s) => s.slug))) {
    errors.push(`skills: slug "${dup}" が重複しています（slug は Skills の中で一意にしてください）`);
  }
  for (const skill of skillList) {
    const where = `skills/${skill.slug}`;
    errors.push(...entryErrors(where, skill), ...translationErrors(where, skill));
    if (!isHttpUrl(skill.url)) errors.push(`${where}: url（公開先）は必須です。http(s) の URL を指定してください`);
  }

  return errors;
}

export function validateContent(): void {
  const errors = findContentErrors();
  if (errors.length > 0) {
    throw new Error(`作品データにエラーがあります:\n${errors.map((e) => `  - ${e}`).join("\n")}`);
  }
}

function entryErrors(
  where: string,
  entry: { slug: string; name: string; publishedAt?: string; addedAt?: string; links: { url: string }[]; thumbnail?: string },
): string[] {
  const errors: string[] = [];
  if (!SLUG_PATTERN.test(entry.slug)) errors.push(`${where}: slug は小文字英数字とハイフンだけにしてください`);
  if (!entry.name.trim()) errors.push(`${where}: name が空です`);
  if (entry.publishedAt !== undefined && !DATE_PATTERN.test(entry.publishedAt)) {
    errors.push(`${where}: publishedAt は YYYY-MM-DD 形式にしてください`);
  }
  // ビルドでは型チェックをしないので、書き忘れもここで検出する
  if (!entry.addedAt || !isCalendarDate(entry.addedAt)) {
    errors.push(`${where}: addedAt（サイトに追加した日）は必須です。実在する日付を YYYY-MM-DD 形式で書いてください`);
  }
  if (entry.thumbnail !== undefined && !entry.thumbnail.startsWith("/")) errors.push(`${where}: thumbnail は public/ 以下のパス（/ から始まる）にしてください`);
  for (const link of entry.links) {
    if (!isHttpUrl(link.url)) errors.push(`${where}: リンク "${link.url}" が正しくありません`);
  }
  return errors;
}

/** ひらがな・カタカナ・漢字・全角のかっこや句読点 */
const JAPANESE_PATTERN = /[\u3000-\u30ff\u4e00-\u9fff\uff01-\uff60]/;

/** 英語版に出るデータに日本語が残っていないか（en に書き忘れた項目は本体の日本語が使われるので、ここで見つかる） */
function translationErrors(where: string, { en, ...entry }: Translatable<App> | Translatable<Skill>): string[] {
  const errors: string[] = [];
  const walk = (key: string, value: unknown): void => {
    if (typeof value === "string") {
      if (JAPANESE_PATTERN.test(value)) errors.push(`${where}: ${key} の英語（en）がないか、日本語が残っています: ${value.slice(0, 30)}`);
    } else if (value && typeof value === "object") {
      for (const [k, v] of Object.entries(value)) walk(`${key}.${k}`, v);
    }
  };
  for (const [key, value] of Object.entries({ ...entry, ...en })) walk(key, value);
  return errors;
}

/** アプリ別の文書（サポート・プライバシーポリシー・利用規約・使い方）の検証 */
function documentErrors(where: string, app: App): string[] {
  const errors: string[] = [];
  const checkDate = (label: string, value: string | undefined, required: boolean) => {
    if (value === undefined) {
      if (required) errors.push(`${where}: ${label} が必要です`);
    } else if (!DATE_PATTERN.test(value)) errors.push(`${where}: ${label} は YYYY-MM-DD 形式にしてください`);
  };
  const checkSections = (label: string, sections: readonly DocSection[]) => {
    if (sections.length === 0) errors.push(`${where}: ${label}.sections が空です`);
    for (const dup of duplicates(sections.map((s) => s.heading))) errors.push(`${where}: ${label} の見出し「${dup}」が重複しています`);
    for (const section of sections) {
      if (!section.heading.trim() || !section.body.trim()) errors.push(`${where}: ${label} に見出しか本文が空の節があります`);
    }
  };
  const checkSource = (label: string, source: string | undefined) => {
    if (source !== undefined && !isHttpUrl(source)) errors.push(`${where}: ${label}.source "${source}" が正しくありません`);
  };

  if (app.support) {
    for (const dup of duplicates(app.support.faq.map((f) => f.q))) errors.push(`${where}: FAQ の質問「${dup}」が重複しています`);
  }
  if (app.privacy) {
    checkSections("privacy", app.privacy.sections);
    checkDate("privacy.establishedAt", app.privacy.establishedAt, false);
    checkDate("privacy.lastUpdated", app.privacy.lastUpdated, true);
    checkSource("privacy", app.privacy.source);
  }
  if (app.terms?.kind === "custom") {
    checkSections("terms", app.terms.sections);
    checkDate("terms.establishedAt", app.terms.establishedAt, false);
    checkDate("terms.lastUpdated", app.terms.lastUpdated, true);
    checkSource("terms", app.terms.source);
  }
  if (app.guide) {
    checkSections("guide", app.guide.sections);
    checkSource("guide", app.guide.source);
  }
  return errors;
}

function duplicates(values: readonly string[]): string[] {
  const seen = new Set<string>();
  const dups = new Set<string>();
  for (const v of values) {
    if (seen.has(v)) dups.add(v);
    seen.add(v);
  }
  return [...dups];
}

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}
