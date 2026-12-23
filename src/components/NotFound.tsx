import { useMessages } from "../i18n";
import { paths } from "../site/paths";
import { Link } from "./LocaleLink";

export function NotFound() {
  const t = useMessages();
  return (
    <div className="container page page--narrow not-found">
      <p className="not-found__code">404</p>
      <h1>{t.notFound.title}</h1>
      <p>{t.notFound.body}</p>
      <p>
        <Link to={paths.home()} className="button button--primary">
          {t.backToHome}
        </Link>
      </p>
    </div>
  );
}
