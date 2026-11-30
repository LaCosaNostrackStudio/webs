const features = [...document.querySelectorAll('.feature')];
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const active = new Set();
let scheduled = false;
function paint() {
  scheduled = false;
  if (motionPreference.matches) return;
  for (const feature of active) {
    const rect = feature.getBoundingClientRect();
    const progress = (innerHeight - rect.top) / (innerHeight + rect.height);
    feature.style.setProperty('--shift', (12 * (1 - progress)).toFixed(1) + 'px');
  }
}
function schedule() {
  if (!scheduled && !motionPreference.matches) {
    scheduled = true;
    requestAnimationFrame(paint);
  }
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        active.add(entry.target);
      } else active.delete(entry.target);
    }
    schedule();
  });
  features.forEach(feature => observer.observe(feature));
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
}

const toggle = document.querySelector('.motion');
toggle.addEventListener('click', () => {
  const paused = document.body.classList.toggle('paused');
  toggle.textContent = paused ? '▶' : 'Ⅱ';
  toggle.setAttribute('aria-label', paused ? 'Reanudar animaciones' : 'Pausar animaciones');
});
