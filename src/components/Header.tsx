import { Link, NavLink } from "react-router";
import { SITE_NAME } from "../site/config";
import { navItems } from "../site/categories";

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner container">
        <Link to="/" className="site-logo">
          <img src="/images/tonfly-72.png" alt="" width={36} height={36} />
          <span>{SITE_NAME}</span>
        </Link>
        <nav aria-label="メイン">
          <ul className="site-nav">
            {navItems().map((item) => (
              <li key={item.path}>
                <NavLink to={item.path} className="site-nav__link">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
