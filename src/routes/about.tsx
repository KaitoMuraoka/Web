import { ContactNote } from "../components/ContactNote";
import { ProfileIntro } from "../components/ProfileIntro";
import { SectionTitle } from "../components/SectionTitle";
import { WorkTimeline } from "../components/WorkTimeline";
import { profile, techStack, workHistory } from "../content/profile";
import { pageMeta } from "../site/meta";
import { paths } from "../site/paths";

export const meta = () =>
  pageMeta({
    title: "About",
    description: `${profile.name}（${profile.fullName}）の自己紹介。技術スタックと職歴を紹介しています。`,
    path: paths.about(),
  });

/** 旧サイトの About / Skills / Work History を 1 ページにまとめたもの */
export default function AboutRoute() {
  return (
    <div className="about">
      <section className="section" aria-labelledby="about-title">
        <div className="container">
          <SectionTitle id="about-title" level={1}>
            About
          </SectionTitle>
          <ProfileIntro headingLevel={2} />
        </div>
      </section>

      {/* 旧サイトの「Skills」。AI エージェント用の Skills と区別するため Tech Stack と呼ぶ */}
      <section className="section" aria-labelledby="tech-stack">
        <div className="container">
          <SectionTitle id="tech-stack" sub="技術スタック">
            Tech Stack
          </SectionTitle>
          <div className="tech">
            <div>
              <h3 className="tech__subtitle">Development</h3>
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
            </div>
            <img className="tech__img" src="/images/skill.jpg" alt="" width={1200} height={800} loading="lazy" />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="work-history">
        <div className="container">
          <SectionTitle id="work-history" sub="職歴">
            Work History
          </SectionTitle>
          <WorkTimeline items={workHistory} />
        </div>
      </section>

      <section className="section" aria-labelledby="contact">
        <div className="container container--narrow">
          <SectionTitle id="contact" sub="ご連絡">
            Contact
          </SectionTitle>
          <ContactNote />
        </div>
      </section>
    </div>
  );
}
