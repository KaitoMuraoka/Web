import { ContactNote } from "../components/ContactNote";
import { ProfileIntro } from "../components/ProfileIntro";
import { SectionTitle } from "../components/SectionTitle";
import { WorkTimeline } from "../components/WorkTimeline";
import { profile, techStack, workHistory } from "../content/profile";
import { messages, useLocale, useMessages } from "../i18n";
import { localeFromPath } from "../i18n/locale";
import { pageMeta } from "../site/meta";
import { paths } from "../site/paths";
import type { Route } from "./+types/about";

export const meta = ({ location }: Route.MetaArgs) => {
  const locale = localeFromPath(location.pathname);
  const t = messages[locale];
  return pageMeta({
    locale,
    title: "About",
    description: t.about.description(t.withNote(profile[locale].name, profile[locale].fullName)),
    path: paths.about(),
  });
};

/** 旧サイトの About / Skills / Work History を 1 ページにまとめたもの */
export default function AboutRoute() {
  const t = useMessages();
  const locale = useLocale();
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
          <SectionTitle id="tech-stack" sub={t.about.techStackSub}>
            Tech Stack
          </SectionTitle>
          <div className="tech">
            <div>
              <h3 className="tech__subtitle">Development</h3>
              <ul className="chips" aria-label="Development">
                {techStack[locale].map((item) => (
                  <li key={item} className="chip">
                    {item}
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
          <SectionTitle id="work-history" sub={t.about.workHistorySub}>
            Work History
          </SectionTitle>
          <WorkTimeline items={workHistory[locale]} />
        </div>
      </section>

      <section className="section" aria-labelledby="contact">
        <div className="container container--narrow">
          <SectionTitle id="contact" sub={t.about.contactSub}>
            Contact
          </SectionTitle>
          <ContactNote />
        </div>
      </section>
    </div>
  );
}
