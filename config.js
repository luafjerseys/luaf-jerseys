// Datos de LUAF Jerseys. Cambia solo lo que está después de los dos puntos.
window.LUAF = {
  // Número de WhatsApp con código de país y sin signos (52 es México).
  whatsapp: "526271322563",

  instagram: "luafjerseys_",

  // true muestra "Envío gratis" en el pedido y en el mensaje.
  envioGratis: true,

  // true esconde chamarras, sudaderas, conjuntos y pants. Con false vuelven a salir.
  ocultarRopa: true,

  // Precios en pesos (MXN). Con null la página muestra "Pide precio".
  precios: {
    nfl: 1200,           // jersey NFL de hombre
    nflMujer: 1200,      // jersey NFL de mujer
    nflJuvenil: 1200,    // jersey NFL juvenil
    jugador: 800,        // futbol, versión jugador
    fan: 800,            // futbol, versión fan
    retro: 800,          // futbol retro
    mujer: 800,          // futbol de mujer
    ninos: 800,          // futbol de niños
    ropa: null,          // chamarras, sudaderas, conjuntos y pants
    mangaLargaExtra: 100, // cuánto se suma si es manga larga
    dorsalExtra: 50      // cuánto se suma por nombre y número en futbol
  },

  // Precio especial para un producto, por su código. Ejemplo: { N001: 899, F0025: 750 }
  precioPorCodigo: {},

  // Códigos que ya no quieres mostrar. Ejemplo: ["N014", "F0102"]
  ocultar: []
};
