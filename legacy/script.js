// ===== M Card — interactions =====

// Sticky header state
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('is-scrolled', window.scrollY > 10);
}, { passive: true });

// Mobile menu
const burger = document.getElementById('burger');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.nav__mobile a').forEach((a) =>
  a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  })
);

// Duplicate marquee content until the track is at least 2x viewport,
// then double it — the -50% keyframe needs identical halves to loop seamlessly
const track = document.getElementById('marqueeTrack');
if (track) {
  const unit = track.firstElementChild;
  while (track.scrollWidth < window.innerWidth) {
    track.appendChild(unit.cloneNode(true));
  }
  Array.from(track.children).forEach((child) => {
    track.appendChild(child.cloneNode(true));
  });
}

// Reveal on scroll — cinematic ease defined in CSS
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 90}ms`;
  observer.observe(el);
});
