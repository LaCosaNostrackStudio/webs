const photos = [[3,"Una mesa entre palmeras"],[8,"Mariposas en el jardín"],[9,"Dulces a la luz de las velas"],[5,"Una celebración entre flores"],[1,"Un cumpleaños de ballet"],[2,"Un pastel al aire libre"],[6,"Una mesa de cuento"],[7,"Rosas blancas y oro"],[4,"Detalles para los invitados"],[0,"Rosa y dorado"]];
const track = document.querySelector(".track");
for (const [id,title] of photos) {
  const figure = document.createElement("figure");
  figure.innerHTML = '<img loading="lazy" src="img/'+id+'.webp" alt="'+title+'"><figcaption>'+title+'</figcaption>';
  track.append(figure);
}
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let playing = !reduced.matches;
const originals = [...track.children];
for (const card of originals) {
  const copy = card.cloneNode(true);
  copy.setAttribute("aria-hidden","true");
  track.append(copy);
}
let lap = 0;
let position = 0;
let touching = false;
function measure() {
  lap = track.children[photos.length].offsetLeft - track.children[0].offsetLeft;
  position = track.scrollLeft % lap;
}
new ResizeObserver(measure).observe(track);
function move(value) {
  if (!lap) return;
  position = ((value % lap) + lap) % lap;
  track.scrollLeft = position;
}
function advance(direction) {
  measure();
  move(position + direction * lap / photos.length);
}
function updateButton() {
  play.textContent = playing ? "Ⅱ" : "▷";
  play.setAttribute("aria-label",playing?"Pausar carrusel":"Reproducir carrusel");
}
const play = document.querySelector("#play");
play.onclick = () => { playing = !playing; updateButton(); };
updateButton();
document.querySelector("#prev").onclick = () => advance(-1);
document.querySelector("#next").onclick = () => advance(1);
track.addEventListener("pointerdown", () => { touching = true; });
function release() { touching = false; position = track.scrollLeft; }
window.addEventListener("pointerup",release);
window.addEventListener("pointercancel",release);
let previousTime = 0;
function animate(time) {
  if (playing && !touching && lap) {
    if (Math.abs(track.scrollLeft - position) > 1) position = track.scrollLeft;
    move(position + Math.min(time - previousTime,50) * 0.037);
  }
  previousTime = time;
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
for(let n=0;n<40;n++) {
  const piece=document.createElement("i");
  piece.style.cssText = 'left:'+Math.random()*100+'%;width:'+(2+Math.random()*4)+'px;height:'+(4+Math.random()*7)+'px;animation-duration:'+(6+Math.random()*8)+'s;animation-delay:-'+Math.random()*14+'s';
  document.querySelector("#confetti").append(piece);
}
