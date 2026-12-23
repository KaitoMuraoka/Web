import { skills } from "../../content/catalog";
import { useLocale, useMessages } from "../../i18n";
import { paths } from "../../site/paths";
import { Icon } from "../Icon";
import { Link } from "../LocaleLink";
import { SectionTitle } from "../SectionTitle";
import { SkillGrid } from "../SkillGrid";

const HOME_LIMIT = 6;

export function SkillsSection() {
  const t = useMessages();
  const locale = useLocale();
  return (
    <section className="section" aria-labelledby="home-skills">
      <div className="container">
        <SectionTitle id="home-skills" sub={t.home.skillsSub}>
          Skills
        </SectionTitle>
        <SkillGrid skills={skills[locale].slice(0, HOME_LIMIT)} headingLevel={3} oneRow />
        <p className="section__more">
          <Link to={paths.skills()} className="button">
            {t.viewAll}<span className="visually-hidden">{t.viewAllNote("Skills")}</span>
            <Icon name="arrowRight" />
          </Link>
        </p>
      </div>
    </section>
  );
}
