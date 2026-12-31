// El primero es el centro del mapa. ramas: "4" abuelo paterno, "5" abuela paterna, "6" abuelo materno, "7" abuela materna
var LUGARES = [
  { id: "sevilla", nombre: "Sevilla", lat: 37.389, lon: -5.984, ramas: ["4", "5", "6", "7"],
    texto: "Aquí llegó [[manuel-reyes-sanchez|el abuelo Manuel]] al quedarse huérfano.",
    foto: { archivo: "fotos/lugares/sevilla-1916.jpg", pie: "Sevilla desde la Giralda, publicada en 1916", autor: "José Demaría López", licencia: "dominio público" } },
  { id: "cadiz", nombre: "Cádiz", lat: 36.529, lon: -6.292, ramas: ["4"],
    foto: { archivo: "fotos/lugares/cadiz-mar.jpg", pie: "La catedral de Cádiz desde el mar", autor: "Emilio J. Rodríguez Posada", licencia: "CC BY-SA 3.0" } },
  { id: "villapalacios", nombre: "Villapalacios", lat: 38.575, lon: -2.635, ramas: ["6", "7"],
    texto: "De aquí, en Albacete, eran los Resta y los González: las familias de [[rufo-resta|Rufo]] y de [[esperanza-gonzalez|Esperanza]].",
    foto: { archivo: "fotos/lugares/villapalacios-iglesia.jpg", pie: "Iglesia de San Sebastián, en Villapalacios", autor: "Alejandro Navarro López", licencia: "dominio público" } },
  { id: "peage", nombre: "Le Péage-de-Roussillon", lat: 45.374, lon: 4.798, ramas: ["6"],
    texto: "En el sureste de Francia. Aquí emigraron [[rufo-resta|Rufo]] y [[vicenta-molina|Vicenta]].",
    foto: { archivo: "fotos/lugares/le-peage-de-roussillon.jpg", pie: "La plaza Paul Morand y la iglesia de San Juan Bautista", autor: "CrlNvl", licencia: "CC BY-SA 4.0" } }
];
