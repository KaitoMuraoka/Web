import { Link } from "react-router";
import { NotFound } from "../components/NotFound";
import { findApp } from "../content/catalog";
import { notFoundMeta, pageMeta } from "../site/meta";
import { paths } from "../site/paths";
import type { Route } from "./+types/app-support-thanks";

export const meta = ({ params }: Route.MetaArgs) => {
  const app = findApp(params.slug);
  if (!app?.support) return notFoundMeta();
  return pageMeta({
    title: `送信しました（${app.name} のサポート）`,
    description: `${app.name} へのお問い合わせを受け付けました。`,
    path: paths.appSupportThanks(app.slug),
    noindex: true,
  });
};

export default function AppSupportThanksRoute({ params }: Route.ComponentProps) {
  const app = findApp(params.slug);
  if (!app?.support) return <NotFound />;
  return (
    <div className="container page page--narrow thanks">
      <h1>送信しました</h1>
      <p>{app.name} へのお問い合わせありがとうございます。内容を確認し、必要に応じて入力いただいたメールアドレスにご連絡します。</p>
      <ul className="thanks__links">
        <li>
          <Link to={paths.app(app.slug)} className="button button--primary">
            {app.name} のページへ戻る
          </Link>
        </li>
        <li>
          <Link to={paths.home()} className="button">
            トップへ戻る
          </Link>
        </li>
      </ul>
    </div>
  );
}
