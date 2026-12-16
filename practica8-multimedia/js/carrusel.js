// Carrusel de fichas: una visible cada vez, con flechas, puntos y teclado
const carrusel = document.getElementById("carrusel");
const fichas = carrusel.querySelectorAll(".ficha");   // todas las fichas
let actual = 0;                                       // posición de la ficha visible

carrusel.classList.add("js");   // avisa al CSS de que JavaScript funciona (oculta las demás fichas)

// Crea los botones anterior y siguiente
const anterior = document.createElement("button");
anterior.className = "flecha anterior";
anterior.textContent = "‹";
anterior.setAttribute("aria-label", "Personaje anterior");   // texto para lectores de pantalla

const siguiente = document.createElement("button");
siguiente.className = "flecha siguiente";
siguiente.textContent = "›";
siguiente.setAttribute("aria-label", "Personaje siguiente");

// Crea los puntos de abajo (uno por ficha)
const puntos = document.createElement("div");
puntos.className = "puntos";
fichas.forEach((ficha, i) => {
  const punto = document.createElement("button");
  punto.setAttribute("aria-label", "Ir al personaje " + (i + 1));
  punto.addEventListener("click", () => mostrar(i, true));   // al pulsar un punto, va a esa ficha
  puntos.appendChild(punto);
});

carrusel.append(anterior, siguiente, puntos);

// Muestra la ficha número n
// sonar = true cuando el usuario elige la ficha (los navegadores solo dejan sonar tras un clic o tecla)
function mostrar(n, sonar) {
  // el resto con % hace que después de la última vuelva a la primera (y al revés)
  actual = (n + fichas.length) % fichas.length;

  fichas.forEach((ficha, i) => ficha.classList.toggle("activa", i === actual));
  puntos.querySelectorAll("button").forEach((p, i) => p.classList.toggle("activo", i === actual));

  // para el sonido de las fichas ocultas: quita el src de su vídeo y lo vuelve a poner al mostrarla
  fichas.forEach((ficha, i) => {
    const clip = ficha.querySelector(".clip");
    if (!clip) return;
    if (!clip.dataset.src) clip.dataset.src = clip.src;     // guarda la dirección original
    if (i === actual) {
      // autoplay=1 hace que el clip empiece solo; sin él se carga parado
      clip.src = clip.dataset.src + (sonar ? "?autoplay=1&rel=0" : "");
    } else {
      clip.removeAttribute("src");                          // sin src el vídeo deja de sonar
    }
  });
  carrusel.querySelectorAll("audio").forEach(a => a.pause());   // por si hay un <audio> propio
}

anterior.addEventListener("click", () => mostrar(actual - 1, true));
siguiente.addEventListener("click", () => mostrar(actual + 1, true));

// Teclado: flechas izquierda y derecha
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") mostrar(actual - 1, true);
  if (e.key === "ArrowRight") mostrar(actual + 1, true);
});

mostrar(0);   // al cargar, muestra la primera ficha
