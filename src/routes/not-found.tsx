import { NotFound } from "../components/NotFound";
import { localeFromPath } from "../i18n/locale";
import { notFoundMeta } from "../site/meta";
import type { Route } from "./+types/not-found";

export const meta = ({ location }: Route.MetaArgs) => notFoundMeta(localeFromPath(location.pathname));

export default function NotFoundRoute() {
  return <NotFound />;
}
