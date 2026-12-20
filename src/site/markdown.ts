/**
 * 文書（プライバシーポリシー・利用規約・使い方）の本文に使う、小さな Markdown のパーサー。
 * React に依存しないので、表示（src/components/Markdown.tsx）と検証（scripts/verify.ts）の両方から使う。
 *
 * 対応する書き方:
 * - 空行で段落を区切る。段落の中の改行はそのまま改行（<br>）になる
 * - `### 見出し` / `#### 見出し`
 * - `- 項目`（`* 項目` も可）、`1. 項目`。2 文字以上インデントすると入れ子のリストになる
 * - リスト項目の次の行をインデントすると、同じ項目の続き（改行）になる
 * - `**太字**`、`[リンクの文字](https://...)`、裸の URL（自動でリンクになる）
 *
 * HTML は書けない（文字列としてそのまま表示される）。
 */

export type Inline =
  | { type: "text"; text: string }
  | { type: "strong"; text: string }
  | { type: "link"; text: string; href: string }
  | { type: "br" };

export type ListItem = { content: Inline[]; children: Block[] };

export type Block =
  | { type: "p"; content: Inline[] }
  | { type: "h"; level: 3 | 4; content: Inline[] }
  | { type: "ul"; items: ListItem[] }
  | { type: "ol"; start: number; items: ListItem[] };

const LIST_ITEM = /^( *)([-*]|\d+\.) +(.*)$/;
const HEADING = /^(#{3,4}) +(.*)$/;
const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s<>"'）」』、。]+)/g;

export function parseInline(text: string): Inline[] {
  const result: Inline[] = [];
  text.split("\n").forEach((line, i) => {
    if (i > 0) result.push({ type: "br" });
    let last = 0;
    for (const m of line.matchAll(INLINE)) {
      if (m.index > last) result.push({ type: "text", text: line.slice(last, m.index) });
      if (m[1] !== undefined) result.push({ type: "strong", text: m[1] });
      else if (m[2] !== undefined) result.push({ type: "link", text: m[2], href: m[3] });
      else result.push({ type: "link", text: m[4], href: m[4] });
      last = m.index + m[0].length;
    }
    if (last < line.length) result.push({ type: "text", text: line.slice(last) });
  });
  return result;
}

type RawItem = { lines: string[]; childLines: string[] };
type RawList = { type: "ul" | "ol"; start: number; items: RawItem[] };

export function parseMarkdown(source: string): Block[] {
  const blocks: Block[] = [];
  let paragraph: string[] = [];
  let list: RawList | null = null;

  const flushParagraph = () => {
    if (paragraph.length > 0) blocks.push({ type: "p", content: parseInline(paragraph.join("\n")) });
    paragraph = [];
  };
  const flushList = () => {
    if (list) {
      const items = list.items.map((item) => ({
        content: parseInline(item.lines.join("\n")),
        children: item.childLines.length > 0 ? parseMarkdown(dedent(item.childLines)) : [],
      }));
      blocks.push(list.type === "ul" ? { type: "ul", items } : { type: "ol", start: list.start, items });
    }
    list = null;
  };

  for (const rawLine of source.replace(/\r\n?/g, "\n").split("\n")) {
    const line = rawLine.replace(/\s+$/, "");
    if (line.trim() === "") {
      flushParagraph();
      // 空行の後でも、インデントされた行が続けばリストの続きとして扱う
      continue;
    }
    const indent = line.length - line.trimStart().length;
    const heading = HEADING.exec(line);
    const item = LIST_ITEM.exec(line);

    if (list && indent >= 2) {
      const current: RawItem = list.items[list.items.length - 1];
      // 入れ子のリスト、または入れ子のリストの続き
      if (item || current.childLines.length > 0) current.childLines.push(line);
      else current.lines.push(line.trim());
      continue;
    }
    if (heading && indent === 0) {
      flushParagraph();
      flushList();
      blocks.push({ type: "h", level: heading[1].length === 3 ? 3 : 4, content: parseInline(heading[2]) });
      continue;
    }
    if (item && indent < 2) {
      flushParagraph();
      const type = item[2] === "-" || item[2] === "*" ? "ul" : "ol";
      if (!list || list.type !== type) {
        flushList();
        list = { type, start: type === "ol" ? Number.parseInt(item[2], 10) : 1, items: [] };
      }
      list.items.push({ lines: [item[3]], childLines: [] });
      continue;
    }
    flushList();
    paragraph.push(line.trim());
  }
  flushParagraph();
  flushList();
  return blocks;
}

function dedent(lines: string[]): string {
  const min = Math.min(...lines.map((l) => l.length - l.trimStart().length));
  return lines.map((l) => l.slice(min)).join("\n");
}

/** 表示される文字だけを取り出す（検証用）。ブロック・リスト項目・改行ごとに 1 つの文字列になる */
export function markdownTexts(source: string): string[] {
  const texts: string[] = [];
  const inlineTexts = (content: Inline[]) => {
    let current = "";
    for (const node of content) {
      if (node.type === "br") {
        texts.push(current);
        current = "";
      } else current += node.text;
    }
    texts.push(current);
  };
  const walk = (blocks: Block[]) => {
    for (const block of blocks) {
      if (block.type === "p" || block.type === "h") inlineTexts(block.content);
      else
        for (const item of block.items) {
          inlineTexts(item.content);
          walk(item.children);
        }
    }
  };
  walk(parseMarkdown(source));
  return texts.filter((t) => t.trim() !== "");
}

/** 本文に含まれるリンク先（検証用） */
export function markdownLinks(source: string): string[] {
  const links: string[] = [];
  for (const m of source.matchAll(INLINE)) {
    const href = m[3] ?? m[4];
    if (href) links.push(href);
  }
  return links;
}
