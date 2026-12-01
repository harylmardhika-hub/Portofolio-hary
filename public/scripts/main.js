const menuToggle = document.querySelector('.menu-toggle');
const navigationLinks = document.querySelector('.navigation-links');
const themeToggle = document.querySelector('#theme-toggle');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const copyEmailButton = document.querySelector('.copy-email');
const currentYearEl = document.querySelector('#current-year');

function closeMenu() {
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Buka menu');
  navigationLinks?.classList.remove('is-open');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Buka menu' : 'Tutup menu');
  navigationLinks?.classList.toggle('is-open', !isOpen);
});

navigationLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('click', (event) => {
  if (!navigationLinks?.classList.contains('is-open')) return;
  const target = event.target;
  if (target instanceof Node && !navigationLinks.contains(target) && !menuToggle?.contains(target)) {
    closeMenu();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 700) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

if (currentYearEl) {
  currentYearEl.textContent = String(new Date().getFullYear());
}

const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeColorMeta?.setAttribute('content', theme === 'dark' ? '#20231f' : '#f4f4ef');
  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? '☼' : '◐';
    themeToggle.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Aktifkan tema terang' : 'Aktifkan tema gelap'
    );
  }
}

themeToggle?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try {
    localStorage.setItem('portfolio-theme', next);
  } catch {
    // Storage may be unavailable in private browsing.
  }
});

try {
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    applyTheme(savedTheme);
  }
} catch {
  // Keep default light theme.
}

let copyResetTimer;
copyEmailButton?.addEventListener('click', async () => {
  const email = copyEmailButton.dataset.email;
  if (!email) return;
  try {
    await navigator.clipboard.writeText(email);
    window.clearTimeout(copyResetTimer);
    copyEmailButton.replaceChildren(
      document.createTextNode('Email tersalin '),
      Object.assign(document.createElement('span'), { textContent: '✓', ariaHidden: 'true' })
    );
    copyResetTimer = window.setTimeout(() => {
      copyEmailButton.replaceChildren(
        document.createTextNode(`${email} `),
        Object.assign(document.createElement('span'), { textContent: '▢', ariaHidden: 'true' })
      );
    }, 1800);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});
