import { Link } from "../components/LocaleLink";
import { NotFound } from "../components/NotFound";
import { findApp } from "../content/catalog";
import { messages, useLocale, useMessages } from "../i18n";
import { localeFromPath } from "../i18n/locale";
import { notFoundMeta, pageMeta } from "../site/meta";
import { paths } from "../site/paths";
import type { Route } from "./+types/app-support-thanks";

export const meta = ({ params, location }: Route.MetaArgs) => {
  const locale = localeFromPath(location.pathname);
  const t = messages[locale];
  const app = findApp(params.slug, locale);
  if (!app?.support) return notFoundMeta(locale);
  return pageMeta({
    locale,
    title: t.thanks.metaTitle(app.name),
    description: t.thanks.description(app.name),
    path: paths.appSupportThanks(app.slug),
    noindex: true,
  });
};

export default function AppSupportThanksRoute({ params }: Route.ComponentProps) {
  const t = useMessages();
  const locale = useLocale();
  const app = findApp(params.slug, locale);
  if (!app?.support) return <NotFound />;
  return (
    <div className="container page page--narrow thanks">
      <h1>{t.thanks.title}</h1>
      <p>{t.thanks.body(app.name)}</p>
      <ul className="thanks__links">
        <li>
          <Link to={paths.app(app.slug)} className="button button--primary">
            {t.thanks.backToApp(app.name)}
          </Link>
        </li>
        <li>
          <Link to={paths.home()} className="button">
            {t.backToHome}
          </Link>
        </li>
      </ul>
    </div>
  );
}
