import { Link } from "react-router";
import { useMessages } from "../i18n";
import { DEFAULT_LOCALE, localizePath } from "../i18n/locale";

/** 翻訳した文書の冒頭に出す、翻訳であることの案内と原文（日本語版）へのリンク。原文のページでは何も出さない */
export function TranslationNotice({ originalPath }: { originalPath: string }) {
  const { translationNotice } = useMessages().doc;
  if (!translationNotice) return null;
  return (
    <p className="translation-notice">
      {translationNotice((text) => (
        <Link to={localizePath(DEFAULT_LOCALE, originalPath)} hrefLang={DEFAULT_LOCALE}>
          {text}
        </Link>
      ))}
    </p>
  );
}
