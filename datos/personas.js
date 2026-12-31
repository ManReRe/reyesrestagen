// Una ficha por persona. Cómo añadir a alguien: ver LEEME.md
// vive: true = vive · false = falleció · null = no consta (la web lo trata como vivo)
// estado: "documento" · "familia" · "probable" · "sin-confirmar"
var YO = "yo";

var FUENTES = {
  familia: "Contado por la familia",
  arbolfamilia: "Árbol de la familia en FamilySearch",
  parroquia: "Registros parroquiales de Villapalacios (Diócesis de Albacete), en el índice de FamilySearch",
  arbol: "Árbol de la familia en FamilySearch, hecho con registros parroquiales. No hemos leído las partidas"
};

var PERSONAS = [
  // Yo y mis padres
  { id: "yo", nombre: "Manuel Ángel", ap1: "Reyes", ap2: "Resta", sexo: "h", padre: "padre", madre: "madre", vive: true },
  { id: "padre", nombre: "Manuel Ángel", ap1: "Reyes", ap2: "Sánchez", sexo: "h", padre: "manuel-reyes-sanchez", madre: "angeles-sanchez", vive: null },
  { id: "madre", nombre: "Mercedes", ap1: "Resta", ap2: "Cordero", sexo: "m", padre: "jesus-resta", madre: "mercedes-cordero", vive: null,
    nacimiento: { fecha: "1964-10-07", lugar: "sevilla" }, oficio: "Encuestadora en el INE" },

  // Abuelos
  { id: "manuel-reyes-sanchez", nombre: "Manuel", ap1: "Reyes", ap2: "Sánchez", sexo: "h", padre: "manuel-reyes", madre: "josefa-sanchez", vive: false,
    nacimiento: { fecha: "1933-01-23", lugar: "cadiz" },
    muerte: { fecha: "2000-01-03", lugar: "sevilla" },
    oficio: "Oficinista en CASA (Construcciones Aeronáuticas S. A.)",
    historia: "Quedó huérfano con unos ocho años. Llegó solo a Sevilla hacia 1940 o 1941 y lo crio [[jose-reyes|su tío José]], hermano de su padre. Tuvo dos hermanas cuyo nombre no conocemos.",
    eseDia: { texto: "En Roma, Mussolini fundó el Instituto de Reconstrucción Industrial.", fuente: "Wikipedia, «23 de enero»." } },
  { id: "angeles-sanchez", nombre: "Ángeles", ap1: "Sánchez", ap2: "Rodríguez", sexo: "m", padre: "pedro-sanchez", madre: "mercedes-rodriguez", vive: true,
    nacimiento: { fecha: "1938-12-24", lugar: "sevilla" },
    oficio: "Ama de casa",
    eseDia: { texto: "En plena guerra civil, era el segundo día de la ofensiva franquista sobre Cataluña.", fuente: "Wikipedia, «Ofensiva de Cataluña»." } },
  { id: "jesus-resta", nombre: "Jesús", ap1: "Resta", ap2: "Molina", sexo: "h", padre: "rufo-resta", madre: "vicenta-molina", vive: false,
    nacimiento: { fecha: "1923-07-04", lugar: "peage", fuente: "arbolfamilia" },
    muerte: { fecha: "2003-07-30", lugar: "sevilla" },
    oficio: "Topógrafo en Dragados",
    historia: "Nació en Francia, hijo de emigrantes, y volvió a Albacete. No combatió en la guerra, pero hizo la mili. Durante el franquismo estuvo preso por comunista en Albacete, Valencia y Burgos. La familia cree que fueron 20 años, de los que cumpliría unos 8; está sin confirmar. Militó en las JSU, el PCE y el PCOE. Al salir se fue a Sevilla porque un amigo, hermano de [[mercedes-cordero|Mercedes]], le ofreció trabajo. Está incinerado.",
    eseDia: { texto: "Se fundó el Moralo Club Polideportivo, el equipo de fútbol de Navalmoral de la Mata (Cáceres).", fuente: "Wikipedia, «Moralo Club Polideportivo»." } },
  { id: "mercedes-cordero", nombre: "Mercedes", ap1: "Cordero", ap2: "González", sexo: "m", padre: "joaquin-cordero", madre: "esperanza-gonzalez", vive: false,
    nacimiento: { fecha: "1923-08-12", lugar: "sevilla", fuente: "arbolfamilia" },
    muerte: { fecha: "2018-12-24", lugar: "sevilla", fuente: "arbolfamilia" },
    oficio: "Ama de casa",
    historia: "Está incinerada." },

  // Bisabuelos
  { id: "manuel-reyes", nombre: "Manuel", ap1: "Reyes", ap2: null, sexo: "h", vive: false },
  { id: "josefa-sanchez", nombre: "Josefa", ap1: "Sánchez", ap2: "Téllez", sexo: "m", vive: false },
  { id: "pedro-sanchez", nombre: "Pedro", ap1: "Sánchez", ap2: "Márquez", sexo: "h", vive: false },
  { id: "mercedes-rodriguez", nombre: "Mercedes", ap1: "Rodríguez", ap2: "Tellado", sexo: "m", vive: false },
  { id: "rufo-resta", nombre: "Rufo Pedro", ap1: "Resta", ap2: "Rodríguez", sexo: "h", padre: "julian-manuel-resta-resta", madre: "francisca-rodriguez-sanchez", vive: false, estado: "documento", fuente: "parroquia",
    nacimiento: { fecha: "1889", aprox: true, lugar: "villapalacios", estado: "probable", fuente: "arbol" },
    muerte: { fecha: "1937", lugar: "albacete", estado: "familia", fuente: "arbolfamilia" },
    historia: "Emigró a Francia, donde nació su hijo Jesús. Murió de una enfermedad, según contaba [[jesus-resta|Jesús]]." },
  { id: "vicenta-molina", nombre: "Manuela Vicenta", ap1: "Molina", ap2: "Bermúdez", sexo: "m", padre: "jose-ramon-molina-molina", madre: "eugenia-bermudez-ynarejos", vive: false, estado: "documento", fuente: "parroquia",
    nacimiento: { fecha: "1891", lugar: "villapalacios", nota: "Se bautizó el 13 de febrero de 1891", estado: "probable", fuente: "arbol" },
    historia: "Emigró a Francia, donde nació su hijo Jesús." },
  { id: "joaquin-cordero", nombre: "Joaquín", ap1: "Cordero", ap2: null, sexo: "h", vive: false },
  { id: "esperanza-gonzalez", nombre: "Esperanza", ap1: "González", ap2: null, sexo: "m", vive: false, familiaDe: "villapalacios" },

  // Tíos y primos
  { id: "pedro-luis-reyes", nombre: "Pedro Luis", ap1: "Reyes", ap2: "Sánchez", sexo: "h", padre: "manuel-reyes-sanchez", madre: "angeles-sanchez", vive: null },
  { id: "mercedes-reyes", nombre: "Mercedes", ap1: "Reyes", ap2: "Sánchez", sexo: "m", padre: "manuel-reyes-sanchez", madre: "angeles-sanchez", vive: true },
  { id: "juan-jose-cabrera", nombre: "Juan José", ap1: "Cabrera", ap2: "Dorado", sexo: "h", parejaDe: "mercedes-reyes", parentesco: "Tío, casado con Mercedes", vive: true },
  { id: "javier-resta", nombre: "Javier", ap1: "Resta", ap2: "Cordero", sexo: "h", padre: "jesus-resta", madre: "mercedes-cordero", vive: null, oficio: "Profesor de instituto. Estudió Medicina" },
  { id: "vicenta-resta", nombre: "Vicenta", ap1: "Resta", ap2: "Cordero", sexo: "m", padre: "jesus-resta", madre: "mercedes-cordero", vive: null, oficio: "Perita agrícola (sin confirmar)" },
  { id: "pedro-reyes", nombre: "Pedro", ap1: "Reyes", ap2: "Revelles", sexo: "h", padre: "pedro-luis-reyes", vive: null },
  { id: "irene-cabrera", nombre: "Irene", ap1: "Cabrera", ap2: "Reyes", sexo: "m", padre: "juan-jose-cabrera", madre: "mercedes-reyes", vive: true,
    nacimiento: { fecha: "2011" } },
  { id: "javier-cabrera", nombre: "Javier", ap1: "Cabrera", ap2: "Reyes", sexo: "h", padre: "juan-jose-cabrera", madre: "mercedes-reyes", vive: true,
    nacimiento: { fecha: "2018" } },
  { id: "sara-resta", nombre: "Sara", ap1: "Resta", ap2: "Roca", sexo: "m", padre: "javier-resta", vive: null },
  { id: "marta-resta", nombre: "Marta", ap1: "Resta", ap2: "Roca", sexo: "m", padre: "javier-resta", vive: null, oficio: "Maquinista de Renfe" },
  { id: "emilio-piqueras", nombre: "Emilio", ap1: "Piqueras", ap2: "Resta", sexo: "h", madre: "vicenta-resta", vive: null, oficio: "Ingeniero de hardware" },
  { id: "maria-piqueras", nombre: "María", ap1: "Piqueras", ap2: "Resta", sexo: "m", madre: "vicenta-resta", vive: null, oficio: "Sanitaria. Estudia Enfermería" },

  // Hermano de un bisabuelo: hermanoDe se usa cuando no se conoce a los padres
  { id: "jose-reyes", nombre: "José", ap1: "Reyes", ap2: null, sexo: "h", hermanoDe: "manuel-reyes", parentesco: "Tío bisabuelo", vive: null, historia: "Crio a su sobrino [[manuel-reyes-sanchez|Manuel]] cuando quedó huérfano." },

  // Hermanos de mis abuelos
  { id: "hermana-1", nombre: "Hermana 1", ap1: "Reyes", ap2: "Sánchez", sexo: "m", sinNombre: true, padre: "manuel-reyes", madre: "josefa-sanchez", vive: false, historia: "La familia no recuerda su nombre. De las dos hermanas, una murió de niña y la otra de mayor; no sabemos cuál es cuál." },
  { id: "hermana-2", nombre: "Hermana 2", ap1: "Reyes", ap2: "Sánchez", sexo: "m", sinNombre: true, padre: "manuel-reyes", madre: "josefa-sanchez", vive: false, historia: "La familia no recuerda su nombre. De las dos hermanas, una murió de niña y la otra de mayor; no sabemos cuál es cuál." },
  { id: "mercedes-sanchez", nombre: "Mercedes", ap1: "Sánchez", ap2: "Rodríguez", sexo: "m", padre: "pedro-sanchez", madre: "mercedes-rodriguez", vive: false,
    nacimiento: { fecha: "1923-08-14" }, vivio: ["sevilla"] },
  { id: "pedro-sanchez-rodriguez", nombre: "Pedro", ap1: "Sánchez", ap2: "Rodríguez", sexo: "h", padre: "pedro-sanchez", madre: "mercedes-rodriguez", vive: false },
  { id: "rufo-resta-molina", nombre: "Rufo", ap1: "Resta", ap2: "Molina", sexo: "h", padre: "rufo-resta", madre: "vicenta-molina", vive: false, historia: "Nació en Francia, según el árbol de la familia." },
  { id: "jose-julian-resta", nombre: "José Julián", ap1: "Resta", ap2: "Molina", sexo: "h", padre: "rufo-resta", madre: "vicenta-molina", vive: false,
    nacimiento: { fecha: "1923-07-04", lugar: "peage", nota: "Es el mismo día que su hermano Jesús y la familia cree que no eran gemelos, así que puede ser un error", estado: "sin-confirmar", fuente: "arbolfamilia" } },
  { id: "fe-resta", nombre: "Fe", ap1: "Resta", ap2: "Molina", sexo: "m", padre: "rufo-resta", madre: "vicenta-molina", vive: false },
  { id: "jose-cordero", nombre: "José", ap1: "Cordero", ap2: "González", sexo: "h", padre: "joaquin-cordero", madre: "esperanza-gonzalez", vive: false },

  // Hermanos de Rufo y de Vicenta
  { id: "isidoro-resta", nombre: "Isidoro Toribio", ap1: "Resta", ap2: "Rodríguez", sexo: "h", padre: "julian-manuel-resta-resta", madre: "francisca-rodriguez-sanchez", vive: false, estado: "probable", fuente: "arbol",
    nacimiento: { fecha: "1881-04-04", lugar: "villapalacios", estado: "probable", fuente: "arbol" } },
  { id: "agustina-cleta-resta", nombre: "Agustina Cleta Marcelina", ap1: "Resta", ap2: "Rodríguez", sexo: "m", padre: "julian-manuel-resta-resta", madre: "francisca-rodriguez-sanchez", vive: false, estado: "probable", fuente: "arbol",
    nacimiento: { fecha: "1882-04-26", lugar: "villapalacios", estado: "probable", fuente: "arbol" } },
  { id: "pedro-antonio-resta", nombre: "Pedro Antonio", ap1: "Resta", ap2: "Rodríguez", sexo: "h", padre: "julian-manuel-resta-resta", madre: "francisca-rodriguez-sanchez", vive: false, estado: "probable", fuente: "arbol",
    nacimiento: { fecha: "1885-06-02", lugar: "villapalacios", estado: "probable", fuente: "arbol" } },
  { id: "maximiana-resta", nombre: "Maximiana Ovidia Eusebia", ap1: "Resta", ap2: "Rodríguez", sexo: "m", padre: "julian-manuel-resta-resta", madre: "francisca-rodriguez-sanchez", vive: false, estado: "probable", fuente: "arbol",
    nacimiento: { fecha: "1892", estado: "probable", fuente: "arbol" } },
  { id: "damian-resta", nombre: "Damián Antonio", ap1: "Resta", ap2: "Rodríguez", sexo: "h", padre: "julian-manuel-resta-resta", madre: "francisca-rodriguez-sanchez", vive: false, estado: "probable", fuente: "arbol",
    nacimiento: { fecha: "1894", estado: "probable", fuente: "arbol" } },
  { id: "gregorio-molina", nombre: "Gregorio Ramón", ap1: "Molina", ap2: "Bermúdez", sexo: "h", padre: "jose-ramon-molina-molina", madre: "eugenia-bermudez-ynarejos", vive: false, estado: "probable", fuente: "arbol",
    nacimiento: { fecha: "1870-11-28", lugar: "villapalacios", estado: "probable", fuente: "arbol" } },
  { id: "facundo-tiburcio-molina", nombre: "Facundo Tiburcio", ap1: "Molina", ap2: "Bermúdez", sexo: "h", padre: "jose-ramon-molina-molina", madre: "eugenia-bermudez-ynarejos", vive: false, estado: "probable", fuente: "arbol",
    nacimiento: { fecha: "1872-08-11", lugar: "villapalacios", estado: "probable", fuente: "arbol" } },
  { id: "jovita-molina", nombre: "Jovita Juliana Gregoria", ap1: "Molina", ap2: "Bermúdez", sexo: "m", padre: "jose-ramon-molina-molina", madre: "eugenia-bermudez-ynarejos", vive: false, estado: "probable", fuente: "arbol",
    nacimiento: { fecha: "1874-02-16", lugar: "villapalacios", estado: "probable", fuente: "arbol" } },
  { id: "ambrosia-molina", nombre: "Ambrosia María", ap1: "Molina", ap2: "Bermúdez", sexo: "m", padre: "jose-ramon-molina-molina", madre: "eugenia-bermudez-ynarejos", vive: false, estado: "probable", fuente: "arbol",
    nacimiento: { fecha: "1875-12-07", lugar: "villapalacios", estado: "probable", fuente: "arbol" } },
  { id: "juana-antonia-molina", nombre: "Juana Antonia", ap1: "Molina", ap2: "Bermúdez", sexo: "m", padre: "jose-ramon-molina-molina", madre: "eugenia-bermudez-ynarejos", vive: false, estado: "probable", fuente: "arbol",
    nacimiento: { fecha: "1884-06-13", lugar: "villapalacios", estado: "probable", fuente: "arbol" } }
];

// Bodas: { pareja: ["id1", "id2"], fecha: "1957-05-12", lugar: "sevilla" }
var BODAS = [
  { pareja: ["manuel-reyes-sanchez", "angeles-sanchez"], fecha: "1964-12-31", lugar: "sevilla" },
  { pareja: ["jesus-resta", "mercedes-cordero"], fecha: "1957", aprox: true, lugar: "sevilla", nota: "Fue en 1957 o 1958" }
];
