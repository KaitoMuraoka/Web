import { Link } from "react-router";
import { ContactNote } from "../components/ContactNote";
import { FeaturedCard } from "../components/FeaturedCard";
import { Icon } from "../components/Icon";
import { featuredEntries } from "../content/catalog";
import { profile } from "../content/profile";
import { visibleCategories } from "../site/categories";
import { absoluteUrl, SITE_NAME, SITE_TAGLINE, SITE_URL } from "../site/config";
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
    <div className="container page home">
      <section className="hero" aria-labelledby="hero-title">
        <img className="hero__logo" src="/images/tonfly.png" alt="" width={160} height={160} />
        <h1 id="hero-title" className="hero__title">
          {SITE_NAME}
        </h1>
        <p className="hero__lead">{SITE_TAGLINE}</p>
      </section>

      {featured.length > 0 && (
        <section className="home-section" aria-labelledby="home-featured">
          <div className="section-head">
            <h2 id="home-featured">注目の作品</h2>
          </div>
          <ul className="card-grid card-grid--featured">
            {featured.map((entry) => (
              <li key={`${entry.type}-${entry.item.slug}`}>
                <FeaturedCard entry={entry} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {visibleCategories().map(({ key, HomeSection }) => (
        <HomeSection key={key} />
      ))}

      <section className="home-section profile-card" aria-labelledby="home-profile">
        <img className="profile-card__avatar" src={profile.avatar} alt="" width={96} height={96} loading="lazy" />
        <div className="profile-card__body">
          <h2 id="home-profile">
            {profile.name}
            <span className="profile-card__role">{profile.profession}</span>
          </h2>
          <p>{profile.bio[0]}</p>
          <p>
            <Link to={paths.about()} className="see-all">
              プロフィールを詳しく見る
              <Icon name="arrowRight" />
            </Link>
          </p>
          <ContactNote />
        </div>
      </section>
    </div>
  );
}
