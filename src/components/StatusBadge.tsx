import { statusLabels } from "../content/catalog";
import type { Status } from "../content/types";

/** beta / in-development / archived のときだけバッジを出す（active は何も出さない） */
export function StatusBadge({ status }: { status: Status }) {
  const label = statusLabels[status];
  if (!label) return null;
  return <span className={`badge badge--status badge--${status}`}>{label}</span>;
}
