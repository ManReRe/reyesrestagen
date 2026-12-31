// cerca: id del pueblo grande más próximo del mapa; el lugar sale en la lista, pero no se dibuja porque se montaría
// El primero es el centro del mapa. ramas: "4" abuelo paterno, "5" abuela paterna, "6" abuelo materno, "7" abuela materna
var LUGARES = [
  { id: "sevilla", nombre: "Sevilla", lat: 37.389, lon: -5.984, ramas: ["4", "5", "6", "7"],
    texto: "Aquí llegó [[manuel-reyes-sanchez|el abuelo Manuel]] al quedarse huérfano.",
    foto: { archivo: "fotos/lugares/sevilla-1916.jpg", pie: "Sevilla desde la Giralda, publicada en 1916", autor: "José Demaría López", licencia: "dominio público" } },
  { id: "cadiz", nombre: "Cádiz", lat: 36.529, lon: -6.292, ramas: ["4"],
    foto: { archivo: "fotos/lugares/cadiz-mar.jpg", pie: "La catedral de Cádiz desde el mar", autor: "Emilio J. Rodríguez Posada", licencia: "CC BY-SA 3.0" } },
  { id: "villapalacios", nombre: "Villapalacios", lat: 38.575, lon: -2.635, ramas: ["6", "7"],
    texto: "De aquí, en Albacete, eran los Resta, los Molina y los González: las familias de [[rufo-resta|Rufo]], de [[vicenta-molina|Vicenta]] y de [[esperanza-gonzalez|Esperanza]]. Las partidas de la parroquia llegan hasta el siglo XVI.",
    foto: { archivo: "fotos/lugares/villapalacios-iglesia.jpg", pie: "Iglesia de San Sebastián, en Villapalacios", autor: "Alejandro Navarro López", licencia: "dominio público" } },
  { id: "peage", nombre: "Le Péage-de-Roussillon", lat: 45.374, lon: 4.798, ramas: ["6"],
    texto: "En el sureste de Francia. Aquí emigraron [[rufo-resta|Rufo]] y [[vicenta-molina|Vicenta]].",
    foto: { archivo: "fotos/lugares/le-peage-de-roussillon.jpg", pie: "La plaza Paul Morand y la iglesia de San Juan Bautista", autor: "CrlNvl", licencia: "CC BY-SA 4.0" } },
  { id: "albacete", nombre: "Albacete", lat: 38.996, lon: -1.856, ramas: ["6"], cerca: "villapalacios" },
  { id: "alcaraz", nombre: "Alcaraz", lat: 38.666, lon: -2.49, ramas: ["6"], cerca: "villapalacios" },
  { id: "vianos", nombre: "Vianos", lat: 38.633, lon: -2.501, ramas: ["6"], cerca: "villapalacios" },
  { id: "reolid", nombre: "Reolid", lat: 38.621, lon: -2.569, ramas: ["6"], cerca: "villapalacios" },
  { id: "povedilla", nombre: "Povedilla", lat: 38.7, lon: -2.604, ramas: ["6"], cerca: "villapalacios" },
  { id: "bienservida", nombre: "Bienservida", lat: 38.516, lon: -2.611, ramas: ["6"], cerca: "villapalacios" },
  { id: "bogarra", nombre: "Bogarra", lat: 38.582, lon: -2.213, ramas: ["6"], cerca: "villapalacios" },
  { id: "el-bonillo", nombre: "El Bonillo", lat: 38.95, lon: -2.533, ramas: ["6"], cerca: "villapalacios" },
  { id: "munera", nombre: "Munera", lat: 39.039, lon: -2.482, ramas: ["6"], cerca: "villapalacios" },
  { id: "villanueva-infantes", nombre: "Villanueva de los Infantes", lat: 38.734, lon: -3.017, ramas: ["6"], cerca: "villapalacios" },
  { id: "villanueva-fuente", nombre: "Villanueva de la Fuente", lat: 38.693, lon: -2.694, ramas: ["6"], cerca: "villapalacios" },
  { id: "viveros", nombre: "Viveros", lat: 38.773, lon: -2.575, ramas: ["6"], cerca: "villapalacios" },
  { id: "lorca", nombre: "Lorca", lat: 37.683, lon: -1.7, ramas: ["6"], cerca: "villapalacios" }
];
