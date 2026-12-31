// Herramientas que usan todas las secciones
var porId = {}, hueco = {}, numeroDe = {};
PERSONAS.forEach(function (p) { porId[p.id] = p; });

var NOMBRE_RAMA = { 4: "Abuelo paterno", 5: "Abuela paterna", 6: "Abuelo materno", 7: "Abuela materna" };
var ESTADOS = { documento: "confirmado por documento", familia: "confirmado por la familia", probable: "probable", "sin-confirmar": "sin confirmar" };

function $(s) { return document.querySelector(s); }
function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function sinAcentos(t) { return t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
function mayus(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
function esVivo(p) { return p.vive !== false; }
function claseVivo(p) { return esVivo(p) ? " vivo" : ""; }

// Cada antepasado tiene un número: yo 1, padre 2, madre 3; los padres de n son 2n y 2n+1
(function colocar(id, n) {
  var p = porId[id];
  if (!p) return;
  hueco[n] = p;
  if (!numeroDe[id]) numeroDe[id] = n;
  colocar(p.padre, 2 * n); colocar(p.madre, 2 * n + 1);
})(YO, 1);

function generacion(n) { return Math.floor(Math.log2(n)); }
function ramaDeNumero(n) {
  if (n === 1) return 0;
  if (n === 2) return 4;
  if (n === 3) return 6;
  return n >> (generacion(n) - 2);
}
// El padre o la madre que es de la familia, no el que entró por matrimonio
function progenitor(p) {
  var l = [porId[p.padre], porId[p.madre]].filter(Boolean);
  return l.filter(function (q) { return !q.parejaDe; })[0] || l[0];
}
function rama(p) {
  if (!p) return 0;
  if (numeroDe[p.id]) return ramaDeNumero(numeroDe[p.id]);
  if (p.padre === porId[YO].padre && p.madre === porId[YO].madre) return 0;
  return rama(progenitor(p) || porId[p.hermanoDe] || porId[p.parejaDe]);
}
// Ramas que pasan por un número del árbol: sirve para resaltarlas
function ramasDe(n) { return n === 1 ? "4 5 6 7" : n === 2 ? "4 5" : n === 3 ? "6 7" : String(ramaDeNumero(n)); }

function apellidos(p) { return [p.ap1, p.ap2].filter(Boolean).join(" "); }
function nombreCorto(p) { return p.sinNombre ? "Nombre desconocido" : p.nombre; }
function nombreCompleto(p) { return p.sinNombre ? "Hermana de nombre desconocido (" + apellidos(p) + ")" : p.nombre + " " + apellidos(p); }
function iniciales(p) { return p.sinNombre ? "?" : p.nombre.charAt(0) + (p.ap1 || "").charAt(0); }
function boton(p, texto) { return '<button type="button" class="persona rama-' + rama(p) + claseVivo(p) + '" data-persona="' + p.id + '">' + esc(texto || nombreCompleto(p)) + "</button>"; }
// Convierte [[id|texto]] en un nombre que se puede pulsar
function conNombres(t) {
  return esc(t).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, function (_, id, texto) {
    return porId[id] ? '<button type="button" class="persona rama-' + rama(porId[id]) + claseVivo(porId[id]) + '" data-persona="' + id + '">' + texto + "</button>" : texto;
  });
}
function punto(r) { return '<i class="punto rama-' + r + '"></i>'; }

// Familia de cada uno
function hijosDe(p) { return PERSONAS.filter(function (h) { return h.padre === p.id || h.madre === p.id; }); }
function hermanosDe(p) {
  return PERSONAS.filter(function (h) { return h !== p && ((p.padre && h.padre === p.padre) || (p.madre && h.madre === p.madre) || h.hermanoDe === p.id || p.hermanoDe === h.id); });
}
function bodaDe(a, b) { return BODAS.find(function (x) { return x.pareja.indexOf(a.id) >= 0 && x.pareja.indexOf(b.id) >= 0; }); }
function parejasDe(p) {
  var ids = [];
  hijosDe(p).forEach(function (h) { ids.push(h.padre === p.id ? h.madre : h.padre); });
  PERSONAS.forEach(function (q) { if (q.parejaDe === p.id) ids.push(q.id); });
  if (p.parejaDe) ids.push(p.parejaDe);
  BODAS.forEach(function (b) { var i = b.pareja.indexOf(p.id); if (i >= 0) ids.push(b.pareja[1 - i]); });
  return ids.filter(function (id, i) { return porId[id] && ids.indexOf(id) === i; }).map(function (id) { return porId[id]; });
}

var ASCENDIENTES = ["", "padre|madre", "abuelo|abuela", "bisabuelo|bisabuela", "tatarabuelo|tatarabuela", "trastatarabuelo|trastatarabuela"];
var NUMEROS = ["", "", "", "", "", "", "Seis", "Siete", "Ocho", "Nueve", "Diez", "Once", "Doce", "Trece", "Catorce", "Quince", "Dieciséis", "Diecisiete", "Dieciocho"];
function nombreFila(g) { return ["", "Padres", "Abuelos", "Bisabuelos", "Tatarabuelos", "Trastatarabuelos"][g] || (NUMEROS[g] || g) + " generaciones atrás"; }
function parentesco(p) {
  if (p.parentesco) return p.parentesco;
  var m = p.sexo === "m", n = numeroDe[p.id];
  if (n === 1) return "Yo";
  if (n) {
    var g = generacion(n), base = ASCENDIENTES[g];
    if (!base) return "Antepasad" + (m ? "a" : "o") + ", " + nombreFila(g).toLowerCase();
    return mayus(base.split("|")[m ? 1 : 0]) + (g < 2 ? "" : (n >> (g - 1)) === 2 ? (m ? " paterna" : " paterno") : (m ? " materna" : " materno"));
  }
  var dato = [p.padre, p.madre].map(function (id) { return numeroDe[id]; }).filter(Boolean)[0];
  if (dato === 2 || dato === 3) return m ? "Hermana" : "Hermano";
  if (dato) {
    var a = generacion(dato);
    return (m ? "Tía" : "Tío") + ["", "", "", m ? " abuela" : " abuelo", m ? " bisabuela" : " bisabuelo"][a] || "Pariente";
  }
  var pr = progenitor(p);
  if (pr) {
    var t = parentesco(pr);
    if (/^T[íi][oa]$/.test(t)) return m ? "Prima" : "Primo";
    if (/^T[íi][oa] abuel/.test(t)) return (m ? "Prima" : "Primo") + " de mi " + (dadoLado(pr) === 2 ? "padre" : "madre");
  }
  return "Pariente";
}
function dadoLado(p) { var r = rama(p); return r === 4 || r === 5 ? 2 : 3; }

// Fechas: "1931", "1931-04" o "1931-04-14"
var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
function ano(e) { return e && e.fecha ? +String(e.fecha).slice(0, 4) : null; }
function fechaLarga(e) {
  if (!e || !e.fecha) return "";
  var t = String(e.fecha).split("-"), s = t[2] ? +t[2] + " de " + MESES[t[1] - 1] + " de " + t[0] : t[1] ? mayus(MESES[t[1] - 1]) + " de " + t[0] : t[0];
  return e.aprox ? "hacia " + s : s;
}
function anos(p) {
  var n = ano(p.nacimiento), m = ano(p.muerte), h = function (e) { return (e && e.aprox ? "h. " : "") + ano(e); };
  if (n && m) return h(p.nacimiento) + "–" + h(p.muerte);
  if (n) return p.vive === false ? h(p.nacimiento) + "–?" : "n. " + h(p.nacimiento);
  if (m) return "?–" + h(p.muerte);
  return "Sin fechas";
}
function lugar(id) { return LUGARES.find(function (l) { return l.id === id; }); }
function nombreLugar(id) { var l = lugar(id); return l ? l.nombre : id || ""; }

// Todos los nacimientos, bodas y muertes conocidos
function sucesos() {
  var s = [];
  PERSONAS.forEach(function (p) {
    if (p.nacimiento) s.push({ tipo: "nacimiento", personas: [p], e: p.nacimiento, rama: rama(p) });
    if (p.muerte) s.push({ tipo: "muerte", personas: [p], e: p.muerte, rama: rama(p) });
  });
  BODAS.forEach(function (b) { var pp = b.pareja.map(function (id) { return porId[id]; }).filter(Boolean); if (pp.length) s.push({ tipo: "boda", personas: pp, e: b, rama: rama(pp[0]) }); });
  return s;
}
