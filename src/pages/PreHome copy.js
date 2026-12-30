export function PreHome() {
  return `
    <section class="min-h-screen bg-white text-slate-950 flex items-center pb-24 md:pb-0">
      <div class="mx-auto w-full max-w-6xl px-5 py-8 lg:px-10 lg:py-12">
        <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          
          <!-- Columna izquierda: identidad + botones de acción rápida -->
          <div class="flex flex-col justify-between space-y-8 max-w-md mx-auto w-full lg:mx-0 lg:max-w-lg">
            
            <!-- Header minimalista -->
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <span class="grid h-11 w-11 place-items-center rounded-2xl bg-[#0052FF] text-white text-lg font-black shadow-[0_8px_20px_rgba(0,82,255,0.28)]">
                  :D
                </span>
                <span class="text-lg font-black tracking-tight text-slate-950">
                  QBN Leticia<span class="text-[#0052FF]">.com</span>
                </span>
              </div>
              <span class="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-slate-500">
                Triple Frontera
              </span>
            </div>

            <!-- Título breve -->
            <div class="space-y-2.5">
              <h1 class="text-4xl font-black tracking-tight leading-[1.08] text-slate-950 sm:text-5xl">
                ¿Qué buscas <span class="text-[#0052FF]">hoy</span>?
              </h1>
              <p class="text-slate-600 text-base leading-relaxed">
                Acceso rápido a negocios locales, horarios y planes en Leticia, Tabatinga y Santa Rosa.
              </p>
            </div>

            <!-- 3 botones principales con icono inicial + flecha + efecto hover -->
            <div class="grid gap-3.5">
              
              <!-- 1. Negocios Abiertos Ahora -->
              <a
                href="/directorio?filtro=abiertos"
                data-link
                data-enter-qbn
                class="group flex items-center justify-between rounded-2xl bg-[#0052FF] px-5 py-4 text-white shadow-[0_10px_24px_rgba(0,82,255,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0040CC] hover:shadow-[0_14px_30px_rgba(0,82,255,0.32)] active:scale-[0.98]"
              >
                <div class="flex items-center gap-3.5">
                  <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15">
                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                  </span>
                  <div class="text-left">
                    <span class="block text-base font-extrabold leading-tight">Negocios Abiertos Ahora</span>
                    <span class="block text-xs font-medium text-blue-100">Atendiendo en este momento</span>
                  </div>
                </div>
                <svg class="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>

              <!-- 2. 24 Horas -->
              <a
                href="/directorio?filtro=24h"
                data-link
                data-enter-qbn
                class="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-950 px-5 py-4 text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0052FF] hover:bg-slate-900 hover:shadow-md active:scale-[0.98]"
              >
                <div class="flex items-center gap-3.5">
                  <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-[#60A5FA]">
                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                  </span>
                  <div class="text-left">
                    <span class="block text-base font-extrabold leading-tight">24 Horas</span>
                    <span class="block text-xs font-medium text-slate-400">Encuentra dónde están abiertos siempre</span>
                  </div>
                </div>
                <svg class="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>

              <!-- 3. ¿Qué hay para hacer Hoy? -->
              <a
                href="/directorio?categoria=eventos"
                data-link
                data-enter-qbn
                class="group flex items-center justify-between rounded-2xl border-2 border-slate-200 bg-white px-5 py-4 text-slate-950 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0052FF] hover:bg-blue-50/40 hover:shadow-md active:scale-[0.98]"
              >
                <div class="flex items-center gap-3.5">
                  <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-[#0052FF] transition-colors duration-200 group-hover:bg-[#0052FF] group-hover:text-white">
                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <path d="M16 2v4" />
                      <path d="M8 2v4" />
                      <path d="M3 10h18" />
                      <path d="M8 14h.01" />
                      <path d="M12 14h.01" />
                      <path d="M16 14h.01" />
                    </svg>
                  </span>
                  <div class="text-left">
                    <span class="block text-base font-extrabold leading-tight">¿Qué hay para hacer Hoy?</span>
                    <span class="block text-xs font-medium text-slate-500">Eventos, cultura y planes locales</span>
                  </div>
                </div>
                <svg class="h-5 w-5 shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#0052FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </div>

            <!-- Accesos secundarios con iconos (solo tablet/desktop) -->
            <div class="hidden md:flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 text-sm">
              <div class="flex items-center gap-5">
                <a
                  href="/inicio"
                  data-link
                  data-enter-qbn
                  class="inline-flex items-center gap-2 font-bold text-slate-950 hover:text-[#0052FF] transition"
                >
                  <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3 10.5 12 3l9 7.5" />
                    <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
                  </svg>
                  Ir al Inicio
                </a>
                <a
                  href="/descuentos"
                  data-link
                  data-enter-qbn
                  class="inline-flex items-center gap-2 font-semibold text-slate-600 hover:text-[#0052FF] transition"
                >
                  <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                  Ver Promos
                </a>
              </div>
              <a
                href="https://registratunegocioqbn.netlify.app/how_to_start.html"
                target="_blank"
                rel="noopener"
                class="inline-flex items-center gap-1.5 font-bold text-[#0052FF] hover:underline"
              >
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 5v14" />
                  <path d="M5 12h14" />
                </svg>
                Publica tu negocio
              </a>
            </div>
          </div>

          <!-- Columna derecha (solo desktop): imagen representativa -->
          <div class="hidden lg:flex items-center justify-center">
            <div class="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_24px_60px_rgba(2,6,23,0.08)]">
              <img
                src="/media/qbn-starter.jpeg"
                alt="QBN Leticia Marketplace y directorio comercial"
                class="w-full h-auto rounded-2xl object-cover"
              />
            </div>
          </div>

        </div>
      </div>

      <!-- Barra de navegación inferior estilo App Móvil (4 opciones) -->
      <nav
        aria-label="Navegación principal móvil"
        class="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur-xl px-2 py-2.5 shadow-[0_-6px_24px_rgba(2,6,23,0.06)] md:hidden"
      >
        <div class="mx-auto grid max-w-md grid-cols-4 items-center gap-1">
          
          <!-- 1. Inicio (casita) -->
          <a
            href="/inicio"
            data-link
            data-enter-qbn
            class="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-bold text-slate-950 transition hover:bg-slate-100 active:scale-95"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 10.5 12 3l9 7.5" />
              <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
            </svg>
            <span>Inicio</span>
          </a>

          <!-- 2. Tienda / Promos (bolsita) -->
          <a
            href="/descuentos"
            data-link
            data-enter-qbn
            class="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-[#0052FF] active:scale-95"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span>Tienda</span>
          </a>

          <!-- 3. Directorio -->
          <a
            href="/directorio"
            data-link
            data-enter-qbn
            class="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-[#0052FF] active:scale-95"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
            <span>Directorio</span>
          </a>

          <!-- 4. Más (añadir negocio) -->
          <a
            href="https://registratunegocioqbn.netlify.app/how_to_start.html"
            target="_blank"
            rel="noopener"
            class="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-bold text-[#0052FF] transition hover:bg-blue-50 active:scale-95"
          >
            <span class="grid h-5 w-5 place-items-center rounded-full bg-[#0052FF] text-white">
              <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 5v14" />
                <path d="M5 12h14" />
              </svg>
            </span>
            <span>Más</span>
          </a>

        </div>
      </nav>
    </section>
  `;
}

export function initPreHome() {
  document.querySelectorAll("[data-enter-qbn]").forEach((el) => {
    el.addEventListener("click", () => {
      localStorage.setItem("qbn_prehome_visto", "1");
    });
  });
}