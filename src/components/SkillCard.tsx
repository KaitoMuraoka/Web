import { useMessages } from "../i18n";
import type { Skill } from "../content/types";
import { ChipList } from "./ChipList";
import { EntryCard } from "./EntryCard";
import type { HeadingLevel } from "./Heading";
import { NewBadge } from "./NewBadge";
import { StatusBadge } from "./StatusBadge";

/** スキルのカード。詳細ページは無いので、公開先（url）へ直接リンクする */
export function SkillCard({ skill, headingLevel, withId = false }: { skill: Skill; headingLevel: HeadingLevel; withId?: boolean }) {
  const t = useMessages();
  return (
    <EntryCard
      id={withId ? skill.slug : undefined}
      href={skill.url}
      external
      headingLevel={headingLevel}
      eyebrow={
        <span className="skill-card__head">
          <SkillIcon skill={skill} />
          <span className="skill-card__badges">
            <NewBadge addedAt={skill.addedAt} />
            <span className="badge badge--skill">Skill</span>
          </span>
        </span>
      }
      title={skill.name}
      badges={<StatusBadge status={skill.status} />}
      tagline={skill.tagline}
      meta={<ChipList items={skill.targets} label={t.skills.targets} />}
    />
  );
}

export function SkillIcon({ skill }: { skill: Skill }) {
  if (skill.icon) {
    return <img className="skill-icon" src={skill.icon} alt="" width={48} height={48} loading="lazy" />;
  }
  return (
    <span className="skill-icon skill-icon--monogram" aria-hidden="true">
      {Array.from(skill.name)[0]?.toUpperCase()}
    </span>
  );
}
