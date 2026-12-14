/** スクリーンショットの横スクロール。JavaScript なしで動く（CSS の scroll-snap のみ） */
export function Screenshots({ images, appName }: { images: readonly string[]; appName: string }) {
  if (images.length === 0) return null;
  return (
    // スクロール領域はキーボードでも操作できるよう tabIndex を付ける
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <ul className="screenshots" tabIndex={0} aria-label={`${appName} のスクリーンショット（横にスクロールできます）`}>
      {images.map((src, i) => (
        <li key={src} className="screenshots__item">
          <img src={src} alt={`${appName} のスクリーンショット ${i + 1}`} loading="lazy" />
        </li>
      ))}
    </ul>
  );
}
