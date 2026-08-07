const hero = document.querySelector('.hero');
const bar = document.getElementById('sticky-cta');
const observer = new IntersectionObserver(
  entries => bar.classList.toggle('visible', !entries[0].isIntersecting),
  { threshold: 0 }
);
observer.observe(hero);
