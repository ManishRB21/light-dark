export function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}

export function initTheme() {
    const storedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    console.log("Initializing theme:", storedTheme, prefersDark);
    const theme = prefersDark ? 'dark' : 'light';
    setTheme(theme);
}