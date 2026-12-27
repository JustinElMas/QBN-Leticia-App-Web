import "./style.css";
import { Navbar, initNavbar } from "./components/Navbar.js";
import { Footer } from "./components/Footer.js";
import { Home } from "./pages/Home.js";
import { PreHome, initPreHome } from "./pages/PreHome.js";
import { Directorio, initStickyFilter, initDirectorioEvents } from "./pages/Directorio.js";
import { Categorias } from "./pages/Categorias.js";
import { Negocio } from "./pages/Negocio.js";
import { NotFound } from "./pages/NotFound.js";
import { DescuentosView, initDescuentosLogic } from "./pages/Descuentos.js";
import { getRoute } from "./router/router.js";
import { negocios } from "./data/negocios.js";
import { promocionesOnline } from "./data/promocionesOnline.js";
import { GlobalLoader } from "./components/GlobalLoader.js";
import { initBusinessView } from "./templates/GeneralTemplate.js";

const app = document.querySelector("#app");
const todosLosProductos = promocionesOnline || [];

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

function resetScrollToTop() {
  const html = document.documentElement;
  const prevBehavior = html.style.scrollBehavior;

  html.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;

  requestAnimationFrame(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    html.style.scrollBehavior = prevBehavior;
  });
}

function initApp() {
  const route = getRoute() || {};
  const isPreHome =
    route.path === "/" && localStorage.getItem("qbn_prehome_visto") !== "1";

  if (isPreHome) {
    render();
  } else {
    renderWithLoader();
  }
}

function renderWithLoader() {
  const loader = GlobalLoader();
  document.body.appendChild(loader);

  const route = getRoute() || {};
  const isDirWithCategoria =
    route.path === "/directorio" && Boolean(route.params?.get("categoria"));

  if (!isDirWithCategoria) resetScrollToTop();

  setTimeout(() => {
    try {
      render();
    } catch (error) {
      console.error("🚨 Error capturado al renderizar:", error);
    } finally {
      if (loader && typeof loader.hide === "function") {
        loader.hide();
      }
      setTimeout(() => {
        if (!isDirWithCategoria) resetScrollToTop();
      }, 520);
    }
  }, 2000);
}

function render() {
  try {
    const route = getRoute() || {};
    const path = route.path || "/";
    const params = route.params || new URLSearchParams();

    const showPreHome =
      path === "/prehome" ||
      (path === "/" && localStorage.getItem("qbn_prehome_visto") !== "1");

    if (showPreHome) {
      app.innerHTML = `<main>${PreHome()}</main>`;
      if (window.lucide) window.lucide.createIcons();
      resetScrollToTop();
      initPreHome();
      bindEvents();
      return;
    }

    let content = "";

    const searchParam = params.get("q") || params.get("search") || "";
    const categoriaParam = params.get("categoria") || "";

    if (path === "/" || path === "/inicio") {
      content = Home(todosLosProductos);
    } else if (path === "/directorio") {
      content = Directorio({ search: searchParam, categoria: categoriaParam });
    } else if (path === "/categorias") {
      content = Categorias();
    } else if (path && path.startsWith("/negocio/")) {
      content = Negocio(path.split("/")[2]);
      if (!content) content = NotFound();
    } else if (path === "/descuentos") {
      content = DescuentosView();
    } else {
      content = NotFound();
    }

    app.innerHTML = `${typeof Navbar === "function" ? Navbar() : ""}<main>${content}</main>${typeof Footer === "function" ? Footer() : ""}`;

    if (window.lucide) window.lucide.createIcons();

    if (!(path === "/directorio" && categoriaParam)) {
      resetScrollToTop();
    }

    if (typeof initNavbar === "function") initNavbar();
    bindEvents();

    if (path === "/" || path === "/inicio") initTypewriter();
    if (path === "/directorio") {
      initStickyFilter();
      initDirectorioEvents(categoriaParam);
    }
    if (path === "/descuentos") {
      app.innerHTML = `<main>${DescuentosView()}</main>`;
      if (window.lucide) window.lucide.createIcons();
      resetScrollToTop();
      initDescuentosLogic(todosLosProductos);
      bindEvents();
      return;
    }
    if (path && path.startsWith("/negocio/")) initBusinessView();
  } catch (error) {
    console.error("🚨 ERROR CRÍTICO EN RENDER:", error);
    app.innerHTML = `<main class="py-20 text-center px-4"><h2 class="text-2xl text-red-600 font-bold">Error al cargar la página</h2></main>`;
  }
}

function navigate(url) {
  history.pushState({}, "", url);

  const parsedUrl = new URL(url, window.location.origin);
  if (parsedUrl.pathname === "/prehome") {
    render();
    return;
  }

  const isDirWithCategoria =
    parsedUrl.pathname === "/directorio" && parsedUrl.searchParams.has("categoria");

  if (!isDirWithCategoria) {
    resetScrollToTop();
  }

  renderWithLoader();
}

function bindEvents() {
  document.querySelectorAll("[data-link]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || link.target === "_blank") return;
      e.preventDefault();
      navigate(href);
    });
  });
}

document.addEventListener("click", function (e) {
  if (e.target && e.target.id === "open-comprar-modal") {
    const modal = document.getElementById("comprar-modal");
    const modalContent = document.getElementById("comprar-modal-content");
    if (modal && modalContent) {
      modal.classList.remove("opacity-0", "pointer-events-none");
      modalContent.classList.remove("scale-95");
      modalContent.classList.add("scale-100");
    }
  }

  if (
    (e.target && e.target.id === "close-comprar-modal") ||
    (e.target && e.target.id === "comprar-modal")
  ) {
    const modal = document.getElementById("comprar-modal");
    const modalContent = document.getElementById("comprar-modal-content");
    if (modal && modalContent) {
      modal.classList.add("opacity-0", "pointer-events-none");
      modalContent.classList.remove("scale-100");
      modalContent.classList.add("scale-95");
    }
  }

  if (e.target.closest("#comprar-modal a[data-link]")) {
    const modal = document.getElementById("comprar-modal");
    const modalContent = document.getElementById("comprar-modal-content");
    if (modal && modalContent) {
      modal.classList.add("opacity-0", "pointer-events-none");
      modalContent.classList.remove("scale-100");
      modalContent.classList.add("scale-95");
    }
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const modal = document.getElementById("comprar-modal");
    const modalContent = document.getElementById("comprar-modal-content");
    if (modal && modalContent) {
      modal.classList.add("opacity-0", "pointer-events-none");
      modalContent.classList.remove("scale-100");
      modalContent.classList.add("scale-95");
    }
  }
});

function initTypewriter() {
  const target = document.getElementById("typewriter-text");
  if (!target) return;
  const texts = ["tiendas", "servicios", "restaurantes", "locales"];
  let textIndex = 0,
    charIndex = 0,
    isDeleting = false;

  function type() {
    const currentTarget = document.getElementById("typewriter-text");
    if (!currentTarget) return;
    const currentWord = texts[textIndex];

    if (isDeleting) {
      currentTarget.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      currentTarget.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 50 : 120;
    if (!isDeleting && charIndex === currentWord.length) {
      speed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      speed = 500;
    }
    setTimeout(type, speed);
  }
  type();
}

window.addEventListener("popstate", renderWithLoader);
document.addEventListener("DOMContentLoaded", initApp);