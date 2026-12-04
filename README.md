# Prototipo: reservas de turismo comunitario

Prototipo web de tres pantallas para la práctica **«Mi primer prototipo»** de Análisis y Diseño de Sistemas I (capítulo 14, Interacción humano-computadora).

> Todos los datos son **ficticios**. El prototipo no guarda información ni realiza reservas reales.

## Proceso representado

Una agencia de turismo comunitario del lago Titicaca ofrece una excursión de un día con capacidad conocida (20 personas por salida). El viajero informa su nombre, teléfono, fecha y cantidad de personas; el sistema consulta los cupos, registra la solicitud y entrega una confirmación con número de reserva.

Fuera del alcance: pagos, hospedaje, cambios de itinerario y transporte.

## Usuario, tarea y dificultades

| Aspecto | Descripción |
|---|---|
| Usuario | Viajero o viajera que reserva desde su teléfono, con poca experiencia digital. |
| Tarea | Elegir una fecha con cupos, completar sus datos y recibir un número de reserva. |
| Dificultades posibles | No saber cuántos cupos quedan; equivocarse al escribir el teléfono; no saber qué campos son obligatorios; dudar si la reserva quedó registrada; pantalla pequeña y toques imprecisos. |

## Pantallas

Los bocetos están en [`bocetos.png`](bocetos.png).

![Bocetos de las tres pantallas](bocetos.png)

1. **Inicio:** nombre del sistema, fechas con cupos disponibles y botón *Reservar* por fecha.
2. **Formulario:** nombre, teléfono, fecha y cantidad de personas, con validación y mensajes junto a cada campo.
3. **Confirmación:** mensaje de solicitud recibida, número de reserva, resumen y botón para volver al inicio.

## Principios de HCI aplicados

1. **Usabilidad (orientación y navegación clara).** Cada pantalla indica «Paso X de 3», tiene un título visible y un botón evidente para continuar o volver. El usuario siempre sabe dónde está y qué puede hacer.
2. **Retroalimentación y recuperación de errores.** Los campos obligatorios se marcan con *, los ejemplos aparecen en cada campo y los mensajes de error se muestran junto al campo con problema (y el foco pasa a él) para corregirlo sin perder lo escrito. La confirmación muestra un número de reserva y un resumen.
3. **Accesibilidad.** Etiquetas asociadas a cada campo, contraste alto, botones de al menos 44 px de alto, foco visible con teclado, idioma `es`, mensajes anunciados con `aria-live` y diseño que se adapta al teléfono.

## Prueba con otro grupo y observaciones

Se compartió el enlace con otro grupo y se les pidió: *«Reserve 3 cupos para el sábado 12 de diciembre»*. Registraron dos observaciones (también guardadas como *Issues*):

| N.º | Observación | Estado |
|---|---|---|
| 1 | Al pulsar *Reservar* en una fecha, el formulario volvía a pedir la fecha. La persona dudó si su elección se había guardado. | **Corregida** (versión 2) |
| 2 | El mensaje «No hay suficientes cupos» no indica cuántos cupos quedan; hay que volver al inicio para verlo. | Pendiente para una próxima versión |

## Mejora realizada

Ahora la fecha elegida en la pantalla de inicio llega **preseleccionada** al formulario. Así se reduce el esfuerzo del usuario y se evita la duda sobre si su elección se guardó (principio de retroalimentación y eficiencia). Los cambios están en `script.js`, en el commit *«Preselecciona la fecha elegida en el formulario de reserva»*.

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Estructura de las tres pantallas |
| `styles.css` | Estilos y diseño adaptable |
| `script.js` | Navegación, validación y simulación de la reserva |
| `bocetos.png` | Bocetos de las tres pantallas |

## Cómo verlo

Abra el enlace de GitHub Pages del repositorio, o descargue los archivos y abra `index.html` en un navegador.

## Vocabulario

- **Repositorio:** espacio del proyecto con sus archivos e historial.
- **Commit:** registro de un cambio con un mensaje descriptivo.
- **GitHub Pages:** publicación del prototipo para abrirlo en el navegador.
- **Issue:** registro de una observación o solicitud de mejora.
