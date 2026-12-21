const SETMORE_BASE = 'https://clinicadelaansiedad.setmore.com';

// Enlace de reserva con atribución por ubicación del CTA (utm_content),
// para poder medir en analítica qué botón convierte.
// Prueba 10/11/2026: los botones llevan a la página personal de Joan en Setmore
// (/joan, un paso menos). Para volver a la página general, dejar BOOKING_PATH = ''.
const BOOKING_PATH = '/joan';
export const bookingUrl = (ctaLocation: string) =>
  `${SETMORE_BASE}${BOOKING_PATH}?utm_source=web&utm_medium=cta&utm_content=${ctaLocation}`;

// Entrevista gratuita de 15 min (servicio de 0 € en Setmore, sin pago previo).
// Desde el 21/12/2026 es la puerta de entrada principal de toda la web.
const FREE_INTERVIEW_PATH = '/services/71ae0468-6a1e-4ec0-824a-1a4960bf9827';
export const freeInterviewUrl = (ctaLocation: string) =>
  `${SETMORE_BASE}${FREE_INTERVIEW_PATH}?utm_source=web&utm_medium=cta&utm_content=${ctaLocation}`;

// Compat: enlace genérico usado por páginas que aún no atribuyen ubicación.
export const BOOKING_URL = bookingUrl('general');

export const PHONE_NUMBER = '+34613916079';
export const PHONE_DISPLAY = '613 91 60 79';

export const WHATSAPP_NUMBER = '34613916079';
export const whatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// Ficha de Google (Clínica de la Ansiedad Catalunya, Canet de Mar).
// Fuente única: la web mostraba 130+, el schema 4,9/156 y ninguno coincidía con
// la ficha. Al actualizar, cambiar solo aquí. Comprobado el 13/09/2026: 5,0 (158).
export const GOOGLE_REVIEWS = {
  rating: '5,0',
  count: 159,
  // Enlace oficial a la ficha de Google Maps, facilitado por la clínica (27/10/2026).
  url: 'https://maps.app.goo.gl/ShS87qdy9zPTKJL4A',
} as const;

// Foto real de Joan Ramon Soto. El blog tiraba de i.pravatar.cc, un generador
// de caras aleatorias: mostraba a un desconocido firmando los artículos.
// Centralizada aquí porque al cambiarla hay que renombrar el fichero (si no,
// la caché del navegador sigue sirviendo la anterior).
export const AUTHOR_PHOTO = '/images/joanramonsotoimagenweb.webp';

// Perfiles oficiales de la clínica en redes sociales (pie de página y schema "sameAs").
export const SOCIAL_LINKS = {
    googleMaps: 'https://maps.app.goo.gl/ShS87qdy9zPTKJL4A',
    instagram: 'https://www.instagram.com/clinicadelansietatcatalunya/',
    tiktok: 'https://www.tiktok.com/@clinica.de.la.ansiedad',
    facebook: 'https://www.facebook.com/share/19fRNjVM1V/',
    linkedin: 'https://www.linkedin.com/in/joan-ramon-soto-388450424/',
} as const;
