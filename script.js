const nav = document.querySelector('.site-nav');
const toggle = nav.querySelector('.menu-toggle');
const links = nav.querySelector('.nav-links');
const compact = window.matchMedia('(max-width: 760px)');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
}

nav.classList.add('has-menu');

toggle.addEventListener('click', () => {
  setMenu(toggle.getAttribute('aria-expanded') === 'false');
});

links.addEventListener('click', event => {
  if (event.target.closest('a') && compact.matches) {
    setMenu(false);
  }
});

document.addEventListener('click', event => {
  if (!nav.contains(event.target)) setMenu(false);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});

compact.addEventListener('change', () => setMenu(false));

const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');

if (motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });

  for (const element of document.querySelectorAll('[data-reveal]')) {
    if (element.getBoundingClientRect().top < window.innerHeight) continue;
    element.classList.add('will-reveal');
    observer.observe(element);
  }
}

for (const image of document.querySelectorAll('.team-avatar img')) {
  const showInitials = () => { image.hidden = true; };
  image.addEventListener('error', showInitials);
  if (image.complete && image.naturalWidth === 0) showInitials();
}
