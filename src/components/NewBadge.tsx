import { useSyncExternalStore } from "react";
import { isNew } from "../site/newness";

const subscribe = () => () => {};

/**
 * サイトに追加してから 3 か月のあいだだけ「NEW」を出す。
 * ページは静的 HTML なので、ビルド時に判定すると次のデプロイまで表示が残ってしまう。
 * そのため HTML には含めず、閲覧した時点の日時でブラウザが判定する。
 */
export function NewBadge({ addedAt }: { addedAt: string }) {
  const visible = useSyncExternalStore(
    subscribe,
    () => isNew(addedAt, Date.now()),
    () => false,
  );
  return visible ? <span className="badge badge--new">NEW</span> : null;
}
