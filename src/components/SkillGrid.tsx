import type { Skill } from "../content/types";
import type { HeadingLevel } from "./Heading";
import { SkillCard } from "./SkillCard";

export function SkillGrid({ skills, headingLevel, withIds = false }: { skills: readonly Skill[]; headingLevel: HeadingLevel; withIds?: boolean }) {
  return (
    <ul className="card-grid card-grid--skills">
      {skills.map((skill) => (
        <li key={skill.slug}>
          <SkillCard skill={skill} headingLevel={headingLevel} withId={withIds} />
        </li>
      ))}
    </ul>
  );
}
