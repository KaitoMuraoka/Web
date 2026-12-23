import { useLocale } from "../i18n";
import { socialLinks, type SocialKey } from "../content/profile";
import { Icon, type IconName } from "./Icon";

const icons: Record<SocialKey, IconName> = {
  x: "x",
  github: "github",
  linkedin: "linkedin",
  appStore: "appStore",
  qiita: "article",
};

export function SocialLinks({ showLabels = false, variant }: { showLabels?: boolean; variant?: "footer" }) {
  const locale = useLocale();
  const className = ["social", showLabels && "social--labeled", variant && `social--${variant}`].filter(Boolean).join(" ");
  return (
    <ul className={className}>
      {socialLinks[locale].map((link) => (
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
