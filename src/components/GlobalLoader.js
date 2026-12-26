// 👇 Importa la imagen directamente como módulo de JS/Vite
const logoNavidad = "/media/qbn-Navidad.png";

const LOADING_MESSAGES = [
  "Natillas y Buñuelos una delicia",
  "Navidad en familia es lo mejor",
  "Anton tiru riru riru Anton tiro riru ra",
  "Nuestra primera Navidad Juntos",
  "A la nanita Na Na Nanita Ea",
  "Feliz Navidad a toda la paisanda",
  "Que tu bolsillo disfrute la Navidad, el resto QBN",
  "Feliz Navidad Para Todos",
  "De Leticia Pa la Triple Frontera",
  "Sabores de la región y mucho más",
  "Feliz Natal 🎄🎅🏼",
  "Merry Christmas 🎁🎀"
];

const STORAGE_KEY = "qbn_loader_msg_index_v2";
let memoryIndex = 0;

function getNextMessage() {
  let index = memoryIndex;

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      const parsed = Number.parseInt(saved, 10);
      if (!Number.isNaN(parsed) && parsed >= 0) {
        index = parsed;
      }
    }
  } catch {
    // Fallback en memoria si localStorage no está disponible
  }

  const message = LOADING_MESSAGES[index % LOADING_MESSAGES.length];
  const nextIndex = (index + 1) % LOADING_MESSAGES.length;
  memoryIndex = nextIndex;

  try {
    window.localStorage.setItem(STORAGE_KEY, String(nextIndex));
  } catch {
    // Ignorar errores de cuota o modo privado restrictivo
  }

  return message;
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function GlobalLoader() {
  // Evitar duplicados si se llama rápidamente
  const existingLoader = document.getElementById("global-loader");
  if (existingLoader) {
    existingLoader.remove();
  }

  // Bloqueamos el scroll del body mientras carga
  document.body.classList.add("hidden-snack");

  const currentMessage = escapeHtml(getNextMessage());

  const loader = document.createElement("div");
  loader.id = "global-loader";
  loader.setAttribute("role", "status");
  loader.setAttribute("aria-live", "polite");

  loader.innerHTML = `
    <div class="loader-festive-container">
      <!-- Contenedor de tu imagen con giro rápido + pulso hacia arriba -->
      <div class="logo-img-wrapper">
        <img 
          src="${logoNavidad}" 
          alt="Logo QBN Navidad" 
          class="christmas-logo-img spin-forward"
        />
      </div>

      <!-- Texto con fuente Outfit weight 500 y puntos suaves -->
      <div class="loader-copy">
        <h2 class="loader-headline-outfit">
          <span class="headline-top">"${currentMessage}"</span>
          <span class="headline-bottom">
            <span class="brand-smile">:D</span>
            <span class="smooth-dots" aria-hidden="true">
              <span class="smooth-dot">.</span>
              <span class="smooth-dot">.</span>
              <span class="smooth-dot">.</span>
            </span>
          </span>
        </h2>
      </div>

      <!-- Barrita roja de carga -->
      <div class="loader-progress-track">
        <div class="loader-progress-bar-red"></div>
      </div>
    </div>
  `;

  // Control del loop después de 3 segundos si la página sigue cargando
  const imgElement = loader.querySelector(".christmas-logo-img");
  let isReversed = false;

  const loopInterval = setInterval(() => {
    if (!document.body.contains(loader) || !imgElement) {
      clearInterval(loopInterval);
      return;
    }

    isReversed = !isReversed;

    // Reiniciamos las clases para disparar el giro al otro lado + pulso hacia arriba
    imgElement.classList.remove("spin-forward", "spin-reverse");
    void imgElement.offsetWidth; // Forzar reflow para reiniciar animación CSS
    imgElement.classList.add(isReversed ? "spin-reverse" : "spin-forward");
  }, 3000);

  // Método para ocultar suavemente el loader (compatible con main.js)
  loader.hide = () => {
    clearInterval(loopInterval);
    loader.classList.add("loader-hidden");
    document.body.classList.remove("hidden-snack");
    setTimeout(() => {
      if (loader && loader.parentNode) {
        loader.remove();
      }
    }, 500);
  };

  return loader;
}