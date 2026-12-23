import { useMessages } from "../i18n";
import { navItems } from "../site/categories";
import { paths } from "../site/paths";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Link, NavLink } from "./LocaleLink";

export function Header({ notFound = false }: { notFound?: boolean }) {
  const t = useMessages();
  return (
    <header className="site-header">
      <div className="site-header__inner container">
        <Link to={paths.home()} className="site-logo">
          <img src="/images/tonfly-72.png" alt="" width={36} height={36} />
          <span>{t.siteName}</span>
        </Link>
        <nav aria-label={t.mainNav}>
          <ul className="site-nav">
            {navItems().map((item) => (
              <li key={item.path}>
                <NavLink to={item.path} className="site-nav__link">
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <LanguageSwitcher className="site-nav__link lang-switch" notFound={notFound} />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
