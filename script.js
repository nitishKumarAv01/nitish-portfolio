const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals = document.querySelectorAll('.reveal');

if (reduceMotion) {
  reveals.forEach((element) => element.classList.add('visible'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach((element) => observer.observe(element));
}

const cursor = document.querySelector('.cursor-dot');
window.addEventListener('pointermove', (event) => {
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
});
document.querySelectorAll('a, button').forEach((element) => {
  element.addEventListener('pointerenter', () => cursor.classList.add('hover'));
  element.addEventListener('pointerleave', () => cursor.classList.remove('hover'));
});

if (!reduceMotion) {
  window.addEventListener('scroll', () => {
    const art = document.querySelector('.hero-art');
    art.style.transform = `scale(1.02) translateY(${Math.min(scrollY * 0.07, 45)}px)`;
  }, { passive: true });
}

const toast = document.querySelector('.toast');
let toastTimer;
document.querySelectorAll('[data-soon]').forEach((element) => {
  element.addEventListener('click', (event) => {
    event.preventDefault();
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  });
});
