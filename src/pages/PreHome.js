/**
 * QBN Leticia.com — PreHome Amazónico Directo a la Compra
 * Conectado 100% a los datos reales de la app:
 *   - ../data/negocios.js (negocios reales, logos, portadas, slugs, ratings)
 *   - ../data/categorias.js (categorías reales, iconos, ids)
 *   - ../data/promocionesOnline.js (conteo real de productos con descuento)
 *
 * Secciones:
 *   1. Hero directo a la compra (CTA verde selvático estático con hover minimalista).
 *   2. ¿Qué es QBN Leticia.com? (resumen con contadores reales).
 *   3. Carrusel apilado aleatorio: Categoría <-> Negocio con datos reales.
 *   4. Accesos rápidos originales (Abiertos Ahora, 24 Horas, ¿Qué hay para hacer Hoy?).
 *   5. Guía Rápida interactiva (18 botones con 5 animalitos amazónicos apuntando abajo:
 *      lorito, monito, serpiente, delfín rosado y capibara).
 *   6. Preguntas Frecuentes (acordeón responsive).
 *   7. Footer con contacto real (WhatsApp Selva TIC), redes sociales editables,
 *      donaciones, PQRS/soporte y botón "Ir arriba" visible SOLO al llegar al footer.
 */

import { negocios } from "../data/negocios.js";
import { categorias } from "../data/categorias.js";
import { promocionesOnline } from "../data/promocionesOnline.js";

// ---------------------------------------------------------------------------
// 1. CONTACTO, REDES SOCIALES Y GUÍA RÁPIDA
// ---------------------------------------------------------------------------
const WHATSAPP_SOPORTE = "573138958098";

// Reemplaza "#" por tus enlaces reales de redes sociales cuando los publiques
const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://wa.me/573138958098?text=Hola,%20me%20pasas%20el%20Instagram%20de%20QBN%20Leticia", icon: "instagram" },
  { label: "Facebook", href: "https://wa.me/573138958098?text=Hola,%20me%20pasas%20el%20Facebook%20de%20QBN%20Leticia", icon: "facebook" },
  { label: "TikTok", href: "https://wa.me/573138958098?text=Hola,%20me%20pasas%20el%20TikTok%20de%20QBN%20Leticia", icon: "tiktok" },
  { label: "WhatsApp", href: `https://wa.me/${WHATSAPP_SOPORTE}?text=${encodeURIComponent("Hola, quiero más información sobre QBN Leticia.")}`, icon: "whatsapp" },
];

// Los 5 animalitos amazónicos apuntando hacia abajo (encima de cada card)
const ANIMAL_SVGS = {
  lorito: `
    <svg class="h-11 w-11 drop-shadow-md" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M18 36c0-13 9-22 20-22 5 0 9 3 9 8 0 6-5 9-5 15 0 7-4 13-11 15l-7 7-3-9c-2-4-3-9-3-14z" fill="#EF4444"/>
      <path d="M22 36c0-9 6-16 14-16 2 0 4 1 5 3-3 3-6 7-7 13-1 5-3 9-7 11-3-3-5-6-5-11z" fill="#FACC15"/>
      <path d="M28 43l12-8c2 8-1 17-9 21l-3-13z" fill="#2563EB"/>
      <path d="M47 21c5 1 7 4 6 8-2-2-4-3-7-2l1-6z" fill="#1F2937"/>
      <circle cx="40" cy="21" r="2.6" fill="#ffffff"/>
      <circle cx="40.8" cy="21" r="1.3" fill="#0F172A"/>
    </svg>
  `,
  monito: `
    <svg class="h-11 w-11 drop-shadow-md" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="15" cy="29" r="7.5" fill="#92400E"/>
      <circle cx="49" cy="29" r="7.5" fill="#92400E"/>
      <circle cx="15" cy="29" r="4" fill="#FDE68A"/>
      <circle cx="49" cy="29" r="4" fill="#FDE68A"/>
      <circle cx="32" cy="31" r="16" fill="#78350F"/>
      <ellipse cx="32" cy="34.5" rx="11.5" ry="9.5" fill="#FDE68A"/>
      <circle cx="26.5" cy="29" r="2.4" fill="#1F2937"/>
      <circle cx="37.5" cy="29" r="2.4" fill="#1F2937"/>
      <ellipse cx="32" cy="34" rx="2.5" ry="1.8" fill="#78350F"/>
      <path d="M26.5 38c2.8 2.8 8.2 2.8 11 0" stroke="#78350F" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `,
  serpiente: `
    <svg class="h-11 w-11 drop-shadow-md" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M16 46c0-7 7-10 16-10s16-3 16-10c0-6-5-10-12-10-9 0-16 6-16 14" stroke="#16A34A" stroke-width="9" stroke-linecap="round"/>
      <path d="M16 46c0-7 7-10 16-10s16-3 16-10" stroke="#FACC15" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 7"/>
      <circle cx="22" cy="24" r="8" fill="#22C55E"/>
      <circle cx="19" cy="22" r="2" fill="#052E16"/>
      <circle cx="25" cy="22" r="2" fill="#052E16"/>
      <path d="M22 30v5l-2.5 2.5M22 35l2.5 2.5" stroke="#EF4444" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,
  delfin: `
    <svg class="h-11 w-11 drop-shadow-md" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M12 39c6-13 18-19 31-15 6 2 10 6 11 11-5 1-8 3-11 6-6 6-15 7-23 3-3-1-6-3-8-5z" fill="#F472B6"/>
      <path d="M18 39c6 4 14 4 21-1 3-2 6-3 9-3-3-4-8-6-14-6-7 0-13 4-16 10z" fill="#FBCFE8"/>
      <path d="M51 33l6 1-5 4-1-5z" fill="#EC4899"/>
      <path d="M28 22l4-8 6 9" fill="#EC4899"/>
      <path d="M12 39l-6-7 3 8-4 7 9-4" fill="#EC4899"/>
      <circle cx="43" cy="30" r="2.2" fill="#1F2937"/>
      <circle cx="43.7" cy="29.3" r="0.8" fill="#ffffff"/>
    </svg>
  `,
  capibara: `
    <svg class="h-11 w-11 drop-shadow-md" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="14" y="21" width="36" height="25" rx="13" fill="#B45309"/>
      <circle cx="21" cy="21" r="4.5" fill="#92400E"/>
      <circle cx="43" cy="21" r="4.5" fill="#92400E"/>
      <rect x="20" y="30" width="24" height="14" rx="7" fill="#D97706"/>
      <circle cx="24" cy="28" r="2.1" fill="#1F2937"/>
      <circle cx="40" cy="28" r="2.1" fill="#1F2937"/>
      <ellipse cx="28" cy="35" rx="1.6" ry="1.2" fill="#451A03"/>
      <ellipse cx="36" cy="35" rx="1.6" ry="1.2" fill="#451A03"/>
      <path d="M32 36v4M28.5 40c1.5 1.5 5.5 1.5 7 0" stroke="#451A03" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="32" cy="17" rx="6" ry="4" fill="#F97316"/>
      <path d="M32 13v-3" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `,
};

const GUIA_RAPIDA_ITEMS = [
  { label: "Quiero Mercar", href: "/directorio?categoria=tiendas", emoji: "🛒", animal: "lorito", tone: "bg-emerald-50 border-emerald-200 text-emerald-950 hover:bg-emerald-500 hover:text-white" },
  { label: "Quiero un Helado", href: "/directorio?categoria=postres", emoji: "🍦", animal: "delfin", tone: "bg-pink-50 border-pink-200 text-pink-950 hover:bg-pink-500 hover:text-white" },
  { label: "Quiero Navidad", href: "/directorio?categoria=detalles", emoji: "🎄", animal: "capibara", tone: "bg-red-50 border-red-200 text-red-950 hover:bg-red-600 hover:text-white" },
  { label: "Quiero Regalo Amigo Secreto", href: "/directorio?categoria=detalles", emoji: "🎁", animal: "monito", tone: "bg-purple-50 border-purple-200 text-purple-950 hover:bg-purple-600 hover:text-white" },
  { label: "Quiero Paseos", href: "/directorio?categoria=turismo", emoji: "🚤", animal: "serpiente", tone: "bg-teal-50 border-teal-200 text-teal-950 hover:bg-teal-600 hover:text-white" },
  { label: "Quiero 24 Horas", href: "/directorio?filtro=24h", emoji: "🌙", animal: "lorito", tone: "bg-slate-100 border-slate-300 text-slate-950 hover:bg-slate-900 hover:text-yellow-300" },
  { label: "Quiero Precios Bajos", href: "/descuentos", emoji: "🏷️", animal: "capibara", tone: "bg-yellow-50 border-yellow-300 text-amber-950 hover:bg-amber-500 hover:text-white" },
  { label: "Quiero Almorzar", href: "/directorio?categoria=restaurantes", emoji: "🍽️", animal: "monito", tone: "bg-orange-50 border-orange-200 text-orange-950 hover:bg-orange-500 hover:text-white" },
  { label: "Quiero Cenar", href: "/directorio?categoria=restaurantes", emoji: "🍲", animal: "delfin", tone: "bg-amber-50 border-amber-200 text-amber-950 hover:bg-amber-600 hover:text-white" },
  { label: "Quiero GYM", href: "/directorio?q=gym", emoji: "💪", animal: "serpiente", tone: "bg-lime-50 border-lime-300 text-lime-950 hover:bg-lime-600 hover:text-white" },
  { label: "Quiero Canchas Sintéticas", href: "/directorio?categoria=sinteticas", emoji: "⚽", animal: "lorito", tone: "bg-green-50 border-green-300 text-green-950 hover:bg-green-600 hover:text-white" },
  { label: "Quiero Serenata", href: "/directorio?categoria=eventos", emoji: "🎸", animal: "monito", tone: "bg-rose-50 border-rose-200 text-rose-950 hover:bg-rose-600 hover:text-white" },
  { label: "Quiero Pasteles", href: "/directorio?categoria=panaderia", emoji: "🎂", animal: "delfin", tone: "bg-fuchsia-50 border-fuchsia-200 text-fuchsia-950 hover:bg-fuchsia-600 hover:text-white" },
  { label: "Quiero Fiesta", href: "/directorio?categoria=eventos", emoji: "🥳", animal: "capibara", tone: "bg-indigo-50 border-indigo-200 text-indigo-950 hover:bg-indigo-600 hover:text-white" },
  { label: "Quiero Fast Food", href: "/directorio?categoria=restaurantes", emoji: "🍕", animal: "serpiente", tone: "bg-orange-50 border-orange-300 text-orange-950 hover:bg-orange-600 hover:text-white" },
  { label: "Quiero Domicilios", href: "/directorio?filtro=abiertos", emoji: "🛵", animal: "lorito", tone: "bg-cyan-50 border-cyan-200 text-cyan-950 hover:bg-cyan-600 hover:text-white" },
  { label: "Quiero Salud", href: "/directorio?categoria=droguerias", emoji: "🏥", animal: "capibara", tone: "bg-sky-50 border-sky-200 text-sky-950 hover:bg-sky-600 hover:text-white" },
  { label: "Quiero Agua", href: "/directorio?categoria=agua", emoji: "🚰", animal: "delfin", tone: "bg-blue-50 border-blue-200 text-blue-950 hover:bg-blue-600 hover:text-white" },
];

const FAQ_ITEMS = [
  {
    pregunta: "¿Qué es QBN Leticia.com y cómo me ayuda a comprar?",
    respuesta: "Es el directorio comercial y vitrina de promociones de Leticia y la Triple Frontera. Puedes buscar por categoría, entrar directo a cada negocio, ver horarios abiertos ahora y escribir por WhatsApp para comprar o pedir domicilio.",
  },
  {
    pregunta: "¿Tiene algún costo usar QBN Leticia.com como comprador o turista?",
    respuesta: "No. Explorar los negocios, ver categorías, consultar los descuentos y contactar a los comercios locales es totalmente gratis para residentes y turistas.",
  },
  {
    pregunta: "¿Cómo encuentro negocios abiertos ahora o 24 horas?",
    respuesta: "Usa los accesos rápidos 'Negocios Abiertos Ahora' o '24 Horas' en este mismo pre-home, o toca los botones de la Guía Rápida para filtrar al instante según lo que necesites.",
  },
  {
    pregunta: "¿Cómo registro mi negocio o publico promociones?",
    respuesta: "Toca el botón 'Publica tu negocio' en este pre-home o en el menú inferior para conocer cómo funciona y sumarte al directorio de QBN Leticia.com.",
  },
  {
    pregunta: "¿Dónde puedo hacer una donación, enviar una PQRS o pedir soporte?",
    respuesta: "En el footer al final de esta página tienes botones directos a nuestro WhatsApp de contacto para más información, donaciones, PQRS y soporte técnico con Selva TIC.",
  },
];

// ---------------------------------------------------------------------------
// 2. UTILIDADES Y MAPEO DE DATOS REALES
// ---------------------------------------------------------------------------
function safeHtml(value = "") {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  }[ch]));
}

function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const ACCENT_PALETTES = [
  "from-emerald-600 to-green-800",
  "from-amber-500 to-orange-700",
  "from-teal-600 to-emerald-800",
  "from-lime-600 to-emerald-800",
  "from-orange-500 to-red-700",
  "from-cyan-600 to-teal-800",
  "from-rose-500 to-pink-700",
  "from-yellow-600 to-amber-800",
];

function getCategoriaMap() {
  const map = new Map();
  (categorias || []).forEach((cat) => {
    map.set(cat.id, cat);
  });
  return map;
}

function buildRealAlternatingSlides() {
  const catMap = getCategoriaMap();

  const catSlides = shuffleArray(categorias || []).map((cat, idx) => ({
    tipo: "categoria",
    etiqueta: "Categoría",
    tituloArriba: `Compra hoy en ${String(cat.nombre || "").toLowerCase()}`,
    nombre: cat.nombre || "Categoría",
    subtitulo: "Explora todos los negocios disponibles en esta categoría en Leticia.",
    cta: `Ver ${String(cat.nombre || "categoría").toLowerCase()}`,
    href: `/directorio?categoria=${encodeURIComponent(cat.id)}`,
    accent: ACCENT_PALETTES[idx % ACCENT_PALETTES.length],
    badgeBg: "bg-amber-200 text-emerald-950",
    iconEmoji: cat.icon || "🛍️",
    bgColor: cat.bgColor || "#d1fae5",
    logoUrl: "",
    rating: null,
  }));

  const rawNegocios = Array.isArray(negocios) ? negocios : [];
  const gloria = rawNegocios.find((n) => /gloria/i.test(n.nombre || "") || /gloria/i.test(n.slug || ""));
  const restNegocios = shuffleArray(rawNegocios.filter((n) => n !== gloria));
  const orderedNegocios = gloria ? [gloria, ...restNegocios] : restNegocios;

  const negSlides = orderedNegocios.map((neg, idx) => {
    const catInfo = catMap.get(neg.categoriaId);
    const catLabel = catInfo?.nombre || neg.categoria || "negocios locales";
    const imgSrc = neg.logo || neg.portada || "";
    const shortDesc = (neg.descripcion || "").trim() || `Encuentra productos y atención directa en ${neg.ubicacion?.ciudad || "Leticia"}.`;

    return {
      tipo: "negocio",
      etiqueta: neg.verificado ? "Negocio Verificado" : "Negocio Local",
      tituloArriba: `Hoy compra en ${catLabel.toLowerCase()}`,
      nombre: neg.nombre || "Negocio en Leticia",
      subtitulo: shortDesc,
      cta: `Ir a ${neg.nombre || "negocio"}`,
      href: `/negocio/${encodeURIComponent(neg.slug)}`,
      accent: ACCENT_PALETTES[(idx + 2) % ACCENT_PALETTES.length],
      badgeBg: "bg-yellow-300 text-emerald-950",
      iconEmoji: catInfo?.icon || "🏪",
      bgColor: catInfo?.bgColor || "#ffffff",
      logoUrl: imgSrc,
      rating: neg.rating || null,
    };
  });

  if (!catSlides.length) return negSlides;
  if (!negSlides.length) return catSlides;

  const result = [];
  const maxLen = Math.max(catSlides.length, negSlides.length);
  for (let i = 0; i < maxLen; i++) {
    result.push(catSlides[i % catSlides.length]);
    result.push(negSlides[i % negSlides.length]);
  }
  return result;
}

function renderSlideMedia(item) {
  if (item.tipo === "negocio" && item.logoUrl) {
    return `
      <div class="relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-lg ring-2 ring-white/60 sm:h-16 sm:w-16">
        <img
          src="${safeHtml(item.logoUrl)}"
          alt="Logo de ${safeHtml(item.nombre)}"
          loading="lazy"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
          class="h-full w-full rounded-xl object-contain"
        />
        <span style="display:none" class="grid h-full w-full place-items-center rounded-xl text-2xl sm:text-3xl" aria-hidden="true">
          ${safeHtml(item.iconEmoji)}
        </span>
      </div>
    `;
  }

  return `
    <div
      class="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-3xl shadow-lg ring-2 ring-white/60 sm:h-16 sm:w-16 sm:text-4xl"
      style="background-color: ${safeHtml(item.bgColor)};"
      aria-hidden="true"
    >
      ${safeHtml(item.iconEmoji)}
    </div>
  `;
}

function renderSocialIcon(iconName) {
  if (iconName === "instagram") {
    return `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>`;
  }
  if (iconName === "facebook") {
    return `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`;
  }
  if (iconName === "tiktok") {
    return `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>`;
  }
  return `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`;
}

// ---------------------------------------------------------------------------
// 3. VISTA PRINCIPAL (PreHome)
// ---------------------------------------------------------------------------
export function PreHome() {
  const totalNegocios = Array.isArray(negocios) ? negocios.length : 0;
  const totalCategorias = Array.isArray(categorias) ? categorias.length : 0;
  const totalPromos = Array.isArray(promocionesOnline) ? promocionesOnline.length : 0;

  return `
    <div id="qbn-prehome-root" class="relative min-h-screen overflow-x-clip bg-[#032414] text-white selection:bg-yellow-300 selection:text-emerald-950">
      <style>
        #qbn-prehome-root {
          background:
            radial-gradient(circle at 18% 12%, rgba(34, 197, 94, 0.28), transparent 44%),
            radial-gradient(circle at 84% 16%, rgba(250, 204, 21, 0.22), transparent 36%),
            radial-gradient(circle at 50% 62%, rgba(16, 185, 129, 0.22), transparent 52%),
            linear-gradient(180deg, #022012 0%, #05321d 42%, #042817 75%, #061e12 100%);
        }

        #qbn-scroll-bar {
          transform-origin: left center;
          transform: scaleX(0);
        }

        .qbn-reveal {
          opacity: 0;
          transform: translateY(30px) scale(0.985);
          transition: opacity 0.72s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }
        .qbn-reveal.is-visible {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        .qbn-reveal-delay-1 { transition-delay: 0.08s; }
        .qbn-reveal-delay-2 { transition-delay: 0.16s; }
        .qbn-reveal-delay-3 { transition-delay: 0.24s; }

        @keyframes qbnGentleSway {
          0%, 100% { transform: rotate(-4deg) translateY(0px); }
          50% { transform: rotate(4deg) translateY(5px); }
        }
        @keyframes qbnMonkeySwing {
          0%, 100% { transform: rotate(6deg) translateY(0px); }
          50% { transform: rotate(-6deg) translateY(6px); }
        }
        @keyframes qbnBounceHint {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(7px); }
        }
        .qbn-sway-left {
          transform-origin: top center;
          animation: qbnGentleSway 4.8s ease-in-out infinite;
        }
        .qbn-monkey-swing {
          transform-origin: top center;
          animation: qbnMonkeySwing 5.8s ease-in-out infinite;
        }
        .qbn-bounce-hint {
          animation: qbnBounceHint 1.9s ease-in-out infinite;
        }

        /* Boton CTA selvatico: estatico por defecto, interaccion minimalista solo en hover */
        .qbn-jungle-cta {
          position: relative;
          overflow: hidden;
          box-shadow: 0 14px 30px rgba(2, 32, 18, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.45);
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
        }
        .qbn-jungle-cta::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(110deg, transparent 25%, rgba(255, 255, 255, 0.34) 50%, transparent 75%);
          transform: translateX(-110%);
          transition: transform 0.55s ease;
          pointer-events: none;
        }
        .qbn-jungle-cta:hover {
          transform: translateY(-3px);
          box-shadow: 0 20px 40px rgba(34, 197, 94, 0.35), 0 0 0 3px rgba(250, 204, 21, 0.55);
        }
        .qbn-jungle-cta:hover::after {
          transform: translateX(110%);
        }
        .qbn-jungle-cta:active {
          transform: translateY(-1px) scale(0.985);
        }

        /* Carrusel apilado tipo slide */
        .qbn-stack-stage {
          position: relative;
          height: 365px;
          perspective: 1200px;
        }
        @media (min-width: 640px) {
          .qbn-stack-stage {
            height: 330px;
          }
        }
        .qbn-stack-card {
          position: absolute;
          inset: 0;
          transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1),
                      opacity 0.5s ease,
                      filter 0.5s ease;
          transform-origin: center bottom;
          will-change: transform, opacity;
        }
        .qbn-stack-card[data-pos="0"] {
          z-index: 30;
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1) rotate(0deg);
          filter: brightness(1);
          pointer-events: auto;
        }
        .qbn-stack-card[data-pos="1"] {
          z-index: 20;
          opacity: 0.88;
          transform: translate3d(0, 14px, -40px) scale(0.94) rotate(1.6deg);
          filter: brightness(0.92);
          pointer-events: none;
        }
        .qbn-stack-card[data-pos="2"] {
          z-index: 10;
          opacity: 0.58;
          transform: translate3d(0, 28px, -80px) scale(0.88) rotate(-1.6deg);
          filter: brightness(0.8);
          pointer-events: none;
        }
        .qbn-stack-card[data-pos="exit"] {
          z-index: 40;
          opacity: 0;
          transform: translate3d(-112%, -12px, 0) scale(0.95) rotate(-9deg);
          pointer-events: none;
        }
        .qbn-stack-card[data-pos="hidden"] {
          z-index: 1;
          opacity: 0;
          transform: translate3d(16px, 40px, -120px) scale(0.84);
          pointer-events: none;
        }

        .qbn-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Ocultar scrollbar en carrusel horizontal */
        .qbn-no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .qbn-no-scrollbar::-webkit-scrollbar {
          display: none;
        }

        /* CTA hover provocativo reutilizable en Guía Rápida (estático en reposo) */
        .qbn-quick-cta {
          position: relative;
          overflow: hidden;
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease, background-color 0.22s ease, color 0.22s ease;
        }
        .qbn-quick-cta::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(110deg, transparent 22%, rgba(255, 255, 255, 0.42) 50%, transparent 78%);
          transform: translateX(-115%);
          transition: transform 0.52s ease;
          pointer-events: none;
        }
        .qbn-quick-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(5, 150, 105, 0.35), 0 0 0 2px rgba(250, 204, 21, 0.8);
        }
        .qbn-quick-cta:hover::after {
          transform: translateX(115%);
        }

        /* Acordeón FAQ */
        .qbn-faq-item[open] .qbn-faq-chevron {
          transform: rotate(180deg);
        }

        @media (prefers-reduced-motion: reduce) {
          .qbn-sway-left,
          .qbn-monkey-swing,
          .qbn-bounce-hint {
            animation: none !important;
          }
          .qbn-reveal {
            opacity: 1 !important;
            transform: none !important;
          }
        }
      </style>

      <!-- Barra superior fija de progreso de scroll -->
      <div class="fixed top-0 left-0 right-0 z-50 h-1 bg-white/10">
        <div id="qbn-scroll-bar" class="h-full w-full bg-gradient-to-r from-emerald-400 via-yellow-300 to-orange-400"></div>
      </div>

      <!-- Canvas 3D Three.js (lianas, loros, monito, frutas y comidas amazónicas) -->
      <canvas
        id="qbn-three-canvas"
        aria-hidden="true"
        class="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-95"
      ></canvas>

      <!-- Capa de contenido -->
      <div class="relative z-10 pb-20 md:pb-0">

        <!-- =============================================================== -->
        <!-- SECCION 1: HERO DIRECTO A LA COMPRA                             -->
        <!-- =============================================================== -->
        <section class="relative flex min-h-[100svh] flex-col justify-between px-4 pt-5 pb-7 sm:px-8 sm:pt-6 sm:pb-8 lg:px-12">
          <header class="mx-auto flex w-full max-w-6xl items-center justify-between gap-2">
            <a href="/inicio" data-link data-enter-qbn class="flex min-w-0 items-center gap-2.5 sm:gap-3 group">
              <span class="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 text-base font-black text-emerald-950 shadow-[0_8px_24px_rgba(34,197,94,0.4)] transition group-hover:scale-105 sm:h-11 sm:w-11 sm:text-lg">
                :D
              </span>
              <span class="truncate text-base font-black tracking-tight text-white sm:text-xl">
                QBN Leticia<span class="text-yellow-300">.com</span>
              </span>
            </a>
            <span class="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-yellow-300/40 bg-emerald-950/80 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-yellow-300 backdrop-blur-md sm:px-3.5 sm:py-1.5 sm:text-[11px] sm:tracking-widest">
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-400 sm:h-2 sm:w-2"></span>
              Amazonas
            </span>
          </header>

          <div class="mx-auto my-auto flex w-full max-w-4xl flex-col items-center py-6 text-center sm:py-8">
            <div class="qbn-reveal is-visible inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-emerald-300/35 bg-emerald-900/70 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-100 backdrop-blur-md sm:px-4 sm:text-xs">
              <span>${totalNegocios} negocios</span>
              <span class="text-yellow-300">•</span>
              <span>${totalCategorias} categorías</span>
              ${totalPromos > 0 ? `<span class="text-yellow-300">•</span><span>${totalPromos} promos</span>` : ""}
            </div>

            <h1 class="qbn-reveal is-visible qbn-reveal-delay-1 mt-5 text-[1.95rem] font-black leading-[1.09] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)] sm:text-5xl lg:text-6xl">
              Hoy puedes comprar en cada uno de estos negocios en <span class="bg-gradient-to-r from-yellow-300 via-emerald-300 to-lime-300 bg-clip-text text-transparent">Leticia</span>.
            </h1>

            <p class="qbn-reveal is-visible qbn-reveal-delay-2 mt-3.5 max-w-2xl text-sm font-medium leading-relaxed text-emerald-100/95 sm:mt-4 sm:text-xl">
              Compra productos con descuento y promociones directamente en los comercios del Amazonas.
            </p>

            <div class="qbn-reveal is-visible qbn-reveal-delay-3 relative mt-10 flex w-full max-w-lg flex-col items-center justify-center sm:mt-14">
              <div class="mb-3 flex w-full items-end justify-between px-4 sm:mb-0 sm:px-0">
                <div class="qbn-sway-left pointer-events-none flex flex-col items-center sm:absolute sm:-left-10 sm:-top-14 sm:z-20" aria-hidden="true">
                  <div class="h-6 w-1 rounded-full bg-gradient-to-b from-emerald-500 to-lime-700 sm:h-12"></div>
                  <div class="flex items-center gap-1 rounded-2xl border border-yellow-300/40 bg-emerald-950/85 px-2 py-1 shadow-xl backdrop-blur-md sm:px-2.5 sm:py-1.5">
                    <svg class="h-7 w-7 sm:h-9 sm:w-9" viewBox="0 0 64 64" fill="none">
                      <path d="M18 36c0-13 9-22 20-22 5 0 9 3 9 8 0 6-5 9-5 15 0 7-4 13-11 15l-7 7-3-9c-2-4-3-9-3-14z" fill="#EF4444"/>
                      <path d="M22 36c0-9 6-16 14-16 2 0 4 1 5 3-3 3-6 7-7 13-1 5-3 9-7 11-3-3-5-6-5-11z" fill="#FACC15"/>
                      <path d="M28 43l12-8c2 8-1 17-9 21l-3-13z" fill="#2563EB"/>
                      <path d="M47 21c5 1 7 4 6 8-2-2-4-3-7-2l1-6z" fill="#1F2937"/>
                      <circle cx="40" cy="21" r="2.6" fill="#ffffff"/>
                      <circle cx="40.8" cy="21" r="1.3" fill="#0F172A"/>
                    </svg>
                    <svg class="h-3.5 w-3.5 rotate-45 text-yellow-300 sm:h-4 sm:w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                    </svg>
                  </div>
                </div>

                <div class="qbn-monkey-swing pointer-events-none flex flex-col items-center sm:absolute sm:-right-10 sm:-top-16 sm:z-20" aria-hidden="true">
                  <div class="h-7 w-1 rounded-full bg-gradient-to-b from-amber-700 to-amber-900 sm:h-14"></div>
                  <div class="flex items-center gap-1 rounded-2xl border border-amber-300/40 bg-emerald-950/85 px-2 py-1 shadow-xl backdrop-blur-md sm:px-2.5 sm:py-1.5">
                    <svg class="h-3.5 w-3.5 rotate-[135deg] text-yellow-300 sm:h-4 sm:w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                    </svg>
                    <svg class="h-7 w-7 sm:h-9 sm:w-9" viewBox="0 0 64 64" fill="none">
                      <circle cx="17" cy="29" r="7" fill="#92400E"/>
                      <circle cx="47" cy="29" r="7" fill="#92400E"/>
                      <circle cx="17" cy="29" r="4" fill="#FDE68A"/>
                      <circle cx="47" cy="29" r="4" fill="#FDE68A"/>
                      <circle cx="32" cy="31" r="15" fill="#78350F"/>
                      <ellipse cx="32" cy="34" rx="11" ry="9" fill="#FDE68A"/>
                      <circle cx="27" cy="29" r="2.2" fill="#1F2937"/>
                      <circle cx="37" cy="29" r="2.2" fill="#1F2937"/>
                      <path d="M27 37c2.5 2.5 7.5 2.5 10 0" stroke="#78350F" stroke-width="2.2" stroke-linecap="round"/>
                    </svg>
                  </div>
                </div>
              </div>

              <!-- CTA verde selvatico estatico, interaccion solo al hover -->
              <a
                href="/descuentos"
                data-link
                data-enter-qbn
                class="qbn-jungle-cta group flex w-full max-w-sm items-center justify-between gap-3 rounded-full border-2 border-yellow-300/80 bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500 px-5 py-4 text-left text-emerald-950 sm:w-auto sm:max-w-none sm:gap-4 sm:px-9 sm:py-5"
              >
                <span class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-emerald-950 text-yellow-300 transition-transform duration-200 group-hover:rotate-6 sm:h-12 sm:w-12">
                  <svg class="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                    <line x1="3" y1="6" x2="21" y2="6"/>
                    <path d="M16 10a4 4 0 0 1-8 0"/>
                  </svg>
                </span>
                <span class="min-w-0 flex-1">
                  <span class="block text-lg font-black leading-none tracking-tight sm:text-2xl">
                    ¡Comprar ahora!
                  </span>
                  <span class="mt-1 block truncate text-[11px] font-extrabold uppercase tracking-wide text-emerald-950/85 sm:text-sm sm:tracking-wider">
                    Descuentos y promos hoy
                  </span>
                </span>
                <svg class="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1.5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                </svg>
              </a>

              <div class="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold text-emerald-100/95 sm:mt-6 sm:gap-3 sm:text-sm">
                <a href="#qbn-carrusel-section" class="rounded-full border border-white/25 bg-emerald-950/55 px-4 py-1.5 backdrop-blur-sm transition hover:bg-white/20">
                  Explorar negocios hoy
                </a>
                <a href="#qbn-guia-rapida" class="rounded-full border border-yellow-300/45 bg-yellow-400/15 px-4 py-1.5 text-yellow-200 backdrop-blur-sm transition hover:bg-yellow-400/25">
                  Ir a Guía Rápida
                </a>
              </div>
            </div>
          </div>

          <div class="mx-auto flex flex-col items-center gap-1 pt-2">
            <a href="#qbn-que-es" class="qbn-bounce-hint flex flex-col items-center gap-1 text-[11px] font-extrabold uppercase tracking-widest text-yellow-300/95 hover:text-yellow-200 sm:text-xs">
              <span>Desliza para más</span>
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6"/>
              </svg>
            </a>
          </div>
        </section>

        <!-- =============================================================== -->
        <!-- SECCION 2: ¿QUE ES QBN LETICIA.COM?                             -->
        <!-- =============================================================== -->
        <section id="qbn-que-es" class="px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-24">
          <div class="mx-auto max-w-6xl">
            <div class="qbn-reveal mx-auto max-w-3xl text-center">
              <span class="inline-block rounded-full border border-yellow-300/40 bg-yellow-400/15 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-yellow-300 sm:text-xs">
                Tu guía comercial del Amazonas
              </span>
              <h2 class="mt-4 text-2xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                ¿Qué es <span class="text-yellow-300">QBN Leticia.com</span>?
              </h2>
              <p class="mt-3 text-sm leading-relaxed text-emerald-100/90 sm:text-lg">
                Conectamos a turistas y residentes de Leticia, Tabatinga y Santa Rosa directamente con tiendas, droguerías, panaderías, heladerías y promos activas hoy.
              </p>
            </div>

            <div class="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-3">
              <article class="qbn-reveal qbn-reveal-delay-1 rounded-3xl border border-emerald-300/25 bg-emerald-950/75 p-5 shadow-xl backdrop-blur-md sm:p-6">
                <span class="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-yellow-300 to-amber-500 text-emerald-950 shadow-lg sm:h-12 sm:w-12">
                  <svg class="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
                  </svg>
                </span>
                <h3 class="mt-4 text-lg font-black text-white sm:text-xl">Encuentra en segundos</h3>
                <p class="mt-2 text-sm leading-relaxed text-emerald-100/85">
                  Busca entre ${totalNegocios} negocios y ${totalCategorias} categorías reales, y mira qué está abierto ahora en Leticia.
                </p>
              </article>

              <article class="qbn-reveal qbn-reveal-delay-2 rounded-3xl border border-emerald-300/25 bg-emerald-950/75 p-5 shadow-xl backdrop-blur-md sm:p-6">
                <span class="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 text-emerald-950 shadow-lg sm:h-12 sm:w-12">
                  <svg class="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
                    <line x1="7" y1="7" x2="7.01" y2="7"/>
                  </svg>
                </span>
                <h3 class="mt-4 text-lg font-black text-white sm:text-xl">Descuentos y promos</h3>
                <p class="mt-2 text-sm leading-relaxed text-emerald-100/85">
                  Accede directo a ${totalPromos > 0 ? `${totalPromos} productos y ofertas` : "ofertas reales"} de comercios locales desde tu celular.
                </p>
              </article>

              <article class="qbn-reveal qbn-reveal-delay-3 rounded-3xl border border-emerald-300/25 bg-emerald-950/75 p-5 shadow-xl backdrop-blur-md sm:p-6">
                <span class="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-orange-400 to-rose-500 text-white shadow-lg sm:h-12 sm:w-12">
                  <svg class="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </span>
                <h3 class="mt-4 text-lg font-black text-white sm:text-xl">100% Amazónico</h3>
                <p class="mt-2 text-sm leading-relaxed text-emerald-100/85">
                  Pensado para que cualquier turista o vecino ubique al instante negocios, eventos y servicios 24 horas en el Amazonas.
                </p>
              </article>
            </div>
          </div>
        </section>

        <!-- =============================================================== -->
        <!-- SECCION 3: CARRUSEL REAL CATEGORIA <-> NEGOCIO                  -->
        <!-- =============================================================== -->
        <section id="qbn-carrusel-section" class="px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-24">
          <div class="mx-auto max-w-4xl">
            <div class="qbn-reveal text-center">
              <span class="inline-flex items-center gap-2 rounded-full border border-lime-300/40 bg-emerald-900/80 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-lime-300 sm:px-4 sm:text-xs">
                Rotación real · Categoría & Negocio
              </span>
              <h2 class="mt-4 text-2xl font-black tracking-tight text-white sm:text-4xl">
                Desliza y compra <span class="text-yellow-300">hoy mismo</span>
              </h2>
              <p class="mt-2 text-sm text-emerald-100/85 sm:text-base">
                Toca cualquier tarjeta para ir directo al negocio o explorar toda la categoría.
              </p>
            </div>

            <div class="qbn-reveal qbn-reveal-delay-1 mt-8 sm:mt-10">
              <div id="qbn-carousel-stage" class="qbn-stack-stage mx-auto w-full max-w-2xl" role="region" aria-label="Carrusel de categorías y negocios reales de Leticia"></div>

              <div class="mt-10 flex items-center justify-center gap-3 sm:mt-12 sm:gap-4">
                <button
                  type="button"
                  id="qbn-prev-slide"
                  aria-label="Tarjeta anterior"
                  class="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 bg-emerald-950/85 text-white transition hover:border-yellow-300 hover:bg-emerald-900 hover:text-yellow-300 active:scale-95"
                >
                  <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="m15 18-6-6 6-6"/>
                  </svg>
                </button>

                <div class="flex items-center gap-3 rounded-full border border-white/20 bg-emerald-950/75 px-4 py-2 backdrop-blur-md">
                  <span id="qbn-carousel-counter" class="text-xs font-black tracking-wider text-yellow-300 sm:text-sm">1 / 1</span>
                  <div class="h-1.5 w-20 overflow-hidden rounded-full bg-white/20 sm:w-28">
                    <div id="qbn-carousel-bar" class="h-full w-0 rounded-full bg-gradient-to-r from-emerald-400 to-yellow-300 transition-all duration-300"></div>
                  </div>
                </div>

                <button
                  type="button"
                  id="qbn-next-slide"
                  aria-label="Siguiente tarjeta"
                  class="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 bg-emerald-950/85 text-white transition hover:border-yellow-300 hover:bg-emerald-900 hover:text-yellow-300 active:scale-95"
                >
                  <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- =============================================================== -->
        <!-- SECCION 4: ACCESOS RAPIDOS ORIGINALES DEL PRE-HOME              -->
        <!-- =============================================================== -->
        <section class="px-4 pt-8 pb-12 sm:px-8 sm:pt-10 sm:pb-16 lg:px-12 lg:py-20">
          <div class="qbn-reveal mx-auto w-full max-w-6xl overflow-hidden rounded-[2rem] border border-emerald-200/25 bg-white p-4 text-slate-950 shadow-[0_28px_80px_rgba(0,0,0,0.45)] sm:rounded-[2.5rem] sm:p-10 lg:p-12">
            <div class="grid min-w-0 grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div class="mx-auto flex w-full min-w-0 max-w-md flex-col justify-between space-y-6 sm:space-y-8 lg:mx-0 lg:max-w-lg">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2.5 sm:gap-3">
                    <span class="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 text-base font-black text-white shadow-[0_8px_20px_rgba(5,150,105,0.35)] sm:h-11 sm:w-11 sm:text-lg">
                      :D
                    </span>
                    <span class="text-base font-black tracking-tight text-slate-950 sm:text-lg">
                      QBN Leticia<span class="text-emerald-600">.com</span>
                    </span>
                  </div>
                  <span class="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-700 sm:px-3 sm:text-[11px]">
                    Triple Frontera
                  </span>
                </div>

                <div class="space-y-2">
                  <h2 class="text-3xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl">
                    ¿Qué buscas <span class="text-emerald-600">hoy</span>?
                  </h2>
                  <p class="text-sm leading-relaxed text-slate-600 sm:text-base">
                    Acceso rápido a negocios locales, horarios y planes en Leticia, Tabatinga y Santa Rosa.
                  </p>
                </div>

                <div class="grid min-w-0 w-full gap-3 sm:gap-3.5">
                  <a
                    href="/directorio?filtro=abiertos"
                    data-link
                    data-enter-qbn
                    class="group flex w-full min-w-0 max-w-full items-center justify-between gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 to-green-600 px-3.5 py-3.5 text-white shadow-[0_10px_24px_rgba(5,150,105,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:from-emerald-500 hover:to-green-500 hover:shadow-[0_14px_30px_rgba(5,150,105,0.4)] active:scale-[0.98] sm:gap-3 sm:px-5 sm:py-4"
                  >
                    <div class="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3.5">
                      <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/20">
                        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 7v5l3 2" />
                        </svg>
                      </span>
                      <div class="min-w-0 flex-1 text-left">
                        <span class="block whitespace-normal break-words text-sm font-extrabold leading-snug sm:text-base">Negocios Abiertos Ahora</span>
                        <span class="block whitespace-normal break-words text-xs font-medium leading-snug text-emerald-100">Atendiendo en este momento</span>
                      </div>
                    </div>
                    <svg class="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>

                  <a
                    href="/directorio?filtro=24h"
                    data-link
                    data-enter-qbn
                    class="group flex w-full min-w-0 max-w-full items-center justify-between gap-2.5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 px-3.5 py-3.5 text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-yellow-400 hover:bg-slate-900 hover:shadow-md active:scale-[0.98] sm:gap-3 sm:px-5 sm:py-4"
                  >
                    <div class="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3.5">
                      <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-yellow-300">
                        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        </svg>
                      </span>
                      <div class="min-w-0 flex-1 text-left">
                        <span class="block whitespace-normal break-words text-sm font-extrabold leading-snug sm:text-base">24 Horas</span>
                        <span class="block whitespace-normal break-words text-xs font-medium leading-snug text-slate-400">Encuentra dónde están abiertos siempre</span>
                      </div>
                    </div>
                    <svg class="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>

                  <a
                    href="/directorio?categoria=eventos"
                    data-link
                    data-enter-qbn
                    class="group flex w-full min-w-0 max-w-full items-center justify-between gap-2.5 overflow-hidden rounded-2xl border-2 border-amber-300 bg-amber-50/70 px-3.5 py-3.5 text-slate-950 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-600 hover:bg-emerald-50 hover:shadow-md active:scale-[0.98] sm:gap-3 sm:px-5 sm:py-4"
                  >
                    <div class="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3.5">
                      <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-400 text-slate-950 transition-colors duration-200 group-hover:bg-emerald-600 group-hover:text-white">
                        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <rect x="3" y="4" width="18" height="18" rx="2" />
                          <path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" />
                          <path d="M8 14h.01" /><path d="M12 14h.01" /><path d="M16 14h.01" />
                        </svg>
                      </span>
                      <div class="min-w-0 flex-1 text-left">
                        <span class="block whitespace-normal break-words text-sm font-extrabold leading-snug sm:text-base">¿Qué hay para hacer Hoy?</span>
                        <span class="block whitespace-normal break-words text-xs font-medium leading-snug text-slate-600">Eventos, cultura y planes locales</span>
                      </div>
                    </div>
                    <svg class="h-5 w-5 shrink-0 text-slate-500 transition-all duration-200 group-hover:translate-x-1 group-hover:text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                </div>

                <div class="hidden flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4 text-sm md:flex">
                  <div class="flex items-center gap-5">
                    <a href="/inicio" data-link data-enter-qbn class="inline-flex items-center gap-2 font-bold text-slate-950 transition hover:text-emerald-600">
                      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
                      </svg>
                      Ir al Inicio
                    </a>
                    <a href="/descuentos" data-link data-enter-qbn class="inline-flex items-center gap-2 font-semibold text-slate-600 transition hover:text-emerald-600">
                      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
                      </svg>
                      Ver Promos
                    </a>
                  </div>
                  <a href="https://registratunegocioqbn.netlify.app/how_to_start.html" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 font-bold text-emerald-700 hover:underline">
                    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M12 5v14" /><path d="M5 12h14" />
                    </svg>
                    Publica tu negocio
                  </a>
                </div>
              </div>

              <div class="hidden items-center justify-center lg:flex">
                <div class="relative w-full max-w-md overflow-hidden rounded-[2rem] border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-amber-50 p-4 shadow-[0_24px_60px_rgba(2,6,23,0.12)]">
                  <img src="/media/qbn-starter.jpeg" alt="QBN Leticia Marketplace y directorio comercial" class="h-auto w-full rounded-2xl object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- =============================================================== -->
        <!-- SECCION 5: GUIA RAPIDA (CARRUSEL HORIZONTAL TIPO PRODUCTOS)     -->
        <!-- =============================================================== -->
        <section id="qbn-guia-rapida" class="py-14 sm:py-16 lg:py-24">
          <div class="mx-auto max-w-6xl px-4 sm:px-8 lg:px-12">
            <div class="qbn-reveal flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
              <div class="max-w-2xl">
                <span class="inline-flex items-center gap-2 rounded-full border border-pink-300/45 bg-pink-500/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-pink-100 sm:text-xs">
                  Guía Rápida · Desliza hacia los lados
                </span>
                <h2 class="mt-3 text-2xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Dinos qué <span class="text-yellow-300">quieres hoy</span>
                </h2>
                <p class="mt-2.5 text-sm leading-relaxed text-emerald-100/90 sm:text-base">
                  El lorito, el monito, la serpiente, el delfín rosado y el capibara te señalan opciones rápidas. Desliza para explorar todas.
                </p>
              </div>

              <!-- Flechas visibles SOLO en tablet/desktop (ocultas en mobile) -->
              <div class="hidden shrink-0 items-center gap-2.5 md:flex">
                <button
                  type="button"
                  id="qbn-guia-prev"
                  aria-label="Opciones anteriores"
                  class="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-emerald-950/85 text-white transition hover:border-yellow-300 hover:bg-emerald-900 hover:text-yellow-300 active:scale-95"
                >
                  <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="m15 18-6-6 6-6"/>
                  </svg>
                </button>
                <button
                  type="button"
                  id="qbn-guia-next"
                  aria-label="Siguientes opciones"
                  class="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-emerald-950/85 text-white transition hover:border-yellow-300 hover:bg-emerald-900 hover:text-yellow-300 active:scale-95"
                >
                  <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Pista horizontal deslizable (una card visible + asomo de la siguiente en móvil) -->
          <div class="mx-auto mt-6 max-w-7xl">
            <div
              id="qbn-guia-track"
              class="qbn-no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pt-12 pb-4 scroll-smooth sm:gap-5 sm:px-8 lg:px-12"
              role="region"
              aria-label="Carrusel horizontal de Guía Rápida"
            >
              ${GUIA_RAPIDA_ITEMS.map(
                (item) => `
                  <article class="group relative flex w-[76vw] max-w-[265px] shrink-0 snap-center flex-col items-center sm:w-[245px] md:w-[255px]">
                    <!-- Animalito encima de la card apuntando hacia abajo -->
                    <div class="absolute -top-11 z-20 flex flex-col items-center transition-transform duration-200 group-hover:-translate-y-1" aria-hidden="true">
                      <div class="rounded-full border border-white/40 bg-emerald-950/90 p-1 shadow-lg">
                        ${ANIMAL_SVGS[item.animal]}
                      </div>
                      <svg class="-mt-1 h-4 w-4 text-yellow-300 drop-shadow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>
                      </svg>
                    </div>

                    <!-- Card + Boton con hover provocativo tipo hero -->
                    <a
                      href="${safeHtml(item.href)}"
                      data-link
                      data-enter-qbn
                      class="flex h-full w-full flex-col items-center justify-between gap-4 rounded-[1.75rem] border-2 border-emerald-200/40 bg-white p-5 pt-11 text-center text-slate-950 shadow-[0_18px_36px_rgba(0,0,0,0.34)] transition-colors duration-200 hover:border-yellow-300"
                    >
                      <div class="flex flex-col items-center gap-2">
                        <span class="text-4xl leading-none" aria-hidden="true">${item.emoji}</span>
                        <h3 class="text-base font-black leading-snug text-slate-950">${safeHtml(item.label)}</h3>
                      </div>

                      <span class="qbn-quick-cta inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-yellow-300/80 bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-emerald-950 sm:text-sm">
                        <span>Ver ahora</span>
                        <svg class="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                        </svg>
                      </span>
                    </a>
                  </article>
                `
              ).join("")}
            </div>
            <p class="mt-1 px-4 text-center text-[11px] font-bold uppercase tracking-widest text-emerald-200/70 md:hidden">
              ← Desliza para ver más opciones →
            </p>
          </div>
        </section>

        <!-- =============================================================== -->
        <!-- SECCION 5B: ¿BUSCAS ALGO? (BUSCADOR EN VIVO + PEDIR A WHATSAPP) -->
        <!-- =============================================================== -->
        <section id="qbn-buscas-algo" class="px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div class="qbn-reveal mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-yellow-300/35 bg-gradient-to-br from-emerald-950/90 via-[#042f1a]/95 to-emerald-950/90 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:rounded-[2.5rem] sm:p-10">
            <div class="text-center">
              <span class="inline-flex items-center gap-2 rounded-full border border-emerald-300/35 bg-emerald-500/15 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-emerald-200 sm:text-xs">
                Directorio + Productos
              </span>
              <h2 class="mt-3 text-2xl font-black tracking-tight text-white sm:text-4xl">
                ¿Buscas <span class="text-yellow-300">algo</span>?
              </h2>
              <p class="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-emerald-100/85 sm:text-base">
                Activa el buscador para encontrar negocios y productos al instante en QBN Leticia, o pídelo directo por WhatsApp.
              </p>

              <!-- Botones principales: Activar buscador + Pedirlo -->
              <div class="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  id="qbn-toggle-search"
                  aria-expanded="false"
                  aria-controls="qbn-search-panel"
                  class="qbn-quick-cta inline-flex w-full items-center justify-center gap-2.5 rounded-full border-2 border-yellow-300/80 bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500 px-6 py-3.5 text-sm font-black text-emerald-950 sm:w-auto sm:text-base"
                >
                  <svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
                  </svg>
                  <span>Activar buscador</span>
                </button>

                <a
                  id="qbn-order-whatsapp"
                  href="https://wa.me/${WHATSAPP_SOPORTE}?text=${encodeURIComponent("Hola, estoy buscando un producto o negocio en QBN Leticia y quiero pedirlo.")}"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex w-full items-center justify-center gap-2.5 rounded-full border-2 border-white/25 bg-white/10 px-6 py-3.5 text-sm font-extrabold text-white transition hover:border-yellow-300 hover:bg-white/20 active:scale-[0.98] sm:w-auto sm:text-base"
                >
                  ${renderSocialIcon("whatsapp")}
                  <span>Pedirlo por WhatsApp</span>
                </a>
              </div>
            </div>

            <!-- Panel desplegable del buscador en vivo -->
            <div id="qbn-search-panel" class="mt-6 hidden border-t border-white/15 pt-6">
              <form id="qbn-live-search-form" class="flex flex-col gap-2.5 sm:flex-row">
                <div class="relative flex-1">
                  <svg class="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-emerald-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
                  </svg>
                  <input
                    id="qbn-live-search-input"
                    type="search"
                    placeholder="Ej: droguería, perfume, pizza, pan, helado..."
                    autocomplete="off"
                    class="w-full rounded-2xl border-2 border-emerald-200/40 bg-white py-3.5 pr-4 pl-12 text-sm font-semibold text-slate-950 placeholder:text-slate-400 focus:border-yellow-400 focus:outline-none sm:text-base"
                  />
                </div>
                <button
                  type="submit"
                  class="shrink-0 rounded-2xl bg-yellow-300 px-6 py-3.5 text-sm font-black text-emerald-950 transition hover:bg-yellow-200 active:scale-[0.98] sm:text-base"
                >
                  Buscar
                </button>
              </form>

              <!-- Sugerencias rápidas -->
              <div class="mt-3 flex flex-wrap items-center gap-2 text-xs">
                <span class="font-bold text-emerald-200/75">Sugerencias:</span>
                ${["droguería", "perfume", "pizza", "pan", "helado"].map(
                  (tag) => `<button type="button" data-qbn-suggest="${tag}" class="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-bold text-emerald-100 transition hover:border-yellow-300 hover:text-yellow-300">${tag}</button>`
                ).join("")}
              </div>

              <!-- Resultados en vivo -->
              <div id="qbn-live-search-results" class="mt-5 space-y-4"></div>
            </div>
          </div>
        </section>

        <!-- =============================================================== -->
        <!-- SECCION 6: PREGUNTAS FRECUENTES (FAQ)                           -->
        <!-- =============================================================== -->
        <section id="qbn-faq" class="px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div class="mx-auto max-w-4xl">
            <div class="qbn-reveal text-center">
              <span class="inline-block rounded-full border border-emerald-300/40 bg-emerald-900/75 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-emerald-200 sm:text-xs">
                Dudas comunes
              </span>
              <h2 class="mt-4 text-2xl font-black tracking-tight text-white sm:text-4xl">
                Preguntas <span class="text-yellow-300">frecuentes</span>
              </h2>
            </div>

            <div class="qbn-reveal qbn-reveal-delay-1 mt-8 space-y-3">
              ${FAQ_ITEMS.map(
                (faq, idx) => `
                  <details class="qbn-faq-item rounded-2xl border border-emerald-300/25 bg-emerald-950/80 p-4 text-white shadow-lg backdrop-blur-md transition open:border-yellow-300/50 sm:p-5" ${idx === 0 ? "open" : ""}>
                    <summary class="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-extrabold text-white sm:text-base">
                      <span>${safeHtml(faq.pregunta)}</span>
                      <svg class="qbn-faq-chevron h-5 w-5 shrink-0 text-yellow-300 transition-transform duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="m6 9 6 6 6-6"/>
                      </svg>
                    </summary>
                    <p class="mt-3 border-t border-white/10 pt-3 text-sm leading-relaxed text-emerald-100/90">
                      ${safeHtml(faq.respuesta)}
                    </p>
                  </details>
                `
              ).join("")}
            </div>
          </div>
        </section>

        <!-- =============================================================== -->
        <!-- SECCION 7: FOOTER (Contacto, Donaciones, PQRS, Soporte, Redes)  -->
        <!-- =============================================================== -->
        <footer id="qbn-prehome-footer" class="border-t border-emerald-300/20 bg-[#02170c]/95 px-4 pt-12 pb-12 text-emerald-100 backdrop-blur-md sm:px-8 lg:px-12">
          <div class="mx-auto max-w-6xl">
            <div class="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
              <!-- Columna 1: Identidad -->
              <div>
                <div class="flex items-center gap-2.5">
                  <span class="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 text-base font-black text-emerald-950">
                    :D
                  </span>
                  <span class="text-xl font-black tracking-tight text-white">
                    QBN Leticia<span class="text-yellow-300">.com</span>
                  </span>
                </div>
                <p class="mt-3 max-w-sm text-sm leading-relaxed text-emerald-100/80">
                  Una forma rápida y selvática de descubrir negocios, promociones y planes en Leticia, Tabatinga y Santa Rosa.
                </p>
              </div>

              <!-- Columna 2: Botones de contacto, donaciones, PQRS y soporte -->
              <div>
                <h3 class="text-sm font-black uppercase tracking-widest text-yellow-300">Contacto y apoyo</h3>
                <div class="mt-4 flex flex-col gap-2.5">
                  <a
                    href="https://wa.me/${WHATSAPP_SOPORTE}?text=${encodeURIComponent("Hola, quiero más información sobre QBN Leticia.")}"
                    target="_blank"
                    rel="noopener"
                    class="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-black text-emerald-950 transition hover:bg-emerald-400"
                  >
                    ${renderSocialIcon("whatsapp")}
                    Contactar para más información
                  </a>
                  <a
                    href="https://wa.me/${WHATSAPP_SOPORTE}?text=${encodeURIComponent("Hola, quiero hacer una donación para apoyar QBN Leticia.")}"
                    target="_blank"
                    rel="noopener"
                    class="inline-flex items-center justify-center gap-2 rounded-xl border border-yellow-300/45 bg-yellow-400/15 px-4 py-2.5 text-sm font-bold text-yellow-200 transition hover:bg-yellow-400/25"
                  >
                    <span>❤️</span>
                    Donaciones
                  </a>
                  <a
                    href="https://wa.me/${WHATSAPP_SOPORTE}?text=${encodeURIComponent("Hola, necesito soporte o quiero enviar una PQRS sobre QBN Leticia.")}"
                    target="_blank"
                    rel="noopener"
                    class="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/20"
                  >
                    <span>🛠️</span>
                    PQRS y Soporte
                  </a>
                </div>
              </div>

              <!-- Columna 3: Redes sociales y registro -->
              <div>
                <h3 class="text-sm font-black uppercase tracking-widest text-yellow-300">Redes sociales</h3>
                <div class="mt-4 flex flex-wrap gap-2.5">
                  ${SOCIAL_LINKS.map(
                    (soc) => `
                      <a
                        href="${safeHtml(soc.href)}"
                        target="_blank"
                        rel="noopener"
                        class="inline-flex items-center gap-2 rounded-xl border border-emerald-300/30 bg-emerald-950/90 px-3.5 py-2 text-xs font-bold text-emerald-100 transition hover:border-yellow-300 hover:text-yellow-300"
                      >
                        ${renderSocialIcon(soc.icon)}
                        <span>${safeHtml(soc.label)}</span>
                      </a>
                    `
                  ).join("")}
                </div>
                <a
                  href="https://registratunegocioqbn.netlify.app/how_to_start.html"
                  target="_blank"
                  rel="noopener"
                  class="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-300 hover:underline"
                >
                  + Publica tu negocio en QBN
                </a>
              </div>
            </div>

            <div class="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-center text-xs text-emerald-200/65 sm:flex-row sm:text-left">
              <span>MVP · Desarrollado por Selva TIC · Leticia, Amazonas</span>
              <span>© ${new Date().getFullYear()} QBN Leticia.com</span>
            </div>
          </div>
        </footer>
      </div>

      <!-- Boton flotante IR ARRIBA (SOLO visible cuando el usuario llega al footer) -->
      <button
        type="button"
        id="qbn-back-to-top"
        aria-label="Ir arriba"
        class="pointer-events-none fixed right-4 bottom-24 z-50 inline-flex items-center gap-2 rounded-full border-2 border-yellow-300 bg-emerald-600 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white opacity-0 shadow-[0_12px_28px_rgba(0,0,0,0.45)] translate-y-4 transition-all duration-300 hover:bg-emerald-500 active:scale-95 md:right-6 md:bottom-6 sm:text-sm"
      >
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m18 15-6-6-6 6"/>
        </svg>
        <span>Ir arriba</span>
      </button>

      <!-- Barra de navegacion inferior estilo App Movil (4 opciones) -->
      <nav
        aria-label="Navegación principal móvil"
        class="fixed bottom-0 left-0 right-0 z-40 border-t border-emerald-900/15 bg-white/95 px-2 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgba(2,6,23,0.12)] backdrop-blur-xl md:hidden"
      >
        <div class="mx-auto grid max-w-md grid-cols-4 items-center gap-1">
          <a href="/inicio" data-link data-enter-qbn class="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-bold text-slate-950 transition hover:bg-emerald-50 active:scale-95">
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
            </svg>
            <span>Inicio</span>
          </a>

          <a href="/descuentos" data-link data-enter-qbn class="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-semibold text-emerald-700 transition hover:bg-emerald-50 active:scale-95">
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span>Tienda</span>
          </a>

          <a href="/directorio" data-link data-enter-qbn class="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-semibold text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700 active:scale-95">
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
            <span>Directorio</span>
          </a>

          <a href="https://registratunegocioqbn.netlify.app/how_to_start.html" target="_blank" rel="noopener" class="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-bold text-emerald-700 transition hover:bg-emerald-50 active:scale-95">
            <span class="grid h-5 w-5 place-items-center rounded-full bg-emerald-600 text-white">
              <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 5v14" /><path d="M5 12h14" />
              </svg>
            </span>
            <span>Más</span>
          </a>
        </div>
      </nav>
    </div>
  `;
}

// ---------------------------------------------------------------------------
// 4. INICIALIZADOR
// ---------------------------------------------------------------------------
export function initPreHome() {
  if (typeof window.__qbnPreHomeCleanup === "function") {
    window.__qbnPreHomeCleanup();
  }

  const cleanupTasks = [];

  // A. Tracking de visita original
  document.querySelectorAll("[data-enter-qbn]").forEach((el) => {
    el.addEventListener("click", () => {
      localStorage.setItem("qbn_prehome_visto", "1");
    });
  });

  // B. Barra de progreso + Scroll Reveal
  const scrollBar = document.getElementById("qbn-scroll-bar");
  const updateScrollProgress = () => {
    if (!scrollBar) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / max));
    scrollBar.style.transform = `scaleX(${ratio})`;
  };
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();
  cleanupTasks.push(() => window.removeEventListener("scroll", updateScrollProgress));

  const revealEls = document.querySelectorAll("#qbn-prehome-root .qbn-reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
    cleanupTasks.push(() => io.disconnect());
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // C. Boton "Ir arriba" visible UNICAMENTE cuando el footer entra en pantalla
  const footerEl = document.getElementById("qbn-prehome-footer");
  const backToTopBtn = document.getElementById("qbn-back-to-top");
  if (footerEl && backToTopBtn) {
    const onBackTopClick = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    backToTopBtn.addEventListener("click", onBackTopClick);

    const toggleBackToTop = (show) => {
      if (show) {
        backToTopBtn.classList.remove("opacity-0", "pointer-events-none", "translate-y-4");
        backToTopBtn.classList.add("opacity-100", "pointer-events-auto", "translate-y-0");
      } else {
        backToTopBtn.classList.add("opacity-0", "pointer-events-none", "translate-y-4");
        backToTopBtn.classList.remove("opacity-100", "pointer-events-auto", "translate-y-0");
      }
    };

    if ("IntersectionObserver" in window) {
      const footerObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => toggleBackToTop(entry.isIntersecting));
        },
        { threshold: 0.1 }
      );
      footerObserver.observe(footerEl);
      cleanupTasks.push(() => footerObserver.disconnect());
    }

    cleanupTasks.push(() => backToTopBtn.removeEventListener("click", onBackTopClick));
  }

  // C2. Carrusel horizontal Guía Rápida (flechas solo tablet/desktop)
  const guiaTrack = document.getElementById("qbn-guia-track");
  const guiaPrev = document.getElementById("qbn-guia-prev");
  const guiaNext = document.getElementById("qbn-guia-next");
  if (guiaTrack) {
    const scrollByCard = (dir) => {
      const amount = Math.max(260, Math.round(guiaTrack.clientWidth * 0.7));
      guiaTrack.scrollBy({ left: dir * amount, behavior: "smooth" });
    };
    const onGuiaPrev = () => scrollByCard(-1);
    const onGuiaNext = () => scrollByCard(1);
    guiaPrev?.addEventListener("click", onGuiaPrev);
    guiaNext?.addEventListener("click", onGuiaNext);
    cleanupTasks.push(() => {
      guiaPrev?.removeEventListener("click", onGuiaPrev);
      guiaNext?.removeEventListener("click", onGuiaNext);
    });
  }

  // C3. Sección "¿Buscas algo?" (buscador en vivo en negocios + productos + WhatsApp)
  const toggleSearchBtn = document.getElementById("qbn-toggle-search");
  const searchPanel = document.getElementById("qbn-search-panel");
  const searchForm = document.getElementById("qbn-live-search-form");
  const searchInput = document.getElementById("qbn-live-search-input");
  const searchResults = document.getElementById("qbn-live-search-results");
  const orderWaBtn = document.getElementById("qbn-order-whatsapp");

  if (toggleSearchBtn && searchPanel && searchInput && searchResults) {
    const normalize = (str) =>
      String(str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    const updateWaLink = (rawQuery) => {
      if (!orderWaBtn) return;
      const msg = rawQuery
        ? `Hola, estoy buscando "${rawQuery}" en QBN Leticia y quiero pedirlo.`
        : "Hola, estoy buscando un producto o negocio en QBN Leticia y quiero pedirlo.";
      orderWaBtn.setAttribute("href", `https://wa.me/${WHATSAPP_SOPORTE}?text=${encodeURIComponent(msg)}`);
    };

    const runLiveSearch = (rawQuery) => {
      const cleanQuery = String(rawQuery || "").trim();
      const q = normalize(cleanQuery);
      updateWaLink(cleanQuery);

      if (!q) {
        searchResults.innerHTML = `
          <p class="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-center text-xs font-semibold text-emerald-100/80 sm:text-sm">
            Escribe lo que necesitas para buscar en ${negocios.length} negocios y ${promocionesOnline.length} productos.
          </p>`;
        return;
      }

      const matchedNegocios = (negocios || [])
        .filter((n) => {
          const haystack = normalize(
            `${n.nombre || ""} ${n.categoria || ""} ${n.descripcion || ""} ${(n.servicios || []).join(" ")}`
          );
          return haystack.includes(q);
        })
        .slice(0, 6);

      const matchedProductos = (promocionesOnline || [])
        .filter((prod) => {
          const haystack = normalize(
            `${prod["NOMBRE DEL PRODUCTO"] || ""} ${prod.Negocio || ""} ${prod.Categoria || ""}`
          );
          return haystack.includes(q);
        })
        .slice(0, 6);

      if (!matchedNegocios.length && !matchedProductos.length) {
        searchResults.innerHTML = `
          <div class="rounded-2xl border border-yellow-300/30 bg-black/25 p-5 text-center">
            <p class="text-sm font-bold text-white">No encontramos "${safeHtml(cleanQuery)}" en la lista rápida.</p>
            <p class="mt-1 text-xs text-emerald-100/80">Pídelo directamente por WhatsApp y te ayudamos a conseguirlo en Leticia.</p>
            <div class="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href="https://wa.me/${WHATSAPP_SOPORTE}?text=${encodeURIComponent(`Hola, estoy buscando "${cleanQuery}" en QBN Leticia y quiero pedirlo.`)}"
                target="_blank"
                rel="noopener"
                class="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-xs font-black text-emerald-950 transition hover:bg-emerald-400"
              >
                ${renderSocialIcon("whatsapp")} Pedir "${safeHtml(cleanQuery)}"
              </a>
              <a
                href="/directorio?q=${encodeURIComponent(cleanQuery)}"
                data-link
                data-enter-qbn
                class="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
              >
                Buscar en Directorio →
              </a>
            </div>
          </div>`;
        return;
      }

      const negociosHtml = matchedNegocios.length
        ? `
          <div>
            <h3 class="mb-2.5 text-xs font-black uppercase tracking-widest text-yellow-300">
              Negocios (${matchedNegocios.length})
            </h3>
            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              ${matchedNegocios
                .map(
                  (n) => `
                    <a
                      href="/negocio/${encodeURIComponent(n.slug)}"
                      data-link
                      data-enter-qbn
                      class="flex min-w-0 items-center gap-3 rounded-2xl border border-emerald-200/25 bg-white p-3 text-slate-950 shadow-sm transition hover:-translate-y-0.5 hover:border-yellow-300"
                    >
                      ${
                        n.logo || n.portada
                          ? `<img src="${safeHtml(n.logo || n.portada)}" alt="${safeHtml(n.nombre)}" loading="lazy" class="h-11 w-11 shrink-0 rounded-xl border border-slate-100 object-contain p-0.5" />`
                          : `<span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-100 text-lg font-black text-emerald-800">🏪</span>`
                      }
                      <div class="min-w-0 flex-1">
                        <span class="block truncate text-sm font-extrabold text-slate-950">${safeHtml(n.nombre)}</span>
                        <span class="block truncate text-xs text-slate-500">${safeHtml(n.categoria || "Negocio local")}</span>
                      </div>
                      <span class="shrink-0 text-xs font-black text-emerald-600">Ir →</span>
                    </a>
                  `
                )
                .join("")}
            </div>
          </div>`
        : "";

      const productosHtml = matchedProductos.length
        ? `
          <div>
            <h3 class="mb-2.5 text-xs font-black uppercase tracking-widest text-emerald-300">
              Productos en promo (${matchedProductos.length})
            </h3>
            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              ${matchedProductos
                .map(
                  (prod) => `
                    <a
                      href="/descuentos"
                      data-link
                      data-enter-qbn
                      class="flex min-w-0 items-center gap-3 rounded-2xl border border-emerald-200/25 bg-white p-3 text-slate-950 shadow-sm transition hover:-translate-y-0.5 hover:border-yellow-300"
                    >
                      ${
                        prod["URL IMAGEN"]
                          ? `<img src="${safeHtml(prod["URL IMAGEN"])}" alt="${safeHtml(prod["NOMBRE DEL PRODUCTO"])}" loading="lazy" class="h-11 w-11 shrink-0 rounded-xl border border-slate-100 object-cover" />`
                          : `<span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-100 text-lg">🏷️</span>`
                      }
                      <div class="min-w-0 flex-1">
                        <span class="block truncate text-xs font-extrabold text-slate-950 sm:text-sm">${safeHtml(prod["NOMBRE DEL PRODUCTO"] || "Producto")}</span>
                        <span class="block truncate text-[11px] text-slate-500">${safeHtml(prod.Negocio || "QBN Leticia")}</span>
                      </div>
                      <div class="shrink-0 text-right">
                        <span class="block text-xs font-black text-emerald-700">${safeHtml(prod.Precio_Final || "")}</span>
                        ${prod.Descuento ? `<span class="inline-block rounded-full bg-yellow-300 px-1.5 py-0.5 text-[9px] font-black text-emerald-950">-${safeHtml(prod.Descuento)}</span>` : ""}
                      </div>
                    </a>
                  `
                )
                .join("")}
            </div>
          </div>`
        : "";

      searchResults.innerHTML = `
        ${negociosHtml}
        ${productosHtml}
        <div class="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3">
          <a
            href="/directorio?q=${encodeURIComponent(cleanQuery)}"
            data-link
            data-enter-qbn
            class="text-xs font-bold text-yellow-300 hover:underline sm:text-sm"
          >
            Ver todos los resultados en el Directorio →
          </a>
          <a
            href="https://wa.me/${WHATSAPP_SOPORTE}?text=${encodeURIComponent(`Hola, encontré/busqué "${cleanQuery}" en QBN Leticia y quiero pedirlo.`)}"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 py-1.5 text-xs font-black text-emerald-950 transition hover:bg-emerald-400"
          >
            ${renderSocialIcon("whatsapp")} Pedirlo ahora
          </a>
        </div>
      `;

      searchResults.querySelectorAll("[data-enter-qbn]").forEach((el) => {
        el.addEventListener("click", () => localStorage.setItem("qbn_prehome_visto", "1"));
      });
    };

    const openPanel = () => {
      searchPanel.classList.remove("hidden");
      toggleSearchBtn.setAttribute("aria-expanded", "true");
      setTimeout(() => searchInput.focus(), 60);
      runLiveSearch(searchInput.value);
    };

    const onToggle = () => {
      const isHidden = searchPanel.classList.contains("hidden");
      if (isHidden) {
        openPanel();
      } else {
        searchPanel.classList.add("hidden");
        toggleSearchBtn.setAttribute("aria-expanded", "false");
      }
    };

    const onInput = () => runLiveSearch(searchInput.value);
    const onSubmit = (e) => {
      e.preventDefault();
      runLiveSearch(searchInput.value);
    };

    toggleSearchBtn.addEventListener("click", onToggle);
    searchInput.addEventListener("input", onInput);
    searchForm?.addEventListener("submit", onSubmit);

    searchPanel.querySelectorAll("[data-qbn-suggest]").forEach((btn) => {
      btn.addEventListener("click", () => {
        searchInput.value = btn.dataset.qbnSuggest || "";
        runLiveSearch(searchInput.value);
        searchInput.focus();
      });
    });

    cleanupTasks.push(() => {
      toggleSearchBtn.removeEventListener("click", onToggle);
      searchInput.removeEventListener("input", onInput);
      searchForm?.removeEventListener("submit", onSubmit);
    });
  }

  // D. Carrusel aleatorio con datos reales: Categoría -> Negocio -> Categoría -> Negocio
  const stage = document.getElementById("qbn-carousel-stage");
  const counterEl = document.getElementById("qbn-carousel-counter");
  const progressEl = document.getElementById("qbn-carousel-bar");
  const prevBtn = document.getElementById("qbn-prev-slide");
  const nextBtn = document.getElementById("qbn-next-slide");

  if (stage) {
    const slides = buildRealAlternatingSlides();
    let currentIndex = 0;
    let exitingIndex = -1;
    let autoplayTimer = null;
    let isPaused = false;

    if (slides.length > 0) {
      stage.innerHTML = slides
        .map(
          (item, idx) => `
            <a
              href="${safeHtml(item.href)}"
              data-link
              data-enter-qbn
              data-slide-idx="${idx}"
              data-pos="hidden"
              class="qbn-stack-card group flex flex-col justify-between overflow-hidden rounded-[1.75rem] border-2 border-white/25 bg-gradient-to-br ${item.accent} p-5 text-white shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:rounded-[2rem] sm:p-8"
            >
              <div class="flex items-start justify-between gap-3 sm:gap-4">
                <div class="min-w-0 flex-1">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="inline-block rounded-full ${item.badgeBg} px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest shadow-sm sm:px-3 sm:py-1 sm:text-[11px]">
                      ${safeHtml(item.etiqueta)}
                    </span>
                    ${
                      item.rating
                        ? `<span class="inline-flex items-center gap-1 rounded-full bg-black/25 px-2 py-0.5 text-[10px] font-bold text-yellow-300 sm:text-[11px]">★ ${safeHtml(item.rating)}</span>`
                        : ""
                    }
                  </div>
                  <p class="mt-2.5 text-base font-extrabold leading-snug text-white/95 sm:mt-3 sm:text-xl">
                    ${safeHtml(item.tituloArriba)}
                  </p>
                </div>
                ${renderSlideMedia(item)}
              </div>

              <div class="mt-4 min-w-0 sm:mt-6">
                <h3 class="truncate text-xl font-black tracking-tight text-white sm:text-3xl">
                  ${safeHtml(item.nombre)}
                </h3>
                <p class="qbn-clamp-2 mt-1.5 text-xs font-medium leading-relaxed text-white/90 sm:text-base">
                  ${safeHtml(item.subtitulo)}
                </p>
              </div>

              <div class="mt-4 flex items-center justify-between gap-2 border-t border-white/25 pt-3.5 sm:mt-6 sm:pt-4">
                <span class="inline-flex max-w-full items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-black text-emerald-950 shadow-md transition-transform duration-200 group-hover:scale-105 sm:px-4 sm:py-2 sm:text-sm">
                  <span class="truncate">${safeHtml(item.cta)}</span>
                  <svg class="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                  </svg>
                </span>
                <span class="shrink-0 text-[11px] font-bold uppercase tracking-widest text-white/80 sm:text-xs">
                  ${idx + 1} / ${slides.length}
                </span>
              </div>
            </a>
          `
        )
        .join("");

      const cardEls = Array.from(stage.querySelectorAll("[data-slide-idx]"));

      const renderPositions = () => {
        const len = slides.length;
        cardEls.forEach((el, i) => {
          const offset = (i - currentIndex + len) % len;
          if (i === exitingIndex) {
            el.setAttribute("data-pos", "exit");
          } else if (offset === 0) {
            el.setAttribute("data-pos", "0");
          } else if (offset === 1) {
            el.setAttribute("data-pos", "1");
          } else if (offset === 2) {
            el.setAttribute("data-pos", "2");
          } else {
            el.setAttribute("data-pos", "hidden");
          }
        });
        if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${len}`;
        if (progressEl) progressEl.style.width = `${Math.round(((currentIndex + 1) / len) * 100)}%`;
      };

      const goTo = (nextIdx) => {
        const len = slides.length;
        exitingIndex = currentIndex;
        currentIndex = (nextIdx + len) % len;
        renderPositions();
        setTimeout(() => {
          exitingIndex = -1;
          renderPositions();
        }, 620);
      };

      const startAutoplay = () => {
        if (autoplayTimer) clearInterval(autoplayTimer);
        autoplayTimer = setInterval(() => {
          if (!isPaused) goTo(currentIndex + 1);
        }, 3800);
      };

      renderPositions();
      startAutoplay();

      prevBtn?.addEventListener("click", () => {
        goTo(currentIndex - 1);
        startAutoplay();
      });
      nextBtn?.addEventListener("click", () => {
        goTo(currentIndex + 1);
        startAutoplay();
      });

      const onPause = () => { isPaused = true; };
      const onResume = () => { isPaused = false; };
      stage.addEventListener("mouseenter", onPause);
      stage.addEventListener("mouseleave", onResume);

      let touchStartX = 0;
      const onTouchStart = (e) => {
        touchStartX = e.touches[0].clientX;
        isPaused = true;
      };
      const onTouchEnd = (e) => {
        const delta = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(delta) > 42) {
          goTo(delta < 0 ? currentIndex + 1 : currentIndex - 1);
        }
        isPaused = false;
        startAutoplay();
      };
      stage.addEventListener("touchstart", onTouchStart, { passive: true });
      stage.addEventListener("touchend", onTouchEnd, { passive: true });

      stage.querySelectorAll("[data-enter-qbn]").forEach((el) => {
        el.addEventListener("click", () => {
          localStorage.setItem("qbn_prehome_visto", "1");
        });
      });

      cleanupTasks.push(() => {
        if (autoplayTimer) clearInterval(autoplayTimer);
        stage.removeEventListener("mouseenter", onPause);
        stage.removeEventListener("mouseleave", onResume);
        stage.removeEventListener("touchstart", onTouchStart);
        stage.removeEventListener("touchend", onTouchEnd);
      });
    }
  }

  // E. Escena 3D Amazónica con Three.js (frutas y comidas amazónicas, sin serpiente)
  initAmazonThreeScene(cleanupTasks);

  window.__qbnPreHomeCleanup = () => {
    cleanupTasks.forEach((fn) => {
      try {
        fn();
      } catch {
        // Ignorar errores de limpieza en navegación SPA
      }
    });
    window.__qbnPreHomeCleanup = null;
  };
}

// ---------------------------------------------------------------------------
// 5. ESCENA THREE.JS: LIANAS, LOROS, MONITO, FRUTAS Y COMIDAS AMAZÓNICAS
// ---------------------------------------------------------------------------
async function initAmazonThreeScene(cleanupTasks) {
  const canvas = document.getElementById("qbn-three-canvas");
  if (!canvas) return;

  let THREE;
  try {
    THREE = await import("https://unpkg.com/three@0.160.0/build/three.module.js");
  } catch {
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch {
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / Math.max(1, window.innerHeight),
    0.1,
    100
  );
  const updateCameraDistance = () => {
    const isMobile = window.innerWidth < 640;
    camera.position.set(0, 0, isMobile ? 14.5 : 12);
  };
  updateCameraDistance();

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  scene.add(new THREE.AmbientLight(0xd9f99d, 1.05));
  const sunLight = new THREE.DirectionalLight(0xfef08a, 1.35);
  sunLight.position.set(6, 10, 8);
  scene.add(sunLight);
  const rimLight = new THREE.DirectionalLight(0x34d399, 0.85);
  rimLight.position.set(-7, -4, 6);
  scene.add(rimLight);

  const vineMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.72, metalness: 0.05 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.55, side: THREE.DoubleSide });
  const leafDarkMat = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.65, side: THREE.DoubleSide });

  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, 0);
  leafShape.quadraticCurveTo(0.42, 0.25, 0.25, 0.85);
  leafShape.quadraticCurveTo(0, 1.15, -0.25, 0.85);
  leafShape.quadraticCurveTo(-0.42, 0.25, 0, 0);
  const leafGeo = new THREE.ShapeGeometry(leafShape);

  const vinesGroup = new THREE.Group();
  const vineConfigs = [
    { x: -7.2, drop: 7.8, sway: 0.04, speed: 0.7 },
    { x: -5.0, drop: 5.5, sway: 0.05, speed: 0.9 },
    { x: -3.1, drop: 3.0, sway: 0.03, speed: 0.8 },
    { x: 3.2, drop: 3.4, sway: 0.035, speed: 0.75 },
    { x: 5.2, drop: 5.8, sway: 0.05, speed: 0.85 },
    { x: 7.4, drop: 8.2, sway: 0.04, speed: 0.65 },
  ];

  const vineRefs = [];
  vineConfigs.forEach((cfg, idx) => {
    const pivot = new THREE.Group();
    pivot.position.set(cfg.x, 5.9, -1.8 + (idx % 2) * 0.8);

    const pts = [];
    for (let i = 0; i <= 6; i++) {
      const t = i / 6;
      pts.push(
        new THREE.Vector3(
          Math.sin(t * Math.PI * 2 + idx) * 0.32,
          -t * cfg.drop,
          Math.cos(t * Math.PI + idx) * 0.2
        )
      );
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    pivot.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.065, 8, false), vineMat));

    for (let h = 1; h <= 4; h++) {
      const pos = curve.getPoint(h / 5);
      const leaf = new THREE.Mesh(leafGeo, h % 2 === 0 ? leafMat : leafDarkMat);
      leaf.position.copy(pos);
      const side = h % 2 === 0 ? 1 : -1;
      leaf.rotation.set(0.25, side * 0.5, side * 1.15);
      leaf.scale.setScalar(0.75 + (h % 2) * 0.25);
      pivot.add(leaf);
    }

    vinesGroup.add(pivot);
    vineRefs.push({ pivot, ...cfg, phase: idx * 1.1 });
  });
  scene.add(vinesGroup);

  // Frutas y comidas de la selva amazónica
  const foodsGroup = new THREE.Group();
  const foodItems = [];
  const registerFood = (mesh, baseX, baseY, baseZ, speed, phase, amp = 0.28) => {
    mesh.position.set(baseX, baseY, baseZ);
    foodsGroup.add(mesh);
    foodItems.push({ mesh, baseX, baseY, baseZ, speed, phase, amp });
  };

  const createAcai = () => {
    const g = new THREE.Group();
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.55, 8), vineMat);
    stem.position.y = 0.35;
    g.add(stem);
    const berryMat = new THREE.MeshStandardMaterial({ color: 0x581c87, roughness: 0.25, metalness: 0.25 });
    [
      [0, 0.05, 0], [0.16, -0.05, 0.12], [-0.16, -0.05, 0.12],
      [0.14, -0.08, -0.13], [-0.14, -0.08, -0.13], [0, -0.22, 0.05],
      [0.11, -0.25, -0.08], [-0.1, -0.25, -0.08], [0, 0.18, 0.12],
    ].forEach(([x, y, z]) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 12), berryMat);
      b.position.set(x, y, z);
      g.add(b);
    });
    return g;
  };

  const createCopoazu = () => {
    const g = new THREE.Group();
    const pod = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.32, 0.42, 10, 18),
      new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.72 })
    );
    pod.rotation.z = 0.35;
    g.add(pod);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.3, 8), vineMat);
    stem.position.set(-0.18, 0.46, 0);
    stem.rotation.z = 0.35;
    g.add(stem);
    return g;
  };

  const createPineapple = () => {
    const g = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.SphereGeometry(0.38, 12, 10),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.55, flatShading: true })
    );
    body.scale.set(0.86, 1.25, 0.86);
    g.add(body);
    const crownMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.5 });
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const blade = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.52, 6), crownMat);
      blade.position.set(Math.cos(angle) * 0.12, 0.52, Math.sin(angle) * 0.12);
      blade.rotation.set(Math.sin(angle) * 0.35, 0, -Math.cos(angle) * 0.35);
      g.add(blade);
    }
    return g;
  };

  const createMango = () => {
    const g = new THREE.Group();
    const fruit = new THREE.Mesh(
      new THREE.SphereGeometry(0.34, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.38 })
    );
    fruit.scale.set(0.88, 1.22, 0.8);
    fruit.rotation.z = -0.35;
    g.add(fruit);
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.position.set(0.1, 0.36, 0);
    leaf.rotation.set(0.2, 0.2, -0.9);
    leaf.scale.setScalar(0.55);
    g.add(leaf);
    return g;
  };

  const createBanana = () => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.45, 0.25, 0),
      new THREE.Vector3(-0.15, -0.05, 0),
      new THREE.Vector3(0.2, -0.02, 0),
      new THREE.Vector3(0.5, 0.28, 0),
    ]);
    return new THREE.Mesh(
      new THREE.TubeGeometry(curve, 18, 0.12, 10, false),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.42 })
    );
  };

  const createCamuCamu = () => {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3, metalness: 0.1 });
    [[0, 0, 0], [0.22, -0.1, 0.1], [-0.2, -0.14, -0.08]].forEach(([x, y, z]) => {
      const f = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 14), mat);
      f.position.set(x, y, z);
      g.add(f);
    });
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.35, 8), vineMat);
    stem.position.set(0, 0.24, 0);
    g.add(stem);
    return g;
  };

  const createAmazonFish = () => {
    const g = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.22, 0.72, 10, 16),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.32, metalness: 0.3 })
    );
    body.rotation.z = Math.PI / 2;
    body.scale.set(0.85, 1, 0.55);
    g.add(body);
    const stripe = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.12, 0.5, 8, 12),
      new THREE.MeshStandardMaterial({ color: 0xfb923c, roughness: 0.35 })
    );
    stripe.rotation.z = Math.PI / 2;
    stripe.position.set(-0.08, -0.06, 0.06);
    g.add(stripe);
    const tail = new THREE.Mesh(
      new THREE.ConeGeometry(0.26, 0.42, 6),
      new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4 })
    );
    tail.rotation.z = -Math.PI / 2;
    tail.position.set(-0.68, 0, 0);
    g.add(tail);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), new THREE.MeshBasicMaterial({ color: 0x0f172a }));
    eye.position.set(0.42, 0.06, 0.14);
    g.add(eye);
    return g;
  };

  registerFood(createAcai(), -4.6, -2.5, 0.7, 0.85, 0.2);
  registerFood(createPineapple(), -2.1, -3.4, 0.6, 0.7, 1.3);
  registerFood(createAmazonFish(), 0.2, -3.6, 0.9, 0.55, 2.2, 0.22);
  registerFood(createMango(), 2.5, -3.25, 0.55, 0.78, 3.0);
  registerFood(createBanana(), 4.9, -2.6, 0.8, 0.9, 4.1);
  registerFood(createCopoazu(), -6.1, -0.3, -0.6, 0.62, 0.9);
  registerFood(createCamuCamu(), 6.1, -0.4, -0.5, 0.88, 2.6);
  scene.add(foodsGroup);

  function createMacaw(bodyColor, wingColor, beakColor) {
    const bird = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.32, 0.55, 8, 16),
      new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.45 })
    );
    bird.add(body);
    const wingGeo = new THREE.BoxGeometry(0.14, 0.62, 0.42);
    const wingMat = new THREE.MeshStandardMaterial({ color: wingColor, roughness: 0.4 });
    const leftWing = new THREE.Mesh(wingGeo, wingMat);
    leftWing.position.set(-0.34, -0.05, 0);
    leftWing.rotation.z = 0.25;
    const rightWing = leftWing.clone();
    rightWing.position.x = 0.34;
    rightWing.rotation.z = -0.25;
    bird.add(leftWing, rightWing);
    const beak = new THREE.Mesh(
      new THREE.ConeGeometry(0.14, 0.32, 8),
      new THREE.MeshStandardMaterial({ color: beakColor, roughness: 0.3 })
    );
    beak.position.set(0, 0.34, 0.32);
    beak.rotation.x = Math.PI / 2.2;
    bird.add(beak);
    const tail = new THREE.Mesh(
      new THREE.ConeGeometry(0.14, 0.9, 8),
      new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.45 })
    );
    tail.position.set(0, -0.82, -0.08);
    tail.rotation.x = Math.PI;
    bird.add(tail);
    return { bird, leftWing, rightWing };
  }

  const parrotLeftPivot = new THREE.Group();
  parrotLeftPivot.position.set(-5.6, 2.7, 0.2);
  const parrotLeft = createMacaw(0xef4444, 0xfacc15, 0x1f2937);
  parrotLeft.bird.rotation.set(0.15, 0.55, -0.15);
  parrotLeftPivot.add(parrotLeft.bird);
  scene.add(parrotLeftPivot);

  const parrotRightPivot = new THREE.Group();
  parrotRightPivot.position.set(5.8, 3.1, -0.2);
  const parrotRight = createMacaw(0x22c55e, 0xfacc15, 0xf97316);
  parrotRight.bird.rotation.set(0.12, -0.55, 0.15);
  parrotRightPivot.add(parrotRight.bird);
  scene.add(parrotRightPivot);

  const monkeyPivot = new THREE.Group();
  monkeyPivot.position.set(4.5, 4.9, 0.5);
  const monkeyMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.7 });
  const bellyMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.7 });
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.25, -0.55, 0),
    new THREE.Vector3(-0.15, -1.2, 0),
    new THREE.Vector3(0, -1.85, 0),
  ]);
  monkeyPivot.add(new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 18, 0.065, 8, false), monkeyMat));
  const monkeyBody = new THREE.Group();
  monkeyBody.position.set(0, -2.25, 0);
  monkeyBody.add(new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 16), monkeyMat));
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), monkeyMat);
  head.position.set(0, -0.52, 0.08);
  monkeyBody.add(head);
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.21, 14, 14), bellyMat);
  face.position.set(0, -0.54, 0.25);
  monkeyBody.add(face);
  const earGeo = new THREE.SphereGeometry(0.11, 10, 10);
  const leftEar = new THREE.Mesh(earGeo, monkeyMat);
  leftEar.position.set(-0.32, -0.48, 0.04);
  const rightEar = leftEar.clone();
  rightEar.position.x = 0.32;
  monkeyBody.add(leftEar, rightEar);
  monkeyPivot.add(monkeyBody);
  scene.add(monkeyPivot);

  const fireflyCount = 65;
  const positions = new Float32Array(fireflyCount * 3);
  for (let i = 0; i < fireflyCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
  }
  const fireflyGeo = new THREE.BufferGeometry();
  fireflyGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const fireflies = new THREE.Points(
    fireflyGeo,
    new THREE.PointsMaterial({ color: 0xfde047, size: 0.12, transparent: true, opacity: 0.85 })
  );
  scene.add(fireflies);

  let mouseX = 0;
  let mouseY = 0;
  const onMouseMove = (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("mousemove", onMouseMove, { passive: true });

  const onResize = () => {
    camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    updateCameraDistance();
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  };
  window.addEventListener("resize", onResize);

  const clock = new THREE.Clock();
  let rafId = null;

  const animate = () => {
    rafId = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    const scrollRatio =
      window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    camera.position.x += (mouseX * 0.6 - camera.position.x) * 0.04;
    camera.position.y += (-mouseY * 0.3 - scrollRatio * 1.35 - camera.position.y) * 0.04;
    camera.lookAt(0, -scrollRatio * 1.05, 0);

    vineRefs.forEach((v) => {
      v.pivot.rotation.z = Math.sin(t * v.speed + v.phase) * v.sway;
    });

    foodItems.forEach(({ mesh, baseX, baseY, baseZ, speed, phase, amp }) => {
      mesh.position.y = baseY + Math.sin(t * speed + phase) * amp;
      mesh.position.x = baseX + Math.cos(t * (speed * 0.55) + phase) * 0.14;
      mesh.position.z = baseZ;
      mesh.rotation.y = Math.sin(t * 0.45 + phase) * 0.4;
      mesh.rotation.z = Math.cos(t * 0.35 + phase) * 0.12;
    });

    parrotLeftPivot.rotation.z = Math.sin(t * 0.85) * 0.09;
    parrotLeft.leftWing.rotation.z = 0.25 + Math.sin(t * 2.2) * 0.14;
    parrotLeft.rightWing.rotation.z = -0.25 - Math.sin(t * 2.2) * 0.14;

    parrotRightPivot.rotation.z = Math.cos(t * 0.75) * 0.09;
    parrotRight.leftWing.rotation.z = 0.25 + Math.cos(t * 2.0) * 0.12;
    parrotRight.rightWing.rotation.z = -0.25 - Math.cos(t * 2.0) * 0.12;

    monkeyPivot.rotation.z = Math.sin(t * 0.95) * 0.16;
    monkeyBody.rotation.y = Math.sin(t * 0.65) * 0.3;

    fireflies.rotation.y = t * 0.03;
    fireflies.position.y = Math.sin(t * 0.45) * 0.35;

    renderer.render(scene, camera);
  };

  animate();

  cleanupTasks.push(() => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("resize", onResize);
    renderer.dispose();
  });
}