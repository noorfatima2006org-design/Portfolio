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

//Skill processing bar logic - animate on scroll into view
const bars = document.querySelectorAll('.progress');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const width = entry.target.getAttribute('data-width');
      if (width) {
        entry.target.style.width = width + '%';
      }
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

bars.forEach(bar => observer.observe(bar));