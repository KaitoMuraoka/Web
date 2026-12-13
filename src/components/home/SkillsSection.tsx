import { Link } from "react-router";
import { skills } from "../../content/catalog";
import { paths } from "../../site/paths";
import { Icon } from "../Icon";
import { SkillGrid } from "../SkillGrid";

const HOME_LIMIT = 6;

export function SkillsSection() {
  return (
    <section className="home-section" aria-labelledby="home-skills">
      <div className="section-head">
        <h2 id="home-skills">Skills</h2>
        <Link to={paths.skills()} className="see-all">
          すべて見る<span className="visually-hidden">（Skills の一覧）</span>
          <Icon name="arrowRight" />
        </Link>
      </div>
      <p className="section-lead">AI エージェント（Claude など）で使うスキルです。</p>
      <SkillGrid skills={skills.slice(0, HOME_LIMIT)} headingLevel={3} />
    </section>
  );
}
