import { Link } from "react-router";
import { commonPrivacyPolicy } from "../content/privacy";

/** サイトと全作品に共通のプライバシーポリシー本文 */
export function CommonPolicy({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="prose">
      <p>{commonPrivacyPolicy.intro}</p>
      {commonPrivacyPolicy.sections.map((section) => (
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
        最終更新日：<time dateTime={commonPrivacyPolicy.lastUpdated}>{commonPrivacyPolicy.lastUpdated}</time>
      </p>
    </div>
  );
}
