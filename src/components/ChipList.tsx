/** タグ・技術スタック・対応デバイスなどの小さなラベルの並び。className で見た目の変種（例: chips--pill）を足せる */
export function ChipList({ items, label, className }: { items: readonly string[]; label: string; className?: string }) {
  if (items.length === 0) return null;
  return (
    <ul className={className ? `chips ${className}` : "chips"} aria-label={label}>
      {items.map((item) => (
        <li key={item} className="chip">
          {item}
        </li>
      ))}
    </ul>
  );
}
