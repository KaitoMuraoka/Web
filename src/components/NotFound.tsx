import { Link } from "react-router";
import { paths } from "../site/paths";

export function NotFound() {
  return (
    <div className="container page page--narrow not-found">
      <p className="not-found__code">404</p>
      <h1>ページが見つかりません</h1>
      <p>お探しのページは移動または削除されたか、URL が間違っている可能性があります。</p>
      <p>
        <Link to={paths.home()} className="button button--primary">
          トップへ戻る
        </Link>
      </p>
    </div>
  );
}
