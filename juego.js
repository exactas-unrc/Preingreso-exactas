// EJERCICIOS INTERACTIVOS
// En el .md:
//   - [ ] opción      -> para marcar ([x] marca las correctas)
//   - Grado: [[4]]    -> para escribir (entre [[ ]] va la respuesta)

// Deja las respuestas en un formato comparable: "1,5" = "1.5" y "3/2" = "1.5"
function leer(texto) {
  var limpio = texto.replace(/\s/g, '').replace(/−/g, '-').replace(/,/g, '.');
  var partes = limpio.split('/');
  var numero = partes.length === 2 ? partes[0] / partes[1] : Number(limpio);
  return limpio !== '' && !isNaN(numero) ? String(numero) : limpio.toLowerCase();
}

function armarJuego() {

  // 1. Mirar cada lista de la página
  document.querySelectorAll('.markdown-section ul').forEach(function (lista) {

    // 2. Cambiar cada [[respuesta]] por un casillero para escribir
    if (lista.textContent.includes('[[')) {
      lista.innerHTML = lista.innerHTML.replace(/\[\[(.*?)\]\]/g,
        '<input type="text" size="6" data-respuesta="$1">');
    }

    var casillas = Array.from(lista.querySelectorAll('input[type=checkbox]'));
    var campos = Array.from(lista.querySelectorAll('input[data-respuesta]'));

    // 3. Recordar cuáles son las casillas correctas y borrar las marcas
    var correctas = casillas.map(function (casilla) { return casilla.checked; });
    if (!correctas.includes(true) && campos.length === 0) return; // no es una pregunta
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
    boton.onclick = function () {
      var acerto = casillas.every(function (casilla, i) {
        return casilla.checked === correctas[i];
      });
      campos.forEach(function (campo) {
        var bien = leer(campo.value) === leer(campo.dataset.respuesta);
        campo.style.border = '2px solid ' + (bien ? 'green' : '#a21d1a');
        if (!bien) acerto = false;
      });

      if (!acerto) {
        mensaje.textContent = '❌ Todavía no. Probá otra vez.';
        return;
      }
      mensaje.textContent = '✅ ¡Correcto!';
    };
  });
}

// Avisarle a Docsify que arme el juego cada vez que muestra una página
window.$docsify.plugins = (window.$docsify.plugins || []).concat(function (hook) {
  hook.doneEach(armarJuego);
});
