import { icon, escapeHtml, whatsappUrl } from "../utils/helpers.js";

const STORAGE_KEY = "guardado";
const DESCUENTOS_URL = "https://qbnleticia.com/descuentos";

const REDES_CONFIG = [
  { key: "instagram", label: "Instagram", iconClass: "fa-brands fa-instagram", style: "hover:border-pink-500/40 hover:bg-pink-50 hover:text-pink-600" },
  { key: "facebook", label: "Facebook", iconClass: "fa-brands fa-facebook", style: "hover:border-blue-500/40 hover:bg-blue-50 hover:text-blue-600" },
  { key: "tiktok", label: "TikTok", iconClass: "fa-brands fa-tiktok", style: "hover:border-slate-900/40 hover:bg-slate-100 hover:text-slate-950" },
  { key: "youtube", label: "YouTube", iconClass: "fa-brands fa-youtube", style: "hover:border-red-500/40 hover:bg-red-50 hover:text-red-600" },
  { key: "website", label: "Sitio web", iconClass: "fa-solid fa-globe", style: "hover:border-indigo-500/40 hover:bg-indigo-50 hover:text-indigo-600" },
];

function hasText(value) {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  return trimmed !== "" && trimmed !== "#";
}

function isValidUrl(value) {
  return hasText(value) && /^https?:\/\//i.test(value.trim());
}

function getSavedLikes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function setSavedLikes(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function getBusinessKey(business) {
  return String(business.id ?? business.slug ?? business.nombre)
    .trim()
    .toLowerCase();
}

export function GeneralTemplate(business) {
  return baseTemplate(business, "Sobre el negocio");
}

export function baseTemplate(business, aboutTitle = "Sobre nosotros") {
  const safeName = escapeHtml(business.nombre || "");
  const businessKey = escapeHtml(getBusinessKey(business));

  const telefono = hasText(business.contacto?.telefono) ? business.contacto.telefono.trim() : "";
  const whatsappRaw = hasText(business.contacto?.whatsapp) ? business.contacto.whatsapp.trim() : "";
  const email = hasText(business.contacto?.email) ? business.contacto.email.trim() : "";
  const waHref = whatsappRaw ? whatsappUrl(whatsappRaw) : "";

  const ciudad = hasText(business.ubicacion?.ciudad) ? business.ubicacion.ciudad.trim() : "";
  const departamento = hasText(business.ubicacion?.departamento) ? business.ubicacion.departamento.trim() : "";
  const direccion = hasText(business.ubicacion?.direccion) ? business.ubicacion.direccion.trim() : "";
  const mapUrl = isValidUrl(business.ubicacion?.mapUrl) ? business.ubicacion.mapUrl.trim() : "";
  const isEmbedMap = mapUrl.includes("/embed");

  const metaParts = [
    hasText(business.categoria) ? `<span>${escapeHtml(business.categoria)}</span>` : "",
    business.rating !== undefined && business.rating !== null && business.rating !== ""
      ? `<span class="inline-flex items-center gap-1">${icon("star", 14, "fill-amber-400 text-amber-400")} ${escapeHtml(String(business.rating))}</span>`
      : "",
    ciudad ? `<span>${escapeHtml(ciudad)}${departamento ? `, ${escapeHtml(departamento)}` : ""}</span>` : (departamento ? `<span>${escapeHtml(departamento)}</span>` : ""),
  ].filter(Boolean);

  const direccionCompleta = [direccion, ciudad, departamento].filter(Boolean).join(", ");
  const hasContacto = Boolean(direccionCompleta || telefono || whatsappRaw || email);

  const validServicios = Array.isArray(business.servicios) ? business.servicios.filter(hasText) : [];
  const validProductos = Array.isArray(business.productos)
    ? business.productos.filter((p) => p && hasText(p.name))
    : [];
  const validGaleria = Array.isArray(business.galeria) ? business.galeria.filter(hasText) : [];
  const validHorarios = business.horario
    ? Object.entries(business.horario).filter(([day, time]) => hasText(day) && hasText(time))
    : [];
  const validRedes = business.redes
    ? REDES_CONFIG.filter((item) => isValidUrl(business.redes[item.key])).map((item) => ({
        ...item,
        url: business.redes[item.key].trim(),
      }))
    : [];

  const savedLikes = getSavedLikes();
  const entry = savedLikes[getBusinessKey(business)];
  const isLiked = Boolean(entry?.liked);
  const likeCount = Number(entry?.count) || 0;

  return `
    <section class="bg-slate-50">
      <div class="mx-auto max-w-6xl px-4 pb-28 pt-8 sm:px-6 lg:px-8">
        <a href="/directorio" data-link class="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-950">${icon("arrow-left", 16)} Volver al directorio</a>
        
        <div class="mt-6 overflow-hidden rounded-[2rem] bg-slate-950 shadow-2xl">
          <div class="relative">
            <!-- Foto de portada -->
            <div class="relative h-48 sm:h-80 lg:h-96">
              ${hasText(business.portada) ? `
                <img
                  src="${escapeHtml(business.portada)}"
                  alt="${safeName}"
                  class="h-full w-full cursor-pointer object-cover opacity-90 transition hover:opacity-95 sm:opacity-80"
                  data-lightbox-single="${escapeHtml(business.portada)}"
                  data-lightbox-alt="Portada de ${safeName}"
                />
              ` : `<div class="h-full w-full bg-slate-900"></div>`}
              <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent sm:from-slate-950 sm:via-slate-950/25"></div>
            </div>

            <!-- Logo + Nombre + Datos (superpuesto y centrado en móvil, overlay en escritorio) -->
            <div class="relative -mt-12 px-5 pb-5 sm:absolute sm:bottom-0 sm:left-0 sm:right-0 sm:mt-0 sm:p-8 lg:p-10">
              <div class="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-end sm:gap-5 sm:text-left">
                ${hasText(business.logo) ? `
                  <img
                    src="${escapeHtml(business.logo)}"
                    alt="Logo de ${safeName}"
                    class="h-24 w-24 shrink-0 cursor-pointer rounded-3xl object-cover shadow-2xl ring-4 ring-slate-950 transition hover:scale-105 sm:ring-white/90"
                    data-lightbox-single="${escapeHtml(business.logo)}"
                    data-lightbox-alt="Logo de ${safeName}"
                  />
                ` : ""}
                <div class="min-w-0 flex-1">
                  <div class="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                    <h1 class="text-2xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">${safeName}</h1>
                    ${business.verificado ? `<span class="inline-flex items-center gap-1 rounded-full bg-indigo-500 px-3 py-1 text-xs font-black text-white">${icon("badge-check", 14)} Verificado</span>` : ""}
                    ${business.destacado ? `<span class="inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-xs font-black text-slate-950">${icon("sparkles", 14)} Destacado</span>` : ""}
                  </div>
                  ${metaParts.length ? `
                    <div class="mt-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-slate-300 sm:justify-start sm:text-sm">
                      ${metaParts.join("<span>·</span>")}
                    </div>
                  ` : ""}
                </div>
              </div>
            </div>
          </div>

          <!-- Botones de acción (cuadrícula 2x2 en móvil, fila en escritorio) -->
          <div class="grid grid-cols-2 gap-2.5 border-t border-white/10 bg-slate-950 p-4 sm:flex sm:flex-wrap sm:items-center sm:gap-3 sm:p-5 sm:px-10">
            ${waHref ? `
              <a href="${escapeHtml(waHref)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-black text-white transition hover:bg-[#20bd5a] active:scale-95 sm:px-5">
                <i class="fa-brands fa-whatsapp text-lg"></i> WhatsApp
              </a>
            ` : ""}

            ${telefono ? `
              <a href="tel:${escapeHtml(telefono)}" class="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-black text-white transition hover:bg-white/15 active:scale-95 sm:px-5">
                ${icon("phone", 17)} Llamar
              </a>
            ` : ""}

            ${waHref ? `
              <a href="${escapeHtml(waHref)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 rounded-xl border border-black bg-yellow-400 px-4 py-3 text-sm font-black text-black transition-all duration-200 hover:bg-yellow-500 active:scale-95 sm:px-5">
                <i class="fa-solid fa-box text-[17px]"></i> Pedir Domicilio
              </a>
            ` : ""}

            <a href="${DESCUENTOS_URL}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-black text-white transition hover:bg-indigo-500 active:scale-95 sm:px-5">
              <i class="fa-solid fa-tags text-[16px]"></i> Ver productos
            </a>

            <!-- Botón de corazón / Me encanta -->
            <div class="relative inline-flex w-full sm:w-auto">
              <button
                id="business-like-btn"
                type="button"
                data-business-key="${businessKey}"
                data-business-name="${safeName}"
                aria-pressed="${isLiked}"
                aria-label="Dar corazón a ${safeName}"
                class="inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-black transition-all duration-200 hover:scale-105 active:scale-95 sm:w-auto ${
                  isLiked
                    ? "border-rose-500/60 bg-rose-500/20 text-rose-400"
                    : "border-white/15 bg-white/10 text-white hover:bg-white/15"
                }"
              >
                <i
                  id="business-like-icon"
                  class="${isLiked ? "fa-solid fa-heart text-rose-500" : "fa-regular fa-heart"} text-lg transition-colors"
                ></i>
                <span id="business-like-count">${likeCount}</span>
              </button>
              <div id="heart-burst-layer" class="pointer-events-none absolute inset-0 overflow-visible"></div>
            </div>
          </div>
        </div>

        <div class="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
          <main class="space-y-8">
            ${hasText(business.descripcion) ? `
              <section class="rounded-3xl border border-slate-200 bg-white p-6 card-shadow sm:p-8">
                <span class="text-xs font-black uppercase tracking-widest text-indigo-600">${aboutTitle}</span>
                <p class="mt-4 whitespace-pre-line text-base leading-8 text-slate-600">${escapeHtml(business.descripcion)}</p>
              </section>
            ` : ""}

            ${validServicios.length ? `
              <section class="rounded-3xl border border-slate-200 bg-white p-6 card-shadow sm:p-8">
                <h2 class="text-xl font-black text-slate-950">Servicios</h2>
                <div class="mt-5 grid gap-3 sm:grid-cols-2">
                  ${validServicios.map((s) => `<div class="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 text-sm font-bold text-slate-700">${icon("check-circle-2", 18, "text-indigo-600 shrink-0")} <span>${escapeHtml(s)}</span></div>`).join("")}
                </div>
              </section>
            ` : ""}

            ${validProductos.length ? `
              <section class="rounded-3xl border border-slate-200 bg-white p-6 card-shadow sm:p-8">
                <div class="flex flex-wrap items-center justify-between gap-3">
                  <h2 class="text-xl font-black text-slate-950">Productos</h2>
                  <a href="${DESCUENTOS_URL}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-800">
                    Ver descuentos <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                  </a>
                </div>
                <div class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  ${validProductos.map((p) => `
                    <article class="overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 transition hover:shadow-md">
                      ${hasText(p.image) ? `
                        <img
                          src="${escapeHtml(p.image)}"
                          alt="${escapeHtml(p.name)}"
                          class="h-40 w-full cursor-pointer object-cover"
                          loading="lazy"
                          data-lightbox-single="${escapeHtml(p.image)}"
                          data-lightbox-alt="${escapeHtml(p.name)}"
                        />
                      ` : ""}
                      <div class="p-4">
                        <h3 class="text-sm font-black text-slate-950">${escapeHtml(p.name)}</h3>
                        <div class="mt-2 flex flex-wrap items-center justify-between gap-2">
                          ${hasText(p.price) ? `<span class="text-sm font-bold text-indigo-600">${escapeHtml(p.price)}</span>` : `<span></span>`}
                          ${p.hasDelivery ? `<span class="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700"><i class="fa-solid fa-motorcycle text-[10px]"></i> Domicilio</span>` : ""}
                        </div>
                      </div>
                    </article>
                  `).join("")}
                </div>
              </section>
            ` : ""}

            ${validGaleria.length ? `
              <section class="rounded-3xl border border-slate-200 bg-white p-6 card-shadow sm:p-8">
                <div class="flex items-center justify-between">
                  <h2 class="text-xl font-black text-slate-950">Galería</h2>
                  <span class="text-sm text-slate-400">${validGaleria.length} ${validGaleria.length === 1 ? "foto" : "fotos"}</span>
                </div>
                <div class="mt-5 grid gap-3 sm:grid-cols-2" id="business-gallery">
                  ${validGaleria.map((img, i) => `
                    <button
                      type="button"
                      data-gallery-index="${i}"
                      data-gallery-src="${escapeHtml(img)}"
                      class="group relative overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      aria-label="Ver foto ${i + 1} de ${validGaleria.length}"
                    >
                      <img
                        src="${escapeHtml(img)}"
                        alt="${safeName} - Foto ${i + 1}"
                        class="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div class="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/20"></div>
                    </button>
                  `).join("")}
                </div>
              </section>
            ` : ""}
          </main>

          <aside class="space-y-5">
            ${hasContacto ? `
              <section class="rounded-3xl border border-slate-200 bg-white p-6 card-shadow">
                <h2 class="font-black text-slate-950">Contacto</h2>
                <div class="mt-5 space-y-4 text-sm">
                  ${direccionCompleta ? `
                    <div class="flex gap-3">${icon("map-pin", 18, "mt-0.5 text-indigo-600 shrink-0")}<span class="text-slate-600">${escapeHtml(direccionCompleta)}</span></div>
                  ` : ""}
                  ${telefono ? `
                    <div class="flex gap-3">${icon("phone", 18, "mt-0.5 text-indigo-600 shrink-0")}<a href="tel:${escapeHtml(telefono)}" class="text-slate-600 hover:text-indigo-600">${escapeHtml(telefono)}</a></div>
                  ` : ""}
                  ${waHref ? `
                    <div class="flex gap-3"><i class="fa-brands fa-whatsapp mt-0.5 shrink-0 text-lg text-[#25D366]"></i><a href="${escapeHtml(waHref)}" target="_blank" rel="noopener noreferrer" class="text-slate-600 hover:text-emerald-600">${escapeHtml(whatsappRaw)}</a></div>
                  ` : ""}
                  ${email ? `
                    <div class="flex gap-3">${icon("mail", 18, "mt-0.5 text-indigo-600 shrink-0")}<a href="mailto:${escapeHtml(email)}" class="break-all text-slate-600 hover:text-indigo-600">${escapeHtml(email)}</a></div>
                  ` : ""}
                </div>
              </section>
            ` : ""}

            ${validHorarios.length ? `
              <section class="rounded-3xl border border-slate-200 bg-white p-6 card-shadow">
                <h2 class="font-black text-slate-950">Horarios</h2>
                <div class="mt-4 space-y-2 text-sm">
                  ${validHorarios.map(([day, time]) => `<div class="flex justify-between gap-4 border-b border-slate-100 py-2 last:border-0"><span class="capitalize text-slate-500">${escapeHtml(day)}</span><span class="text-right font-bold text-slate-700">${escapeHtml(time)}</span></div>`).join("")}
                </div>
              </section>
            ` : ""}

            ${validRedes.length ? `
              <section class="rounded-3xl border border-slate-200 bg-white p-6 card-shadow">
                <h2 class="font-black text-slate-950">Redes y enlaces</h2>
                <div class="mt-4 flex flex-col gap-2.5 text-sm">
                  ${validRedes.map((r) => `
                    <a
                      href="${escapeHtml(r.url)}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-bold text-slate-700 transition ${r.style}"
                    >
                      <span class="flex items-center gap-3">
                        <i class="${r.iconClass} text-lg"></i>
                        <span>${r.label}</span>
                      </span>
                      <i class="fa-solid fa-arrow-up-right-from-square text-xs opacity-60"></i>
                    </a>
                  `).join("")}
                </div>
              </section>
            ` : ""}

            ${mapUrl ? `
              <section class="rounded-3xl border border-slate-200 bg-white p-6 card-shadow">
                <h2 class="mb-4 font-black text-slate-950">Ubicación</h2>
                ${isEmbedMap ? `
                  <div class="h-56 w-full overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
                    <iframe
                      src="${escapeHtml(mapUrl)}"
                      width="100%"
                      height="100%"
                      style="border:0;"
                      allowfullscreen=""
                      loading="lazy"
                      referrerpolicy="no-referrer-when-downgrade"
                      title="Ubicación de ${safeName}">
                    </iframe>
                  </div>
                ` : `
                  <a
                    href="${escapeHtml(mapUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-indigo-500/40 hover:bg-indigo-50 hover:text-indigo-600"
                  >
                    ${icon("map-pin", 18)} Abrir en Google Maps
                    <i class="fa-solid fa-arrow-up-right-from-square text-xs opacity-60"></i>
                  </a>
                `}
              </section>
            ` : ""}
          </aside>
        </div>
      </div>

      <!-- Botones flotantes: Ir arriba + WhatsApp -->
      <div class="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
        <button
          id="scroll-to-top-btn"
          type="button"
          aria-label="Ir arriba"
          class="pointer-events-none flex h-12 w-12 translate-y-4 items-center justify-center rounded-full bg-slate-900/90 text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-slate-950 active:scale-95"
        >
          <i class="fa-solid fa-arrow-up text-lg"></i>
        </button>

        ${waHref ? `
          <a
            href="${escapeHtml(waHref)}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escribir por WhatsApp"
            class="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-emerald-500/30 transition-all duration-300 hover:scale-110 hover:bg-[#20bd5a] active:scale-95"
          >
            <i class="fa-brands fa-whatsapp text-3xl"></i>
          </a>
        ` : ""}
      </div>

      <!-- Popup / Lightbox estilo App Móvil -->
      <div
        id="image-lightbox"
        role="dialog"
        aria-modal="true"
        aria-hidden="true"
        class="pointer-events-none fixed inset-0 z-50 flex flex-col select-none bg-slate-950/95 opacity-0 backdrop-blur-md transition-opacity duration-200"
      >
        <div class="flex items-center justify-between px-4 py-4 sm:px-6">
          <span id="lightbox-counter" class="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold tracking-wide text-white backdrop-blur-sm">
            1 / 1
          </span>
          <button
            id="lightbox-close-btn"
            type="button"
            aria-label="Cerrar imagen"
            class="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20 active:scale-95"
          >
            <i class="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        <div
          id="lightbox-backdrop"
          class="relative flex flex-1 items-center justify-center overflow-hidden px-3 pb-4 sm:px-14"
        >
          <button
            id="lightbox-prev-btn"
            type="button"
            aria-label="Imagen anterior"
            class="absolute left-3 z-10 hidden h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-white/25 active:scale-95 sm:flex"
          >
            <i class="fa-solid fa-chevron-left text-lg"></i>
          </button>

          <img
            id="lightbox-img"
            src=""
            alt=""
            class="max-h-[75vh] max-w-full rounded-2xl object-contain shadow-2xl transition-transform duration-200 ease-out"
            draggable="false"
          />

          <button
            id="lightbox-next-btn"
            type="button"
            aria-label="Siguiente imagen"
            class="absolute right-3 z-10 hidden h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-white/25 active:scale-95 sm:flex"
          >
            <i class="fa-solid fa-chevron-right text-lg"></i>
          </button>
        </div>

        <div class="flex flex-col items-center gap-2 pb-6 pt-1">
          <div id="lightbox-dots" class="flex items-center justify-center gap-1.5"></div>
          <p id="lightbox-hint" class="text-[11px] font-medium text-white/50 sm:hidden">
            Desliza para ver más · Toca fuera para cerrar
          </p>
        </div>
      </div>
    </section>`;
}

function injectHeartStyles() {
  if (document.getElementById("heart-burst-styles")) return;
  const style = document.createElement("style");
  style.id = "heart-burst-styles";
  style.textContent = `
    @keyframes heartPop {
      0% { transform: scale(1); }
      35% { transform: scale(1.45); }
      65% { transform: scale(0.9); }
      100% { transform: scale(1); }
    }
    @keyframes heartParticle {
      0% {
        opacity: 1;
        transform: translate(0, 0) scale(0.6);
      }
      100% {
        opacity: 0;
        transform: translate(var(--tx), var(--ty)) scale(1.2);
      }
    }
    @keyframes heartBadgeFloat {
      0% {
        opacity: 0;
        transform: translate(-50%, 0) scale(0.8);
      }
      20% {
        opacity: 1;
        transform: translate(-50%, -14px) scale(1.05);
      }
      100% {
        opacity: 0;
        transform: translate(-50%, -44px) scale(0.95);
      }
    }
    .animate-heart-pop {
      animation: heartPop 420ms cubic-bezier(0.17, 0.89, 0.32, 1.49);
    }
  `;
  document.head.appendChild(style);
}

function triggerHeartEffect(burstLayer, likeIcon, addedCount) {
  // Reinicia el rebote del icono
  likeIcon.classList.remove("animate-heart-pop");
  void likeIcon.offsetWidth;
  likeIcon.classList.add("animate-heart-pop");

  // Explosión de 8 corazoncitos flotantes
  const colors = ["#f43f5e", "#fb7185", "#e11d48", "#fda4af", "#ff2d55"];
  for (let i = 0; i < 8; i++) {
    const particle = document.createElement("i");
    particle.className = "fa-solid fa-heart";
    const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
    const distance = 28 + Math.random() * 24;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - 14;

    particle.style.cssText = `
      position: absolute;
      left: 28%;
      top: 50%;
      font-size: ${10 + Math.random() * 7}px;
      color: ${colors[i % colors.length]};
      --tx: ${tx}px;
      --ty: ${ty}px;
      animation: heartParticle 680ms ease-out forwards;
      pointer-events: none;
    `;
    burstLayer.appendChild(particle);
    setTimeout(() => particle.remove(), 700);
  }

  // Etiqueta flotante "+número"
  const badge = document.createElement("span");
  badge.textContent = `+${addedCount} ❤`;
  badge.style.cssText = `
    position: absolute;
    left: 50%;
    top: -6px;
    white-space: nowrap;
    border-radius: 9999px;
    background: #f43f5e;
    color: #ffffff;
    font-size: 11px;
    font-weight: 800;
    padding: 2px 8px;
    box-shadow: 0 4px 12px rgba(244, 63, 94, 0.45);
    animation: heartBadgeFloat 950ms ease-out forwards;
    pointer-events: none;
  `;
  burstLayer.appendChild(badge);
  setTimeout(() => badge.remove(), 980);
}

let activeCleanup = null;

/**
 * Llama a esta función en main.js justo después de renderizar /negocio/
 */
export function initBusinessView() {
  if (activeCleanup) activeCleanup();
  injectHeartStyles();

  const controller = new AbortController();
  const { signal } = controller;

  // 1. Botón de corazón ("Me encanta") + localStorage "guardado"
  const likeBtn = document.getElementById("business-like-btn");
  const likeIcon = document.getElementById("business-like-icon");
  const likeCountEl = document.getElementById("business-like-count");
  const burstLayer = document.getElementById("heart-burst-layer");

  if (likeBtn && likeIcon && likeCountEl && burstLayer) {
    likeBtn.addEventListener(
      "click",
      () => {
        const key = likeBtn.dataset.businessKey;
        const name = likeBtn.dataset.businessName;
        const saved = getSavedLikes();
        const current = saved[key] || { liked: false, count: 0, added: 0, name };

        if (!current.liked) {
          const randomHearts = Math.floor(Math.random() * 100) + 1; // 1 a 100
          current.liked = true;
          current.added = randomHearts;
          current.count = (Number(current.count) || 0) + randomHearts;
          current.name = name;
          current.updatedAt = Date.now();

          saved[key] = current;
          setSavedLikes(saved);

          likeBtn.setAttribute("aria-pressed", "true");
          likeBtn.classList.remove("border-white/15", "bg-white/10", "text-white", "hover:bg-white/15");
          likeBtn.classList.add("border-rose-500/60", "bg-rose-500/20", "text-rose-400");
          likeIcon.className = "fa-solid fa-heart text-rose-500 text-lg transition-colors";
          likeCountEl.textContent = current.count;

          triggerHeartEffect(burstLayer, likeIcon, randomHearts);
        } else {
          // Si vuelve a tocar, quita el corazón y resta lo que sumó
          const subtract = Number(current.added) || 0;
          current.liked = false;
          current.count = Math.max(0, (Number(current.count) || 0) - subtract);
          current.added = 0;
          current.updatedAt = Date.now();

          saved[key] = current;
          setSavedLikes(saved);

          likeBtn.setAttribute("aria-pressed", "false");
          likeBtn.classList.add("border-white/15", "bg-white/10", "text-white", "hover:bg-white/15");
          likeBtn.classList.remove("border-rose-500/60", "bg-rose-500/20", "text-rose-400");
          likeIcon.className = "fa-regular fa-heart text-lg transition-colors";
          likeCountEl.textContent = current.count;
        }
      },
      { signal }
    );
  }

  // 2. Botón flotante "Ir arriba"
  const scrollBtn = document.getElementById("scroll-to-top-btn");
  if (scrollBtn) {
    const toggleScrollBtn = () => {
      const show = window.scrollY > 300;
      scrollBtn.classList.toggle("opacity-0", !show);
      scrollBtn.classList.toggle("translate-y-4", !show);
      scrollBtn.classList.toggle("pointer-events-none", !show);
      scrollBtn.classList.toggle("opacity-100", show);
      scrollBtn.classList.toggle("translate-y-0", show);
    };

    window.addEventListener("scroll", toggleScrollBtn, { passive: true, signal });
    toggleScrollBtn();

    scrollBtn.addEventListener(
      "click",
      () => window.scrollTo({ top: 0, behavior: "smooth" }),
      { signal }
    );
  }

  // 3. Popup / Lightbox de imágenes con swipe móvil
  const lightbox = document.getElementById("image-lightbox");
  const backdrop = document.getElementById("lightbox-backdrop");
  const lightboxImg = document.getElementById("lightbox-img");
  const counter = document.getElementById("lightbox-counter");
  const dotsContainer = document.getElementById("lightbox-dots");
  const hint = document.getElementById("lightbox-hint");
  const closeBtn = document.getElementById("lightbox-close-btn");
  const prevBtn = document.getElementById("lightbox-prev-btn");
  const nextBtn = document.getElementById("lightbox-next-btn");

  if (!lightbox || !lightboxImg) {
    activeCleanup = () => controller.abort();
    return;
  }

  const galleryButtons = Array.from(document.querySelectorAll("[data-gallery-src]"));
  const galleryImages = galleryButtons.map((btn) => ({
    src: btn.dataset.gallerySrc,
    alt: btn.querySelector("img")?.alt || "Imagen del negocio",
  }));

  let images = [];
  let currentIndex = 0;

  const renderSlide = (direction = 0) => {
    const item = images[currentIndex];
    if (!item) return;

    const multi = images.length > 1;
    counter.textContent = `${currentIndex + 1} / ${images.length}`;
    counter.classList.toggle("hidden", !multi);
    prevBtn.classList.toggle("sm:flex", multi);
    prevBtn.classList.toggle("sm:hidden", !multi);
    nextBtn.classList.toggle("sm:flex", multi);
    nextBtn.classList.toggle("sm:hidden", !multi);
    if (hint) {
      hint.textContent = multi
        ? "Desliza para ver más · Toca fuera para cerrar"
        : "Toca fuera para cerrar";
    }

    dotsContainer.innerHTML = multi
      ? images
          .map(
            (_, idx) => `
              <button
                type="button"
                data-dot-index="${idx}"
                aria-label="Ir a la foto ${idx + 1}"
                class="h-1.5 rounded-full transition-all duration-200 ${
                  idx === currentIndex ? "w-6 bg-white" : "w-1.5 bg-white/35"
                }"
              ></button>
            `
          )
          .join("")
      : "";

    if (direction !== 0) {
      lightboxImg.style.transition = "none";
      lightboxImg.style.transform = `translateX(${direction * 40}px) scale(0.96)`;
      lightboxImg.style.opacity = "0.5";
      requestAnimationFrame(() => {
        lightboxImg.style.transition = "transform 220ms ease-out, opacity 220ms ease-out";
        lightboxImg.style.transform = "translateX(0) scale(1)";
        lightboxImg.style.opacity = "1";
      });
    } else {
      lightboxImg.style.transform = "translateX(0) scale(1)";
      lightboxImg.style.opacity = "1";
    }

    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
  };

  const openLightbox = (list, startIndex = 0) => {
    images = list;
    currentIndex = startIndex;
    renderSlide(0);
    lightbox.classList.remove("opacity-0", "pointer-events-none");
    lightbox.classList.add("opacity-100");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.classList.add("opacity-0", "pointer-events-none");
    lightbox.classList.remove("opacity-100");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const nextImage = () => {
    if (images.length <= 1) return;
    currentIndex = (currentIndex + 1) % images.length;
    renderSlide(1);
  };

  const prevImage = () => {
    if (images.length <= 1) return;
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    renderSlide(-1);
  };

  galleryButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => openLightbox(galleryImages, idx), { signal });
  });

  document.querySelectorAll("[data-lightbox-single]").forEach((el) => {
    el.addEventListener(
      "click",
      () =>
        openLightbox(
          [{ src: el.dataset.lightboxSingle, alt: el.dataset.lightboxAlt || "Imagen" }],
          0
        ),
      { signal }
    );
  });

  dotsContainer.addEventListener(
    "click",
    (e) => {
      const dot = e.target.closest("[data-dot-index]");
      if (!dot) return;
      const targetIdx = Number(dot.dataset.dotIndex);
      if (targetIdx !== currentIndex) {
        const dir = targetIdx > currentIndex ? 1 : -1;
        currentIndex = targetIdx;
        renderSlide(dir);
      }
    },
    { signal }
  );

  closeBtn.addEventListener("click", closeLightbox, { signal });
  lightbox.addEventListener(
    "click",
    (e) => {
      if (e.target === lightbox || e.target === backdrop) {
        closeLightbox();
      }
    },
    { signal }
  );

  prevBtn.addEventListener("click", prevImage, { signal });
  nextBtn.addEventListener("click", nextImage, { signal });

  window.addEventListener(
    "keydown",
    (e) => {
      if (lightbox.getAttribute("aria-hidden") === "true") return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    },
    { signal }
  );

  let touchStartX = 0;
  let touchStartY = 0;
  let isDragging = false;

  backdrop.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      isDragging = true;
      lightboxImg.style.transition = "none";
    },
    { passive: true, signal }
  );

  backdrop.addEventListener(
    "touchmove",
    (e) => {
      if (!isDragging || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - touchStartX;
      const dy = e.touches[0].clientY - touchStartY;

      if (images.length > 1 && Math.abs(dx) > Math.abs(dy)) {
        lightboxImg.style.transform = `translateX(${dx * 0.6}px)`;
      }
    },
    { passive: true, signal }
  );

  backdrop.addEventListener(
    "touchend",
    (e) => {
      if (!isDragging) return;
      isDragging = false;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      const threshold = 50;

      if (Math.abs(dx) > threshold && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) nextImage();
        else prevImage();
      } else {
        lightboxImg.style.transition = "transform 180ms ease-out";
        lightboxImg.style.transform = "translateX(0)";
      }
    },
    { passive: true, signal }
  );

  activeCleanup = () => {
    document.body.style.overflow = "";
    controller.abort();
  };
}