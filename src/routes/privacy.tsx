import { PageHeader } from "../components/PageHeader";
import { CommonPolicy } from "../components/PolicyContent";
import { pageMeta } from "../site/meta";
import { paths } from "../site/paths";

/*
 * サイトと全作品に共通のプライバシーポリシー（本文は src/content/privacy.ts）。
 * ⚠️ 法的な文面は下書きです。公開前にオーナーによる確認が必要です。
 */

export const meta = () =>
  pageMeta({
    title: "プライバシーポリシー",
    description: "とんとんぼのサイトと、公開しているアプリ・スキルに共通のプライバシーポリシーです。",
    path: paths.privacy(),
  });

export default function PrivacyRoute() {
  return (
    <div className="container page page--narrow">
      <PageHeader title="プライバシーポリシー" />
      <CommonPolicy />
    </div>
  );
}
