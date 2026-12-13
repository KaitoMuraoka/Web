import { socialLinks, type SocialKey } from "../content/profile";
import { Icon, type IconName } from "./Icon";

const icons: Record<SocialKey, IconName> = {
  x: "x",
  github: "github",
  linkedin: "linkedin",
  appStore: "appStore",
  qiita: "article",
};

export function SocialLinks({ showLabels = false }: { showLabels?: boolean }) {
  return (
    <ul className={showLabels ? "social social--labeled" : "social"}>
      {socialLinks.map((link) => (
        <li key={link.key}>
          <a className="social__link" href={link.url} rel="noopener me" title={link.note} aria-label={showLabels ? undefined : link.label}>
            <Icon name={icons[link.key]} />
            {showLabels && <span>{link.label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
