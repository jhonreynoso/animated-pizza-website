# Prompt para adaptar este código a tu marca

Abre Claude Code dentro de esta carpeta y pega esto. Cambia lo que está en MAYÚSCULAS.

```text
Lee README.md, src/data y src/components, y explícame en pocas líneas cómo está armado. Después adáptalo a mi marca:
- Marca: NOMBRE
- Producto: QUÉ VENDO
- Mis fotos: están en CARPETA y se llaman ARCHIVOS
- Productos, con una palabra corta para cada uno, descripción y precio: LISTA
- Botón final: ACCIÓN (WhatsApp, reservar o comprar) con este dato: ENLACE O NÚMERO

Prepara las fotos con tools/remove_background.py y guárdalas en src/assets/images. Cambia los textos, precios y colores en src/data, no dentro de los componentes. Elige los colores a partir de cada foto y revisa que el texto se lea bien sobre el fondo. No toques las animaciones si no hace falta.

Al terminar, corre npm run check y npm run test:e2e. Toma capturas en celular (390 px) y computadora (1366 px) y corrige lo que se vea mal.
```
