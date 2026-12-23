import { HelloHero } from "../components/home/HelloHero";
import { Icon } from "../components/Icon";
import { Link } from "../components/LocaleLink";
import { ProfileIntro } from "../components/ProfileIntro";
import { SectionTitle } from "../components/SectionTitle";
import { profile } from "../content/profile";
import { messages, useMessages } from "../i18n";
import { localeFromPath, localizePath } from "../i18n/locale";
import { visibleCategories } from "../site/categories";
import { absoluteUrl } from "../site/config";
import { pageMeta } from "../site/meta";
import { paths } from "../site/paths";
import type { Route } from "./+types/home";

export const meta = ({ location }: Route.MetaArgs) => {
  const locale = localeFromPath(location.pathname);
  const t = messages[locale];
  return pageMeta({
    locale,
    path: paths.home(),
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: t.siteName,
      url: absoluteUrl(localizePath(locale, paths.home())),
      author: { "@type": "Person", name: t.withNote(profile[locale].name, profile[locale].fullName), image: absoluteUrl(profile[locale].avatar) },
    },
  });
};

export default function Home() {
  const t = useMessages();
  return (
    <div className="home">
      <HelloHero />

      {/* セクションの背景は白と薄い色が交互になる（旧サイトと同じ） */}
      <div id="home-content" className="home__sections">
        {visibleCategories().map(({ key, HomeSection }) => (
          <HomeSection key={key} />
        ))}

        <section className="section" aria-labelledby="home-about">
          <div className="container">
            <SectionTitle id="home-about">About</SectionTitle>
            <ProfileIntro headingLevel={3} lazyAvatar>
              <p className="profile__more">
                <Link to={paths.about()} className="button">
                  {t.home.moreProfile}
                  <Icon name="arrowRight" />
                </Link>
              </p>
            </ProfileIntro>
          </div>
        </section>
      </div>
    </div>
  );
}
