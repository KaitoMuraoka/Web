import { Link } from "react-router";
import { apps } from "../../content/catalog";
import { paths } from "../../site/paths";
import { AppGrid } from "../AppCard";
import { Icon } from "../Icon";

/** トップに並べる最大件数。これより多い場合は「すべて見る」から一覧へ */
const HOME_LIMIT = 6;

export function AppsSection() {
  return (
    <section className="home-section" aria-labelledby="home-apps">
      <div className="section-head">
        <h2 id="home-apps">Apps</h2>
        <Link to={paths.apps()} className="see-all">
          すべて見る<span className="visually-hidden">（Apps の一覧）</span>
          <Icon name="arrowRight" />
        </Link>
      </div>
      <AppGrid apps={apps.slice(0, HOME_LIMIT)} headingLevel={3} />
    </section>
  );
}
