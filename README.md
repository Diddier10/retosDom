# retosDom
# Retos de JavaScript - Manipulación del DOM

## Descripción del proyecto

Este proyecto reúne 15 ejercicios prácticos desarrollados con HTML, CSS y JavaScript, con el propósito de fortalecer los conocimientos en programación frontend, especialmente en la manipulación del DOM, manejo de eventos, validaciones, funciones, arrays y objetos.

Cada ejercicio plantea una funcionalidad específica que permite aplicar los conceptos aprendidos mediante pequeñas aplicaciones interactivas.

## Tecnologías utilizadas

- **HTML5:** estructura de las páginas.
- **CSS3:** estilos de los ejercicios que lo requieren.
- **JavaScript:** lógica, eventos y manipulación del DOM.
- **Tailwind CSS:** framework utilizado para los estilos del ejercicio 15.

---

## Ejercicios desarrollados

### Ejercicio 1. Saludo personalizado

**Objetivo:** capturar el nombre ingresado por el usuario y mostrar un saludo personalizado en la misma página.

**Funcionalidades:**
- Capturar el nombre mediante un input.
- Mostrar un saludo al presionar un botón.
- Validar que el campo no esté vacío.
- Mostrar un mensaje cuando no se ingrese un nombre.

**Conceptos trabajados:** eventos `click`, propiedad `value`, `textContent`, condicionales y manipulación del DOM.

### Ejercicio 2. Contador de clics

**Objetivo:** crear un contador que aumente o reinicie su valor mediante botones.

**Funcionalidades:**
- Iniciar el contador en cero.
- Incrementar el valor con cada clic.
- Reiniciar el contador.
- Cambiar el color del número al llegar a 10 clics.

**Conceptos trabajados:** variables, operadores de incremento, eventos `click`, condicionales y manipulación de clases CSS.

### Ejercicio 3. Vista previa de texto

**Objetivo:** mostrar en tiempo real el texto que escribe el usuario.

**Funcionalidades:**
- Capturar el contenido de un input o textarea.
- Actualizar una vista previa mientras se escribe.
- Reflejar los cambios y eliminaciones de caracteres inmediatamente.

**Conceptos trabajados:** evento `input`, propiedad `value` y actualización dinámica mediante `textContent`.

### Ejercicio 4. Cambiador de color

**Objetivo:** modificar el color de fondo de una tarjeta según la opción seleccionada.

**Funcionalidades:**
- Mostrar una tarjeta con título y descripción.
- Seleccionar entre los colores azul, verde, amarillo y rosa.
- Cambiar el fondo inmediatamente al seleccionar una opción.
- Mantener el contenido de la tarjeta sin modificaciones.

**Conceptos trabajados:** elemento `select`, evento `change`, propiedad `value` y manipulación de estilos del DOM.

### Ejercicio 5. Mensaje al presionar Enter

**Objetivo:** mostrar una tarea cuando el usuario presiona la tecla Enter.

**Funcionalidades:**
- Capturar una tarea mediante un input.
- Detectar cuándo se presiona Enter.
- Mostrar un mensaje con la tarea ingresada.
- Limpiar el campo después de mostrar el resultado.

**Conceptos trabajados:** eventos de teclado, `keydown`, propiedad `key`, condicionales y propiedad `value`.

### Ejercicio 6. Calculadora de IMC

**Objetivo:** calcular el índice de masa corporal utilizando el peso y la estatura ingresados.

**Funcionalidades:**
- Capturar el peso en kilogramos.
- Capturar la estatura en metros.
- Validar que los campos contengan datos numéricos.
- Calcular el resultado mediante la fórmula establecida.
- Mostrar el resultado en pantalla.

**Conceptos trabajados:** operaciones matemáticas, `Number()`, validaciones, condicionales, eventos `click` y manipulación del DOM.

### Ejercicio 7. Verificador de contraseña

**Objetivo:** mostrar un mensaje que indique la fortaleza de una contraseña según su longitud.

**Funcionalidades:**
- Detectar los cambios en el campo de contraseña.
- Validar la cantidad de caracteres.
- Mostrar mensajes de acuerdo con la longitud.
- Cambiar el color del mensaje según el resultado.

**Conceptos trabajados:** eventos `input`, propiedad `value`, propiedad `length`, condicionales y manipulación de clases CSS.

### Ejercicio 8. Lista de compras

**Objetivo:** permitir agregar productos a una lista de compras.

**Funcionalidades:**
- Registrar productos mediante un campo de texto.
- Validar que el campo no esté vacío.
- Agregar elementos dinámicamente a una lista.
- Limpiar el campo después de agregar un producto.

**Conceptos trabajados:** eventos `click`, `trim()`, `createElement()`, `appendChild()` y `textContent`.

### Ejercicio 9. Tarjeta de perfil en tiempo real

**Objetivo:** crear una tarjeta de perfil que se actualice mientras el usuario escribe información.

**Funcionalidades:**
- Capturar nombre y profesión.
- Actualizar los datos en pantalla en tiempo real.
- Cambiar la imagen del perfil mediante una dirección URL.

**Conceptos trabajados:** eventos `input`, manipulación del DOM, propiedades `value`, `textContent` y `src`.

### Ejercicio 10. Semáforo interactivo

**Objetivo:** representar un semáforo cuyos estados cambian mediante botones.

**Funcionalidades:**
- Encender la luz roja, amarilla o verde.
- Apagar las demás luces al seleccionar una nueva.
- Mostrar un mensaje según el estado seleccionado.

**Conceptos trabajados:** eventos `click`, funciones, `classList.add()` y `classList.remove()`.

### Ejercicio 11. Validación de formulario de registro

**Objetivo:** validar la información ingresada por un usuario antes de completar un registro.

**Funcionalidades:**
- Validar campos obligatorios.
- Comprobar que el correo contenga el carácter `@`.
- Verificar que la edad sea de al menos 18 años.
- Mostrar mensajes de error y confirmación.
- Evitar que el formulario recargue la página.

**Conceptos trabajados:** eventos `submit`, `preventDefault()`, `trim()`, `includes()`, conversión de datos y condicionales.

### Ejercicio 12. Generador de tablas de multiplicar

**Objetivo:** generar la tabla de multiplicar de un número ingresado por el usuario.

**Funcionalidades:**
- Capturar un número.
- Validar que el valor ingresado sea válido.
- Generar las operaciones del 1 al 10.
- Mostrar los resultados en una tabla.
- Limpiar los resultados anteriores antes de generar una nueva tabla.

**Conceptos trabajados:** ciclos `for`, `Number()`, `Number.isFinite()`, `createElement()`, `innerHTML` y `appendChild()`.

### Ejercicio 13. Galería de imágenes

**Objetivo:** crear una galería interactiva que permita cambiar una imagen principal mediante miniaturas.

**Funcionalidades:**
- Mostrar una imagen principal.
- Seleccionar imágenes mediante miniaturas.
- Actualizar el título de acuerdo con la imagen seleccionada.
- Diferenciar visualmente la miniatura activa.

**Conceptos trabajados:** `querySelectorAll()`, `forEach()`, eventos `click`, `querySelector()`, `dataset` y manipulación de clases.

### Ejercicio 14. Calculadora de presupuesto

**Objetivo:** desarrollar una aplicación para administrar un presupuesto y registrar gastos.

**Funcionalidades:**
- Establecer un presupuesto inicial.
- Registrar gastos con nombre y valor.
- Mostrar el total de gastos.
- Calcular el dinero restante.
- Mostrar una alerta cuando los gastos superen el presupuesto.
- Actualizar el resumen cada vez que se agrega un gasto.

**Conceptos trabajados:** arrays, objetos, `push()`, funciones, condicionales, `toLocaleString()` y manipulación dinámica del DOM.

### Ejercicio 15. Gestor de tareas con estado

**Objetivo:** desarrollar una aplicación para registrar, organizar y completar tareas según su prioridad.

**Funcionalidades:**
- Registrar tareas con nombre y prioridad: baja, media o alta.
- Mostrar las tareas en una lista.
- Completar tareas sin eliminarlas del registro.
- Mostrar un contador de tareas pendientes.
- Eliminar tareas.
- Filtrar tareas pendientes, completadas o mostrar todas.
- Mostrar información adicional al pasar el cursor sobre una tarea.

**Tecnologías y conceptos trabajados:**

- HTML5 para la estructura.
- Tailwind CSS para el diseño y los estilos responsivos.
- JavaScript para la lógica y manipulación del DOM.
- Arrays de objetos para almacenar las tareas.
- `push()` para agregar tareas.
- `filter()` para filtrar y eliminar tareas.
- `find()` para localizar una tarea por su identificador.
- `forEach()` para recorrer colecciones.
- `dataset` para identificar las tareas.
- `classList` para modificar los estilos dinámicamente.
- Delegación de eventos para gestionar las acciones de los botones.

**Implementación:** los estilos se trabajaron con Tailwind CSS mediante CDN y la lógica se desarrolló en un archivo independiente `script.js`.

---

## Incidentes y dificultades técnicas

### Problema con los commits y la autenticación de GitHub

Durante el desarrollo se presentó un inconveniente al intentar subir los cambios del repositorio a GitHub.
#### Nota sobre el historial de commits
Durante la organización del proyecto local se detectó un repositorio Git anidado (`retosDom/retosDom/.git`) que duplicaba la estructura de carpetas de los ejercicios. Al unificar los archivos de los ejercicios 1 al 10 en el directorio raíz y sincronizar la rama principal (`main`) mediante `git push --force`, el historial de commits individuales de los ejercicios 1 al 8 fue reemplazado por este estado consolidado, conservando íntegramente todo el código desarrollado.
