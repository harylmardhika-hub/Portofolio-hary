const menuToggle = document.querySelector('.menu-toggle');
const navigationLinks = document.querySelector('.navigation-links');
const themeToggle = document.querySelector('#theme-toggle');
const copyEmailButton = document.querySelector('.copy-email');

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

navigationLinks?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

document.querySelector('#current-year').textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

themeToggle?.addEventListener('click', () => {
  const isDark = document.documentElement.dataset.theme === 'dark';
  document.documentElement.dataset.theme = isDark ? 'light' : 'dark';
  themeToggle.textContent = isDark ? '◐' : '☼';
  themeToggle.setAttribute('aria-label', isDark ? 'Aktifkan tema gelap' : 'Aktifkan tema terang');
  try { localStorage.setItem('portfolio-theme', isDark ? 'light' : 'dark'); } catch { /* Storage can be unavailable in private browsing. */ }
});

try {
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'dark') {
    document.documentElement.dataset.theme = 'dark';
    themeToggle.textContent = '☼';
  }
} catch { /* Keep the default theme when storage is unavailable. */ }

copyEmailButton?.addEventListener('click', async () => {
  const email = copyEmailButton.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyEmailButton.innerHTML = 'Email tersalin <span aria-hidden="true">✓</span>';
    window.setTimeout(() => { copyEmailButton.innerHTML = `${email} <span aria-hidden="true">▢</span>`; }, 1800);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});
