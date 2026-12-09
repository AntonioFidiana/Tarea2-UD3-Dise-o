# Olivar de la Sierra · Práctica UD3 (accesibilidad de una tienda online)

Nombre y apellidos: Antonio Ortega Navarro

## Enlaces

- Repositorio: https://github.com/AntonioFidiana/Tarea2-UD3-Dise-o.git
- Página publicada (GitHub Pages): ""

## 1. Las 15 mejoras

Rellena una fila por cada mejora que apliques. En «Dónde» indica el fichero y el elemento (por ejemplo, `index.html`, etiqueta `<html>`). En «Por qué» explica el problema y a qué usuarios afecta, con tus palabras.

| Nº | Dónde | Qué he cambiado | Criterio WCAG (nº y nivel) | Por qué (problema y a quién ayuda) |
|----|-------|-----------------|----------------------------|-------------------------------------|
| 1  | `index.html`, `<html>` | Añadí `lang="es"`. | 3.1.1 Idioma de la página (A) | Sin idioma, el lector de pantalla puede leer la web con acento extranjero. Ayuda a personas ciegas. |
| 2  | `index.html`, `<title>` | Puse el título `Olivar de la Sierra · Aceite de oliva virgen extra`. | 2.4.2 Titulado de páginas (A) | Si el título está vacío o es genérico, no se sabe qué página es en la pestaña. Ayuda a todos y a quien usa lector de pantalla. |
| 3  | `index.html`, `<img>` | Puse `alt` en el logo y productos, y `alt=""` en la foto del hero. | 1.1.1 Contenido no textual (A) | Sin `alt`, quien no ve las fotos no sabe qué muestran; `alt=""` evita leer fotos de adorno. Ayuda a personas ciegas. |
| 4  | `index.html`, estructura | Cambié los `<div>` por `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` y `<footer>`, y arreglé los enlaces del menú. | 1.3.1 Información y relaciones (A) | Antes todo eran `<div>` y el menú no llevaba a ningún sitio. Ayuda a moverse rápido con lector de pantalla y teclado. |
| 5  | `index.html`, títulos | Puse `<h1>` al título principal, `<h2>` a las secciones y `<h3>` a los productos. | 1.3.1 (A) y 2.4.6 (AA) | Faltaba un `<h1>` y había `<h4>` antes que `<h2>`. Ordenarlos ayuda a entender el índice de la página con lector de pantalla. |
| 6  | `index.html` y `estilos.css` | Añadí el enlace "Saltar al contenido principal" al principio del `<body>`. | 2.4.1 Evitar bloques (A) | Sin esto, quien usa solo teclado tiene que pasar por todo el menú cada vez. Ayuda a usuarios de teclado. |
| 7  | `index.html`, enlaces | Cambié "haz clic aquí" por un texto claro y diferencié los tres "Más información" con `.sr-only`. | 2.4.4 Propósito de los enlaces (A) | Leer "haz clic aquí" o tres "Más información" sueltos no dice a dónde llevan. Ayuda a quien usa lector de pantalla. |
| 8  | `estilos.css`, colores | Oscurecí enlaces, precios, bordes y puse texto oscuro en los botones amarillos. | 1.4.3 Contraste mínimo (AA) | Había textos muy claros (como blanco sobre amarillo) que costaba leer. Ayuda a personas con baja visión o daltonismo. |
| 9  | `estilos.css`, `:focus-visible` | Arreglé el foco y puse un borde oscuro grueso al tabular. | 2.4.7 Foco visible (AA) | Antes no se veía dónde estabas al pulsar `Tab`. Ayuda a quienes navegan sin ratón. |
| 10 | `index.html` y `estilos.css` | Cerré la comilla del `viewport` y pasé los tamaños de letra de `px` a `rem`. | 1.4.4 Cambio de tamaño del texto (AA) | Con tamaños fijos, al hacer zoom al 200 % el texto no crece bien o se corta. Ayuda a personas con baja visión. |
| 11 | `estilos.css`, diseño | Quité los anchos fijos, usé Flexbox con `wrap` y añadí una media query para móvil. | 1.4.10 Reajuste / Reflow (AA) | Al ampliar al 400 % o verla en 320 px salía scroll hacia los lados. Ayuda a usuarios de móvil y con baja visión. |
| 12 | `index.html`, tabla | Añadí `<caption>`, `<thead>`, `<tbody>` y cambié los encabezados de `<td>` a `<th>` con `scope`. | 1.3.1 Información y relaciones (A) | Sin `<th>`, el lector de pantalla lee datos sueltos sin decir qué zona o columna es. Ayuda a personas ciegas. |
| 13 | `index.html`, botones | Cambié los `<div onclick>` de carrito y envío por `<button>` de verdad. | 2.1.1 Teclado (A) y 4.1.2 (A) | Un `<div>` no se puede pulsar con teclado ni se anuncia como botón. Ayuda a usuarios de teclado y lector de pantalla. |
| 14 | `index.html`, formulario | Añadí `<label>` a cada campo, puse `type="email"` y `type="tel"` y marqué los obligatorios. | 3.3.2 Etiquetas (A) y 1.3.1 (A) | El `placeholder` desaparece al escribir y no basta para nombrar un campo. Ayuda a todos y a quien usa lector de pantalla. |
| 15 | `index.html`, `estilos.css` y `script.js` | Puse un botón para pausar el banner animado y respeté `prefers-reduced-motion`. | 2.2.2 Pausar, detener, ocultar (A) | El texto moviéndose sin parar distrae y puede marear a algunas personas. Ayuda a gente sensible al movimiento. |

## 2. Retos extra (opcional)

| Reto | Qué he hecho | Criterio WCAG | Por qué |
|------|--------------|---------------|---------|
| A | Puse `aria-live="polite"` en el carrito y mejoré el JS del formulario para validar el `@`, mostrar textos de error claros y llevar el foco al primer fallo. | 4.1.3 (AA), 3.3.1 (A) y 1.4.1 (A) | Antes solo ponía el borde rojo y un `alert()` genérico. Ahora quien no ve los colores o usa lector sabe qué falló y cuándo cambia el carrito. |
| B | Añadí `autocomplete` en el formulario y desactivé la animación del banner si el sistema pide menos movimiento. | 1.3.5 (AA) y 2.3.3 (AAA) | Hace más fácil rellenar el formulario sin escribir tanto y evita animaciones molestas. |

## 3. Auditoría automática (antes y después)

Herramienta utilizada (axe DevTools, WAVE o Lighthouse): Lighthouse (Chrome DevTools)

- Resultado **antes** de mis cambios (nº de errores o puntuación): *(Anotar tras captura `capturas/antes.png`)*
- Resultado **después** de mis cambios: *(Anotar tras captura `capturas/despues.png`)*
- Problemas que la herramienta **no** detectó y que encontraste tú (indica cuáles y cómo los encontraste):
  - **Enlaces rotos y poco claros:** los del menú iban a `#` y había enlaces como "haz clic aquí" o varios "Más información". Lo vi mirando el HTML y probándolos.
  - **Falta del enlace para saltar el menú:** me di cuenta al empezar a pulsar `Tab` y ver que pasaba por todo el menú.
  - **Sentido de los `alt`:** la herramienta mira si hay `alt`, pero no si describe bien la foto o si es de adorno. Lo revisé a mano.
  - **Botones hechos con `<div>`:** probando solo con el teclado vi que no se podía llegar ni pulsar los botones del carrito y enviar.
  - **Scroll lateral al hacer zoom y banner sin pausa:** lo vi al poner el zoom al 400 % y probar la vista de 320 px.

## 4. Pruebas manuales

(Marca con una X lo que has comprobado y anota qué has visto.)

- [x] Recorrer la página solo con el teclado (Tab, Mayús+Tab, Enter y Espacio): Al primer `Tab` sale el enlace para saltar al contenido. El foco se ve bien en todo y todos los enlaces y botones se pueden activar con `Enter` y `Espacio`.
- [x] Ampliar la página al 200 % y a 400 % (ancho equivalente de 320 px): Al 200 % el texto crece sin cortarse. Al 400 % (320 px) todo se apila en una columna y no aparece scroll horizontal.
- [x] Probar el formulario con errores (vacío y con un correo sin @): No deja enviarlo, muestra debajo de cada campo qué falta o si el correo no lleva `@` y lleva el foco al primer campo con error.
- [x] Escuchar la página con un lector de pantalla (Orca en Linux, NVDA en Windows) durante al menos un minuto: Lee en español, avisa bien de las secciones, títulos, columnas de la tabla, campos del formulario y cuando se suma un producto al carrito.

## 5. Reflexión

1. ¿Qué mejora crees que beneficia a más tipos de usuarios? Razónalo:
   El **contraste de colores y hacer la web responsive**. No solo ayuda a personas con problemas de vista o daltonismo, sino también a gente mayor, a quien entra desde un móvil pequeño o a cualquiera que esté leyendo la pantalla en la calle con mucho sol.

2. ¿Por qué un `<div onclick="...">` no equivale a un `<button>`? Pon al menos tres diferencias:
   - Con un `<button>` puedes llegar usando `Tab` y pulsarlo con `Enter` o `Espacio`; con un `<div>` no.
   - El lector de pantalla avisa de que un `<button>` se puede pulsar, mientras que un `<div>` lo trata como texto normal.
   - Un `<button type="submit">` envía formularios solo y permite usar `disabled` para desactivarlo, cosa que un `<div>` no trae hecha.

3. ¿Qué no puede detectar una herramienta automática y por qué sigue siendo necesaria la revisión manual?
   Las herramientas solo revisan reglas básicas del código, pero no entienden si la página es cómoda de usar de verdad. No saben si un `alt` está bien explicado, si un enlace tiene sentido fuera de su frase, si el foco se ve bien o si el diseño se rompe al hacer zoom. Por eso hay que probarla siempre a mano con teclado, zoom y lector de pantalla.

4. ¿Qué nivel de conformidad WCAG (A, AA o AAA) crees que cumple ahora la página? ¿Qué más comprobarías para afirmarlo?
   Ahora cumple el **nivel AA** (cubre todo lo básico del nivel A y el contraste, foco y reajuste del AA). No llega a AAA porque pide contrastes mucho más altos (7:1) y reglas más estrictas. Para estar seguro del todo, pasaría el HTML por el validador del W3C y revisaría que en móvil los botones tengan buen tamaño para pulsarlos con el dedo y que no falle nada al cambiar el espaciado del texto.
