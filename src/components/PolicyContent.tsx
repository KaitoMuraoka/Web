import { commonPrivacyPolicy } from "../content/privacy";
import { useLocale, useMessages } from "../i18n";
import { paths } from "../site/paths";
import { Link } from "./LocaleLink";
import { TranslationNotice } from "./TranslationNotice";

/** サイトと全作品に共通のプライバシーポリシー本文 */
export function CommonPolicy({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const t = useMessages();
  const policy = commonPrivacyPolicy[useLocale()];
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="prose">
      <TranslationNotice originalPath={paths.privacy()} />
      <p>{policy.intro}</p>
      {policy.sections.map((section) => (
        <section key={section.heading}>
          <H>{section.heading}</H>
          {section.blocks.map((block, i) => {
            switch (block.type) {
              case "p":
                return <p key={i}>{block.text}</p>;
              case "ul":
                return (
                  <ul key={i}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              case "links":
                return (
                  <ul key={i}>
                    {block.items.map((item) => (
                      <li key={item.to}>
                        <Link to={item.to}>{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                );
            }
          })}
        </section>
      ))}
      <p className="policy-date">
        {t.withColon(t.lastUpdated)}<time dateTime={policy.lastUpdated}>{policy.lastUpdated}</time>
      </p>
    </div>
  );
}
