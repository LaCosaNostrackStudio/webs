const gallery = document.querySelector('.gallery');
const frame = gallery.querySelector('.gallery-window');
const slides = Array.from(frame.querySelectorAll('.gallery-slide'));
const controls = gallery.querySelector('.gallery-controls');
const counter = controls.querySelector('.gallery-count');
const toggle = controls.querySelector('.gallery-toggle');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let playing = !motion.matches;
let current = 0;
let timer;

function step(direction) {
  slides[current].hidden = true;
  current = (current + direction + slides.length) % slides.length;
  frame.style.setProperty('--slide-offset', direction > 0 ? '24px' : '-24px');
  slides[current].hidden = false;
  counter.textContent = `${current + 1} / ${slides.length}`;
}

function schedule() {
  clearInterval(timer);
  frame.setAttribute('aria-live', playing ? 'off' : 'polite');
  toggle.textContent = playing ? 'Pausar' : 'Reproducir';
  if (playing && !document.hidden) {
    timer = setInterval(() => step(1), 4600);
  }
}

for (const button of controls.querySelectorAll('button[data-step]')) {
  button.addEventListener('click', () => {
    step(Number(button.dataset.step));
    schedule();
  });
}
toggle.addEventListener('click', () => {
  playing = !playing;
  schedule();
});
document.addEventListener('visibilitychange', schedule);
motion.addEventListener('change', () => {
  playing = !motion.matches;
  schedule();
});
controls.hidden = false;
schedule();
