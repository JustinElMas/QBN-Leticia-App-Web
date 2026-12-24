export const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
    "arrow-up": `<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>`,
    "x": `<path d="M18 6 6 18"/><path d="m6 6 12 12"/>`,
    "chevron-left": `<path d="m15 18-6-6 6-6"/>`,
    "chevron-right": `<path d="m9 18 6-6-6-6"/>`,
  }[char]));

export const icon = (name, size = 18, cls = "") =>
  `<i data-lucide="${name}" width="${size}" height="${size}" class="${cls}"></i>`;

export const getBusinessBySlug = (businesses, slug) =>
  businesses.find((business) => business.slug === slug);

export const whatsappUrl = (number, message = "Hola, vi tu negocio en el directorio :D Vengo de QBN Leticia.") =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

