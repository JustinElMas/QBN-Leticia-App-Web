import { negocios } from "../data/negocios.js";
import { categorias } from "../data/categorias.js";
import { renderEmptyState, renderTiendaCard } from "../components/BuscadorTiendas.js";

// Número de soporte WhatsApp para el registro de negocios (reemplázalo por el real)
const SUPPORT_WHATSAPP = "573138958098";

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function showToast(message) {
  const toast = document.getElementById("dir-toast");
  const toastText = document.getElementById("dir-toast-text");
  if (!toast || !toastText) return;
  toastText.textContent = message;
  toast.classList.remove("opacity-0", "translate-y-4", "pointer-events-none");
  toast.classList.add("opacity-100", "translate-y-0");
  clearTimeout(window.__dirToastTimer);
  window.__dirToastTimer = setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-4", "pointer-events-none");
    toast.classList.remove("opacity-100", "translate-y-0");
  }, 2600);
}

function filterNegocios(list = [], search = "", categoria = "") {
  const term = search.trim().toLowerCase();

  return list.filter((n) => {
    const matchCategoria = !categoria || String(n.categoriaId) === String(categoria);
    if (!matchCategoria) return false;
    if (!term) return true;

    const serviciosTexto = Array.isArray(n.servicios)
      ? n.servicios
          .map((s) => (typeof s === "string" ? s : s?.nombre || s?.titulo || ""))
          .join(" ")
      : "";

    const haystack = [
      n.nombre || "",
      n.categoria || "",
      n.descripcion || "",
      serviciosTexto,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(term);
  });
}

function sortNegocios(list = [], sortBy = "featured") {
  const copy = [...list];
  switch (sortBy) {
    case "name-asc":
      return copy.sort((a, b) => (a.nombre || "").localeCompare(b.nombre || "", "es"));
    case "name-desc":
      return copy.sort((a, b) => (b.nombre || "").localeCompare(a.nombre || "", "es"));
    case "rating-desc":
      return copy.sort(
        (a, b) => Number(b.rating ?? b.calificacion ?? 0) - Number(a.rating ?? a.calificacion ?? 0)
      );
    case "featured":
    default:
      return copy;
  }
}

export function renderResults(list = [], search = "", categoria = "", sortBy = "featured") {
  const filtered = sortNegocios(filterNegocios(list, search, categoria), sortBy);

  const countEl = document.getElementById("results-count");
  if (countEl) {
    countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "negocio" : "negocios"}`;
  }

  if (!filtered.length) {
    return renderEmptyState(search);
  }

  return filtered.map((negocio) => renderTiendaCard(negocio)).join("");
}

function renderCategoryIconCards(categoriaActiva = "") {
  const countsByCat = negocios.reduce((acc, item) => {
    const key = String(item.categoriaId ?? "");
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  // Ordena de mayor a menor cantidad de negocios (empate: alfabético)
  const sortedCategorias = [...categorias].sort((a, b) => {
    const countA = countsByCat[String(a.id)] || 0;
    const countB = countsByCat[String(b.id)] || 0;
    if (countB !== countA) return countB - countA;
    return (a.nombre || "").localeCompare(b.nombre || "", "es");
  });

  const isAllActive = !categoriaActiva;

  const baseCardClasses = (active) =>
    `group flex w-[104px] shrink-0 snap-start flex-col items-center rounded-2xl border px-2.5 py-3 text-center transition-all duration-200 active:scale-95 sm:w-[122px] sm:rounded-3xl sm:px-3 sm:py-3.5 ${
      active
        ? "border-[#0052FF] bg-gradient-to-b from-[#1D63ED] to-[#0052FF] text-white shadow-[0_10px_22px_rgba(0,82,255,0.28)]"
        : "border-slate-200/80 bg-white text-[#0A0A0A] shadow-[0_4px_14px_rgba(15,23,42,0.04)] hover:-translate-y-0.5 hover:border-[#BFDBFE] hover:bg-[#EFF6FF]/60"
    }`;

  const allCard = `
    <a
      href="/directorio"
      data-link
      data-reset-filters
      class="${baseCardClasses(isAllActive)}"
    >
      <div
        class="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12 ${
          isAllActive
            ? "bg-white/20 text-white"
            : "bg-[#EFF6FF] text-[#0052FF] group-hover:bg-[#DBEAFE]"
        }"
      >
        <svg class="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect width="7" height="7" x="3" y="3" rx="1.5"></rect>
          <rect width="7" height="7" x="14" y="3" rx="1.5"></rect>
          <rect width="7" height="7" x="14" y="14" rx="1.5"></rect>
          <rect width="7" height="7" x="3" y="14" rx="1.5"></rect>
        </svg>
      </div>
      <span class="flex min-h-[2.4em] w-full items-center justify-center text-[11px] font-extrabold leading-tight tracking-tight sm:text-xs">
        Todas
      </span>
      <span class="mt-auto pt-1.5">
        <span class="inline-block rounded-full px-2 py-0.5 text-[10px] font-bold leading-none ${
          isAllActive ? "bg-white/20 text-white" : "bg-slate-100 text-[#6B7280]"
        }">
          ${negocios.length}
        </span>
      </span>
    </a>
  `;

  const catCards = sortedCategorias
    .map((c) => {
      const active = String(c.id) === String(categoriaActiva);
      const count = countsByCat[String(c.id)] || 0;
      const iconContent = c.icon || "📍";

      return `
        <a
          href="/directorio?categoria=${encodeURIComponent(c.id)}"
          data-link
          data-category-card
          class="${baseCardClasses(active)}"
        >
          <div
            class="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl text-xl transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12 sm:text-2xl ${
              active
                ? "bg-white/20 text-white"
                : "bg-[#EFF6FF] text-[#0052FF] group-hover:bg-[#DBEAFE]"
            }"
          >
            <span aria-hidden="true">${iconContent}</span>
          </div>
          <span class="flex min-h-[2.4em] w-full items-center justify-center line-clamp-2 text-[11px] font-extrabold leading-tight tracking-tight sm:text-xs">
            ${escapeHtml(c.nombre)}
          </span>
          <span class="mt-auto pt-1.5">
            <span class="inline-block rounded-full px-2 py-0.5 text-[10px] font-bold leading-none ${
              active ? "bg-white/20 text-white" : "bg-slate-100 text-[#6B7280]"
            }">
              ${count}
            </span>
          </span>
        </a>
      `;
    })
    .join("");

  // Evita que la última tarjeta quede pegada al borde derecho en Safari/Android
  const endSpacer = `<div class="w-1 shrink-0 sm:w-2 lg:hidden" aria-hidden="true"></div>`;

  return allCard + catCards + endSpacer;
}

function scrollToResultsBelowSearchBar() {
  const resultsSection = document.getElementById("results-section");
  const searchBar = document.getElementById("sticky-filter-bar");
  if (!resultsSection) return;

  const barHeight = searchBar ? searchBar.offsetHeight : 76;
  const targetY =
    resultsSection.getBoundingClientRect().top + window.scrollY - barHeight - 16;

  window.scrollTo({
    top: Math.max(0, targetY),
    behavior: "smooth",
  });
}

export function initStickyFilter() {
  const stickyBar = document.getElementById("sticky-filter-bar");
  const anchor = document.getElementById("search-bar-anchor");
  const spacer = document.getElementById("search-bar-spacer");
  const scrollTopBtn = document.getElementById("btn-scroll-top");
  if (!stickyBar || !anchor || !spacer) return;

  // Limpia listeners previos en navegación SPA
  if (window.__dirStickyScrollHandler) {
    window.removeEventListener("scroll", window.__dirStickyScrollHandler);
    window.removeEventListener("resize", window.__dirStickyScrollHandler);
  }

  let anchorTop = anchor.getBoundingClientRect().top + window.scrollY;

  const recalcAnchor = () => {
    const isFixedNow = stickyBar.classList.contains("fixed");
    if (!isFixedNow) {
      anchorTop = anchor.getBoundingClientRect().top + window.scrollY;
    } else {
      anchorTop = spacer.getBoundingClientRect().top + window.scrollY;
    }
  };

  window.__dirStickyScrollHandler = () => {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const shouldFix = scrollY >= anchorTop && anchorTop > 0 ? true : scrollY > 12 && anchorTop <= 0;

    if (shouldFix) {
      spacer.style.height = `${stickyBar.offsetHeight}px`;
      spacer.classList.remove("hidden");

      stickyBar.classList.add(
        "fixed",
        "top-0",
        "inset-x-0",
        "z-50",
        "bg-white/95",
        "backdrop-blur-xl",
        "shadow-[0_10px_30px_rgba(15,23,42,0.10)]",
        "border-b",
        "border-slate-200/80"
      );
      stickyBar.classList.remove("relative", "bg-transparent");
    } else {
      stickyBar.classList.remove(
        "fixed",
        "top-0",
        "inset-x-0",
        "z-50",
        "bg-white/95",
        "backdrop-blur-xl",
        "shadow-[0_10px_30px_rgba(15,23,42,0.10)]",
        "border-b",
        "border-slate-200/80"
      );
      stickyBar.classList.add("relative");

      spacer.classList.add("hidden");
      spacer.style.height = "0px";
      recalcAnchor();
    }

    // Mostrar/ocultar botón flotante "Ir arriba"
    if (scrollTopBtn) {
      const showTop = scrollY > 220;
      scrollTopBtn.classList.toggle("opacity-0", !showTop);
      scrollTopBtn.classList.toggle("translate-y-3", !showTop);
      scrollTopBtn.classList.toggle("pointer-events-none", !showTop);
      scrollTopBtn.classList.toggle("opacity-100", showTop);
      scrollTopBtn.classList.toggle("translate-y-0", showTop);
    }
  };

  window.addEventListener("scroll", window.__dirStickyScrollHandler, { passive: true });
  window.addEventListener("resize", () => {
    recalcAnchor();
    window.__dirStickyScrollHandler();
  }, { passive: true });

  recalcAnchor();
  window.__dirStickyScrollHandler();
}

export function initDirectorioEvents(currentCategoria = "") {
  let activeCategoria = currentCategoria ? String(currentCategoria) : "";

  const searchInput = document.getElementById("search-input");
  const clearBtn = document.getElementById("clear-search-btn");
  const sortSelect = document.getElementById("sortSelect");
  const resultsEl = document.getElementById("directory-results");
  const resultsTitle = document.getElementById("results-title");
  const inlineClearBtn = document.getElementById("inline-clear-filters");
  const floatingClearBtn = document.getElementById("btn-floating-clear-filters");
  const scrollTopBtn = document.getElementById("btn-scroll-top");
  const catTrack = document.getElementById("categoryTrack");

  const updateFilterIndicators = () => {
    const term = searchInput ? searchInput.value.trim() : "";
    const hasFilter = Boolean(activeCategoria || term);

    if (clearBtn) {
      clearBtn.classList.toggle("hidden", !term);
    }

    if (inlineClearBtn) {
      inlineClearBtn.classList.toggle("hidden", !hasFilter);
      inlineClearBtn.classList.toggle("inline-flex", hasFilter);
    }

    if (floatingClearBtn) {
      floatingClearBtn.classList.toggle("opacity-0", !hasFilter);
      floatingClearBtn.classList.toggle("translate-y-3", !hasFilter);
      floatingClearBtn.classList.toggle("pointer-events-none", !hasFilter);
      floatingClearBtn.classList.toggle("opacity-100", hasFilter);
      floatingClearBtn.classList.toggle("translate-y-0", hasFilter);
    }
  };

  const updateView = () => {
    if (!resultsEl) return;
    const term = searchInput ? searchInput.value : "";
    const sortBy = sortSelect ? sortSelect.value : "featured";
    resultsEl.innerHTML = renderResults(negocios, term, activeCategoria, sortBy);

    if (resultsTitle) {
      const catObj = categorias.find((c) => String(c.id) === activeCategoria);
      resultsTitle.textContent = catObj ? catObj.nombre : "Todos los negocios";
    }

    updateFilterIndicators();
  };

  const applyCategory = (catId = "", shouldScrollToResults = true) => {
    activeCategoria = catId ? String(catId) : "";

    // Actualiza la URL sin disparar el router global (evita el salto a top: 0)
    const nextUrl = activeCategoria
      ? `/directorio?categoria=${encodeURIComponent(activeCategoria)}`
      : "/directorio";
    window.history.replaceState({}, "", nextUrl);

    // Re-pinta las cards para actualizar la activa
    if (catTrack) {
      catTrack.innerHTML = renderCategoryIconCards(activeCategoria);
    }

    updateView();

    if (shouldScrollToResults && activeCategoria) {
      requestAnimationFrame(() => {
        scrollToResultsBelowSearchBar();
      });
    }
  };

  const clearAllFilters = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (searchInput) searchInput.value = "";
    if (sortSelect) sortSelect.value = "featured";

    applyCategory("", false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("Filtros limpiados");
  };

  // Delegación en el carrusel de categorías: frena el router y mantiene el scroll abajo
  if (catTrack) {
    catTrack.addEventListener("click", (e) => {
      const resetLink = e.target.closest("[data-reset-filters]");
      if (resetLink) {
        clearAllFilters(e);
        return;
      }

      const catLink = e.target.closest("[data-category-card]");
      if (!catLink) return;

      e.preventDefault();
      e.stopPropagation();

      const url = new URL(catLink.getAttribute("href"), window.location.origin);
      const selectedCat = url.searchParams.get("categoria") || "";
      applyCategory(selectedCat, true);
    });
  }

  // Botones de "Limpiar filtros" (flotante rojo e inline)
  if (floatingClearBtn) {
    floatingClearBtn.addEventListener("click", clearAllFilters);
  }
  if (inlineClearBtn) {
    inlineClearBtn.addEventListener("click", clearAllFilters);
  }

  // Buscador en tiempo real
  if (searchInput) {
    searchInput.addEventListener("input", updateView);
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      updateView();
      if (!activeCategoria) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      searchInput.focus({ preventScroll: true });
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", updateView);
  }

  // Botón flotante "Ir arriba"
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Navegación suave / acciones tipo app
  document.querySelectorAll("[data-scroll-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-scroll-target");
      const target = targetId ? document.getElementById(targetId) : null;
      if (target) {
        const searchBar = document.getElementById("sticky-filter-bar");
        const barHeight = searchBar ? searchBar.offsetHeight : 76;
        const y = target.getBoundingClientRect().top + window.scrollY - barHeight - 12;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
      if (btn.hasAttribute("data-focus-search") && searchInput) {
        setTimeout(() => searchInput.focus({ preventScroll: true }), 260);
      }
    });
  });

  // Botón Inicio de la bottom nav móvil (sube arriba)
  const mobHomeBtn = document.getElementById("mob-nav-home");
  if (mobHomeBtn) {
    mobHomeBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Flechas horizontales de categorías en escritorio
  const catLeftBtn = document.getElementById("scrollCatLeft");
  const catRightBtn = document.getElementById("scrollCatRight");

  const updateCatArrows = () => {
    if (!catTrack || !catLeftBtn || !catRightBtn) return;
    catLeftBtn.disabled = catTrack.scrollLeft <= 2;
    catRightBtn.disabled =
      catTrack.scrollLeft + catTrack.clientWidth >= catTrack.scrollWidth - 2;
  };

  if (catTrack && catLeftBtn && catRightBtn) {
    catLeftBtn.addEventListener("click", () => {
      catTrack.scrollBy({ left: -280, behavior: "smooth" });
    });
    catRightBtn.addEventListener("click", () => {
      catTrack.scrollBy({ left: 280, behavior: "smooth" });
    });
    catTrack.addEventListener("scroll", updateCatArrows, { passive: true });
    updateCatArrows();
  }

  // Modales (Cómo funciona y Registrar negocio)
  const infoModal = document.getElementById("infoModal");
  const registerModal = document.getElementById("registerModal");

  const openModal = (modal) => {
    if (!modal) return;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  };

  const closeModal = (modal) => {
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-info]").forEach((el) => {
    el.addEventListener("click", () => openModal(infoModal));
  });

  document.querySelectorAll("[data-open-register]").forEach((el) => {
    el.addEventListener("click", () => openModal(registerModal));
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      closeModal(infoModal);
      closeModal(registerModal);
    });
  });

  [infoModal, registerModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(registerForm);
      const nombre = String(formData.get("nombre") || "").trim();
      const categoria = String(formData.get("categoria") || "").trim();
      const whatsapp = String(formData.get("whatsapp") || "").trim();
      const descripcion = String(formData.get("descripcion") || "").trim();

      if (!nombre || !whatsapp) {
        showToast("Completa el nombre y el WhatsApp del negocio.");
        return;
      }

      const text = [
        "Hola, quiero registrar mi negocio en QBNLeticia.com:",
        `• Nombre: ${nombre}`,
        categoria ? `• Categoría: ${categoria}` : "",
        `• WhatsApp: ${whatsapp}`,
        descripcion ? `• Descripción: ${descripcion}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const url = `https://wa.me/${SUPPORT_WHATSAPP}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      registerForm.reset();
      closeModal(registerModal);
      showToast("Abriendo WhatsApp para completar tu registro...");
    });
  }

  initStickyFilter();
  updateView();

  // Si el usuario entra directo por URL con ?categoria=..., baja una sola vez a los resultados
  if (activeCategoria) {
    setTimeout(() => {
      scrollToResultsBelowSearchBar();
    }, 120);
  }
}

export function Directorio({ search = "", categoria = "" } = {}) {
  const activeCategoryObj = categorias.find((c) => String(c.id) === String(categoria));
  const initialFilteredCount = filterNegocios(negocios, search, categoria).length;
  const hasFilter = Boolean(categoria || search.trim());

  return `
    <div class="min-h-screen bg-[#F6F9FF] text-[#0A0A0A] pb-32 md:pb-16">
      <!-- Ancla + Spacer para que el buscador pase a fixed sin saltos -->
      <div id="search-bar-anchor"></div>
      <div id="search-bar-spacer" class="hidden"></div>

      <!-- Solo barra de búsqueda (tu primer navbar global se mantiene intacto arriba) -->
      <div
        id="sticky-filter-bar"
        class="relative transition-all duration-200"
      >
        <div class="mx-auto max-w-7xl px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8">
          <div class="flex items-center gap-2.5">
            <div class="relative flex-1">
              <svg
                class="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#0052FF]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.4"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </svg>
              <input
                id="search-input"
                type="search"
                value="${escapeHtml(search)}"
                placeholder="Buscar restaurantes, tiendas..."
                autocomplete="off"
                class="w-full rounded-2xl border border-slate-200/90 bg-white py-3.5 pl-12 pr-11 text-sm font-medium text-[#0A0A0A] shadow-[0_6px_20px_rgba(15,23,42,0.05)] placeholder:text-[#6B7280] transition focus:border-[#0052FF] focus:outline-none focus:ring-4 focus:ring-[#0052FF]/12"
              />
              <button
                id="clear-search-btn"
                type="button"
                aria-label="Limpiar búsqueda"
                class="${search.trim() ? "" : "hidden"} absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 active:scale-95"
              >
                <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M18 6 6 18"></path>
                  <path d="m6 6 12 12"></path>
                </svg>
              </button>
            </div>

            <button
              type="button"
              data-open-info
              aria-label="Cómo funciona"
              class="hidden shrink-0 items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-xs font-extrabold text-[#0A0A0A] shadow-[0_4px_14px_rgba(15,23,42,0.04)] transition hover:border-[#BFDBFE] hover:bg-[#EFF6FF] md:inline-flex"
            >
              <svg class="h-4 w-4 text-[#0052FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 16v-4"></path>
                <path d="M12 8h.01"></path>
              </svg>
              Cómo funciona
            </button>
          </div>
        </div>
      </div>

      <!-- Contenedor principal -->
      <div class="mx-auto max-w-7xl px-4 pt-3 sm:px-6 sm:pt-5 lg:px-8">
        <!-- Carrusel Horizontal de Categorías (ordenadas de mayor a menor negocios) -->
        <section id="categories-grid" class="scroll-mt-24">
          <div class="mb-3 flex items-end justify-between gap-2">
            <div>
              <h2 class="text-base font-black tracking-tight text-[#0A0A0A] sm:text-xl">
                Categorías
              </h2>
              <p class="text-xs font-medium text-[#6B7280] sm:text-sm">
                Desliza para explorar
              </p>
            </div>

            <div class="flex items-center gap-2">
              <div class="hidden items-center gap-1.5 md:flex">
                <button
                  id="scrollCatLeft"
                  type="button"
                  aria-label="Categorías anteriores"
                  class="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0A0A0A] shadow-sm transition hover:border-[#BFDBFE] hover:text-[#0052FF] active:scale-95 disabled:opacity-40"
                >
                  <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="m15 18-6-6 6-6"></path>
                  </svg>
                </button>
                <button
                  id="scrollCatRight"
                  type="button"
                  aria-label="Siguientes categorías"
                  class="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0A0A0A] shadow-sm transition hover:border-[#BFDBFE] hover:text-[#0052FF] active:scale-95 disabled:opacity-40"
                >
                  <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="m9 18 6-6-6-6"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div
            id="categoryTrack"
            class="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 pt-2 scroll-px-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:gap-3.5 sm:px-6 sm:scroll-px-6 lg:mx-0 lg:px-1 lg:scroll-px-1"
          >
            ${renderCategoryIconCards(categoria)}
          </div>
        </section>

        <!-- Cabecera de resultados + selector de orden -->
        <section id="results-section" class="mt-6 scroll-mt-24 sm:mt-8">
          <div class="mb-4 flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_6px_20px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center sm:justify-between sm:p-4">
            <div class="flex flex-wrap items-center gap-2">
                <h2 id="results-title" class="text-base font-black text-[#0A0A0A] sm:text-xl">
                ${activeCategoryObj ? escapeHtml(activeCategoryObj.nombre) : "Todos los negocios"}
              </h2>
              <span
                id="results-count"
                class="rounded-full bg-[#EFF6FF] px-2.5 py-1 text-xs font-extrabold text-[#0052FF]"
              >
                ${initialFilteredCount} ${initialFilteredCount === 1 ? "negocio" : "negocios"}
              </span>
              <a
                id="inline-clear-filters"
                href="/directorio"
                data-reset-filters
                class="${
                  hasFilter ? "inline-flex" : "hidden"
                } items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 text-xs font-extrabold text-red-600 transition hover:bg-red-100 active:scale-95"
              >
                <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
                  <line x1="2" y1="2" x2="22" y2="22"></line>
                </svg>
                Limpiar filtros
              </a>
            </div>

            <div class="flex items-center gap-2">
              <label for="sortSelect" class="shrink-0 text-xs font-bold text-[#6B7280]">Ordenar:</label>
              <select
                id="sortSelect"
                class="w-full rounded-xl border border-slate-200 bg-[#F6F9FF] px-3 py-2 text-xs font-bold text-[#0A0A0A] focus:border-[#0052FF] focus:bg-white focus:outline-none sm:w-auto sm:text-sm"
              >
                <option value="featured">Destacados</option>
                <option value="name-asc">Nombre (A–Z)</option>
                <option value="name-desc">Nombre (Z–A)</option>
                <option value="rating-desc">Mejor calificados</option>
              </select>
            </div>
          </div>

          <!-- Grid de negocios -->
          <div id="directory-results" class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            ${renderResults(negocios, search, categoria, "featured")}
          </div>
        </section>

        <!-- Banda CTA final para registrar negocios -->
        <section class="mt-10 overflow-hidden rounded-[1.75rem] border border-[#DBEAFE] bg-gradient-to-br from-[#EFF6FF] to-white p-6 shadow-[0_8px_28px_rgba(0,82,255,0.06)] sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
          <div class="max-w-xl">
            <span class="inline-block rounded-full bg-[#DBEAFE] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#0040CC]">
              Para comercios locales
            </span>
            <h3 class="mt-2.5 text-xl font-black tracking-tight text-[#0A0A0A] sm:text-2xl">
              ¿Tienes un negocio o emprendimiento?
            </h3>
            <p class="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
              Únete al directorio digital de Leticia y recibe clientes directamente en tu WhatsApp.
            </p>
          </div>
          <button
            type="button"
            data-open-register
            class="mt-4 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#0052FF] px-6 py-3.5 text-sm font-black text-white shadow-[0_10px_24px_rgba(0,82,255,0.25)] transition hover:bg-[#0040CC] active:scale-95 sm:mt-0 sm:w-auto"
          >
            Registrar mi negocio
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </button>
        </section>
      </div>

      <!-- Controles flotantes: Limpiar filtros (rojo) + Ir arriba -->
      <div class="fixed bottom-24 right-4 z-40 flex flex-col items-end gap-2.5 md:bottom-6 md:right-6">
        <a
          id="btn-floating-clear-filters"
          href="/directorio"
          data-link
          data-reset-filters
          aria-label="Limpiar filtros"
          class="${
            hasFilter
              ? "opacity-100 translate-y-0"
              : "pointer-events-none opacity-0 translate-y-3"
          } inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2.5 text-xs font-black text-white shadow-[0_10px_28px_rgba(220,38,38,0.38)] transition-all duration-200 hover:bg-red-700 active:scale-95"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
            <line x1="2" y1="2" x2="22" y2="22"></line>
          </svg>
          Limpiar filtros
        </a>

        <button
          id="btn-scroll-top"
          type="button"
          aria-label="Ir arriba"
          class="pointer-events-none flex h-11 w-11 translate-y-3 items-center justify-center rounded-full border border-[#BFDBFE] bg-white text-[#0052FF] opacity-0 shadow-[0_10px_24px_rgba(0,82,255,0.22)] transition-all duration-200 hover:bg-[#0052FF] hover:text-white active:scale-95 md:h-12 md:w-12"
        >
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m18 15-6-6-6 6"></path>
          </svg>
        </button>
      </div>

      <!-- Barra de navegación inferior fija tipo App Móvil -->
      <nav
        aria-label="Navegación rápida móvil"
        class="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <div class="mx-auto grid max-w-md grid-cols-4 px-2 py-2">
          <button
            id="mob-nav-home"
            type="button"
            class="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[#0052FF] transition active:scale-95"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
            <span class="text-[10px] font-extrabold">Inicio</span>
          </button>

          <button
            type="button"
            data-scroll-target="search-bar-anchor"
            data-focus-search
            class="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[#6B7280] transition hover:text-[#0052FF] active:scale-95"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </svg>
            <span class="text-[10px] font-bold">Buscar</span>
          </button>

          <button
            type="button"
            data-scroll-target="categories-grid"
            class="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[#6B7280] transition hover:text-[#0052FF] active:scale-95"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect width="7" height="7" x="3" y="3" rx="1.5"></rect>
              <rect width="7" height="7" x="14" y="3" rx="1.5"></rect>
              <rect width="7" height="7" x="14" y="14" rx="1.5"></rect>
              <rect width="7" height="7" x="3" y="14" rx="1.5"></rect>
            </svg>
            <span class="text-[10px] font-bold">Categorías</span>
          </button>

          <button
            type="button"
            data-open-register
            class="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[#6B7280] transition hover:text-[#0052FF] active:scale-95"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9"></circle>
              <path d="M12 8v8"></path>
              <path d="M8 12h8"></path>
            </svg>
            <span class="text-[10px] font-bold">Sumar</span>
          </button>
        </div>
      </nav>

      <!-- Modal: Cómo funciona -->
      <div
        id="infoModal"
        class="fixed inset-0 z-50 hidden items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="infoModalTitle"
      >
        <div class="w-full max-w-lg rounded-t-[2rem] bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-7">
          <div class="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-200 sm:hidden"></div>
          <div class="flex items-start justify-between gap-4">
            <h3 id="infoModalTitle" class="text-xl font-black text-[#0A0A0A]">
              ¿Cómo funciona?
            </h3>
            <button
              type="button"
              data-close-modal
              aria-label="Cerrar"
              class="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            </button>
          </div>
          <div class="mt-5 space-y-3 text-sm text-[#4B5563]">
            <div class="flex gap-3 rounded-2xl bg-[#F6F9FF] p-3.5">
              <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#0052FF] text-xs font-black text-white">1</span>
              <p><strong class="text-[#0A0A0A]">Explora categorías:</strong> desliza las cards con íconos o usa el buscador.</p>
            </div>
            <div class="flex gap-3 rounded-2xl bg-[#F6F9FF] p-3.5">
              <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#0052FF] text-xs font-black text-white">2</span>
              <p><strong class="text-[#0A0A0A]">Revisa la ficha:</strong> mira fotos, servicios, horarios y ubicación exacta.</p>
            </div>
            <div class="flex gap-3 rounded-2xl bg-[#F6F9FF] p-3.5">
              <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#0052FF] text-xs font-black text-white">3</span>
              <p><strong class="text-[#0A0A0A]">Contacta directo:</strong> pide domicilio o escribe por WhatsApp sin intermediarios.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal: Registrar negocio -->
      <div
        id="registerModal"
        class="fixed inset-0 z-50 hidden items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="registerModalTitle"
      >
        <div class="w-full max-w-lg rounded-t-[2rem] bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-7">
          <div class="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-200 sm:hidden"></div>
          <div class="flex items-start justify-between gap-4">
            <div>
              <h3 id="registerModalTitle" class="text-xl font-black text-[#0A0A0A]">
                Registrar mi negocio
              </h3>
              <p class="mt-0.5 text-xs text-[#6B7280]">Envía tus datos y te publicamos en el directorio.</p>
            </div>
            <button
              type="button"
              data-close-modal
              aria-label="Cerrar"
              class="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            </button>
          </div>

          <form id="registerForm" class="mt-5 space-y-3.5">
            <div>
              <label class="mb-1 block text-xs font-bold text-[#0A0A0A]">Nombre del negocio *</label>
              <input
                name="nombre"
                required
                placeholder="Ej: Café Amazonas"
                class="w-full rounded-xl border border-slate-200 bg-[#F6F9FF] px-3.5 py-2.5 text-sm focus:border-[#0052FF] focus:bg-white focus:outline-none"
              />
            </div>
            <div class="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label class="mb-1 block text-xs font-bold text-[#0A0A0A]">Categoría</label>
                <input
                  name="categoria"
                  placeholder="Ej: Restaurantes"
                  class="w-full rounded-xl border border-slate-200 bg-[#F6F9FF] px-3.5 py-2.5 text-sm focus:border-[#0052FF] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label class="mb-1 block text-xs font-bold text-[#0A0A0A]">WhatsApp *</label>
                <input
                  name="whatsapp"
                  required
                  placeholder="Ej: 3001234567"
                  class="w-full rounded-xl border border-slate-200 bg-[#F6F9FF] px-3.5 py-2.5 text-sm focus:border-[#0052FF] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label class="mb-1 block text-xs font-bold text-[#0A0A0A]">Descripción breve</label>
              <textarea
                name="descripcion"
                rows="3"
                placeholder="¿Qué vendes o qué servicio ofreces?"
                class="w-full rounded-xl border border-slate-200 bg-[#F6F9FF] px-3.5 py-2.5 text-sm focus:border-[#0052FF] focus:bg-white focus:outline-none"
              ></textarea>
            </div>
            <button
              type="submit"
              class="w-full rounded-2xl bg-[#0052FF] py-3.5 text-sm font-black text-white shadow-[0_10px_24px_rgba(0,82,255,0.22)] transition hover:bg-[#0040CC] active:scale-95"
            >
              Enviar solicitud por WhatsApp
            </button>
          </form>
        </div>
      </div>

      <!-- Toast -->
      <div
        id="dir-toast"
        class="pointer-events-none fixed bottom-24 left-1/2 z-50 -translate-x-1/2 translate-y-4 rounded-2xl bg-[#0A0A0A] px-4 py-2.5 text-xs font-bold text-white opacity-0 shadow-xl transition-all duration-200 md:bottom-6"
      >
        <span id="dir-toast-text"></span>
      </div>
    </div>
  `;
}