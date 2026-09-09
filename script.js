//Theme toggle logic
const themeToggle = document.getElementById('themetogglecheckbox');
const root = document.documentElement;

function setTheme(light) {
  root.setAttribute('data-theme', light ? 'light' : 'dark');
  if (themeToggle) themeToggle.checked = light;
}

if (themeToggle) {
  const saved = localStorage.getItem('theme');

  if (saved) {
    setTheme(saved === 'light');
  } else {
    const systemLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    setTheme(systemLight);
  }

  themeToggle.addEventListener('change', function () {
    setTheme(this.checked);
    localStorage.setItem('theme', this.checked ? 'light' : 'dark');
  });
}

//Skill processing bar logic
const bars = document.querySelectorAll('.progress');
for (let i = 0; i < bars.length; i++) {
  const width = bars[i].getAttribute('data-width');
  if (width) {
    bars[i].style.width = width + '%';
  }
}