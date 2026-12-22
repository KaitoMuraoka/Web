import { Link } from "react-router";
import { skills } from "../../content/catalog";
import { paths } from "../../site/paths";
import { Icon } from "../Icon";
import { SectionTitle } from "../SectionTitle";
import { SkillGrid } from "../SkillGrid";

const HOME_LIMIT = 6;

export function SkillsSection() {
  return (
    <section className="section" aria-labelledby="home-skills">
      <div className="container">
        <SectionTitle id="home-skills" sub="AI エージェント（Claude など）で使うスキル">
          Skills
        </SectionTitle>
        <SkillGrid skills={skills.slice(0, HOME_LIMIT)} headingLevel={3} oneRow />
        <p className="section__more">
          <Link to={paths.skills()} className="button">
            すべて見る<span className="visually-hidden">（Skills の一覧）</span>
            <Icon name="arrowRight" />
          </Link>
        </p>
      </div>
    </section>
  );
}
