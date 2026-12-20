import { Fragment } from "react";
import { Link } from "react-router";
import { type Block, type Inline, parseMarkdown } from "../site/markdown";
import { ExternalLink } from "./ExternalLink";

/** 文書の本文（Markdown）を表示する。書ける記法は src/site/markdown.ts を参照 */
export function Markdown({ source }: { source: string }) {
  return <Blocks blocks={parseMarkdown(source)} />;
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {
          case "p":
            return (
              <p key={i}>
                <Inlines content={block.content} />
              </p>
            );
          case "h": {
            const H = block.level === 3 ? "h3" : "h4";
            return (
              <H key={i}>
                <Inlines content={block.content} />
              </H>
            );
          }
          case "ul":
          case "ol": {
            const items = block.items.map((item, j) => (
              <li key={j}>
                <Inlines content={item.content} />
                {item.children.length > 0 && <Blocks blocks={item.children} />}
              </li>
            ));
            return block.type === "ul" ? (
              <ul key={i}>{items}</ul>
            ) : (
              <ol key={i} start={block.start === 1 ? undefined : block.start}>
                {items}
              </ol>
            );
          }
        }
      })}
    </>
  );
}

function Inlines({ content }: { content: Inline[] }) {
  return (
    <>
      {content.map((node, i) => {
        switch (node.type) {
          case "text":
            return <Fragment key={i}>{node.text}</Fragment>;
          case "br":
            return <br key={i} />;
          case "strong":
            return <strong key={i}>{node.text}</strong>;
          case "link":
            if (node.href.startsWith("/")) {
              return (
                <Link key={i} to={node.href}>
                  {node.text}
                </Link>
              );
            }
            if (node.href.startsWith("mailto:")) {
              return (
                <a key={i} href={node.href}>
                  {node.text}
                </a>
              );
            }
            return (
              <ExternalLink key={i} href={node.href}>
                {node.text}
              </ExternalLink>
            );
        }
      })}
    </>
  );
}
