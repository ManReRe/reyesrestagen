// Títulos, anécdotas, apellidos y plan. [[id|texto]] convierte el texto en un nombre que se puede pulsar.
var TITULOS = {
  anecdotas: "El huérfano de Cádiz y el preso nacido en Francia",
  recorrido: "De Cádiz y Francia a Sevilla",
  lugares: "Todos los caminos llevan a Sevilla",
  apellidos: "Sánchez llega por dos caminos",
  plan: "Tres apellidos y dos hermanas por encontrar"
};

var COLUMNAS = ["Historias de película", "Suerte, negocios y oficios", "Casualidades"];

var ANECDOTAS = [
  { columna: 0, rama: "4", titulo: "De Cádiz a Sevilla, huérfano", texto: "[[manuel-reyes-sanchez|El abuelo Manuel]] nació en Cádiz. Quedó huérfano con unos ocho años, llegó solo a Sevilla hacia 1940 o 1941 y lo crio [[jose-reyes|su tío José]]." },
  { columna: 0, rama: "6", titulo: "Nacer en Francia y volver", texto: "[[jesus-resta|El abuelo Jesús]] nació el 4 de julio de 1923 en Le Péage-de-Roussillon, hijo de los emigrantes [[rufo-resta|Rufo]] y [[vicenta-molina|Vicenta]]. Después volvió a Albacete." },
  { columna: 0, rama: "6", titulo: "Preso por comunista", texto: "[[jesus-resta|El abuelo Jesús]] pasó por las cárceles de Albacete, Valencia y Burgos durante el franquismo. La familia cree que fueron 20 años, de los que cumpliría unos 8." },
  { columna: 1, rama: "4", titulo: "Entre aviones", texto: "[[manuel-reyes-sanchez|El abuelo Manuel]] fue oficinista en CASA, Construcciones Aeronáuticas." },
  { columna: 1, rama: "6", titulo: "De preso a topógrafo", texto: "[[jesus-resta|El abuelo Jesús]], que estuvo preso durante el franquismo, trabajó como topógrafo en Dragados." },
  { columna: 2, rama: "7", titulo: "Un mismo pueblo por los dos lados", texto: "[[jesus-resta|El abuelo Jesús]] nació en Francia y [[mercedes-cordero|la abuela Mercedes]] en Sevilla. Los Resta de él y los González de ella eran de Villapalacios." },
  { columna: 2, rama: "6", titulo: "Resta por los dos lados", texto: "[[julian-manuel-resta-resta|El tatarabuelo Julián]] era Resta Resta. Se apellidaban igual [[torcuato-antonio-resta|su padre]] y [[agustina-resta-azorin|su madre]], casados en Villapalacios en 1841." },
  { columna: 2, rama: "4", titulo: "Boda en Nochevieja", texto: "[[manuel-reyes-sanchez|El abuelo Manuel]] y [[angeles-sanchez|la abuela Ángeles]], que nació en Nochebuena, se casaron el 31 de diciembre de 1964." },
  { columna: 2, rama: "4", titulo: "Cuatro generaciones de Manueles", texto: "Se llaman Manuel [[manuel-reyes|el bisabuelo]], [[manuel-reyes-sanchez|el abuelo]], [[padre|Manuel Ángel, el padre]], y [[yo|Manuel Ángel, el hijo]]." },
  { columna: 2, rama: "4", titulo: "Padre e hijo, los mismos apellidos", texto: "[[manuel-reyes-sanchez|El abuelo Manuel]] era Reyes Sánchez y se casó con otra Sánchez, [[angeles-sanchez|Ángeles]]. Por eso [[padre|su hijo Manuel Ángel]] también es Reyes Sánchez." }
];

var ORIGEN_APELLIDO = {
  // documentado: "…", leyenda: "…", fuente: "…"
};

// Lo que falta de cada antepasado se calcula solo. Aquí va dónde puede estar y el siguiente paso.
var PLAN = {
  "padre": { donde: "En casa.", paso: "Preguntarle fechas, lugares y qué recuerda de sus abuelos." },
  "madre": { donde: "En casa.", paso: "Preguntarle fechas, lugares y qué recuerda de sus abuelos." },
  "manuel-reyes-sanchez": { donde: "Registro Civil de Cádiz, nacimientos de enero de 1933.", paso: "Pedir su partida literal de nacimiento: debería dar el segundo apellido de su padre y los nombres de sus abuelos." },
  "angeles-sanchez": { donde: "Su propia memoria, su libro de familia y el Registro Civil de Sevilla.", paso: "Preguntarle por sus padres, sus abuelos y las hermanas de Manuel." },
  "jesus-resta": { donde: "Ayuntamiento de Le Péage-de-Roussillon, nacimientos de 1923. Para la prisión, archivos históricos provinciales de Albacete, Valencia y Burgos, y archivos militares.", paso: "Pedir su partida de nacimiento al ayuntamiento francés." },
  "mercedes-cordero": { donde: "Registro Civil de Sevilla, nacimientos de agosto de 1923.", paso: "Pedir su partida literal de nacimiento: debería dar los segundos apellidos de sus padres." },
  "manuel-reyes": { donde: "En la partida de nacimiento de su hijo Manuel, en Cádiz.", paso: "Pedir esa partida: suele nombrar a padres y abuelos." },
  "josefa-sanchez": { donde: "En la partida de nacimiento de su hijo Manuel, en Cádiz.", paso: "Pedir esa partida: suele nombrar a padres y abuelos." },
  "pedro-sanchez": { donde: "En la partida de nacimiento de su hija Ángeles.", paso: "Preguntar a Ángeles de dónde era su padre." },
  "mercedes-rodriguez": { donde: "En la partida de nacimiento de su hija Ángeles.", paso: "Preguntar a Ángeles de dónde era su madre." },
  "rufo-resta": { donde: "Registro Civil de Albacete, defunciones de 1937, y archivos franceses de extranjeros.", paso: "Pedir su partida de defunción y leer su partida de bautismo en Villapalacios." },
  "vicenta-molina": { donde: "Registro civil de Villapalacios o de Albacete.", paso: "Preguntar a la familia cuándo y dónde murió." },
  "joaquin-cordero": { donde: "En la partida de nacimiento de su hija Mercedes.", paso: "Saber de qué pueblo eran los Cordero." },
  "esperanza-gonzalez": { donde: "En la partida de su hija Mercedes, y en el registro civil y la parroquia de Villapalacios.", paso: "Averiguar su segundo apellido con la partida de su hija." },
  "torcuato-antonio-resta": { donde: "Parroquia de San Sebastián de Villapalacios, bodas de noviembre de 1841.", paso: "Leer la partida original: debería decir quiénes eran sus padres." }
};
