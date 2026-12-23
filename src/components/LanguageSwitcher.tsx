import { useSyncExternalStore } from "react";
import { Link, useLocation } from "react-router";
import { rememberLocale } from "../i18n/detect";
import { localeFromPath, localeInfo, LOCALES, localizePath, stripLocale } from "../i18n/locale";
import { paths } from "../site/paths";

const subscribe = () => () => {};

/**
 * 同じページのほかの言語版へのリンク。
 * アプリから開いたサポートページのクエリ（app_version など）は、言語を切り替えても引き継ぐ。
 * プリレンダリングした HTML にはクエリが無いので、ハイドレーションが終わってから付ける。
 */
export function LanguageSwitcher({ className, notFound = false }: { className: string; notFound?: boolean }) {
  const { pathname } = useLocation();
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => "");
  const current = localeFromPath(pathname);
  // プリレンダリング中のパスには末尾スラッシュが無いので、付けて揃える。
  // 404 ページは存在しない URL で表示されるので、ほかの言語のトップへ移動する
  const path = notFound ? paths.home() : stripLocale(pathname).replace(/\/?$/, "/");
  return LOCALES.filter((l) => l !== current).map((l) => (
    <Link
      key={l}
      to={{ pathname: localizePath(l, path), search }}
      className={className}
      lang={l}
      hrefLang={l}
      onClick={() => rememberLocale(l)}
    >
      <span className="lang-switch__full">{localeInfo[l].name}</span>
      <span className="lang-switch__short" aria-hidden="true">
        {localeInfo[l].shortName}
      </span>
    </Link>
  ));
}
