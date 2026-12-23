import { useMessages } from "../i18n";
import { navItems } from "../site/categories";
import { COPYRIGHT_HOLDER } from "../site/config";
import { paths } from "../site/paths";
import { ContactNote } from "./ContactNote";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Link } from "./LocaleLink";
import { SocialLinks } from "./SocialLinks";

/** 旧サイトと同じ、濃い色の 3 列のフッター（サイト名 / EXPLORE / FOLLOW） */
export function Footer({ notFound = false }: { notFound?: boolean }) {
  const t = useMessages();
  return (
    <footer className="footer">
      <div className="container footer__container">
        <div className="footer__data">
          <p className="footer__title">{t.siteName}</p>
          <p className="footer__text">{t.siteName}&apos;s website</p>
          <LanguageSwitcher className="footer__link footer__lang" notFound={notFound} />
        </div>

        <nav className="footer__data" aria-labelledby="footer-explore">
          <p id="footer-explore" className="footer__title">
            EXPLORE
          </p>
          <ul className="footer__links">
            <li>
              <Link to={paths.home()} className="footer__link">
                Home
              </Link>
            </li>
            {navItems().map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="footer__link">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to={paths.privacy()} className="footer__link">
                {t.privacyPolicy}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="footer__data">
          <p className="footer__title">FOLLOW</p>
          <SocialLinks variant="footer" />
          <ContactNote compact />
        </div>
      </div>
      <p className="footer__copy">
        <small>
          © {t.withNote(COPYRIGHT_HOLDER, t.siteName)}
        </small>
      </p>
    </footer>
  );
}
