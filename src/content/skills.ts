import type { Skill } from "./types";

/**
 * AI エージェント用スキルのデータ。
 * スキルには詳細ページを作らない。/skills/ の一覧のカードから、url（公開先）へ直接リンクする。
 * 0 件のあいだは /skills/ を生成せず、トップとナビゲーションにも表示しない。
 */
export const skills: Skill[] = [];
