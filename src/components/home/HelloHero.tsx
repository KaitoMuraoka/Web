import { Fragment, type CSSProperties } from "react";
import { useMessages } from "../../i18n";

/** 旧サイトの湯気の並び（--i が湯気ごとのアニメーションのずれ） */
const VAPOUR = [1, 3, 16, 5, 13, 20, 6, 7, 10, 8, 17, 11, 12, 14, 2, 9, 15, 4, 19];

/**
 * トップのファーストビュー。旧サイトの「HELLO.」とコーヒーカップをそのまま再現している。
 * 旧サイトでは ScrollReveal（JavaScript）で横・上から出していたが、JavaScript が読み込まれるまで
 * 空白に見える問題があったため、同じ動きを CSS アニメーション（ページ表示時に 1 回）で行う。
 * JavaScript が無効でも、アニメーション後の状態で表示される。
 */
export function HelloHero() {
  const t = useMessages();
  return (
    <section className="hello" aria-labelledby="hello-title">
      <div className="hello__inner">
        <div className="hello__heading">
          <h1 id="hello-title" className="hello__title">
            <span className="hello__title-shadow">HE</span>
            <br />
            LLO.
            <span className="visually-hidden">{t.note(t.siteName)}</span>
          </h1>
          <p className="hello__lead">
            {t.siteTaglinePhrases.map((phrase, i) => (
              <Fragment key={phrase}>
                {i > 0 && <wbr />}
                <span className="hello__phrase">{phrase}</span>
              </Fragment>
            ))}
          </p>
        </div>
        <div className="hello__scroll">
          <a href="#home-content" className="hello__scroll-link">
            Scroll down
          </a>
        </div>
        <div className="hello__coffee" aria-hidden="true">
          <div className="coffee" title="Welcome! Have a cup of coffee.">
            <div className="coffee__plate" />
            <div className="coffee__cup">
              <div className="coffee__top">
                <div className="coffee__vapour">
                  {VAPOUR.map((i, index) => (
                    <span key={index} style={{ "--i": i } as CSSProperties} />
                  ))}
                </div>
                <div className="coffee__circle">
                  <div className="coffee__tea" />
                </div>
              </div>
              <div className="coffee__handle" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
