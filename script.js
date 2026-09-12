// Theme toggle logic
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

// Skill progress bar logic - animate on scroll into view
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

// Footer - auto-update copyright year
const footerYear = document.getElementById('footerYear');
if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}

// Contact form - opens the user's email client with the message pre-filled
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const message = document.getElementById('cf-message').value.trim();

    if (!name || !email || !message) {
      if (formNote) {
        formNote.textContent = 'Please fill in all fields before sending.';
        formNote.classList.remove('success');
      }
      return;
    }

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    const mailtoLink = `mailto:noorfatima2006org@gmail.com?subject=${subject}&body=${body}`;

    window.location.href = mailtoLink;

    if (formNote) {
      formNote.textContent = 'Opening your email app... if nothing happens, email me directly.';
      formNote.classList.add('success');
    }
  });
}