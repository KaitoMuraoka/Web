import { NotFound } from "../components/NotFound";
import { PageHeader } from "../components/PageHeader";
import { SkillGrid } from "../components/SkillGrid";
import { ExternalLink } from "../components/ExternalLink";
import { skills } from "../content/catalog";
import { contactX } from "../content/profile";
import { pageMeta, notFoundMeta } from "../site/meta";
import { paths } from "../site/paths";

/**
 * AI エージェント用スキルの一覧。スキルには詳細ページを作らないので、ここが唯一の紹介場所になる。
 * 各カードは id="{slug}" を持ち、/skills/#{slug} で特定のスキルを指せる。
 */
export const meta = () => {
  if (skills.length === 0) return notFoundMeta();
  return pageMeta({
    title: "Skills",
    description: "とんとんぼが作った AI エージェント（Claude など）用スキルの一覧です。",
    path: paths.skills(),
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "AI エージェント用スキル",
      numberOfItems: skills.length,
      itemListElement: skills.map((skill, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: skill.name,
        description: skill.tagline,
        url: skill.url,
      })),
    },
  });
};

export default function SkillsRoute() {
  if (skills.length === 0) return <NotFound />;
  return (
    <div className="tinted">
      <div className="container page">
        <PageHeader
          title="Skills"
          lead={
            <>
              <p>AI エージェント（Claude など）で使うスキルです。各カードから公開先（GitHub など）へ移動します。</p>
              <p className="page-header__note">
                スキルについてのお問い合わせは、各スキルの公開先（GitHub の Issues など）か{" "}
                <ExternalLink href={contactX.url}>{contactX.label}</ExternalLink> で受け付けています。
              </p>
            </>
          }
        />
        <SkillGrid skills={skills} headingLevel={2} withIds />
      </div>
    </div>
  );
}
