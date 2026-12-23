import type { ComponentType } from "react";
import { allApps } from "../content/apps";
import { skills } from "../content/skills";
import { AppsSection } from "../components/home/AppsSection";
import { SkillsSection } from "../components/home/SkillsSection";
import { paths } from "./paths";

/**
 * 作品のカテゴリ（Apps / Skills）のレジストリ。
 * ナビゲーションとトップのセクションは、ここに登録された順に、作品が 1 件以上あるものだけが表示される。
 * カテゴリを追加する手順は README を参照。
 */
export type Category = {
  key: string;
  label: string;
  path: string;
  count: () => number;
  /** トップページに出すセクション */
  HomeSection: ComponentType;
};

export const categories: Category[] = [
  { key: "apps", label: "Apps", path: paths.apps(), count: () => allApps.length, HomeSection: AppsSection },
  { key: "skills", label: "Skills", path: paths.skills(), count: () => skills.length, HomeSection: SkillsSection },
];

/** 作品が 1 件以上あるカテゴリ */
export function visibleCategories(): Category[] {
  return categories.filter((c) => c.count() > 0);
}

/** ヘッダーのナビゲーション: 作品があるカテゴリ + About */
export function navItems(): { label: string; path: string }[] {
  return [...visibleCategories().map(({ label, path }) => ({ label, path })), { label: "About", path: paths.about() }];
}
