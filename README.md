# tienda-virtual


<img width="2880" height="1430" alt="image" src="https://github.com/user-attachments/assets/7997f63d-ce2c-4752-abed-a1d415344bc0" />


<img width="2880" height="1430" alt="image" src="https://github.com/user-attachments/assets/c34b86ed-4af1-40b8-a2b0-e0dda4486059" />

**MiTienda** — proyecto grupal de la materia Desarrollo de Aplicaciones Web (ISW-306), Grupo 9.

## Fase 2 — Interactividad con JavaScript

En esta fase el sitio se volvió dinámico con JavaScript ejecutado en el navegador, en el archivo externo `js/script.js` enlazado a las dos páginas con `<script defer>`.

### Validación del formulario de registro (`formulario.html`)

- Campos obligatorios: nombre, correo y teléfono.
- Formato del correo validado con expresión regular (`usuario@dominio.ext`).
- Teléfono en formato `809-000-0000` o diez dígitos seguidos.
- Los mensajes de error aparecen debajo de cada campo y el campo inválido se marca con borde rojo.
- Si todos los datos son correctos, se muestra un mensaje de éxito personalizado y el formulario se limpia.

### Componente dinámico: filtro de búsqueda de productos (`index.html`)

- Ocho productos se dibujan en pantalla desde un arreglo de JavaScript (nombre, categoría y precio en RD$).
- Al escribir en el buscador, la lista se filtra al instante por nombre o categoría.
- Si no hay coincidencias se muestra un aviso.
- Las tarjetas tienen efecto al pasar el cursor (borde naranja, sombra y elevación suave).

### Funciones de `js/script.js`

| Función | Qué hace |
|---|---|
| `validarCampoObligatorio(valor, nombreCampo)` | Revisa que el campo no esté vacío |
| `validarCorreo(correo)` | Valida el formato del correo con expresión regular |
| `validarTelefono(telefono)` | Acepta `809-000-0000` o diez dígitos |
| `mostrarError(idCampo, mensaje)` | Pinta o limpia el mensaje de error del campo |
| `filtrarProductos(texto, productos)` | Filtra los productos por nombre o categoría |
| `mostrarProductos(productos, idContenedor)` | Dibuja las tarjetas de productos en la página |

## Cómo verlo

Abrir `index.html` en el navegador (no requiere servidor). El formulario está en `formulario.html`.

> El trabajo de esta fase está en la rama `fase-2-javascript`.
