import type { ReactNode } from "react";
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useMatches } from "react-router";
import type { Route } from "./+types/root";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { NotFound } from "./components/NotFound";
import { useLocale, useMessages } from "./i18n";
import { localeRedirectScript } from "./i18n/detect";
import "@fontsource/montserrat/latin-500.css";
import "@fontsource/montserrat/latin-600.css";
import "@fontsource/montserrat/latin-700.css";
import "./styles/global.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.ico", sizes: "any" },
  { rel: "apple-touch-icon", href: "/images/apple-touch-icon.png" },
];

/** 404 ページのルート ID（routes.ts の page("*", "not-found")）。英語版は先頭に "en/" が付く */
const NOT_FOUND_ROUTE_ID = "routes/not-found";

export function Layout({ children }: { children: ReactNode }) {
  const t = useMessages();
  const locale = useLocale();
  // 404.html は Netlify が「存在しないすべての URL」で返すため、どの URL でも同じ表示になるよう
  // React のスクリプトを含めない静的 HTML として出力する（別の URL でハイドレーションすると不一致が起きるため）。
  // ブラウザ内での画面遷移で 404 を表示する場合は、これまでどおりスクリプトを残す。
  const isPrerender = typeof document === "undefined";
  const isNotFoundPage = useMatches().some((m) => m.id.endsWith(NOT_FOUND_ROUTE_ID));
  const withScripts = !(isPrerender && isNotFoundPage);
  return (
    <html lang={locale}>
      <head>
        <meta charSet="utf-8" />
        <script dangerouslySetInnerHTML={{ __html: localeRedirectScript }} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content="#7acdee" />
        <meta name="author" content="Kaito Muraoka" />
        <Meta />
        <Links />
      </head>
      <body>
        <a className="skip-link" href="#main">
          {t.skipToContent}
        </a>
        <Header notFound={isNotFoundPage} />
        <main id="main" className="site-main">
          {children}
        </main>
        <Footer notFound={isNotFoundPage} />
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
  const t = useMessages();
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFound />;
  return (
    <div className="container page">
      <h1>{t.error.title}</h1>
      <p>{t.error.body}</p>
    </div>
  );
}
