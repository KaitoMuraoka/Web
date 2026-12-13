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
          {section.blocks.map((block, i) =>
            block.type === "p" ? (
              <p key={i}>{block.text}</p>
            ) : (
              <ul key={i}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ),
          )}
        </section>
      ))}
      <p className="policy-date">
        共通の方針の最終更新日：<time dateTime={commonPrivacyPolicy.lastUpdated}>{commonPrivacyPolicy.lastUpdated}</time>
      </p>
    </div>
  );
}
