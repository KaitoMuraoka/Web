import { NotFound } from "../components/NotFound";
import { notFoundMeta } from "../site/meta";

export const meta = () => notFoundMeta();

export default function NotFoundRoute() {
  return <NotFound />;
}
