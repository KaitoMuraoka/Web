import { useMessages } from "../i18n";
import type { Status } from "../content/types";

/** beta / in-development / archived のときだけバッジを出す（active は何も出さない） */
export function StatusBadge({ status }: { status: Status }) {
  const t = useMessages();
  if (status === "active") return null;
  return <span className={`badge badge--status badge--${status}`}>{t.app.status[status]}</span>;
}
