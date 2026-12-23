import { NotFound } from "../components/NotFound";
import { PageHeader } from "../components/PageHeader";
import { SkillGrid } from "../components/SkillGrid";
import { skills as allSkills } from "../content/catalog";
import { contactX } from "../content/profile";
import { messages, useLocale, useMessages } from "../i18n";
import { localeFromPath } from "../i18n/locale";
import { pageMeta, notFoundMeta } from "../site/meta";
import { paths } from "../site/paths";
import type { Route } from "./+types/skills";

/**
 * AI エージェント用スキルの一覧。スキルには詳細ページを作らないので、ここが唯一の紹介場所になる。
 * 各カードは id="{slug}" を持ち、/skills/#{slug} で特定のスキルを指せる。
 */
export const meta = ({ location }: Route.MetaArgs) => {
  const locale = localeFromPath(location.pathname);
  const t = messages[locale];
  const skills = allSkills[locale];
  if (skills.length === 0) return notFoundMeta(locale);
  return pageMeta({
    locale,
    title: "Skills",
    description: t.skills.description,
    path: paths.skills(),
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: t.skills.listName,
      numberOfItems: skills.length,
      itemListElement: skills.map((skill, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: skill.name,
        description: skill.tagline,
        url: skill.url,
      })),
    },
  });
};

export default function SkillsRoute() {
  const t = useMessages();
  const locale = useLocale();
  const skills = allSkills[locale];
  if (skills.length === 0) return <NotFound />;
  return (
    <div className="tinted">
      <div className="container page">
        <PageHeader
          title="Skills"
          lead={
            <>
              <p>{t.skills.lead}</p>
              <p className="page-header__note">{t.skills.contact(contactX[locale])}</p>
            </>
          }
        />
        <SkillGrid skills={skills} headingLevel={2} withIds />
      </div>
    </div>
  );
}
