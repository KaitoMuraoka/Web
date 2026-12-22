import { Link } from "react-router";
import { apps } from "../../content/catalog";
import { paths } from "../../site/paths";
import { AppGrid } from "../AppCard";
import { Icon } from "../Icon";
import { SectionTitle } from "../SectionTitle";

/** トップに並べる最大件数。実際に見えるのは 1 行に収まる分だけ（.card-grid--one-row）。残りは「すべて見る」から一覧へ */
const HOME_LIMIT = 6;

export function AppsSection() {
  return (
    <section className="section" aria-labelledby="home-apps">
      <div className="container">
        <SectionTitle id="home-apps" sub="アプリ">
          Apps
        </SectionTitle>
        <AppGrid apps={apps.slice(0, HOME_LIMIT)} headingLevel={3} oneRow />
        <p className="section__more">
          <Link to={paths.apps()} className="button">
            すべて見る<span className="visually-hidden">（Apps の一覧）</span>
            <Icon name="arrowRight" />
          </Link>
        </p>
      </div>
    </section>
  );
}
