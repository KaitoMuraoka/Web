import { iconPaths } from "./iconPaths";

export type IconName = keyof typeof iconPaths;

/** 装飾用のアイコン。意味は隣のテキストか aria-label で伝えること */
export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      className={["icon", className].filter(Boolean).join(" ")}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}
