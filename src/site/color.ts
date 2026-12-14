/** 背景色 hex（#rrggbb）に対して読みやすい文字色（黒か白）を返す。WCAG の相対輝度で判定する */
export function readableTextColor(hex: string): string {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (!m) return "#ffffff";
  const [r, g, b] = m.slice(1).map((h) => {
    const c = parseInt(h, 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  // 白との比 (1.05)/(L+0.05) と、黒(#111)との比を比べて高い方を採る
  const contrastWithWhite = 1.05 / (luminance + 0.05);
  const contrastWithBlack = (luminance + 0.05) / 0.0556;
  return contrastWithWhite >= contrastWithBlack ? "#ffffff" : "#111111";
}

/** 詳細ページに渡すアクセント色の CSS 変数 */
export function accentStyle(themeColor: string): Record<string, string> {
  return { "--accent": themeColor, "--accent-contrast": readableTextColor(themeColor) };
}
