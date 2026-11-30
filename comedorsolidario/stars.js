const confetti = document.querySelector('.confetti');
const colors = ['#a369dd', '#e67fa1', '#eab448', '#67a991', '#ffffff'];
const stars = ['★', '✦', '✧', '✷'];
const fragment = document.createDocumentFragment();

for (let index = 0; index < 35; index += 1) {
  const star = document.createElement('span');
  star.textContent = stars[index % stars.length];
  star.style.setProperty('--x', `${Math.random() * 100}%`);
  star.style.setProperty('--c', colors[index % colors.length]);
  star.style.setProperty('--s', `${9 + Math.random() * 19}px`);
  star.style.setProperty('--t', `${7 + Math.random() * 10}s`);
  star.style.setProperty('--delay', `-${Math.random() * 16}s`);
  star.style.setProperty('--drift', `${Math.random() * 150 - 75}px`);
  fragment.append(star);
}
confetti.append(fragment);
