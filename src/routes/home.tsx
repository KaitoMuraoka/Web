import { Link } from "react-router";
import { ContactNote } from "../components/ContactNote";
import { FeaturedCard } from "../components/FeaturedCard";
import { HelloHero } from "../components/home/HelloHero";
import { Icon } from "../components/Icon";
import { ProfileIntro } from "../components/ProfileIntro";
import { SectionTitle } from "../components/SectionTitle";
import { featuredEntries } from "../content/catalog";
import { profile } from "../content/profile";
import { visibleCategories } from "../site/categories";
import { absoluteUrl, SITE_NAME, SITE_URL } from "../site/config";
import { pageMeta } from "../site/meta";
import { paths } from "../site/paths";

export const meta = () =>
  pageMeta({
    path: paths.home(),
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      author: { "@type": "Person", name: `${profile.name}（${profile.fullName}）`, image: absoluteUrl(profile.avatar) },
    },
  });

export default function Home() {
  const featured = featuredEntries();
  return (
    <div className="home">
      <HelloHero />

      {/* セクションの背景は白と薄い色が交互になる（旧サイトと同じ） */}
      <div id="home-content" className="home__sections">
        {featured.length > 0 && (
          <section className="section" aria-labelledby="home-featured">
            <div className="container">
              <SectionTitle id="home-featured" sub="注目の作品">
                Featured
              </SectionTitle>
              <ul className="card-grid card-grid--featured">
                {featured.map((entry) => (
                  <li key={`${entry.type}-${entry.item.slug}`}>
                    <FeaturedCard entry={entry} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {visibleCategories().map(({ key, HomeSection }) => (
          <HomeSection key={key} />
        ))}

        <section className="section" aria-labelledby="home-about">
          <div className="container">
            <SectionTitle id="home-about">About</SectionTitle>
            <ProfileIntro headingLevel={3}>
              <p className="profile__more">
                <Link to={paths.about()} className="button">
                  プロフィールを詳しく見る
                  <Icon name="arrowRight" />
                </Link>
              </p>
              <ContactNote />
            </ProfileIntro>
          </div>
        </section>
      </div>
    </div>
  );
}
