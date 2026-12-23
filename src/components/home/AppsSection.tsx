import { apps } from "../../content/catalog";
import { useLocale, useMessages } from "../../i18n";
import { paths } from "../../site/paths";
import { AppGrid } from "../AppCard";
import { Icon } from "../Icon";
import { Link } from "../LocaleLink";
import { SectionTitle } from "../SectionTitle";

/** トップに並べる最大件数。実際に見えるのは 1 行に収まる分だけ（.card-grid--one-row）。残りは「すべて見る」から一覧へ */
const HOME_LIMIT = 6;

export function AppsSection() {
  const t = useMessages();
  const locale = useLocale();
  return (
    <section className="section" aria-labelledby="home-apps">
      <div className="container">
        <SectionTitle id="home-apps" sub={t.home.appsSub}>
          Apps
        </SectionTitle>
        <AppGrid apps={apps[locale].slice(0, HOME_LIMIT)} headingLevel={3} oneRow />
        <p className="section__more">
          <Link to={paths.apps()} className="button">
            {t.viewAll}<span className="visually-hidden">{t.viewAllNote("Apps")}</span>
            <Icon name="arrowRight" />
          </Link>
        </p>
      </div>
    </section>
  );
}
