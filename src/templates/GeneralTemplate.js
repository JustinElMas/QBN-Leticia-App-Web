import { icon, escapeHtml, whatsappUrl } from "../utils/helpers.js";

const WHATSAPP_ICON = (cls = "h-7 w-7") => `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="${cls}" aria-hidden="true">
    <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.46 0 .08 5.38.08 11.98c0 2.11.55 4.17 1.6 5.99L0 24l6.2-1.62a11.95 11.95 0 0 0 5.86 1.5h.01c6.6 0 11.98-5.38 11.98-11.98 0-3.2-1.25-6.21-3.53-8.42ZM12.07 21.86h-.01a9.9 9.9 0 0 1-5.05-1.39l-.36-.21-3.68.96.98-3.59-.24-.37a9.87 9.87 0 0 1-1.51-5.28c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.91a9.85 9.85 0 0 1 2.9 7.01c0 5.47-4.45 9.88-9.97 9.88Zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"/>
  </svg>
`;

export function GeneralTemplate(business) {
  return baseTemplate(business, "Sobre el negocio");
}

export function baseTemplate(business, aboutTitle = "Sobre nosotros") {
  const safeName = escapeHtml(business.nombre);
  const waHref = whatsappUrl(business.contacto.whatsapp);

  return `
    <section class="bg-slate-50">
      <div class="mx-auto max-w-6xl px-4 pb-28 pt-8 sm:px-6 lg:px-8">
        <a href="/directorio" data-link class="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-950">${icon("arrow-left", 16)} Volver al directorio</a>
        
        <div class="mt-6 overflow-hidden rounded-[2rem] bg-slate-950 shadow-2xl">
          <div class="relative h-72 sm:h-96">
            <img
              src="${business.portada}"
              alt="${safeName}"
              class="h-full w-full cursor-pointer object-cover opacity-80 transition hover:opacity-95"
              data-lightbox-single="${business.portada}"
              data-lightbox-alt="Portada de ${safeName}"
            />
            <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
            <div class="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
              <div class="flex flex-col gap-5 sm:flex-row sm:items-end">
                <img
                  src="${business.logo}"
                  alt="Logo de ${safeName}"
                  class="h-24 w-24 cursor-pointer rounded-3xl object-cover ring-4 ring-white/90 shadow-2xl transition hover:scale-105"
                  data-lightbox-single="${business.logo}"
                  data-lightbox-alt="Logo de ${safeName}"
                />
                <div class="min-w-0 flex-1">
                  <div class="flex flex-wrap items-center gap-2">
                    <h1 class="text-3xl font-black text-white sm:text-5xl">${safeName}</h1>
                    ${business.verificado ? `<span class="inline-flex items-center gap-1 rounded-full bg-indigo-500 px-3 py-1 text-xs font-black text-white">${icon("badge-check", 14)} Verificado</span>` : ""}
                  </div>
                  <div class="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-300">
                    <span>${escapeHtml(business.categoria)}</span><span>·</span>
                    <span class="inline-flex items-center gap-1">${icon("star", 14, "fill-amber-400 text-amber-400")} ${business.rating}</span>
                    <span>·</span><span>${escapeHtml(business.ubicacion.ciudad)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap gap-3 border-t border-white/10 bg-slate-950 p-5 sm:px-10">
            <a href="${waHref}" target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-black text-white hover:bg-emerald-400">
              ${WHATSAPP_ICON("h-[18px] w-[18px]")} WhatsApp
            </a>
            <a href="tel:${business.contacto.telefono}" class="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-black text-white hover:bg-white/15">${icon("phone", 17)} Llamar</a>
            <button data-share="${safeName}" class="share-btn inline-flex items-center gap-2 rounded-xl border border-black bg-yellow-400 px-5 py-3 text-sm font-black text-black transition-all duration-200 hover:scale-105 hover:bg-yellow-500 active:scale-95">
              ${icon("share-2", 17)} Pedir Domicilio
            </button>
          </div>
        </div>

        <div class="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
          <main class="space-y-8">
            <section class="rounded-3xl border border-slate-200 bg-white p-6 card-shadow sm:p-8">
              <span class="text-xs font-black uppercase tracking-widest text-indigo-600">${aboutTitle}</span>
              <p class="mt-4 text-base leading-8 text-slate-600">${escapeHtml(business.descripcion)}</p>
            </section>

            <section class="rounded-3xl border border-slate-200 bg-white p-6 card-shadow sm:p-8">
              <h2 class="text-xl font-black text-slate-950">Servicios</h2>
              <div class="mt-5 grid gap-3 sm:grid-cols-2">
                ${business.servicios.map(s => `<div class="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 text-sm font-bold text-slate-700">${icon("check-circle-2", 18, "text-indigo-600")} ${escapeHtml(s)}</div>`).join("")}
              </div>
            </section>

            <section class="rounded-3xl border border-slate-200 bg-white p-6 card-shadow sm:p-8">
              <div class="flex items-center justify-between">
                <h2 class="text-xl font-black text-slate-950">Galería</h2>
                <span class="text-sm text-slate-400">${business.galeria.length} fotos</span>
              </div>
              <div class="mt-5 grid gap-3 sm:grid-cols-2" id="business-gallery">
                ${business.galeria.map((img, i) => `
                  <button
                    type="button"
                    data-gallery-index="${i}"
                    data-gallery-src="${img}"
                    class="group relative overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    aria-label="Ver foto ${i + 1} de ${business.galeria.length}"
                  >
                    <img
                      src="${img}"
                      alt="${safeName} - Foto ${i + 1}"
                      class="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div class="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/20"></div>
                  </button>
                `).join("")}
              </div>
            </section>
          </main>

          <aside class="space-y-5">
            <section class="rounded-3xl border border-slate-200 bg-white p-6 card-shadow">
              <h2 class="font-black text-slate-950">Contacto</h2>
              <div class="mt-5 space-y-4 text-sm">
                <div class="flex gap-3">${icon("map-pin", 18, "mt-0.5 text-indigo-600 shrink-0")}<span class="text-slate-600">${escapeHtml(business.ubicacion.direccion)}, ${escapeHtml(business.ubicacion.ciudad)}</span></div>
                <div class="flex gap-3">${icon("phone", 18, "mt-0.5 text-indigo-600 shrink-0")}<span class="text-slate-600">${escapeHtml(business.contacto.telefono)}</span></div>
                <div class="flex gap-3">${icon("mail", 18, "mt-0.5 text-indigo-600 shrink-0")}<span class="break-all text-slate-600">${escapeHtml(business.contacto.email)}</span></div>
              </div>
            </section>

            <section class="rounded-3xl border border-slate-200 bg-white p-6 card-shadow">
              <h2 class="font-black text-slate-950">Horarios</h2>
              <div class="mt-4 space-y-2 text-sm">
                ${Object.entries(business.horario).map(([day, time]) => `<div class="flex justify-between gap-4 border-b border-slate-100 py-2 last:border-0"><span class="capitalize text-slate-500">${day}</span><span class="text-right font-bold text-slate-700">${time}</span></div>`).join("")}
              </div>
            </section>

            <section class="rounded-3xl border border-slate-200 bg-white p-6 card-shadow">
              <h2 class="mb-4 font-black text-slate-950">Ubicación</h2>
              ${business.ubicacion?.mapUrl ? `
                <div class="h-56 w-full overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
                  <iframe
                    src="${business.ubicacion.mapUrl}"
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
                <div class="mt-4 grid h-40 place-items-center rounded-2xl bg-slate-100 text-center text-sm text-slate-500">
                  ${icon("map", 25, "mx-auto mb-2 text-slate-400")}
                  Mapa próximamente<br>
                  <span class="text-xs">Preparado para integrar mapas</span>
                </div>
              `}
            </section>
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
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true">
            <path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>
          </svg>
        </button>

        <a
          href="${waHref}"
          target="_blank"
          rel="noreferrer"
          aria-label="Escribir por WhatsApp"
          class="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-emerald-500/30 transition-all duration-300 hover:scale-110 hover:bg-[#20bd5a] active:scale-95"
        >
          ${WHATSAPP_ICON("h-7 w-7")}
        </a>
      </div>

      <!-- Popup / Lightbox estilo App Móvil -->
      <div
        id="image-lightbox"
        role="dialog"
        aria-modal="true"
        aria-hidden="true"
        class="pointer-events-none fixed inset-0 z-50 flex flex-col select-none bg-slate-950/95 opacity-0 backdrop-blur-md transition-opacity duration-200"
      >
        <!-- Barra superior -->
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
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true">
              <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
            </svg>
          </button>
        </div>

        <!-- Área central (tocar fuera de la imagen cierra el popup) -->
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
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6" aria-hidden="true">
              <path d="m15 18-6-6 6-6"/>
            </svg>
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
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6" aria-hidden="true">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </button>
        </div>

        <!-- Indicadores inferiores tipo app -->
        <div class="flex flex-col items-center gap-2 pb-6 pt-1">
          <div id="lightbox-dots" class="flex items-center justify-center gap-1.5"></div>
          <p id="lightbox-hint" class="text-[11px] font-medium text-white/50 sm:hidden">
            Desliza para ver más · Toca fuera para cerrar
          </p>
        </div>
      </div>
    </section>`;
}

let activeCleanup = null;

/**
 * Llama a esta función en main.js justo después de renderizar /negocio/
 */
export function initBusinessView() {
  if (activeCleanup) activeCleanup();

  const controller = new AbortController();
  const { signal } = controller;

  // 1. Botón "Ir arriba"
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

  // 2. Popup / Lightbox de imágenes con swipe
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