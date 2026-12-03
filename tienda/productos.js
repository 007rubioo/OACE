// Configuración de la tienda. Cambia aquí nombre, precios, variantes y fechas.
const TIENDA = {
  marca: "Nevia", // nombre provisional: comprueba que esté libre en la OEPM antes de usarlo
  envioGratisDesde: 0, // 0 = envío gratis siempre
  // Último día para pedir y recibir a tiempo (ajústalo a los plazos reales de tu proveedor).
  // Cuando pasa la fecha de Navidad, la barra superior cuenta los días hasta Reyes.
  fechaLimiteNavidad: "2026-12-15T23:59:59",
  fechaLimiteReyes: "2027-01-01T23:59:59",

  // ---- PAGOS REALES (Stripe Payment Links) ----
  // Crea en Stripe un enlace de pago por pack y pégalo aquí. En cuanto haya
  // al menos uno, la web pasa a "modo venta": el botón dice "Comprar ahora" y
  // lleva directo al pago (sin carrito ni cuenta obligatoria). El efecto elegido
  // llega a Stripe en el campo client_reference_id del pago.
  enlacesPago: {
    1: "", // p. ej. "https://buy.stripe.com/xxxxxxxx"
    2: "",
    3: "",
  },

  // ---- PÍXEL DE META (Facebook/Instagram Ads) ----
  // Pega aquí el ID de tu píxel. Solo se carga si el visitante acepta las cookies.
  metaPixelId: "",

  // ---- FOTOS REALES ----
  // Sube tus fotos a tienda/img/ y pon aquí sus rutas. Si está vacío se usa la ilustración.
  fotos: [
    // "img/proyector-1.jpg",
    // "img/proyector-2.jpg",
  ],

  // ---- DATOS LEGALES (obligatorios por la LSSI) ----
  empresa: {
    titular: "[TU NOMBRE O RAZÓN SOCIAL]",
    nif: "[NIF/CIF]",
    direccion: "[DIRECCIÓN FISCAL COMPLETA]",
    email: "[EMAIL DE CONTACTO]",
  },
};

const PRODUCTO = {
  id: "proyector-nieve",
  nombre: "Proyector de nieve Nevia",
  subtitulo: "Convierte tu fachada o tu salón en una noche nevada en 1 minuto. Sin escaleras y sin desenredar luces.",
  precio: 27.95, // precio de 1 unidad
  // Variantes = efecto de luz. "tono" y "brillo" colorean los copos de la ilustración;
  // "muestra" es el círculo que se ve para elegir.
  variantes: [
    { id: "blanco", nombre: "Copos blancos", tono: "#ffffff", brillo: "#e6f0ff", sombra: "#bcd6ff",
      muestra: "radial-gradient(circle, #ffffff 35%, #cfe0f7 100%)" },
    { id: "hielo", nombre: "Blanco y azul hielo", tono: "#ffffff", brillo: "#7cc4ff", sombra: "#5ab0ff",
      muestra: "conic-gradient(#ffffff 0 50%, #7cc4ff 50% 100%)" },
    { id: "color", nombre: "Multicolor", tono: "#ffd166", brillo: "#ff7aa2", sombra: "#7cd992",
      muestra: "conic-gradient(#ffd166 0 33%, #ff7aa2 33% 66%, #7cd992 66% 100%)" },
  ],
  // Precio final de cada pack (IVA incluido). El ahorro se calcula solo.
  packs: [
    { unidades: 1, etiqueta: "1 proyector", precio: 27.95 },
    { unidades: 2, etiqueta: "2 proyectores", precio: 44.95, nota: "Fachada + jardín, o uno para regalar" },
    { unidades: 3, etiqueta: "3 proyectores", precio: 59.95, nota: "Para cubrir toda la casa" },
  ],
  incluye: "Proyector LED con estaca para jardín y base para suelo, mando a distancia con temporizador, adaptador de corriente con cable largo e instrucciones en español.",
};
