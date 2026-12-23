import { Link as RouterLink, NavLink as RouterNavLink, type LinkProps, type NavLinkProps } from "react-router";
import { useLocale } from "../i18n";
import { localizePath } from "../i18n/locale";

/**
 * サイト内リンク。to には src/site/paths.ts のパス（言語の接頭辞なし）を渡すと、表示中の言語の URL になる。
 * react-router の Link を直接使うと英語ページから日本語ページへ飛んでしまうので、必ずこちらを使う（verify でも確認している）。
 */
export function Link({ to, ...props }: Omit<LinkProps, "to"> & { to: string }) {
  return <RouterLink to={localizePath(useLocale(), to)} {...props} />;
}

export function NavLink({ to, ...props }: Omit<NavLinkProps, "to"> & { to: string }) {
  return <RouterNavLink to={localizePath(useLocale(), to)} {...props} />;
}
