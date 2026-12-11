// Apply saved theme before the page is rendered.
try {
    if (localStorage.getItem('aliPortfolioTheme') === 'light') {
        document.documentElement.classList.add('light-mode');
    }
} catch (_) { /* Default to dark if storage is unavailable. */ }
