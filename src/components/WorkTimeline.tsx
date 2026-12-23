import { useMessages } from "../i18n";
import type { Project, WorkHistoryItem } from "../content/profile";
import { ChipList } from "./ChipList";

const PRESENT = "Present";

/** "2025-04" → "2025.04" */
function formatMonth(month: string): string {
  return month.replace("-", ".");
}

/** 並び替えに使う終了月。現職（Present）はどの月よりも新しい扱いにする */
function endKey(item: WorkHistoryItem): string {
  return item.period.end === PRESENT ? "9999-99" : item.period.end;
}

/** 開始月の新しい順（同じなら終了月の新しい順）。配列の順番に関係なく、新しいものが上に来る */
function sortNewestFirst(items: readonly WorkHistoryItem[]): WorkHistoryItem[] {
  return [...items].sort((a, b) => b.period.start.localeCompare(a.period.start) || endKey(b).localeCompare(endKey(a)));
}

/** 詳細（概要・実績・技術・プロジェクト）が無い項目は、期間とタイトルだけの小さな表示にする */
function isMinor(item: WorkHistoryItem): boolean {
  return !item.summary && !item.highlights?.length && !item.tags?.length && !item.projects?.length;
}

/** 「2025.04 — Present」「2024.04 — 2025.03」、開始と終了が同じ月なら「2023.03」 */
function Period({ start, end }: WorkHistoryItem["period"]) {
  const t = useMessages();
  const startTime = <time dateTime={start}>{formatMonth(start)}</time>;
  if (start === end) return <p className="timeline__period">{startTime}</p>;
  return (
    <p className="timeline__period">
      {startTime}
      <span aria-hidden="true"> — </span>
      <span className="visually-hidden">{t.about.periodTo}</span>
      {end === PRESENT ? (
        <span className="timeline__present">{PRESENT}</span>
      ) : (
        <time dateTime={end}>{formatMonth(end)}</time>
      )}
    </p>
  );
}

function Highlights({ items }: { items?: readonly string[] }) {
  if (!items?.length) return null;
  return (
    <ul className="bullets timeline__highlights">
      {items.map((h) => (
        <li key={h}>{h}</li>
      ))}
    </ul>
  );
}

function ProjectBlock({ project }: { project: Project }) {
  const t = useMessages();
  return (
    <li className="timeline__project">
      <h4 className="timeline__project-name">{project.name}</h4>
      <p className="timeline__project-meta">
        {t.joinPair(project.role, project.team)}
      </p>
      <p className="timeline__summary">{project.summary}</p>
      <Highlights items={project.highlights} />
      <ChipList items={project.tags} label={t.about.techUsed(project.name)} className="chips--pill" />
    </li>
  );
}

/**
 * 職歴のタイムライン（縦線に沿って新しい順に並べる 1 カラム）。
 * 内容は src/content/profile.ts の workHistory から作るので、職歴の追加・編集はデータだけでよい。
 * 見出しは h3（職歴）・h4（プロジェクト）。h2 のセクション見出しの中に置く前提。
 */
export function WorkTimeline({ items }: { items: readonly WorkHistoryItem[] }) {
  const t = useMessages();
  return (
    <ol className="timeline">
      {sortNewestFirst(items).map((item) => {
        const current = item.period.end === PRESENT;
        const minor = isMinor(item);
        const className = ["timeline__item", current && "timeline__item--current", minor && "timeline__item--minor"]
          .filter(Boolean)
          .join(" ");
        return (
          <li key={`${item.period.start}-${item.title}`} className={className}>
            <span className="timeline__dot" aria-hidden="true" />
            {minor ? (
              <>
                <Period {...item.period} />
                <h3 className="timeline__title">{item.title}</h3>
              </>
            ) : (
              <div className="timeline__card">
                <Period {...item.period} />
                <h3 className="timeline__title">{item.title}</h3>
                {item.summary && <p className="timeline__summary">{item.summary}</p>}
                <Highlights items={item.highlights} />
                {item.tags && <ChipList items={item.tags} label={t.about.techUsed(item.title)} className="chips--pill" />}
                {item.projects && item.projects.length > 0 && (
                  <ul className="timeline__projects" aria-label={t.about.projectsOf(item.title)}>
                    {item.projects.map((project) => (
                      <ProjectBlock key={project.name} project={project} />
                    ))}
                  </ul>
                )}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
