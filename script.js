// script.js

// Select DOM elements
const themeCheckbox = document.getElementById('theme-toggle-checkbox');

// Function to apply theme settings
function applyTheme(theme) {
  if (theme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    themeCheckbox.checked = true;
  } else {
    document.documentElement.removeAttribute('data-theme');
    themeCheckbox.checked = false;
  }
}

// Retrieve saved theme preference; if none saved yet, follow the
// visitor's system/browser setting instead of always forcing dark
const savedTheme = localStorage.getItem('theme');

if (savedTheme) {
  applyTheme(savedTheme);
} else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
  applyTheme('light');
} else {
  applyTheme('dark');
}

// Toggle theme when the switch is flipped
themeCheckbox.addEventListener('change', () => {
  const newTheme = themeCheckbox.checked ? 'light' : 'dark';
  localStorage.setItem('theme', newTheme);
  applyTheme(newTheme);
});