const sidebar = document.getElementById('sidebar');
const toggle = document.getElementById('toggleToc');
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

toggle?.addEventListener('click', () => {
  const isOpen = sidebar.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

document.querySelectorAll('.toc-link').forEach((link) => {
  link.addEventListener('click', () => {
    sidebar?.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('#mainNav a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('backTop')?.addEventListener('click', () => {
  document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('year').textContent = new Date().getFullYear();

const headings = [...document.querySelectorAll('.content h2[id], .content h3[id]')];
const tocLinks = [...document.querySelectorAll('.toc-link')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      tocLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-15% 0px -75% 0px' });
  headings.forEach((heading) => observer.observe(heading));
}
