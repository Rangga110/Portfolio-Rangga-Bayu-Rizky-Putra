(function () {
  try {
    var saved = window.localStorage.getItem('rb-portfolio-theme');
    var hour = new Date().getHours();
    var resolved =
      saved === 'dark' || saved === 'light'
        ? saved
        : hour >= 6 && hour < 18
          ? 'light'
          : 'dark';
    var root = document.documentElement;
    root.classList.toggle('dark', resolved === 'dark');
    root.style.colorScheme = resolved;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', resolved === 'dark' ? '#050814' : '#f6f8fc');
  } catch (e) {}
})();
