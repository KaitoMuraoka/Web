import type { Skill } from "../content/types";
import type { HeadingLevel } from "./Heading";
import { SkillCard } from "./SkillCard";

/** oneRow を付けると、画面幅で決まる列数を超えたカードを隠し、1行だけ表示する（トップ用） */
export function SkillGrid({
  skills,
  headingLevel,
  withIds = false,
  oneRow = false,
}: {
  skills: readonly Skill[];
  headingLevel: HeadingLevel;
  withIds?: boolean;
  oneRow?: boolean;
}) {
  return (
    <ul className={`card-grid card-grid--skills${oneRow ? " card-grid--one-row" : ""}`}>
      {skills.map((skill) => (
        <li key={skill.slug}>
          <SkillCard skill={skill} headingLevel={headingLevel} withId={withIds} />
        </li>
      ))}
    </ul>
  );
}
