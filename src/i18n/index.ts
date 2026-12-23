import { useLocation } from "react-router";
import { en } from "./en";
import { ja, type Messages } from "./ja";
import { localeFromPath, type Locale, type Localized } from "./locale";

/** 画面の文言。作品データ（アプリの説明など）の翻訳は src/content/ の各データにある */
export const messages: Localized<Messages> = { ja, en };

/** 表示中のページの言語（URL から決まる） */
export function useLocale(): Locale {
  return localeFromPath(useLocation().pathname);
}

export function useMessages(): Messages {
  return messages[useLocale()];
}
