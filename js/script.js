/* ============================================================
   MiTienda — Fase 2: Interactividad con JavaScript
   Grupo 9 · Desarrollo de Aplicaciones Web (ISW-306)
   ============================================================ */

/* ---------- Funciones de validación ---------- */

// 1. Valida que un campo obligatorio no esté vacío.
//    Recibe el valor del campo y el nombre a mostrar en el mensaje.
function validarCampoObligatorio(valor, nombreCampo) {
  if (valor.trim() === "") {
    return "El campo " + nombreCampo + " es obligatorio.";
  }
  return "";
}

// 2. Valida el formato de un correo electrónico con una expresión regular.
function validarCorreo(correo) {
  var patron = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!patron.test(correo.trim())) {
    return "Escribe un correo válido (ej: nombre@ejemplo.com).";
  }
  return "";
}

// 3. Valida que el teléfono tenga el formato dominicano 809-000-0000
//    (también acepta 10 dígitos seguidos).
function validarTelefono(telefono) {
  var patron = /^(\d{3}-\d{3}-\d{4}|\d{10})$/;
  if (!patron.test(telefono.trim())) {
    return "Escribe un teléfono válido (ej: 809-000-0000).";
  }
  return "";
}

// 4. Muestra u oculta el mensaje de error de un campo en la página.
//    Recibe el id del campo y el mensaje ('' = sin error).
function mostrarError(idCampo, mensaje) {
  var campo = document.getElementById(idCampo);
  var error = document.getElementById("error-" + idCampo);
  if (!campo || !error) return;
  error.textContent = mensaje;
  if (mensaje !== "") {
    campo.classList.add("invalido");
  } else {
    campo.classList.remove("invalido");
  }
}

/* ---------- Validación del formulario de registro ---------- */

function validarFormulario(evento) {
  evento.preventDefault(); // no enviar hasta validar

  var nombre = document.getElementById("nombre").value;
  var correo = document.getElementById("correo").value;
  var telefono = document.getElementById("telefono").value;

  var errorNombre = validarCampoObligatorio(nombre, "Nombre completo");
  var errorCorreo = validarCampoObligatorio(correo, "Correo electrónico");
  if (errorCorreo === "") {
    errorCorreo = validarCorreo(correo);
  }
  var errorTelefono = validarCampoObligatorio(telefono, "Teléfono");
  if (errorTelefono === "") {
    errorTelefono = validarTelefono(telefono);
  }

  mostrarError("nombre", errorNombre);
  mostrarError("correo", errorCorreo);
  mostrarError("telefono", errorTelefono);

  var mensajeFinal = document.getElementById("mensaje-formulario");
  if (errorNombre === "" && errorCorreo === "" && errorTelefono === "") {
    mensajeFinal.textContent = "✅ ¡Gracias por registrarte, " + nombre.trim() + "! Pronto recibirás nuestras ofertas.";
    mensajeFinal.className = "exito";
    evento.target.reset();
  } else {
    mensajeFinal.textContent = "Revisa los campos marcados en rojo.";
    mensajeFinal.className = "error";
  }
}

/* ---------- Componente dinámico: filtro de búsqueda de productos ---------- */

var PRODUCTOS = [
  { nombre: "Camiseta deportiva", categoria: "Ropa", precio: 850 },
  { nombre: "Jeans clásicos", categoria: "Ropa", precio: 1950 },
  { nombre: "Audífonos inalámbricos", categoria: "Tecnología", precio: 2500 },
  { nombre: "Mouse gamer", categoria: "Tecnología", precio: 1200 },
  { nombre: "Juego de sábanas", categoria: "Hogar", precio: 1600 },
  { nombre: "Lámpara de escritorio", categoria: "Hogar", precio: 990 },
  { nombre: "Balón de baloncesto", categoria: "Deportes", precio: 1100 },
  { nombre: "Mancuernas 10 lb (par)", categoria: "Deportes", precio: 1750 },
  { nombre: "Teclado mecánico", categoria: "Tecnología", precio: 2800 },
  { nombre: "Monitor gamer", categoria: "Tecnología", precio: 12500 },
  { nombre: "Audífonos inalámbricos", categoria: "Tecnología", precio: 1500 },
  { nombre: "Cargador rápido USB-C", categoria: "Tecnología", precio: 800 },
  { nombre: "Teclado mecánico", categoria: "Tecnología", precio: 2800 },
  { nombre: "Mouse gamer", categoria: "Tecnología", precio: 1200 },
  { nombre: "Bocina Bluetooth", categoria: "Tecnología", precio: 1900 },
  { nombre: "Funda para celular", categoria: "Tecnología", precio: 350 },
  { nombre: "Cable HDMI", categoria: "Tecnología", precio: 450 },
  { nombre: "Memoria USB 64 GB", categoria: "Tecnología", precio: 600 },
  { nombre: "Power bank 10000 mAh", categoria: "Tecnología", precio: 1400 },
  { nombre: "Webcam HD", categoria: "Tecnología", precio: 1800 },
  { nombre: "Balón de fútbol", categoria: "Deportes", precio: 1100 },
  { nombre: "Guante de béisbol", categoria: "Deportes", precio: 2400 },
  { nombre: "Bate de béisbol", categoria: "Deportes", precio: 2100 },
  { nombre: "Pelota de baloncesto", categoria: "Deportes", precio: 1300 },
  { nombre: "Mancuernas 10 lb (par)", categoria: "Deportes", precio: 1600 },
  { nombre: "Cuerda para saltar", categoria: "Deportes", precio: 300 },
  { nombre: "Botella deportiva", categoria: "Deportes", precio: 450 },
  { nombre: "Guantes de gimnasio", categoria: "Deportes", precio: 700 },
  { nombre: "Tenis para correr", categoria: "Deportes", precio: 3500 },
  { nombre: "Colchoneta de yoga", categoria: "Deportes", precio: 950 },
  { nombre: "Camiseta deportiva", categoria: "Ropa", precio: 850 },
  { nombre: "Pantalón jogger", categoria: "Ropa", precio: 1200 },
  { nombre: "Short deportivo", categoria: "Ropa", precio: 550 },
  { nombre: "Gorra", categoria: "Ropa", precio: 400 },
  { nombre: "Hoodie", categoria: "Ropa", precio: 1800 },
  { nombre: "Jeans", categoria: "Ropa", precio: 1500 },
  { nombre: "Camisa de vestir", categoria: "Ropa", precio: 1300 },
  { nombre: "Vestido casual", categoria: "Ropa", precio: 1700 },
  { nombre: "Medias deportivas (3 pares)", categoria: "Ropa", precio: 350 },
  { nombre: "Chancletas", categoria: "Ropa", precio: 500 }
];

// 5. Filtra la lista de productos según el texto buscado
//    (coincide con el nombre o la categoría).
function filtrarProductos(texto, productos) {
  var busqueda = texto.trim().toLowerCase();
  if (busqueda === "") return productos;
  return productos.filter(function (p) {
    return p.nombre.toLowerCase().indexOf(busqueda) !== -1 ||
           p.categoria.toLowerCase().indexOf(busqueda) !== -1;
  });
}

// 6. Dibuja la lista de productos dentro del contenedor indicado.
function mostrarProductos(productos, idContenedor) {
  var contenedor = document.getElementById(idContenedor);
  if (!contenedor) return;
  contenedor.innerHTML = "";
  if (productos.length === 0) {
    contenedor.innerHTML = "<p class='sin-resultados'>No se encontraron productos para esa búsqueda.</p>";
    return;
  }
  productos.forEach(function (p) {
    var tarjeta = document.createElement("article");
    tarjeta.className = "producto";
    tarjeta.innerHTML =
      "<h3>" + p.nombre + "</h3>" +
      "<p class='categoria'>" + p.categoria + "</p>" +
      "<p class='precio'>RD$ " + p.precio.toLocaleString("es-DO") + "</p>";
    contenedor.appendChild(tarjeta);
  });
}

/* ---------- Conexión con las páginas ---------- */

document.addEventListener("DOMContentLoaded", function () {
  // Formulario (solo existe en formulario.html)
  var formulario = document.getElementById("form-registro");
  if (formulario) {
    formulario.addEventListener("submit", validarFormulario);
  }

  // Filtro de productos (solo existe en index.html)
  var buscador = document.getElementById("buscador");
  if (buscador) {
    mostrarProductos(PRODUCTOS, "lista-productos");
    buscador.addEventListener("input", function () {
      var resultado = filtrarProductos(buscador.value, PRODUCTOS);
      mostrarProductos(resultado, "lista-productos");
    });
  }
});
