import type { ReactNode } from "react";
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useMatches } from "react-router";
import type { Route } from "./+types/root";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { NotFound } from "./components/NotFound";
import "@fontsource/montserrat/latin-500.css";
import "@fontsource/montserrat/latin-600.css";
import "@fontsource/montserrat/latin-700.css";
import "./styles/global.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.ico", sizes: "any" },
  { rel: "apple-touch-icon", href: "/images/apple-touch-icon.png" },
];

/** 404 ページのルート ID（routes.ts の route("*", "routes/not-found.tsx")） */
const NOT_FOUND_ROUTE_ID = "routes/not-found";

export function Layout({ children }: { children: ReactNode }) {
  // 404.html は Netlify が「存在しないすべての URL」で返すため、どの URL でも同じ表示になるよう
  // JavaScript を含めない純粋な静的 HTML として出力する（別の URL でハイドレーションすると不一致が起きるため）。
  // ブラウザ内での画面遷移で 404 を表示する場合は、これまでどおりスクリプトを残す。
  const isPrerender = typeof document === "undefined";
  const isNotFoundPage = useMatches().some((m) => m.id === NOT_FOUND_ROUTE_ID);
  const withScripts = !(isPrerender && isNotFoundPage);
  return (
    <html lang="ja">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content="#7acdee" />
        <meta name="author" content="Kaito Muraoka" />
        <Meta />
        <Links />
      </head>
      <body>
        <a className="skip-link" href="#main">
          本文へ移動
        </a>
        <Header />
        <main id="main" className="site-main">
          {children}
        </main>
        <Footer />
        {withScripts && (
          <>
            <ScrollRestoration />
            <Scripts />
          </>
        )}
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFound />;
  return (
    <div className="container page">
      <h1>エラーが発生しました</h1>
      <p>ページを表示できませんでした。時間をおいて再度お試しください。</p>
    </div>
  );
}
