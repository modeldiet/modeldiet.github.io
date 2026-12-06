// Apply the preference before first paint. Storage can be disabled.
let savedTheme
try {
  savedTheme = localStorage.getItem('modeldiet-theme')
} catch {
  // Use the system preference when storage is unavailable.
}

if (savedTheme === 'light' || savedTheme === 'dark') {
  document.documentElement.dataset.theme = savedTheme
}
