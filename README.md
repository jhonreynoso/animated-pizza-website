<div align="center">

# 🍕 Brasa

**Una página de pizzería que se mueve con el scroll. La pizza gira, la salsa cubre la pantalla y el queso se estira de verdad.**

Astro · TypeScript estricto · GSAP · Probada en computadora y celular

[Empieza aquí](#empieza-en-un-minuto) · [Hazla tuya](#hazla-tuya) · [Prompts](#prompts) · [Cómo funciona](#cómo-funciona) · [Código](#cómo-está-hecho-el-código) · [Publícala](#publícala)

<img src="screenshots/demo.webp" alt="Recorrido por la página Brasa" width="100%">

</div>

Es una página de ejemplo para una pizzería, hecha con Claude Code. Sirve también para donas, tortas, arepas o cualquier producto redondo. Aquí está todo: el código, las fotos y los prompts para hacer la tuya.

## Lo que trae

<table>
<tr>
<td width="50%"><img src="screenshots/1.jpg" alt="Portada"><br><b>Portada</b><br>La pizza gira hasta verse borrosa y se convierte en la siguiente, con una ola de salsa.</td>
<td width="50%"><img src="screenshots/2.jpg" alt="Carta"><br><b>Carta</b><br>El scroll mueve los paneles de lado y cada fondo se encoge en un círculo.</td>
</tr>
<tr>
<td width="50%"><img src="screenshots/3.jpg" alt="El corte"><br><b>El corte</b><br>Una porción sale y estira queso real hasta romperlo.</td>
<td width="50%"><img src="screenshots/4.jpg" alt="Arma la tuya"><br><b>Arma la tuya</b><br>Masa, salsa, queso y ocho toppings que caen uno por uno. El total cambia al instante.</td>
</tr>
<tr>
<td width="50%"><img src="screenshots/5.jpg" alt="El proceso"><br><b>El proceso</b><br>De la harina al horno de leña, en cinco pasos.</td>
<td width="50%"><img src="screenshots/6.jpg" alt="Antojos"><br><b>Antojos</b><br>Una lista gigante que cambia la pizza y el color.</td>
</tr>
</table>

**En el celular** cada sección se reacomoda:

<img src="screenshots/mobile.jpg" alt="La página Brasa en el celular" width="100%">

## Empieza en un minuto

Necesitas [Node.js](https://nodejs.org) 22.12 o más nuevo.

```bash
git clone https://github.com/jhonreynoso/animated-pizza-website.git
cd animated-pizza-website
npm install
npm run dev
```

Abre `http://localhost:4321`. Cada cambio que guardes se ve al instante.

## Hazla tuya

### El camino corto: que lo haga la IA

Abre [Claude Code](https://claude.com/claude-code) dentro de la carpeta, pega [este prompt](prompts/3-your-brand.md) y dale tu marca, tus productos y tus fotos.

### El camino manual

**1. Haz tus fotos.** Usa [los prompts de imágenes](prompts/1-images.md) en Gemini o ChatGPT. Las seis pizzas, la masa, la salsa y el queso deben tener **el mismo tamaño y el mismo centro**. Por eso se piden en el mismo chat, copiando la primera foto.

**2. Quítales el fondo.** Pon tus fotos con fondo blanco en una carpeta `mis-fotos` y ejecuta:

```bash
pip install pillow numpy scipy
python3 tools/remove_background.py mis-fotos src/assets/images/pizzas
```

El programa recorta un solo producto por foto, así que pide los ingredientes sueltos de uno en uno. Los ingredientes sueltos van en `src/assets/images/ingredients` y los toppings en `src/assets/images/toppings`. Copia ahí solo el archivo grande de cada uno.

Para el queso que se estira, parte de una foto sobre fondo **negro**:

```bash
pip install opencv-python-headless
python3 tools/cheese_frames.py foto-queso.jpg src/assets/images/cheese-strands.webp
```

**3. Cambia los datos.** Todo lo que se lee está en `src/data`. Los productos están en [`pizzas.ts`](src/data/pizzas.ts):

| Campo                                   | Qué es                                                                      |
| --------------------------------------- | --------------------------------------------------------------------------- |
| `id`                                    | Nombre de la foto en `src/assets/images/pizzas`: `ID.webp` e `ID-mini.webp` |
| `word`                                  | La palabra gigante detrás de la pizza. Mejor de 5 a 7 letras                |
| `name`, `description`, `price`, `facts` | Lo que se lee en la portada y en la carta                                   |
| `colors`                                | Fondo (`center` y `edge`), textos (`text`) y palabra gigante (`word`)       |
| `ingredients`                           | Las cuatro fotos que flotan alrededor                                       |
| `texture`                               | Textura del fondo: `marble`, `embers` o `smoke`, y cuánto se nota           |

Los precios de masas, salsas, quesos y toppings están en [`builder.ts`](src/data/builder.ts). El resto de los textos, en [`sections.ts`](src/data/sections.ts) y [`site.ts`](src/data/site.ts).

**4. Revísala en tu celular** antes de enseñarla.

## Prompts

| Prompt                                        | Para qué                                                 |
| --------------------------------------------- | -------------------------------------------------------- |
| [Imágenes](prompts/1-images.md)               | Hacer todas las fotos con la misma luz y el mismo ángulo |
| [Página desde cero](prompts/2-page.md)        | Pedir una página parecida, sección por sección           |
| [Adaptar a tu marca](prompts/3-your-brand.md) | Cambiar este código sin tocarlo tú                       |

## Cómo funciona

<details>
<summary><b>La pizza que se transforma</b></summary>

Antes de empezar, el código promedia cada foto en 18 ángulos y guarda una copia borrosa. Durante el giro muestra esa copia, y a mitad de vuelta cambia una pizza por otra. Como todas miden lo mismo, no se nota el salto.

</details>

<details>
<summary><b>La ola de salsa</b></summary>

Es un círculo cuyo borde se deforma con tres ondas de distinto tamaño. Se pinta en un `canvas` y crece desde la pizza.

</details>

<details>
<summary><b>El queso</b></summary>

Es una foto sobre fondo negro. `tools/cheese_frames.py` la convierte en 18 cuadros en los que los hilos se afinan y se rompen. La página los pinta columna por columna, desde el borde del hueco hasta el borde de la porción.

</details>

<details>
<summary><b>La porción</b></summary>

No hay una foto extra: es la misma pizza dos veces, recortada con `clip-path`.

</details>

<details>
<summary><b>Los toppings</b></summary>

Se reparten como las semillas de un girasol, para que queden parejos sin verse en fila.

</details>

Si alguien tiene activado "reducir movimiento" en su equipo, la página muestra todo el contenido sin las animaciones.

## Cómo está hecho el código

Cada sección es un componente de [Astro](https://astro.build) con su HTML y sus estilos. El navegador recibe el HTML ya hecho y solo descarga el JavaScript de las animaciones.

```text
src/
  pages/        La página: solo une las secciones
  layouts/      Metadatos, tipografías y precarga
  components/   Una carpeta por sección
  data/         Productos, precios y textos, con tipos
  scripts/      Una carpeta por comportamiento
  assets/       Las fotos
  styles/       Variables y estilos generales
tests/          Pruebas en el navegador
tools/          Quitar el fondo y crear los cuadros del queso
prompts/        Los prompts, listos para copiar
```

| Comando            | Qué hace                                               |
| ------------------ | ------------------------------------------------------ |
| `npm run dev`      | Abre la página mientras trabajas                       |
| `npm run build`    | Revisa los tipos y crea la versión final en `dist/`    |
| `npm run check`    | Formato, ESLint, Stylelint, tipos y pruebas unitarias  |
| `npm run test:e2e` | Pruebas en el navegador, con revisión de accesibilidad |

La primera vez, instala el navegador de las pruebas con `npx playwright install chromium`. GitHub repite todas las revisiones en cada cambio.

## Publícala

**Con GitHub Pages:**

1. Entra a **Settings**, luego a **Pages**, y en **Source** elige **GitHub Actions**.
2. Entra a **Actions**, abre **Deploy to GitHub Pages** y presiona **Run workflow**.

Con una cuenta gratis, el repositorio debe ser público.

**Con Netlify:** corre `npm run build` y arrastra la carpeta `dist` a [Netlify Drop](https://app.netlify.com/drop).

## Si algo no sale bien

| Problema                            | Solución                                                                                                       |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| La página avisa que falta una foto  | Revisa que el archivo esté en `src/assets/images` y se llame igual que en los datos, con las mismas minúsculas |
| Queda sombra alrededor del producto | Agrega `--color 48` al comando que quita el fondo                                                              |
| El recorte se come un borde claro   | Agrega `--color 16`                                                                                            |
| La palabra gigante no cabe          | Usa una más corta                                                                                              |

## Antes de usarla con un cliente

- El armador suma, pero no cobra ni envía nada. Conéctalo a WhatsApp o a tu sistema de pedidos.
- La marca, los textos y los precios son inventados. Cámbialos todos.
- Usa fotos reales del negocio cuando las tengas. Una foto de IA no debe prometer un plato distinto al que se sirve.

## Más páginas como esta

- 🍊 [Pulpa, una barra de jugos](https://github.com/jhonreynoso/animated-juice-bar-website)
- 🍝 [Sugo, un restaurante de pasta](https://github.com/jhonreynoso/animated-pasta-restaurant-website)

## Créditos

Hecha por [@jhonreynoso.ai](https://www.instagram.com/jhonreynoso.ai/) con Claude Code. Las fotos se generaron con Gemini. Está construida con [Astro](https://astro.build) y las animaciones usan [GSAP](https://gsap.com), que tiene [su propia licencia](https://gsap.com/standard-license).
