'use strict';

// Navbar: add border on scroll
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 48);
  }, { passive: true });
}

// Reveal elements on scroll
const observer = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }),
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Day tabs
document.querySelectorAll('.day-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.day-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.day-schedule').forEach(s => s.classList.remove('active'));
    tab.classList.add('active');
    const target = document.getElementById(tab.dataset.day);
    if (target) {
      target.classList.add('active');
      target.querySelectorAll('.reveal').forEach(el => {
        el.classList.remove('visible'); void el.offsetWidth; el.classList.add('visible');
      });
    }
  });
});
// Reveal first day immediately
document.querySelectorAll('#day1 .reveal').forEach(el => el.classList.add('visible'));

// Map fallback: hide iframe if src is a placeholder
document.querySelectorAll('.map-wrap iframe').forEach(iframe => {
  const fallback = iframe.nextElementSibling;
  const src = iframe.getAttribute('src') || '';
  if (src.startsWith('[') || src === '') {
    iframe.style.display = 'none';
    if (fallback) fallback.style.display = 'flex';
  } else if (fallback) {
    fallback.style.display = 'none';
  }
});
