# Imágenes de la página Brasa

Úsalos en Gemini, en el mismo chat y en orden. La primera pizza manda: las demás copian su masa, su tamaño y su luz.

## Pizza maestra

```text
Crea una imagen: fotografía de estudio hiperrealista de una pizza napolitana margarita entera, vista exactamente desde arriba. Círculo completo, centrado, sin recortar, ocupando el 90% de la imagen. Borde inflado con manchas de horno de leña, salsa de tomate, mozzarella derretida y cinco hojas de albahaca. Luz suave desde arriba a la izquierda. Fondo blanco puro y liso, sin sombra. Sin plato, sin cortes, sin manos, sin texto. Imagen cuadrada 1:1.
```

## Cada pizza

```text
Repite exactamente la misma foto (misma masa, mismo borde, mismo tamaño, misma luz, fondo blanco puro sin sombra) pero con pepperoni crujiente, chile rojo en rodajas e hilos de miel.
```

Repite cambiando solo lo de encima: cuatro quesos con queso azul; verduras asadas y pesto; pollo con salsa BBQ y cebolla morada; hongos y trufa.

## Las capas para armarla

Pide tres fotos más con el mismo texto y estos finales. Como el borde es el mismo, una encaja encima de la otra.

1. `solo la masa horneada, sin salsa y sin queso`
2. `solo la masa con salsa de tomate, sin queso`
3. `la masa con salsa y mozzarella derretida, sin nada más`

## Ingredientes y toppings

```text
Con la misma luz: doce ingredientes sueltos en una cuadrícula de 4 columnas por 3 filas, muy separados entre sí, sin tocarse: albahaca, medio tomate, tomate cherry, chile rojo, ajo, champiñón, trozo de parmesano, queso azul, aros de cebolla morada, romero, aceitunas negras, tira de pimiento amarillo. Fondo blanco puro y liso, sin sombra. Imagen cuadrada 1:1.
```

Haz otra igual con los ocho toppings vistos exactamente desde arriba: pepperoni, champiñón en lámina, aro de aceituna, hoja de albahaca, aro de cebolla, jalapeño, medio tomate cherry y aro de pimiento.

## El horno

```text
Fotografía vertical 4:5 del interior de un horno de leña visto de frente: bóveda de ladrillo oscuro, fuego y brasas a la izquierda, piso de piedra vacío al centro para poner una pizza. Sin pizza, sin personas, sin texto.
```

## El queso que se estira

Este fue el prompt usado. El fondo negro permite quitarlo sin perder los hilos finos.

```text
Crea una imagen vertical 3:4: fotografía macro hiperrealista de mozzarella derretida estirándose, vista de frente. Una masa de queso fundido ocupa todo el borde de arriba y otra masa ocupa todo el borde de abajo; entre las dos se estiran verticalmente unos doce hilos de queso de distinto grosor, gruesos en las puntas y muy finos en el centro, algunos unidos en películas translúcidas con huecos. Queso blanco crema, brillante, con algo de aceite dorado. Luz suave de frente. Fondo negro puro y liso. Sin pizza, sin manos, sin tenedor, sin texto.
```

Luego conviértela en los 18 cuadros en que el queso se afina y se rompe:

```bash
pip install pillow numpy scipy opencv-python-headless
python3 tools/cheese_frames.py foto-queso.jpg src/assets/images/cheese-strands.webp
```
