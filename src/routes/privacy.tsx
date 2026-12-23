import { PageHeader } from "../components/PageHeader";
import { CommonPolicy } from "../components/PolicyContent";
import { messages, useMessages } from "../i18n";
import { localeFromPath } from "../i18n/locale";
import { pageMeta } from "../site/meta";
import { paths } from "../site/paths";
import type { Route } from "./+types/privacy";

/*
 * サイトと全作品に共通のプライバシーポリシー（本文は src/content/privacy.ts）。
 * ⚠️ 法的な文面は下書きです。公開前にオーナーによる確認が必要です。
 */

export const meta = ({ location }: Route.MetaArgs) => {
  const locale = localeFromPath(location.pathname);
  const t = messages[locale];
  return pageMeta({
    locale,
    title: t.privacyPolicy,
    description: t.doc.commonPrivacyDescription,
    path: paths.privacy(),
  });
};

export default function PrivacyRoute() {
  const t = useMessages();
  return (
    <div className="container page page--narrow">
      <PageHeader title={t.privacyPolicy} />
      <CommonPolicy />
    </div>
  );
}
