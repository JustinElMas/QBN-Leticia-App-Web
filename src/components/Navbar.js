import { icon } from "../utils/helpers.js";

export function Navbar() {
  return `
    <header class="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="/" data-link class="flex items-center gap-3">
          <span class="grid h-10 w-10 place-items-center rounded-2xl bg-blue-600 text-white shadow-lg">:D</span>
          <span class="text-lg font-black tracking-tight text-slate-950">QBN Leticia<span class="text-indigo-600">.com</span></span>
        </a>
        <nav class="hidden items-center gap-7 md:flex">
          <a href="/" data-link class="text-sm font-semibold text-slate-600 hover:text-slate-950">Inicio</a>
          <a href="/directorio" data-link class="text-sm font-semibold text-slate-600 hover:text-slate-950">Directorio</a>
          <a href="/categorias" data-link class="text-sm font-semibold text-slate-600 hover:text-slate-950">Categorías</a>
          <a href="https://registratunegocioqbn.netlify.app/how_to_start.html" class="text-sm font-semibold text-slate-600 hover:text-slate-950">Cómo funciona</a>
        </nav>
        <div class="flex items-center gap-2">
          <a
            href="/prehome"
            data-link
            aria-label="Ir al Shop / Pre-Home"
            title="Shop"
            class="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-900 hover:bg-slate-100 transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" stroke-linecap="round" stroke-linejoin="round" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M16 10a4 4 0 01-8 0" />
            </svg>
          </a>
          <a href="/descuentos" data-link class="hidden rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-slate-950/10 hover:bg-indigo-700 sm:inline-flex">Ver ofertas</a>
          <button id="mobile-menu-btn" class="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-xl font-extrabold md:hidden">
            ☰
          </button>
        </div>
    </header>`;
}


// 2. Función de inicialización (Aquí va la lógica de JavaScript)
export function initNavbar() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (!menuBtn || !mobileMenu) return; // Salvaguarda por si el componente no está en el DOM

  menuBtn.addEventListener('click', () => {
    // Alternar visibilidad del menú
    const isClosed = mobileMenu.classList.toggle('hidden');
    
    // Cambiar el icono entre hamburguesa y X según el estado
    menuBtn.textContent = isClosed ? '☰' : '✕';
  });
}