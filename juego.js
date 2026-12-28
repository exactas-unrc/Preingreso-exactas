// JUEGO CON PUNTAJE
// En el .md, una lista con "- [ ]" es una pregunta y "[x]" marca las correctas.

function armarJuego() {
  var puntos = 0;

  // 1. Mirar cada lista de la página
  document.querySelectorAll('.markdown-section ul').forEach(function (lista) {
    var casillas = Array.from(lista.querySelectorAll('input[type=checkbox]'));

    // 2. Recordar cuáles son las correctas
    var correctas = casillas.map(function (casilla) { return casilla.checked; });
    if (!correctas.includes(true)) return; // no es una pregunta

    // 3. Borrar las marcas para que el estudiante responda
    casillas.forEach(function (casilla) {
      casilla.checked = false;
      casilla.disabled = false;
    });

    // 4. Agregar el botón y el mensaje debajo de la lista
    var boton = document.createElement('button');
    var mensaje = document.createElement('p');
    boton.textContent = 'Verificar';
    lista.after(boton, mensaje);

    // 5. Corregir al tocar el botón
    var intentos = 0;
    boton.onclick = function () {
      intentos = intentos + 1;
      var acerto = casillas.every(function (casilla, i) {
        return casilla.checked === correctas[i];
      });

      if (!acerto) {
        mensaje.textContent = '❌ Todavía no. Probá otra vez.';
        return;
      }
      if (intentos === 1) puntos = puntos + 1; // solo al primer intento
      boton.disabled = true;
      mensaje.textContent = '✅ ¡Correcto! Puntaje: ' + puntos;
    };
  });
}

// Avisarle a Docsify que arme el juego cada vez que muestra una página
window.$docsify.plugins = (window.$docsify.plugins || []).concat(function (hook) {
  hook.doneEach(armarJuego);
});
