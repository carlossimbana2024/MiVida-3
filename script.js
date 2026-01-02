const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let W = window.innerWidth;
let H = window.innerHeight;
canvas.width = W;
canvas.height = H;

// Palabras que caen una por una
const palabras = ["PERDÓN POR HACERTE ENOJAR TANTO🥺","Y POR HACERTE SENTIR MAL A VECES🥺", "PERO QUIERO QUE SEPAS ALGO:", "TE AMO💓", "ERES MI VIDA💓🥺", "MI LUZ🥰🥰", "MI TODO💓💏", "MI ALEGRÍA💗", "MI AMOR❤️"];
let palabraIndex = 0;
const fontSize = 40;
let y = -fontSize;

// Música y sonido
const musica = new Audio('La Gloria Eres Tu.mp3');
musica.loop = true;
musica.volume = 0.5;
let musicaActiva = false;

const clickSound = new Audio('click.mp3');
clickSound.volume = 0.7;

// Partículas
let particulas = [];

class Particula {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = Math.random() * 6 + 4;
    this.color = `hsl(${Math.random() * 360}, 80%, 60%)`;
    this.vx = (Math.random() - 0.5) * 8;
    this.vy = (Math.random() - 0.5) * 8;
    this.life = 30 + Math.random() * 20;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.radius *= 0.96;
    this.life--;
  }
  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = Math.max(this.life / 40, 0);
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.restore();
  }
}

function draw() {
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, W, H);

  ctx.font = `bold ${fontSize}px Arial`;
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffb6e6";

  // Dibuja la palabra actual en el centro
  ctx.fillText(
    palabras[palabraIndex % palabras.length],
    W / 2,
    y
  );

  y += 4; // velocidad de caída

  // Cuando la palabra sale de la pantalla, pasa a la siguiente
  if (y > H + fontSize) {
    palabraIndex = (palabraIndex + 1) % palabras.length;
    y = -fontSize;
  }

  // Dibujar partículas
  particulas.forEach(p => {
    p.update();
    p.draw(ctx);
  });
  particulas = particulas.filter(p => p.life > 0);
}

setInterval(draw, 50);

window.addEventListener('resize', () => {
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = W;
  canvas.height = H;
});

// Botón de sonido
const btn = document.createElement('button');
btn.textContent = "🔊";
btn.style.position = "fixed";
btn.style.top = "20px";
btn.style.right = "20px";
btn.style.zIndex = 10;
btn.style.fontSize = "2rem";
btn.style.background = "#222";
btn.style.color = "#ffb6e6";
btn.style.border = "none";
btn.style.borderRadius = "50%";
btn.style.width = "60px";
btn.style.height = "60px";
btn.style.cursor = "pointer";
btn.style.boxShadow = "0 0 10px #ffb6e6";
document.body.appendChild(btn);

btn.onclick = () => {
  if (!musicaActiva) {
    musica.play();
    musicaActiva = true;
    btn.textContent = "🔈";
  } else {
    musica.pause();
    musicaActiva = false;
    btn.textContent = "🔊";
  }
};

// Primer click: inicia música si no está activa
document.body.addEventListener('click', (e) => {
  if (!musicaActiva) {
    musica.play();
    musicaActiva = true;
    btn.textContent = "🔈";
  }
  // Sonido de click
  clickSound.currentTime = 0;
  clickSound.play();

  // Explosión de partículas
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const yClick = e.clientY - rect.top;
  for (let i = 0; i < 30; i++) {
    particulas.push(new Particula(x, yClick));
  }
});