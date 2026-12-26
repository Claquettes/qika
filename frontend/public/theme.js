// Runs before the first paint. Kept in step with src/store/settings.ts.
;(function () {
  var theme = localStorage.getItem('theme')
  var dark =
    theme === 'dark' ||
    (theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
})()
