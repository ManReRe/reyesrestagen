# Árbol de la familia Reyes Resta

Haz doble clic en `index.html`. Funciona sin internet y sin instalar nada. También está publicado en https://manrere.github.io/reyesrestagen/, abierto a cualquiera que tenga el enlace.

## Dónde está cada cosa

- `datos/personas.js`: personas y bodas.
- `datos/antepasados.js`: antepasados de Rufo y Vicenta, y sus bodas. Mismo formato.
- `datos/lugares.js`: pueblos, su posición y sus fotos.
- `datos/documentos.js`: documentos, fotos, vídeos y audios.
- `datos/textos.js`: títulos, anécdotas, origen del apellido y plan.
- `fotos/familia` y `documentos`: aquí se guardan los archivos.
- `NOTAS-fuentes.md`: direcciones originales de lo descargado.

Los archivos de datos se abren con cualquier editor de texto. Guarda y recarga la página para ver el cambio.

## Añadir una persona

Copia este bloque dentro de la lista `PERSONAS` y borra las líneas que no sepas:

```js
{ id: "ana-perez", nombre: "Ana", ap1: "Pérez", ap2: "Gil", sexo: "m",
  padre: "id-del-padre", madre: "id-de-la-madre",
  vive: false,
  nacimiento: { fecha: "1901-04-23", lugar: "sevilla", estado: "documento", fuente: "Partida de nacimiento" },
  muerte: { fecha: "1980", lugar: "sevilla", estado: "familia" },
  vivio: ["cadiz"],
  oficio: "Costurera",
  historia: "Una o dos frases.",
  foto: "fotos/familia/ana.jpg" },
```

- El `id` es único, sin espacios ni acentos.
- `familiaDe`: pueblo de origen de su familia, si no se sabe dónde nació.
- `parejaDe`: `id` de su pareja, para quien entró en la familia por matrimonio. Pon también `parentesco: "Tío, casado con…"`.
- `hermanoDe`: `id` de su hermano, cuando no se conoce a los padres.
- Para que un antepasado salga en el árbol, escribe su `id` en `padre` o `madre` de su hijo.
- `sexo`: `"h"` o `"m"`.
- `vive`: `true` si vive, `false` si falleció, `null` si no consta. Con `null` se le trata como vivo y el botón del ojo lo tapa.
- `fecha`: `"1901"`, `"1901-04"` o `"1901-04-23"`. Si es aproximada, añade `aprox: true`.
- `estado`: `"documento"`, `"familia"`, `"probable"` o `"sin-confirmar"`. Si no pones nada, es «confirmado por la familia».
- Parentesco probable: pon `estado: "probable"` en la persona, no solo en la fecha.
- Si se sabe qué pasó el día en que nació: `eseDia: { texto: "…", fuente: "…" }`.

## Añadir una boda

En la lista `BODAS`:

```js
{ pareja: ["id-de-uno", "id-de-otra"], fecha: "1957-05-12", lugar: "sevilla" },
```

## Añadir un documento o una foto

En `DOCUMENTOS` o en `FOTOS`:

```js
{ id: "partida-ana", titulo: "Partida de Ana", ano: 1901, lugar: "sevilla",
  archivo: "documentos/partida-ana.jpg", personas: ["ana-perez"],
  que: "Partida de nacimiento.", procedencia: "Registro Civil de Sevilla",
  marca: { x: 10, y: 42, ancho: 80, alto: 5 } },
```

`marca` es la franja amarilla, en porcentajes desde la esquina de arriba a la izquierda. Si no hay copia del documento, quita `archivo` y saldrá una ficha con los datos. Usa imágenes: los PDF no se abren en el visor.

## Añadir una anécdota

En `ANECDOTAS`. `columna` es 0, 1 o 2, y `rama` es `"4"` (abuelo paterno), `"5"` (abuela paterna), `"6"` (abuelo materno) o `"7"` (abuela materna). Escribe `[[ana-perez|la tía Ana]]` siempre que nombres a alguien: así se puede pulsar y el ojo lo tapa si vive.
