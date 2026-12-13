import { ContactNote } from "../components/ContactNote";
import { ExternalLink } from "../components/ExternalLink";
import { SocialLinks } from "../components/SocialLinks";
import { profile, talks, techStack, workHistory } from "../content/profile";
import { pageMeta } from "../site/meta";
import { paths } from "../site/paths";

export const meta = () =>
  pageMeta({
    title: "About",
    description: `${profile.name}（${profile.fullName}）の自己紹介。技術スタック、登壇歴、職歴を紹介しています。`,
    path: paths.about(),
    image: profile.avatar,
  });

export default function AboutRoute() {
  return (
    <div className="container page page--narrow about">
      <header className="about-hero">
        <img className="about-hero__avatar" src={profile.avatar} alt={`${profile.name} のアバター（とんぼのイラスト）`} width={160} height={160} />
        <div>
          <h1>I&apos;m {profile.name}</h1>
          <p className="about-hero__role">{profile.profession}</p>
        </div>
      </header>

      <section className="about-section" aria-label="プロフィール">
        {profile.bio.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <SocialLinks showLabels />
      </section>

      <section className="about-section" aria-labelledby="tech-stack">
        <h2 id="tech-stack">Tech Stack</h2>
        <ul className="tech-stack">
          {techStack.map((group) => (
            <li key={group.name} className="tech-stack__row">
              <span className="tech-stack__name">{group.name}</span>
              {group.items && (
                <ul className="chips" aria-label={`${group.name} の内訳`}>
                  {group.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="about-section" aria-labelledby="speaking">
        <h2 id="speaking">Speaking Experience</h2>
        <ol className="timeline">
          {talks.map((talk) => (
            <li key={talk.title} className="timeline__item">
              <h3>{talk.title}</h3>
              <p>{talk.description}</p>
              <ul className="inline-links">
                {talk.links.map((link) => (
                  <li key={link.url}>
                    <ExternalLink href={link.url}>{link.label}</ExternalLink>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-section" aria-labelledby="work-history">
        <h2 id="work-history">Work History</h2>
        <ol className="timeline">
          {workHistory.map((item) => (
            <li key={item.period} className="timeline__item">
              <p className="timeline__period">{item.period}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.highlights && (
                <ul className="bullets">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="about-section" aria-labelledby="contact">
        <h2 id="contact">Contact</h2>
        <ContactNote />
      </section>
    </div>
  );
}
