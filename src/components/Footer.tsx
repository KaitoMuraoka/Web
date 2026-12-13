import { Link } from "react-router";
import { COPYRIGHT_HOLDER, SITE_NAME } from "../site/config";
import { paths } from "../site/paths";
import { ContactNote } from "./ContactNote";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <ContactNote compact />
        <SocialLinks />
        <ul className="site-footer__links">
          <li>
            <Link to={paths.privacy()}>プライバシーポリシー</Link>
          </li>
          <li>
            <Link to={paths.about()}>About</Link>
          </li>
        </ul>
        <p className="site-footer__copy">
          <small>
            © {COPYRIGHT_HOLDER}（{SITE_NAME}）
          </small>
        </p>
      </div>
    </footer>
  );
}
