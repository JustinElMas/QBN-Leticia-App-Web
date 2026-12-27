import { negocios } from "../data/negocios.js";

// ============================================================
// CONFIGURACIÓN DEL POP-UP DE REMATES / ÚLTIMAS UNIDADES
// Edita aquí el SKU o código exacto del producto a promocionar.
// Si lo dejas en "" toma automáticamente el de mayor descuento.
// ============================================================
const POPUP_REMATE_CONFIG = {
  activo: true,
  titulo: "Últimas promociones y unidades disponibles",
  mensaje: "Aprovecha estos superdescuentos y remates en esta tienda antes de que se agoten.",
  skuDestacado: "", // Ej: "5425017736233" o 20000710
  scrollTriggerPx: 650,
  cooldownSessionKey: "qbn_popup_remate_visto",
};

function escapeAttr(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function DescuentosView() {
  return `
    <!-- Header fijo ultra-compacto: volver + countdown hasta las 23:59 -->
    <header
      id="promo-countdown-bar"
      class="fixed top-0 left-0 right-0 z-50 border-b border-slate-800 bg-slate-950/95 text-white backdrop-blur-md"
    >
      <div class="mx-auto flex h-12 max-w-7xl items-center justify-between gap-2 px-3 sm:px-5">
        <a
          href="/prehome"
          data-link
          aria-label="Volver"
          class="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-1.5 text-xs font-bold text-white transition hover:bg-white/20"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
          <span class="hidden sm:inline">Volver</span>
          <span class="font-black text-[#60A5FA]">:D</span>
        </a>

        <div class="flex min-w-0 items-center gap-2 text-[11px] sm:text-sm">
          <span class="truncate font-semibold text-slate-200">
            Válido hoy <span class="font-bold text-white">23:59</span>
          </span>
          <span class="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#0052FF] px-2.5 py-0.5 font-mono text-[11px] font-extrabold tabular-nums text-white sm:text-xs">
            <span id="countdown-timer">--:--:--</span>
          </span>
        </div>

        <a
          href="/directorio"
          data-link
          class="hidden shrink-0 rounded-xl border border-white/15 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/10 sm:inline-flex"
        >
          Directorio
        </a>
      </div>
    </header>

    <!-- Barra STICKY de búsqueda y filtros desplegables removibles -->
    <div
      id="stickyToolbar"
      class="sticky top-12 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md shadow-[0_4px_16px_rgba(2,6,23,0.05)]"
    >
      <div class="mx-auto max-w-7xl px-3 py-2.5 sm:px-5 sm:py-3">
        <!-- Fila principal: buscador + botón Filtros (móvil) + desplegables (desktop) -->
        <div class="flex items-center gap-2">
          <div class="relative flex flex-grow items-center">
            <svg
              class="pointer-events-none absolute left-3 h-4 w-4 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              id="buscador"
              placeholder="Buscar producto, SKU o negocio..."
              class="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-8 text-sm font-medium text-slate-900 outline-none transition focus:border-[#0052FF] focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
            <button
              type="button"
              id="btn-clear-search"
              aria-label="Limpiar búsqueda"
              class="absolute right-2 hidden h-6 w-6 place-items-center rounded-full bg-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-300"
            >
              ×
            </button>
          </div>

          <!-- Toggle filtros en móvil -->
          <button
            type="button"
            id="btn-toggle-filtros"
            aria-expanded="false"
            aria-controls="panel-filtros"
            class="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-800 transition hover:border-[#0052FF] md:hidden"
          >
            <svg class="h-4 w-4 text-[#0052FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="7" y1="12" x2="17" y2="12" />
              <line x1="10" y1="18" x2="14" y2="18" />
            </svg>
            <span>Filtros</span>
            <span id="badge-filtros-count" class="hidden h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0052FF] px-1 text-[10px] font-black text-white">0</span>
          </button>

          <!-- Listas desplegables en desktop -->
          <div class="hidden shrink-0 items-center gap-2 md:flex">
            <select
              id="select-negocio-desktop"
              aria-label="Filtrar por negocio"
              class="max-w-[190px] cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-800 outline-none transition focus:border-[#0052FF]"
            >
              <option value="TODOS">Todos los negocios</option>
            </select>

            <select
              id="select-categoria-desktop"
              aria-label="Filtrar por categoría"
              class="max-w-[180px] cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-800 outline-none transition focus:border-[#0052FF]"
            >
              <option value="TODAS">Todas las categorías</option>
            </select>

            <select
              id="ordenar-desktop"
              aria-label="Ordenar productos"
              class="cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-800 outline-none transition focus:border-[#0052FF]"
            >
              <option value="defecto">Recomendados</option>
              <option value="descuento">Mayor Descuento</option>
              <option value="precio_bajo">Precio más bajo</option>
              <option value="disponibilidad">Más Disponibilidad</option>
            </select>
          </div>
        </div>

        <!-- Panel desplegable de filtros en móvil -->
        <div id="panel-filtros" class="hidden grid-cols-1 gap-2 pt-2.5 md:hidden">
          <div class="grid grid-cols-2 gap-2">
            <select
              id="select-negocio-mobile"
              aria-label="Filtrar por negocio"
              class="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-[#0052FF] focus:bg-white"
            >
              <option value="TODOS">Negocio: Todos</option>
            </select>

            <select
              id="select-categoria-mobile"
              aria-label="Filtrar por categoría"
              class="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-[#0052FF] focus:bg-white"
            >
              <option value="TODAS">Categoría: Todas</option>
            </select>
          </div>

          <select
            id="ordenar-mobile"
            aria-label="Ordenar productos"
            class="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-[#0052FF] focus:bg-white"
          >
            <option value="defecto">Orden: Recomendados</option>
            <option value="descuento">Orden: Mayor Descuento</option>
            <option value="precio_bajo">Orden: Precio más bajo</option>
            <option value="disponibilidad">Orden: Más Disponibilidad</option>
          </select>
        </div>

        <!-- Etiquetas de filtros activos (se pueden quitar/eliminar una por una) -->
        <div id="filtros-activos-bar" class="hidden items-center gap-1.5 overflow-x-auto pt-2.5">
          <div id="filtros-activos-list" class="flex items-center gap-1.5"></div>
          <button
            type="button"
            id="btn-limpiar-todos"
            class="shrink-0 px-2 py-1 text-[11px] font-bold text-[#d81b60] hover:underline"
          >
            Limpiar todo
          </button>
        </div>
      </div>
    </div>

    <!-- Contenido principal: los productos son protagonistas -->
    <div class="catalogo-page-container mx-auto max-w-7xl px-3 pb-24 pt-16 sm:px-5 sm:pt-16">
      <!-- Resumen mínimo arriba del grid -->
      <div class="mb-3 flex items-center justify-between gap-2">
        <h1 class="text-base font-black tracking-tight text-slate-950 sm:text-xl">
          Ofertas disponibles
        </h1>
        <span id="contador-resultados" class="text-xs font-bold text-slate-500"></span>
      </div>

      <!-- Grid App Móvil: 2 columnas compactas en celular, 3-4 en desktop -->
      <div
        id="contenedor-catalogo"
        class="mb-8 grid min-h-[300px] grid-cols-2 gap-2.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4"
      ></div>

      <!-- Centinela para Scroll Infinito -->
      <div id="infinite-sentinel" class="w-full py-6 text-center text-xs font-semibold text-slate-500 sm:text-sm">
        Cargando más ofertas...
      </div>

      <!-- Botón Flotante para Subir -->
      <button
        id="btnTop"
        type="button"
        aria-label="Subir al inicio"
        onclick="window.scrollTo({ top: 0, behavior: 'smooth' })"
        style="position: fixed; bottom: 82px; right: 16px; background-color: #0052FF; color: #ffffff; border: none; border-radius: 50%; width: 42px; height: 42px; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 6px 18px rgba(0, 82, 255, 0.35); opacity: 0; visibility: hidden; transition: opacity 0.25s ease, transform 0.2s; z-index: 45;"
      >
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>

      <!-- Barra Móvil Inferior Estilo App (mantiene tus filtros rápidos) -->
      <nav class="fixed bottom-0 left-0 right-0 z-50 flex justify-around border-t border-slate-200 bg-white/95 px-2 py-2 shadow-[0_-4px_20px_rgba(2,6,23,0.08)] backdrop-blur-xl md:hidden">
        <button type="button" class="nav-btn flex flex-1 flex-col items-center gap-0.5 py-1 text-[11px] font-bold text-slate-500 transition" data-orden="descuento">
          <span class="text-base leading-none">🔥</span>
          <span>Descuentos</span>
        </button>
        <button type="button" class="nav-btn flex flex-1 flex-col items-center gap-0.5 py-1 text-[11px] font-bold text-slate-500 transition" data-orden="precio_bajo">
          <span class="text-base leading-none">⬇️</span>
          <span>+ Barato</span>
        </button>
        <button type="button" class="nav-btn flex flex-1 flex-col items-center gap-0.5 py-1 text-[11px] font-bold text-slate-500 transition" data-orden="disponibilidad">
          <span class="text-base leading-none">📦</span>
          <span>Stock</span>
        </button>
      </nav>

      <!-- Modal E-commerce de Detalle con Swipe (móvil) y Flechas (desktop) -->
      <div
        id="productoModal"
        class="fixed inset-0 z-[1000] hidden items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
      >
        <button
          type="button"
          id="modalPrevBtn"
          aria-label="Producto anterior"
          class="hidden md:grid mr-4 h-12 w-12 shrink-0 place-items-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition hover:scale-105 hover:bg-white hover:text-slate-950"
        >
          <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <div
          id="productoModalCard"
          class="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl touch-pan-y"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-prod-titulo"
        >
          <button
            type="button"
            id="cerrarProductoModal"
            aria-label="Cerrar detalle"
            class="absolute right-3.5 top-3.5 z-20 grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-lg font-bold text-slate-700 transition hover:bg-slate-200"
          >
            ×
          </button>

          <div class="flex items-center justify-between border-b border-slate-100 px-5 py-2.5 pr-14 text-[11px] font-bold text-slate-500">
            <span id="modalIndexLabel">1 / 1</span>
            <span class="md:hidden">Desliza ← / → para ver más</span>
            <span class="hidden md:inline">Usa ← / → para explorar más</span>
          </div>

          <div id="productoModalBody" class="grid grid-cols-1 md:grid-cols-2"></div>

          <div class="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2.5 md:hidden">
            <button
              type="button"
              id="modalPrevBtnMobile"
              class="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 active:scale-95"
            >
              ‹ Anterior
            </button>
            <button
              type="button"
              id="modalNextBtnMobile"
              class="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 active:scale-95"
            >
              Siguiente ›
            </button>
          </div>
        </div>

        <button
          type="button"
          id="modalNextBtn"
          aria-label="Siguiente producto"
          class="hidden md:grid ml-4 h-12 w-12 shrink-0 place-items-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition hover:scale-105 hover:bg-white hover:text-slate-950"
        >
          <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      <!-- Pop-up Scroll de Remates / Últimas Promociones -->
      <div
        id="popupRemate"
        class="fixed inset-0 z-[1050] hidden items-end justify-center bg-slate-950/60 p-4 backdrop-blur-sm sm:items-center"
      >
        <div
          class="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="popup-remate-title"
        >
          <button
            type="button"
            id="cerrarPopupRemate"
            aria-label="Cerrar promoción"
            class="absolute right-3.5 top-3.5 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-base font-bold text-slate-700 shadow hover:bg-slate-100"
          >
            ×
          </button>
          <div id="popupRemateBody"></div>
        </div>
      </div>
    </div>
  `;
}

export function initDescuentosLogic(productosTotales = []) {
  let productosFiltrados = [...productosTotales];
  let categoriaActiva = "TODAS";
  let negocioActivo = "TODOS";
  let ordenActivo = "defecto";
  let paginaActual = 0;
  const PRODUCTOS_POR_PAGINA = 12;
  let cargando = false;
  let finDeDatos = false;
  let indiceModalActual = -1;

  const inputBuscador = document.getElementById("buscador");
  const btnClearSearch = document.getElementById("btn-clear-search");
  const btnToggleFiltros = document.getElementById("btn-toggle-filtros");
  const panelFiltros = document.getElementById("panel-filtros");
  const badgeFiltrosCount = document.getElementById("badge-filtros-count");

  const selNegDesktop = document.getElementById("select-negocio-desktop");
  const selNegMobile = document.getElementById("select-negocio-mobile");
  const selCatDesktop = document.getElementById("select-categoria-desktop");
  const selCatMobile = document.getElementById("select-categoria-mobile");
  const selOrdDesktop = document.getElementById("ordenar-desktop");
  const selOrdMobile = document.getElementById("ordenar-mobile");

  const filtrosActivosBar = document.getElementById("filtros-activos-bar");
  const filtrosActivosList = document.getElementById("filtros-activos-list");
  const btnLimpiarTodos = document.getElementById("btn-limpiar-todos");

  const contenedor = document.getElementById("contenedor-catalogo");
  const centinela = document.getElementById("infinite-sentinel");
  const contadorEl = document.getElementById("contador-resultados");

  const modal = document.getElementById("productoModal");
  const modalCard = document.getElementById("productoModalCard");
  const modalBody = document.getElementById("productoModalBody");
  const modalIndexLabel = document.getElementById("modalIndexLabel");
  const btnCerrarModal = document.getElementById("cerrarProductoModal");
  const btnPrevDesktop = document.getElementById("modalPrevBtn");
  const btnNextDesktop = document.getElementById("modalNextBtn");
  const btnPrevMobile = document.getElementById("modalPrevBtnMobile");
  const btnNextMobile = document.getElementById("modalNextBtnMobile");

  const popupRemate = document.getElementById("popupRemate");
  const popupRemateBody = document.getElementById("popupRemateBody");
  const btnCerrarPopup = document.getElementById("cerrarPopupRemate");

  if (!inputBuscador || !contenedor) return;

  // --- 1. Cuenta regresiva hasta las 23:59:59 de hoy ---
  if (window.__qbnCountdownTimer) clearInterval(window.__qbnCountdownTimer);

  function actualizarCountdown() {
    const timerEl = document.getElementById("countdown-timer");
    if (!timerEl) {
      clearInterval(window.__qbnCountdownTimer);
      return;
    }
    const ahora = new Date();
    const finDia = new Date(ahora);
    finDia.setHours(23, 59, 59, 999);
    const diff = Math.max(0, finDia.getTime() - ahora.getTime());

    const horas = Math.floor(diff / (1000 * 60 * 60));
    const minutos = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diff % (1000 * 60)) / 1000);
    const pad = (n) => String(n).padStart(2, "0");
    timerEl.textContent = `${pad(horas)}:${pad(minutos)}:${pad(segundos)}`;
  }
  actualizarCountdown();
  window.__qbnCountdownTimer = setInterval(actualizarCountdown, 1000);

  // --- 2. Utilidades ---
  function limpiarPrecio(val) {
    if (typeof val === "number") return val;
    return parseFloat(String(val || "0").replace(/[^0-9]/g, "")) || 0;
  }

  function formatearCOP(valor) {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    }).format(valor);
  }

  function normalizarTexto(texto) {
    return String(texto || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function obtenerNegocioAsociado(prod) {
    const nombreNegocioProd = normalizarTexto(prod.Negocio);
    if (!nombreNegocioProd) return null;
    return (
      negocios.find((n) => {
        const nombreJSON = normalizarTexto(n.nombre);
        return (
          nombreJSON === nombreNegocioProd ||
          nombreJSON.includes(nombreNegocioProd) ||
          nombreNegocioProd.includes(nombreJSON)
        );
      }) || null
    );
  }

  function parsearDescuentoNumero(descuento) {
    if (!descuento) return 0;
    const limpio = String(descuento).replace("%", "").replace(",", ".").trim();
    return parseFloat(limpio) || 0;
  }

  const whatsappSvg = `
    <svg class="h-3.5 w-3.5 shrink-0 fill-current sm:h-4 sm:w-4" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.21-1.63a11.95 11.95 0 0 0 5.85 1.5h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.21-3.52-8.42ZM12.07 21.85h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.68.96.98-3.59-.24-.37a9.86 9.86 0 0 1-1.51-5.29c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 7c0 5.45-4.44 9.87-9.93 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
    </svg>
  `;

  function navegarSPA(href) {
    window.history.pushState({}, "", href);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }

  // --- 3. Poblar listas desplegables (Negocios y Categorías) ---
  function poblarSelectNegocios() {
    const unicos = Array.from(
      new Set(productosTotales.map((p) => String(p.Negocio || "").trim()).filter(Boolean))
    ).sort();

    if (selNegDesktop) {
      selNegDesktop.innerHTML =
        `<option value="TODOS">Todos los negocios</option>` +
        unicos.map((n) => `<option value="${escapeAttr(n)}">${escapeAttr(n)}</option>`).join("");
      selNegDesktop.value = negocioActivo;
    }
    if (selNegMobile) {
      selNegMobile.innerHTML =
        `<option value="TODOS">Negocio: Todos</option>` +
        unicos.map((n) => `<option value="${escapeAttr(n)}">${escapeAttr(n)}</option>`).join("");
      selNegMobile.value = negocioActivo;
    }
  }

  function poblarSelectCategorias() {
    const unicas = Array.from(
      new Set(
        productosTotales
          .filter((p) => negocioActivo === "TODOS" || String(p.Negocio || "").trim() === negocioActivo)
          .map((p) => String(p.Categoria || "").trim())
          .filter(Boolean)
      )
    ).sort();

    if (categoriaActiva !== "TODAS" && !unicas.includes(categoriaActiva)) {
      categoriaActiva = "TODAS";
    }

    if (selCatDesktop) {
      selCatDesktop.innerHTML =
        `<option value="TODAS">Todas las categorías</option>` +
        unicas.map((c) => `<option value="${escapeAttr(c)}">${escapeAttr(c)}</option>`).join("");
      selCatDesktop.value = categoriaActiva;
    }
    if (selCatMobile) {
      selCatMobile.innerHTML =
        `<option value="TODAS">Categoría: Todas</option>` +
        unicas.map((c) => `<option value="${escapeAttr(c)}">${escapeAttr(c)}</option>`).join("");
      selCatMobile.value = categoriaActiva;
    }
  }

  function sincronizarSelects() {
    if (selNegDesktop) selNegDesktop.value = negocioActivo;
    if (selNegMobile) selNegMobile.value = negocioActivo;
    if (selCatDesktop) selCatDesktop.value = categoriaActiva;
    if (selCatMobile) selCatMobile.value = categoriaActiva;
    if (selOrdDesktop) selOrdDesktop.value = ordenActivo;
    if (selOrdMobile) selOrdMobile.value = ordenActivo;

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      const activo = btn.dataset.orden === ordenActivo;
      btn.classList.toggle("text-[#0052FF]", activo);
      btn.classList.toggle("text-slate-500", !activo);
    });
  }

  // Etiquetas removibles de filtros activos
  function renderFiltrosActivos() {
    const items = [];
    const busqueda = inputBuscador.value.trim();

    if (negocioActivo !== "TODOS") {
      items.push({ tipo: "negocio", label: `Negocio: ${negocioActivo}` });
    }
    if (categoriaActiva !== "TODAS") {
      items.push({ tipo: "categoria", label: `Categoría: ${categoriaActiva}` });
    }
    if (ordenActivo !== "defecto") {
      const nombresOrden = {
        descuento: "Mayor Descuento",
        precio_bajo: "Precio más bajo",
        disponibilidad: "Más Disponibilidad",
      };
      items.push({ tipo: "orden", label: `Orden: ${nombresOrden[ordenActivo] || ordenActivo}` });
    }
    if (busqueda) {
      items.push({ tipo: "busqueda", label: `"${busqueda}"` });
    }

    if (badgeFiltrosCount) {
      const countSoloPanel =
        (negocioActivo !== "TODOS" ? 1 : 0) +
        (categoriaActiva !== "TODAS" ? 1 : 0) +
        (ordenActivo !== "defecto" ? 1 : 0);
      badgeFiltrosCount.textContent = String(countSoloPanel);
      badgeFiltrosCount.classList.toggle("hidden", countSoloPanel === 0);
      badgeFiltrosCount.classList.toggle("inline-flex", countSoloPanel > 0);
    }

    if (!filtrosActivosBar || !filtrosActivosList) return;

    if (items.length === 0) {
      filtrosActivosBar.classList.add("hidden");
      filtrosActivosBar.classList.remove("flex");
      return;
    }

    filtrosActivosList.innerHTML = items
      .map(
        (item) => `
          <button
            type="button"
            data-remove-filter="${item.tipo}"
            class="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-[#0052FF] transition hover:border-[#0052FF] hover:bg-blue-100"
          >
            <span>${escapeAttr(item.label)}</span>
            <span class="font-black">×</span>
          </button>
        `
      )
      .join("");

    filtrosActivosList.querySelectorAll("[data-remove-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tipo = btn.dataset.removeFilter;
        if (tipo === "negocio") {
          negocioActivo = "TODOS";
          poblarSelectCategorias();
        } else if (tipo === "categoria") {
          categoriaActiva = "TODAS";
        } else if (tipo === "orden") {
          ordenActivo = "defecto";
        } else if (tipo === "busqueda") {
          inputBuscador.value = "";
        }
        sincronizarSelects();
        aplicarFiltros();
      });
    });

    filtrosActivosBar.classList.remove("hidden");
    filtrosActivosBar.classList.add("flex");
  }

  function resetearTodosLosFiltros() {
    categoriaActiva = "TODAS";
    negocioActivo = "TODOS";
    ordenActivo = "defecto";
    inputBuscador.value = "";
    poblarSelectCategorias();
    sincronizarSelects();
    aplicarFiltros();
  }

  // --- 4. Modal de detalle con Swipe y Flechas ---
  function renderContenidoModal(index) {
    if (!modal || !modalBody || !productosFiltrados.length) return;
    const total = productosFiltrados.length;
    indiceModalActual = ((index % total) + total) % total;
    const prod = productosFiltrados[indiceModalActual];

    if (modalIndexLabel) {
      modalIndexLabel.textContent = `${indiceModalActual + 1} / ${total}`;
    }

    const nombre = prod["NOMBRE DEL PRODUCTO"] || "Producto sin nombre";
    const sku = prod.SKU || prod["Código Artículo"] || "";
    const categoria = prod.Categoria || "General";
    const imagen = prod["URL IMAGEN"] || "https://via.placeholder.com/400?text=Sin+Imagen";
    const precioActual = limpiarPrecio(prod.Precio_Final);
    const precioAnterior = prod.Precio_Antes ? limpiarPrecio(prod.Precio_Antes) : null;
    const ahorro = precioAnterior && precioAnterior > precioActual ? precioAnterior - precioActual : 0;
    const descuento = prod.Descuento || null;
    const stock = prod.Disponible !== undefined ? Number(prod.Disponible) : null;

    const negocioAsociado = obtenerNegocioAsociado(prod);
    const nombreNegocio = negocioAsociado ? negocioAsociado.nombre : prod.Negocio || "Comercio Local";
    const urlNegocio = negocioAsociado?.slug ? `/negocio/${negocioAsociado.slug}` : "/directorio";
    const telWssp = negocioAsociado?.whatsapp || "3144618719";
    const urlMaps = negocioAsociado?.maps || "https://maps.app.goo.gl/sptmkLFM5SNTgezF6";
    const tieneDomicilio = negocioAsociado?.domicilio !== false;

    const msgWssp = encodeURIComponent(
      `Hola ${nombreNegocio}, quiero pedir a domicilio: ${nombre} (${formatearCOP(precioActual)})${sku ? ` - SKU: ${sku}` : ""}`
    );
    const urlWssp = `https://wa.me/${telWssp}?text=${msgWssp}`;

    let badgeStock = `<span class="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">Stock por confirmar</span>`;
    if (stock !== null) {
      if (stock <= 0) {
        badgeStock = `<span class="inline-flex items-center rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">Agotado (0 uni.)</span>`;
      } else if (stock <= 5) {
        badgeStock = `<span class="inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">¡Últimas ${stock} unidades en inventario!</span>`;
      } else {
        badgeStock = `<span class="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">En stock: ${stock} unidades disponibles</span>`;
      }
    }

    modalBody.innerHTML = `
      <div class="relative flex items-center justify-center bg-slate-50 p-6">
        ${
          descuento
            ? `<span class="absolute left-4 top-4 rounded-full bg-[#d81b60] px-3 py-1 text-xs font-extrabold text-white shadow-sm">-${escapeAttr(descuento)}</span>`
            : ""
        }
        <img
          src="${escapeAttr(imagen)}"
          alt="${escapeAttr(nombre)}"
          class="max-h-64 w-full object-contain md:max-h-80"
          onerror="this.onerror=null; this.src='https://via.placeholder.com/400?text=Sin+Imagen';"
        />
      </div>

      <div class="flex flex-col gap-4 p-5 sm:p-6">
        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center gap-2">
            <span class="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-extrabold uppercase text-[#0052FF]">
              ${escapeAttr(categoria)}
            </span>
            <span class="text-xs font-bold text-slate-500">${escapeAttr(nombreNegocio)}</span>
          </div>
          <h2 id="modal-prod-titulo" class="text-lg font-black uppercase leading-snug text-slate-950 sm:text-xl">
            ${escapeAttr(nombre)}
          </h2>
          ${sku ? `<p class="text-xs font-medium text-slate-500">SKU / Código: <span class="font-mono font-bold text-slate-700">${escapeAttr(sku)}</span></p>` : ""}
        </div>

        <div class="rounded-2xl border border-slate-100 bg-slate-50 p-4">
          <div class="flex flex-wrap items-baseline gap-2.5">
            <span class="text-2xl font-black text-[#d81b60] sm:text-3xl">${formatearCOP(precioActual)}</span>
            ${
              precioAnterior
                ? `<span class="text-sm font-semibold text-slate-400 line-through">${formatearCOP(precioAnterior)}</span>`
                : ""
            }
          </div>
          ${
            ahorro > 0
              ? `<p class="mt-1 text-xs font-bold text-emerald-700">Ahorras ${formatearCOP(ahorro)} hoy antes de las 23:59</p>`
              : ""
          }
        </div>

        <div class="flex flex-wrap gap-2">
          ${badgeStock}
          <span class="inline-flex items-center rounded-full ${
            tieneDomicilio ? "bg-blue-50 text-[#0052FF]" : "bg-slate-100 text-slate-600"
          } px-3 py-1 text-xs font-bold">
            ${tieneDomicilio ? "🛵 Domicilio disponible" : "🏬 Solo retiro en tienda"}
          </span>
        </div>

        <div class="mt-auto flex flex-col gap-2.5 pt-2">
          <a
            href="${urlWssp}"
            target="_blank"
            rel="noopener"
            class="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-extrabold text-white shadow-sm transition hover:brightness-95"
          >
            ${whatsappSvg}
            <span>Pedir a Domicilio por WhatsApp</span>
          </a>
          <div class="grid grid-cols-2 gap-2.5">
            <a
              href="${urlMaps}"
              target="_blank"
              rel="noopener"
              class="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
            >
              📍 Ubicación
            </a>
            <a
              href="${urlNegocio}"
              data-link
              class="flex items-center justify-center gap-1.5 rounded-xl bg-[#0052FF] px-3 py-2.5 text-xs font-bold text-white transition hover:bg-[#0040CC]"
            >
              🏪 Ver Negocio
            </a>
          </div>
        </div>
      </div>
    `;

    modalBody.querySelectorAll("[data-link]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        cerrarModalProducto();
        navegarSPA(a.getAttribute("href"));
      });
    });
  }

  function abrirModalProductoPorIndice(index) {
    if (!modal) return;
    renderContenidoModal(index);
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  }

  function cerrarModalProducto() {
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
    indiceModalActual = -1;
  }

  function siguienteProductoModal() {
    if (indiceModalActual === -1) return;
    renderContenidoModal(indiceModalActual + 1);
  }

  function anteriorProductoModal() {
    if (indiceModalActual === -1) return;
    renderContenidoModal(indiceModalActual - 1);
  }

  if (btnCerrarModal) btnCerrarModal.addEventListener("click", cerrarModalProducto);
  if (btnPrevDesktop) btnPrevDesktop.addEventListener("click", anteriorProductoModal);
  if (btnNextDesktop) btnNextDesktop.addEventListener("click", siguienteProductoModal);
  if (btnPrevMobile) btnPrevMobile.addEventListener("click", anteriorProductoModal);
  if (btnNextMobile) btnNextMobile.addEventListener("click", siguienteProductoModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) cerrarModalProducto();
    });
  }

  // Swipe táctil izquierda / derecha en el modal
  let touchStartX = 0;
  let touchStartY = 0;
  if (modalCard) {
    modalCard.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
      },
      { passive: true }
    );
    modalCard.addEventListener(
      "touchend",
      (e) => {
        const diffX = e.changedTouches[0].screenX - touchStartX;
        const diffY = e.changedTouches[0].screenY - touchStartY;
        if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY)) {
          if (diffX < 0) siguienteProductoModal();
          else anteriorProductoModal();
        }
      },
      { passive: true }
    );
  }

  if (window.__qbnDescuentosKeyHandler) {
    document.removeEventListener("keydown", window.__qbnDescuentosKeyHandler);
  }
  window.__qbnDescuentosKeyHandler = (e) => {
    const modalAbierto = modal && !modal.classList.contains("hidden");
    const popupAbierto = popupRemate && !popupRemate.classList.contains("hidden");
    if (modalAbierto) {
      if (e.key === "ArrowRight") siguienteProductoModal();
      else if (e.key === "ArrowLeft") anteriorProductoModal();
      else if (e.key === "Escape") cerrarModalProducto();
    } else if (popupAbierto && e.key === "Escape") {
      cerrarPopupRemate();
    }
  };
  document.addEventListener("keydown", window.__qbnDescuentosKeyHandler);

  // --- 5. Pop-up de remate / últimas unidades al hacer scroll ---
  function obtenerProductoDestacado() {
    const skuTarget = String(POPUP_REMATE_CONFIG.skuDestacado || "").trim();
    if (skuTarget) {
      const exacto = productosTotales.find(
        (p) =>
          String(p.SKU || "").trim() === skuTarget ||
          String(p["Código Artículo"] || "").trim() === skuTarget
      );
      if (exacto) return exacto;
    }
    const conStock = productosTotales.filter((p) => Number(p.Disponible || 0) > 0);
    const pool = conStock.length ? conStock : productosTotales;
    return [...pool].sort(
      (a, b) => parsearDescuentoNumero(b.Descuento) - parsearDescuentoNumero(a.Descuento)
    )[0];
  }

  function mostrarPopupRemate() {
    if (!POPUP_REMATE_CONFIG.activo || !popupRemate || !popupRemateBody) return;
    if (sessionStorage.getItem(POPUP_REMATE_CONFIG.cooldownSessionKey) === "1") return;
    const prod = obtenerProductoDestacado();
    if (!prod) return;

    sessionStorage.setItem(POPUP_REMATE_CONFIG.cooldownSessionKey, "1");

    const nombre = prod["NOMBRE DEL PRODUCTO"] || "Producto en remate";
    const sku = prod.SKU || prod["Código Artículo"] || "";
    const imagen = prod["URL IMAGEN"] || "https://via.placeholder.com/300?text=Sin+Imagen";
    const precioActual = limpiarPrecio(prod.Precio_Final);
    const precioAnterior = prod.Precio_Antes ? limpiarPrecio(prod.Precio_Antes) : null;
    const descuento = prod.Descuento || null;
    const stock = prod.Disponible !== undefined ? Number(prod.Disponible) : null;
    const negocioAsociado = obtenerNegocioAsociado(prod);
    const nombreNegocio = negocioAsociado ? negocioAsociado.nombre : prod.Negocio || "Comercio Local";
    const urlNegocio = negocioAsociado?.slug ? `/negocio/${negocioAsociado.slug}` : "/directorio";
    const telWssp = negocioAsociado?.whatsapp || "3144618719";
    const msgWssp = encodeURIComponent(
      `¡Hola ${nombreNegocio}! Vi el remate en QBN Leticia: ${nombre} (${formatearCOP(precioActual)})${sku ? ` - SKU: ${sku}` : ""}`
    );
    const urlWssp = `https://wa.me/${telWssp}?text=${msgWssp}`;

    popupRemateBody.innerHTML = `
      <div class="bg-slate-950 px-5 py-4 text-white">
        <span class="inline-flex items-center rounded-full bg-[#d81b60] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
          Remate Flash
        </span>
        <h3 id="popup-remate-title" class="mt-2 pr-8 text-lg font-black leading-snug">
          ${escapeAttr(POPUP_REMATE_CONFIG.titulo)}
        </h3>
        <p class="mt-1 text-xs text-slate-300">
          ${escapeAttr(POPUP_REMATE_CONFIG.mensaje)}
        </p>
      </div>

      <div class="p-5">
        <div class="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-3">
          <img
            src="${escapeAttr(imagen)}"
            alt="${escapeAttr(nombre)}"
            class="h-24 w-24 shrink-0 rounded-xl bg-white object-contain p-2"
            onerror="this.onerror=null; this.src='https://via.placeholder.com/200?text=Sin+Imagen';"
          />
          <div class="min-w-0 flex-1">
            <span class="block text-[11px] font-bold text-[#0052FF]">${escapeAttr(nombreNegocio)}</span>
            <p class="line-clamp-2 text-sm font-black uppercase leading-snug text-slate-950">${escapeAttr(nombre)}</p>
            <div class="mt-1 flex flex-wrap items-baseline gap-2">
              <span class="text-lg font-black text-[#d81b60]">${formatearCOP(precioActual)}</span>
              ${precioAnterior ? `<span class="text-xs text-slate-400 line-through">${formatearCOP(precioAnterior)}</span>` : ""}
              ${descuento ? `<span class="rounded bg-pink-100 px-1.5 py-0.5 text-[10px] font-extrabold text-[#d81b60]">-${escapeAttr(descuento)}</span>` : ""}
            </div>
            ${stock !== null ? `<span class="mt-1 block text-[11px] font-bold text-amber-700">${stock} unidades disponibles</span>` : ""}
          </div>
        </div>

        <div class="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <a
            href="${urlWssp}"
            target="_blank"
            rel="noopener"
            class="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-xs font-extrabold text-white transition hover:brightness-95"
          >
            ${whatsappSvg}
            <span>Pedir por WhatsApp</span>
          </a>
          <a
            href="${urlNegocio}"
            data-link
            class="flex items-center justify-center gap-1.5 rounded-xl bg-[#0052FF] px-4 py-3 text-xs font-extrabold text-white transition hover:bg-[#0040CC]"
          >
            🏪 Ir al Negocio
          </a>
        </div>
      </div>
    `;

    popupRemateBody.querySelectorAll("[data-link]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        cerrarPopupRemate();
        navegarSPA(a.getAttribute("href"));
      });
    });

    popupRemate.classList.remove("hidden");
    popupRemate.classList.add("flex");
  }

  function cerrarPopupRemate() {
    if (!popupRemate) return;
    popupRemate.classList.add("hidden");
    popupRemate.classList.remove("flex");
  }

  if (btnCerrarPopup) btnCerrarPopup.addEventListener("click", cerrarPopupRemate);
  if (popupRemate) {
    popupRemate.addEventListener("click", (e) => {
      if (e.target === popupRemate) cerrarPopupRemate();
    });
  }

  // --- 6. Filtrado y ordenamiento ---
  function aplicarFiltros() {
    const raw = inputBuscador.value;
    const busquedaNorm = normalizarTexto(raw);
    if (btnClearSearch) btnClearSearch.classList.toggle("hidden", !raw.trim());

    productosFiltrados = productosTotales.filter((prod) => {
      const catProd = String(prod.Categoria || "").trim();
      const negProd = String(prod.Negocio || "").trim();

      if (negocioActivo !== "TODOS" && negProd !== negocioActivo) return false;
      if (categoriaActiva !== "TODAS" && catProd !== categoriaActiva) return false;
      if (!busquedaNorm) return true;

      const nombre = normalizarTexto(prod["NOMBRE DEL PRODUCTO"]);
      const sku = normalizarTexto(prod.SKU || prod["Código Artículo"]);
      const cat = normalizarTexto(catProd);
      const neg = normalizarTexto(negProd);
      return (
        nombre.includes(busquedaNorm) ||
        sku.includes(busquedaNorm) ||
        cat.includes(busquedaNorm) ||
        neg.includes(busquedaNorm)
      );
    });

    if (ordenActivo === "descuento") {
      productosFiltrados.sort(
        (a, b) => parsearDescuentoNumero(b.Descuento) - parsearDescuentoNumero(a.Descuento)
      );
    } else if (ordenActivo === "precio_bajo") {
      productosFiltrados.sort((a, b) => limpiarPrecio(a.Precio_Final) - limpiarPrecio(b.Precio_Final));
    } else if (ordenActivo === "disponibilidad") {
      productosFiltrados.sort((a, b) => parseInt(b.Disponible || 0, 10) - parseInt(a.Disponible || 0, 10));
    }

    if (contadorEl) {
      contadorEl.textContent = `${productosFiltrados.length} ${
        productosFiltrados.length === 1 ? "producto" : "productos"
      }`;
    }

    renderFiltrosActivos();

    paginaActual = 0;
    finDeDatos = false;
    contenedor.innerHTML = "";
    if (centinela) {
      centinela.style.display = "block";
      centinela.innerText = "Cargando ofertas...";
    }
    cargando = false;

    if (productosFiltrados.length === 0) {
      contenedor.innerHTML = `
        <div class="col-span-full rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
          <p class="mb-2 text-base font-bold text-slate-800">No encontramos productos con esos filtros</p>
          <p class="mb-4 text-sm text-slate-500">Prueba quitando alguno de los filtros activos o buscando otra palabra.</p>
          <button
            type="button"
            id="btn-reset-empty"
            class="rounded-xl bg-[#0052FF] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0040CC]"
          >
            Mostrar todos los productos
          </button>
        </div>
      `;
      const btnReset = document.getElementById("btn-reset-empty");
      if (btnReset) btnReset.addEventListener("click", resetearTodosLosFiltros);
      if (centinela) centinela.style.display = "none";
      return;
    }

    renderizarSiguienteLote();
  }

  // --- 7. Renderizado de cards (optimizado app móvil 2 columnas + desktop) ---
  function renderizarSiguienteLote() {
    if (cargando || finDeDatos) return;
    cargando = true;

    const inicio = paginaActual * PRODUCTOS_POR_PAGINA;
    const fin = inicio + PRODUCTOS_POR_PAGINA;
    const lote = productosFiltrados.slice(inicio, fin);

    if (lote.length === 0) {
      finDeDatos = true;
      if (centinela) centinela.innerText = "✨ Has visto todo el catálogo de ofertas disponible.";
      cargando = false;
      return;
    }

    lote.forEach((prod, offset) => {
      const idxGlobal = inicio + offset;
      const nombre = prod["NOMBRE DEL PRODUCTO"] || "Producto sin nombre";
      const sku = prod.SKU || prod["Código Artículo"] || "";
      const imagen = prod["URL IMAGEN"] || "https://via.placeholder.com/300?text=Sin+Imagen";
      const precioActual = limpiarPrecio(prod.Precio_Final);
      const precioAnterior = prod.Precio_Antes ? limpiarPrecio(prod.Precio_Antes) : null;
      const descuento = prod.Descuento || null;
      const stock = prod.Disponible !== undefined ? Number(prod.Disponible) : null;

      const precioFormateado = formatearCOP(precioActual);
      const precioAntesFormateado = precioAnterior ? formatearCOP(precioAnterior) : "";

      let textoStock = "";
      let claseStock = "color: #0d3b66;";
      if (stock !== null) {
        if (stock <= 0) {
          textoStock = "Agotado";
          claseStock = "color: #dc2626; font-weight: 700;";
        } else if (stock <= 5) {
          textoStock = `¡Solo ${stock} disp.!`;
          claseStock = "color: #d97706; font-weight: 700;";
        } else {
          textoStock = `Disp: ${stock} uni.`;
        }
      }

      const negocioAsociado = obtenerNegocioAsociado(prod);
      const nombreNegocio = negocioAsociado ? negocioAsociado.nombre : prod.Negocio || "Comercio Local";
      const urlNegocio = negocioAsociado?.slug ? `/negocio/${negocioAsociado.slug}` : "/directorio";
      const telWssp = negocioAsociado?.whatsapp || "3144618719";
      const urlMaps = negocioAsociado?.maps || "https://maps.app.goo.gl/sptmkLFM5SNTgezF6";
      const msgWssp = encodeURIComponent(
        `Hola ${nombreNegocio}, quisiera pedir a domicilio: ${nombre} (${precioFormateado}) ${sku ? "- SKU: " + sku : ""}`
      );
      const urlWssp = `https://wa.me/${telWssp}?text=${msgWssp}`;

      const card = document.createElement("div");
      card.className = "card-product group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_2px_10px_rgba(2,6,23,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(2,6,23,0.09)]";

      card.innerHTML = `
        ${
          descuento
            ? `<span class="absolute left-2 top-2 z-10 rounded-full bg-[#d81b60] px-2 py-0.5 text-[10px] font-extrabold text-white shadow-sm sm:left-3 sm:top-3 sm:px-2.5 sm:text-xs">-${escapeAttr(descuento)}</span>`
            : ""
        }

        <button
          type="button"
          class="btn-ver-detalle relative flex h-36 w-full cursor-pointer items-center justify-center border-b border-slate-100 bg-white p-2.5 sm:h-52 sm:p-4"
          aria-label="Ver detalles de ${escapeAttr(nombre)}"
        >
          <img
            src="${escapeAttr(imagen)}"
            alt="${escapeAttr(nombre)}"
            class="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
            loading="lazy"
            onerror="this.onerror=null; this.src='https://via.placeholder.com/300?text=Sin+Imagen';"
          />
          <span class="pointer-events-none absolute bottom-2 right-2 hidden rounded-full bg-slate-950/75 px-2.5 py-0.5 text-[10px] font-bold text-white opacity-0 transition group-hover:opacity-100 sm:inline">
            Ver detalle
          </span>
        </button>

        <div class="flex flex-grow flex-col p-2.5 sm:p-4">
          <span class="mb-0.5 block truncate text-[10px] font-bold text-[#0052FF] sm:text-xs">${escapeAttr(nombreNegocio)}</span>
          <h3 class="mb-1 line-clamp-2 text-[12px] font-extrabold uppercase leading-snug text-slate-950 sm:text-sm">
            ${escapeAttr(nombre)}
          </h3>
          ${sku ? `<span class="mb-0.5 hidden text-[11px] text-slate-500 sm:block">SKU: ${escapeAttr(sku)}</span>` : ""}
          ${
            stock !== null
              ? `<span class="mb-1.5 text-[10px] sm:text-xs" style="${claseStock}">${textoStock}</span>`
              : `<div class="mb-1.5"></div>`
          }

          <div class="mb-2.5 mt-auto flex flex-wrap items-baseline gap-1.5 sm:mb-3.5 sm:gap-2">
            <span class="text-base font-black text-[#d81b60] sm:text-xl">${precioFormateado}</span>
            ${
              precioAnterior
                ? `<span class="text-[10px] text-slate-400 line-through sm:text-xs">${precioAntesFormateado}</span>`
                : ""
            }
          </div>

          <div class="flex flex-col gap-1.5 sm:gap-2">
            <a
              href="${urlWssp}"
              target="_blank"
              rel="noopener"
              class="flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-2 py-2 text-[11px] font-extrabold text-white transition hover:brightness-95 sm:px-3 sm:py-2.5 sm:text-xs"
            >
              ${whatsappSvg}
              <span>Pedir</span>
              <span class="hidden sm:inline">a Domicilio</span>
            </a>
            <div class="grid grid-cols-2 gap-1.5 sm:gap-2">
              <a
                href="${urlMaps}"
                target="_blank"
                rel="noopener"
                class="flex items-center justify-center gap-1 rounded-xl bg-slate-100 px-1.5 py-1.5 text-[10px] font-bold text-slate-700 transition hover:bg-slate-200 sm:px-2 sm:py-2 sm:text-xs"
              >
                📍 <span class="hidden sm:inline">Ubicación</span>
              </a>
              <a
                href="${urlNegocio}"
                data-link
                class="flex items-center justify-center gap-1 rounded-xl bg-[#0052FF] px-1.5 py-1.5 text-[10px] font-bold text-white transition hover:bg-[#0040CC] sm:px-2 sm:py-2 sm:text-xs"
              >
                🏪 <span class="sm:hidden">Tienda</span><span class="hidden sm:inline">Ver Negocio</span>
              </a>
            </div>
          </div>
        </div>
      `;

      const btnDetalle = card.querySelector(".btn-ver-detalle");
      if (btnDetalle) {
        btnDetalle.addEventListener("click", () => abrirModalProductoPorIndice(idxGlobal));
      }

      contenedor.appendChild(card);
    });

    paginaActual++;
    cargando = false;
  }

  // Delegación para navegación SPA ("Ver Negocio")
  contenedor.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-link]");
    if (!link) return;
    e.preventDefault();
    const href = link.getAttribute("href");
    if (href) navegarSPA(href);
  });

  // Listeners de búsqueda, desplegables y toggle móvil
  if (inputBuscador) inputBuscador.addEventListener("input", () => aplicarFiltros());
  if (btnClearSearch) {
    btnClearSearch.addEventListener("click", () => {
      inputBuscador.value = "";
      aplicarFiltros();
      inputBuscador.focus();
    });
  }
  if (btnLimpiarTodos) btnLimpiarTodos.addEventListener("click", resetearTodosLosFiltros);

  if (btnToggleFiltros && panelFiltros) {
    btnToggleFiltros.addEventListener("click", () => {
      const abierto = !panelFiltros.classList.contains("hidden");
      panelFiltros.classList.toggle("hidden", abierto);
      panelFiltros.classList.toggle("grid", !abierto);
      btnToggleFiltros.setAttribute("aria-expanded", String(!abierto));
    });
  }

  [selNegDesktop, selNegMobile].forEach((sel) => {
    if (!sel) return;
    sel.addEventListener("change", () => {
      negocioActivo = sel.value;
      poblarSelectCategorias();
      sincronizarSelects();
      aplicarFiltros();
    });
  });

  [selCatDesktop, selCatMobile].forEach((sel) => {
    if (!sel) return;
    sel.addEventListener("change", () => {
      categoriaActiva = sel.value;
      sincronizarSelects();
      aplicarFiltros();
    });
  });

  [selOrdDesktop, selOrdMobile].forEach((sel) => {
    if (!sel) return;
    sel.addEventListener("change", () => {
      ordenActivo = sel.value;
      sincronizarSelects();
      aplicarFiltros();
    });
  });

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      ordenActivo = this.dataset.orden;
      sincronizarSelects();
      aplicarFiltros();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  if (centinela) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !cargando && !finDeDatos) {
          renderizarSiguienteLote();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(centinela);
  }

  if (window.__qbnDescuentosScrollHandler) {
    window.removeEventListener("scroll", window.__qbnDescuentosScrollHandler);
  }
  window.__qbnDescuentosScrollHandler = () => {
    const btnTop = document.getElementById("btnTop");
    const scrollY = window.scrollY;

    if (btnTop) {
      btnTop.style.visibility = scrollY > 350 ? "visible" : "hidden";
      btnTop.style.opacity = scrollY > 350 ? "1" : "0";
    }

    if (scrollY > POPUP_REMATE_CONFIG.scrollTriggerPx) {
      mostrarPopupRemate();
    }
  };
  window.addEventListener("scroll", window.__qbnDescuentosScrollHandler);

  poblarSelectNegocios();
  poblarSelectCategorias();
  sincronizarSelects();
  aplicarFiltros();
}