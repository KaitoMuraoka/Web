import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { appPlatforms, platformKeys } from "./platforms/registry";

/**
 * ルート定義。どのパスを静的 HTML として出力するかは src/site/pages.ts（作品データから自動生成）が決める。
 * /apps/ios/ などプラットフォーム別の一覧はレジストリから作る。静的なセグメントは :slug より優先される。
 */
export default [
  index("routes/home.tsx"),
  route("apps", "routes/apps.tsx", { id: "apps" }),
  ...platformKeys.map((p) => route(`apps/${appPlatforms[p].listPath}`, "routes/apps.tsx", { id: `apps-${p}` })),
  route("apps/:slug", "routes/app-detail.tsx"),
  route("apps/:slug/support", "routes/app-support.tsx"),
  route("apps/:slug/support/thanks", "routes/app-support-thanks.tsx"),
  route("apps/:slug/privacy", "routes/app-privacy.tsx"),
  route("apps/:slug/terms", "routes/app-terms.tsx"),
  route("apps/:slug/guide", "routes/app-guide.tsx"),
  route("skills", "routes/skills.tsx"),
  route("privacy", "routes/privacy.tsx"),
  route("about", "routes/about.tsx"),
  // /404/ と、存在しないすべてのパス
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
