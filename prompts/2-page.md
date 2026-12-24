# Prompt para hacer una página como Brasa

Cambia lo que está en MAYÚSCULAS, pégalo en Claude Code y pon tus fotos en `src/assets/images/`.

```text
Actúa como diseñador web y desarrollador front-end. Construye una página larga y animada para mi marca MARCA, que vende PRODUCTO REDONDO (pizzas, donas, tortas, hamburguesas).

IMÁGENES
En src/assets/images/ tengo NÚMERO fotos del producto visto desde arriba, todas del mismo tamaño y con fondo transparente. También las capas para armarlo (base, salsa, queso), ingredientes sueltos, toppings, una foto vertical del HORNO y cheese-strands.webp, que son 18 cuadros de queso real rompiéndose. Úsalas sin deformarlas. No dibujes comida ni líquidos con código. Si te falta una foto y tienes un generador conectado, dime primero cuánto cuesta y espera mi aprobación.

TECNOLOGÍA
Astro con TypeScript estricto y GSAP con ScrollTrigger, instalados con npm. Sin React ni otros frameworks de interfaz.
- Un componente .astro por sección, con su HTML y sus estilos. La página solo los une.
- Los productos y los textos en src/data, con tipos, para que yo pueda cambiarlos sin tocar lo demás.
- Las animaciones en src/scripts, un módulo por comportamiento. Separa los cálculos puros de lo que toca la pantalla.
- Nombres de código en inglés, sin innerHTML, sin any y sin números mágicos.
- ESLint, Stylelint, Prettier, pruebas unitarias con Vitest y de navegador con Playwright en computadora y celular, y revisión de accesibilidad con axe.

1. ENTRADA
Pantalla casi negra con un resplandor cálido. El nombre de la marca, enorme, detrás del producto que asoma desde abajo. Los ingredientes salen disparados desde atrás. Una cinta de salsa en varias bandas gira alrededor del producto hasta cubrir el fondo, y el nombre se encoge hasta ser el logo.

2. CAMBIO DE PRODUCTO, EN 1 SEGUNDO
Una ola de salsa con borde irregular cubre el fondo. Las letras viejas suben una por una. El producto gira tan rápido que se ve borroso y se convierte en el siguiente. El fondo nuevo se abre desde el centro, las letras nuevas entran una por una y salen los ingredientes nuevos. Un arco fino marca el tiempo. Con flechas, miniaturas y pausa.

3. SALIDA
Al bajar, la cámara entra en el producto hasta llenar la pantalla y una mancha crema abre la sección siguiente.

4. CARTA
El scroll mueve paneles de color hacia un lado. Cuando un panel pasa el centro, su fondo se encoge en un círculo alrededor del producto y desaparece. El producto gira y se sale de su panel. En celular, se desliza con el dedo.

5. EL CORTE
Fondo oscuro. Una porción sale con el scroll y estira queso. Usa la misma foto dos veces con clip-path. Pinta cheese-strands.webp en un canvas, columna por columna, desde el borde del hueco hasta el borde de la porción, y avanza los cuadros con el scroll.

6. ARMA LA TUYA
Filas numeradas: masa, salsa, queso y toppings. La foto cambia en vivo y los toppings caen uno por uno, repartidos y con giros distintos. El total cambia al instante. Un botón "Sorpréndeme". El pedido solo prepara un texto; no lo envíes.

7. PROCESO
Pantalla fija y cinco pasos con el scroll: masa, salsa, queso y toppings, horno y listo. En el cuarto, el producto entra acostado en la foto del HORNO.

8. ANTOJOS
Una lista de palabras enormes. Al tocar una, cambian el producto y el color de la sección.

9. CIERRE
Todos los productos entran girando desde los bordes y rodean una frase corta con un botón de ACCIÓN.

REGLAS
- Menú convertido en pastilla fija al bajar.
- Revisa en 390 px, 820 px y 1366 px: sin desborde y sin texto tapado.
- Si la persona tiene activado "reducir movimiento", muestra todo sin animaciones.
- No inventes testimonios, premios ni cifras.
- Al terminar, toma capturas dentro de cada transición, no solo al final, y corrige lo que se vea mal.
```
