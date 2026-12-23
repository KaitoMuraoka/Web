import type { Skill, Translatable } from "./types";

/**
 * AI エージェント用スキルのデータ。
 * スキルには詳細ページを作らない。/skills/ の一覧のカードから、url（公開先）へ直接リンクする。
 * 0 件のあいだは /skills/ を生成せず、トップとナビゲーションにも表示しない。
 * 公開日は確認できていないので、publishedAt は記入していない。
 */
export const skills: Translatable<Skill>[] = [
  {
    slug: "skimmable-replies",
    name: "skimmable-replies",
    tagline: "Claude の応答を、結論が先で流し読みしやすい形にする Claude Code プラグイン",
    status: "active",
    order: 1,
    addedAt: "2026-12-19",
    tags: ["Claude Code", "プラグイン", "フック"],
    links: [],
    url: "https://github.com/KaitoMuraoka/skimmable-replies",
    targets: ["Claude Code"],
    license: "MIT",
    en: {
      tagline: "A Claude Code plugin that makes Claude's replies easy to skim, with the conclusion first",
      tags: ["Claude Code", "Plugin", "Hooks"],
    },
  },
  {
    slug: "nihongo-de-ok",
    name: "nihongo-de-ok（日本語でおk）",
    tagline: "Claude Code が日本語以外で応答したら、日本語で書き直させるプラグイン",
    status: "active",
    order: 2,
    addedAt: "2026-12-19",
    tags: ["Claude Code", "プラグイン", "フック", "日本語"],
    links: [],
    url: "https://github.com/KaitoMuraoka/nihongo-de-ok",
    targets: ["Claude Code"],
    license: "MIT",
    en: {
      name: "nihongo-de-ok",
      tagline: "A plugin that makes Claude Code rewrite its reply in Japanese when it answers in another language",
      tags: ["Claude Code", "Plugin", "Hooks", "Japanese"],
    },
  },
  {
    slug: "implement-issue",
    name: "implement-issue",
    tagline: "GitHub Issue の実装から、シミュレータでの確認、レビュー、コミットまでを進める Agent Skill",
    status: "active",
    order: 3,
    addedAt: "2026-12-19",
    tags: ["Agent Skills", "GitHub", "iOS", "Android"],
    links: [],
    url: "https://github.com/KaitoMuraoka/implement-issue",
    targets: ["Agent Skills", "Claude Code"],
    license: "MIT",
    en: {
      tagline: "An Agent Skill that takes a GitHub Issue from implementation through simulator checks, review, and commit",
      tags: ["Agent Skills", "GitHub", "iOS", "Android"],
    },
  },
  {
    slug: "pr-body-sync",
    name: "pr-body-sync",
    tagline: "実装とずれた PR 本文を、ブランチの変更内容に合わせて修正する Agent Skill",
    status: "active",
    order: 4,
    addedAt: "2026-12-19",
    tags: ["Agent Skills", "GitHub", "Pull Request"],
    links: [],
    url: "https://github.com/KaitoMuraoka/pr-body-sync",
    targets: ["Agent Skills", "Claude Code"],
    license: "MIT",
    en: {
      tagline: "An Agent Skill that updates an outdated PR description to match the changes on the branch",
      tags: ["Agent Skills", "GitHub", "Pull Request"],
    },
  },
  {
    slug: "guided-implementation",
    name: "guided-implementation",
    tagline: "慣れていない領域の実装を、コードを読んで理解しながら1コミットずつ進める Agent Skill",
    status: "active",
    order: 5,
    addedAt: "2026-12-22",
    tags: ["Agent Skills", "GitHub", "Issue"],
    links: [],
    url: "https://github.com/KaitoMuraoka/guided-implementation",
    targets: ["Agent Skills", "Claude Code"],
    license: "MIT",
    en: {
      tagline: "An Agent Skill for working in unfamiliar territory: read and understand the code while implementing one commit at a time",
      tags: ["Agent Skills", "GitHub", "Issue"],
    },
  },
  {
    slug: "blog-writing-ja",
    name: "blog-writing-ja",
    tagline: "テーマやメモから、結論が先に伝わる日本語のブログ記事を一から書く Claude 用スキル",
    status: "active",
    order: 6,
    addedAt: "2026-12-23",
    tags: ["Agent Skills", "ブログ", "日本語"],
    links: [],
    url: "https://github.com/KaitoMuraoka/blog-writing-ja",
    targets: ["Claude"],
    en: {
      tagline: "A Claude skill that writes Japanese blog posts from a topic or notes, with the conclusion first",
      tags: ["Agent Skills", "Blogging", "Japanese"],
    },
  },
];
