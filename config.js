// Datos de LUAF Jerseys. Cambia solo lo que está después de los dos puntos.
window.LUAF = {
  // Número de WhatsApp con código de país y sin signos (52 es México).
  whatsapp: "526141010064",

  instagram: "luafjerseys_",

  // Historias destacadas de Instagram con testimonios (el id sale en el enlace de la destacada).
  testimonios: [
    { nombre: "Clientes", id: "18111571606481406" },
    { nombre: "Clientes 2", id: "18494746873115446" }
  ],

  // true muestra "Envío gratis" en el pedido y en el mensaje.
  envioGratis: true,

  // Tiempos de entrega. Salen en la portada, en cada jersey y en el pedido.
  entregas: {
    envio: "7 a 10 días hábiles",
    inmediata: "Chihuahua, Chihuahua"
  },

  // true esconde chamarras, sudaderas, conjuntos y pants. Con false vuelven a salir.
  ocultarRopa: true,

  // Precios en pesos (MXN). Con null la página muestra "Pide precio".
  precios: {
    nfl: 1199,           // jersey NFL de hombre
    nflMujer: 1199,      // jersey NFL de mujer
    nflJuvenil: 1199,    // jersey NFL juvenil
    nba: 999,            // jersey NBA
    jugador: 799,        // futbol, versión jugador
    fan: 799,            // futbol, versión fan
    retro: 799,          // futbol retro
    mujer: 799,          // futbol de mujer
    ninos: 799,          // futbol de niños
    ropa: null,          // chamarras, sudaderas, conjuntos y pants
    mangaLargaExtra: 100, // cuánto se suma si es manga larga
    dorsalExtra: 50      // cuánto se suma por nombre y número en futbol
  },

  // Descuento de NFL: desde cuántos jerseys aplica y cuánto baja cada uno.
  // Con porJersey: 0 se quita el descuento (quita también su promoción de abajo).
  descuentoNfl: { desde: 2, porJersey: 50 },

  // Promociones que pasan en la portada, en este orden (después de la primera).
  // "jerseys" son 3 códigos. "fondo" puede ser "azul" o "negro".
  // Para poner un flyer en imagen: { imagen: "promos/mi-flyer.jpg", imagenPc: "promos/mi-flyer-pc.jpg", descripcion: "Qué dice el flyer", boton: "Ver NFL", liga: "#nfl" }
  promos: [
    {
      fondo: "azul",
      ceja: "Oferta",
      titulo: "Lleva 2",
      resalta: "o más de NFL",
      etiqueta: "Cada jersey baja $50",
      texto: "El descuento se aplica solo en tu pedido.",
      sello: "-$50",
      boton: "Ver NFL",
      liga: "#nfl",
      jerseys: ["N018", "N099", "N058"]  // izquierda, derecha y centro
    },
    {
      cancha: true,  // flyer de NBA con cancha y balón; lleva 5 jerseys. {nba} pone el precio de arriba
      ceja: "Nuevo en LUAF",
      titulo: "Ya llegó",
      resalta: "la NBA",
      etiqueta: "Todos a {nba}",
      texto: "Estrellas de hoy y leyendas, de la S a la 3XL. Envío gratis a todo México.",
      boton: "Ver NBA",
      liga: "#nba",
      jerseys: ["B001", "B020", "B015", "B044", "B010"]
    },
    {
      lusox: true,  // flyer con el estilo de LUSOX; los precios salen de "lusox", abajo
      titulo: "Pisa firme.",
      texto: "Calcetas antiderrapantes para futbol. Envío gratis a todo México.",
      boton: "Elegir mis pares",
      liga: "#lusox"
    },
    {
      fondo: "negro",
      ceja: "NFL, NBA y futbol",
      titulo: "Envío gratis",
      resalta: "a todo México",
      etiqueta: "En todos los jerseys",
      texto: "Llega en alrededor de 7 a 10 días hábiles. En Chihuahua, Chihuahua, la entrega es inmediata.",
      mapa: true,
      boton: "Ver jerseys",
      liga: "#catalogo",
      jerseys: ["N007", "F0217", "F1082"]
    }
  ],

  // Calcetas LUSOX: precio total por 1, 2 y 3 pares, y puntos de entrega.
  // Con lusox: null se esconde el apartado.
  lusox: {
    precios: { 1: 89, 2: 150, 3: 199 },
    entregas: "Ángel (Centro) y Alsuper Reliz"
  },

  // Portada: categorías con foto. "foto" es el código de un jersey.
  categorias: [
    { nombre: "NFL", liga: "#nfl", foto: "N080" },
    { nombre: "NBA", liga: "#nba", foto: "B001" },
    { nombre: "Liga MX", liga: "#liga-mx", foto: "F0671" },
    { nombre: "Selecciones", liga: "#selecciones", foto: "F1341" },
    { nombre: "Retro", liga: "#retro", foto: "F1888" }
  ],

  // Portada: filas de jerseys. Pon 3 códigos en cada una.
  filas: [
    { titulo: "NFL", texto: "Mahomes, McCaffrey, CeeDee Lamb y más. Lleva 2 o más y cada uno baja $50.", liga: "#nfl", jerseys: ["N051", "N091", "N020"] },
    { titulo: "NBA", texto: "Luka, Curry, Wembanyama y leyendas como Jordan y Kobe. Tallas S a 3XL, pide tu talla regular.", liga: "#nba", jerseys: ["B001", "B020", "B015"] },
    { titulo: "Liga MX", texto: "América, Chivas, Tigres y todos los demás, con los modelos de esta temporada.", liga: "#liga-mx", jerseys: ["F0001", "F0217", "F0540"] },
    { titulo: "Selecciones", texto: "México, Argentina, Brasil y más países, en versión fan y jugador.", liga: "#selecciones", jerseys: ["F1082", "F1337", "F1298"] },
    { titulo: "Clubes", resalta: "de Europa", texto: "El Olympiacos de la Hormiga, Real Madrid, Barcelona y otros grandes.", liga: "#europa", jerseys: ["F2304", "F1591", "F1700"] },
    { titulo: "Retro", texto: "Los jerseys que marcaron época.", liga: "#retro", jerseys: ["F1163", "F1692", "F1793"] }
  ],

  // Jerseys con la etiqueta "Nuevo". Pon sus códigos.
  nuevos: ["F2304"],

  // Precio especial para un producto, por su código. Ejemplo: { N001: 899, F0025: 750 }
  precioPorCodigo: { F2304: 799 },  // F2304: Hormiga #34, ya trae nombre y número

  // Códigos que ya no quieres mostrar. Ejemplo: ["N014", "F0102"]
  ocultar: ["F1809", "F1810", "F1811"]
};
