export function setPageTheme(title, themeColor) {
  if (title) {
    document.title = title;
  }
  if (themeColor) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', themeColor);
    document.documentElement.style.backgroundColor = themeColor;
  }
}
