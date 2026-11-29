const filters = document.querySelector('.filters');
const products = [...document.querySelectorAll('.product')];
const filterStatus = document.querySelector('#filter-status');

filters.hidden = false;

filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;

  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }

  let count = 0;
  for (const product of products) {
    const matches = selected.dataset.filter === 'todos' ||
      selected.dataset.filter === product.dataset.category;
    product.hidden = !matches;
    if (matches) count += 1;
  }

  filterStatus.textContent = count === 1
    ? 'Se muestra 1 artículo.'
    : `Se muestran ${count} artículos.`;
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  document.documentElement.classList.add('reveal-ready');
  const reveals = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.17 });

  for (const element of document.querySelectorAll('.reveal')) {
    reveals.observe(element);
  }
}
