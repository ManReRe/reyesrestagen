// Árbol clásico y abanico
var vista = "clasico", ramaActiva = null;
// Se abre hasta los bisabuelos; con «+» se abren los padres de una persona y con «−» se cierran
var INICIO = 3, todas = false, abiertos = {};
// Las secciones de más abajo cuentan como cercanos hasta los trastatarabuelos
var LIMITE = 5;
function seVe(n) { return !!hueco[n] && (todas || generacion(n) <= INICIO || (!!abiertos[n >> 1] && seVe(n >> 1))); }
function generacionesVistas() { return Math.max.apply(null, Object.keys(hueco).map(function (n) { return seVe(+n) ? generacion(+n) : 0; })); }
var pincel = document.createElement("canvas").getContext("2d");
function ancho(t, px, peso) { pincel.font = (peso || 400) + " " + px + "px Figtree, system-ui, sans-serif"; return pincel.measureText(t).width; }
function medidas(g) { return g <= 2 ? { n: 19, a: 15.5, f: 14, alto: 132, circulo: true } : { n: 16.5, a: 14.5, f: 13.5, alto: 92, circulo: false }; }
function anchoMitad(p, g) {
  var m = medidas(g);
  return Math.ceil(Math.max(118, ancho(nombreCorto(p), m.n, 700), ancho(apellidos(p), m.a), ancho(anos(p), m.f)) + 26);
}
function maxGeneracion() { return Math.max.apply(null, Object.keys(hueco).map(function (n) { return generacion(+n); })); }
// En una mitad sin nadie se dibuja un hueco
function mitadMinima(n) { return hueco[n] ? anchoMitad(hueco[n], generacion(n)) : 118; }

// Coloca la pareja formada por los números n y n+1, y encima a sus padres
function bloque(n, estira) {
  var g = generacion(n), tope = [0, 520, 460, 400][g] || 360;
  var minimo = 2 * Math.max(mitadMinima(n), mitadMinima(n + 1)), w = Math.max(minimo, Math.min(tope, minimo * estira)), sep = 26;
  var ramas = [n, n + 1].map(function (k) { return seVe(2 * k) || seVe(2 * k + 1) ? bloque(2 * k, estira) : null; });
  var b = { n: n, g: g, w: w, izq: w / 2, der: w / 2, hijos: [] };
  if (ramas[0] && ramas[1]) {
    var d = ramas[0].der + ramas[1].izq + sep;
    b.hijos = [{ b: ramas[0], dx: -d / 2 }, { b: ramas[1], dx: d / 2 }];
  } else if (ramas[0]) b.hijos = [{ b: ramas[0], dx: -w / 4 }];
  else if (ramas[1]) b.hijos = [{ b: ramas[1], dx: w / 4 }];
  b.hijos.forEach(function (h) { b.izq = Math.max(b.izq, h.b.izq - h.dx); b.der = Math.max(b.der, h.b.der + h.dx); });
  return b;
}

function nodo(p, n, x, y, w, alto, lado, g) {
  var m = medidas(g), r = 20, cx = x + w / 2, c = n === 1 ? " yo" : "";
  var i = lado === "izq" || lado === "solo" ? r : 0, d = lado === "der" || lado === "solo" ? r : 0;
  var forma = "M" + (x + i) + " " + y + "H" + (x + w - d) + "a" + d + " " + d + " 0 0 1 " + d + " " + d + "V" + (y + alto - d) + "a" + d + " " + d + " 0 0 1 -" + d + " " + d + "H" + (x + i) + "a" + i + " " + i + " 0 0 1 -" + i + " -" + i + "V" + (y + i) + "a" + i + " " + i + " 0 0 1 " + i + " -" + i + "z";
  var arriba = m.circulo ? y + 62 : y + 28, v = claseVivo(p);
  return '<g class="nodo rama-' + ramaDeNumero(n) + c + (p.estado === "probable" ? " probable" : "") + '" data-persona="' + p.id + '" data-r="' + ramasDe(n) + '" role="button" tabindex="0" aria-label="' + esc(nombreCompleto(p) + ", " + parentesco(p)) + '">' +
    '<path class="caja" d="' + forma + '"/>' +
    (m.circulo ? '<circle class="circulo" cx="' + cx + '" cy="' + (y + 28) + '" r="17"/><text class="iniciales' + v + '" x="' + cx + '" y="' + (y + 33.5) + '" text-anchor="middle" font-size="15">' + esc(iniciales(p)) + "</text>" : "") +
    '<text class="nombre' + v + '" x="' + cx + '" y="' + (arriba + 4) + '" text-anchor="middle" font-size="' + m.n + '" font-weight="700">' + esc(nombreCorto(p)) + "</text>" +
    '<text class="' + v.trim() + '" x="' + cx + '" y="' + (arriba + 23) + '" text-anchor="middle" font-size="' + m.a + '">' + esc(apellidos(p)) + "</text>" +
    '<text x="' + cx + '" y="' + (arriba + 41) + '" text-anchor="middle" font-size="' + m.f + '">' + esc(anos(p)) + "</text></g>";
}

function interrogante(n, x, y) {
  return '<g class="falta rama-' + ramaDeNumero(n) + '" data-r="' + ramasDe(n) + '"><path d="M' + x + " " + (y - 6) + "V" + (y - 17) + '"/><circle cx="' + x + '" cy="' + (y - 33) + '" r="15"/><text x="' + x + '" y="' + (y - 27.5) + '" text-anchor="middle">?</text></g>';
}

// Círculo que abre («+») o cierra («−») a los padres de n
function abreCierra(n, x, y, r) {
  var a = !!abiertos[n];
  return '<g class="falta mas rama-' + ramaDeNumero(n) + '" data-r="' + ramasDe(n) + '" data-mas="' + n + '" role="button" tabindex="0" aria-label="' + (a ? "Cerrar" : "Abrir") + " los padres de " + esc(nombreCompleto(hueco[n])) + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/><text x="' + x + '" y="' + (y + 5.5) + '" text-anchor="middle">' + (a ? "−" : "+") + "</text></g>";
}
function tieneMas(n) { return !todas && generacion(n) >= INICIO && (hueco[2 * n] || hueco[2 * n + 1]); }

function dibujarClasico() {
  var caja = $("#lienzo"), W = caja.clientWidth - 48, G = generacionesVistas(), estira = 2.2, b;
  if (G < 1) return;
  do { b = bloque(2, estira); estira -= 0.05; } while (b.izq + b.der > W && estira >= 1);
  var medio = Math.max(b.izq, W / 2) + 20, total = medio + Math.max(b.der, W / 2) + 20;
  var filas = {}, y = 62, paso = 104;
  for (var g = G; g >= 1; g--) { filas[g] = y; y += medidas(g).alto + paso; }
  var yoY = y - 8, yo = porId[YO], altoYo = medidas(0).alto;
  var dudas = {}, sube = 0, lineas = "", nodos = "", sellos = "", rotulos = "";

  function linea(d, r, claseR, probable) { lineas += '<path class="linea rama-' + r + (probable ? " puntos" : " dibujar") + '" data-r="' + claseR + '" data-hijo="' + this + '"' + (probable ? "" : ' pathLength="1"') + ' d="' + d + '"/>'; }

  function pintar(b, cx, hijoX) {
    var y = filas[b.g], a = medidas(b.g).alto, fondo = y + a, hijo = b.n / 2;
    [0, 1].forEach(function (i) {
      var n = b.n + i, p = hueco[n], x = cx - b.w / 2 + i * b.w / 2, m = x + b.w / 4;
      if (p) nodos += nodo(p, n, x, y, b.w / 2, a, i ? "der" : "izq", b.g);
      else nodos += '<g class="falta rama-' + ramaDeNumero(n) + '" data-r="' + ramasDe(n) + '"><circle cx="' + m + '" cy="' + (y + a / 2) + '" r="20"/><text x="' + m + '" y="' + (y + a / 2 + 6) + '" text-anchor="middle">?</text></g>';
      if (p && !hueco[2 * n] && !hueco[2 * n + 1]) (dudas[b.g] = dudas[b.g] || []).push(m), nodos += interrogante(n, m, y);
      else if (p && tieneMas(n)) {
        (dudas[b.g] = dudas[b.g] || []).push(m);
        if (!abiertos[n]) nodos += '<g class="falta rama-' + ramaDeNumero(n) + '" data-r="' + ramasDe(n) + '"><path d="M' + m + " " + (y - 6) + "V" + (y - 17) + '"/></g>';
        nodos += abreCierra(n, m, y - 33, 15);
      }
    });
    nodos += '<path d="M' + cx + " " + y + "V" + fondo + '" stroke="var(--gris)" stroke-width="2" data-r="' + ramasDe(hijo) + '"/>';
    var pa = hueco[b.n], ma = hueco[b.n + 1], boda = pa && ma && bodaDe(pa, ma), an = ano(boda);
    var texto = an ? (b.g <= 2 ? (boda.aprox ? "Casados hacia " : "Casados en ") : boda.aprox ? "h. " : "") + an : "", sw = 44 + (texto ? ancho(texto, 13.5, 600) + 10 : 0), sx = cx - sw / 2;
    sellos += '<g class="sello" data-r="' + ramasDe(hijo) + '"><rect x="' + sx + '" y="' + (fondo - 14) + '" width="' + sw + '" height="28" rx="14"/><circle cx="' + (sx + 18) + '" cy="' + fondo + '" r="6.5"/><circle cx="' + (sx + 26) + '" cy="' + fondo + '" r="6.5"/>' + (texto ? '<text x="' + (sx + 40) + '" y="' + (fondo + 5) + '">' + texto + "</text>" : "") + "</g>";
    var y1 = fondo + 13, y2 = hijo === 1 ? yoY : filas[b.g - 1];
    if (hijo === 1) hermanos.forEach(function (h, k) {
      [4, 5, 6, 7].forEach(function (r, i) { var dx = (i - 1.5) * 7, x2 = hx(k) + dx; linea.call(h.id, "M" + (cx + dx) + " " + y1 + "C" + (cx + dx) + " " + (y1 + 50) + " " + x2 + " " + (y2 - 50) + " " + x2 + " " + y2, r, r, false); });
    });
    else {
      var prob = (pa && pa.estado === "probable") || (ma && ma.estado === "probable"), k = (y2 - y1) * 0.6;
      linea.call(hueco[hijo].id, "M" + cx + " " + y1 + "C" + cx + " " + (y1 + k) + " " + hijoX + " " + (y2 - k) + " " + hijoX + " " + (y2 - 2), ramaDeNumero(hijo), ramasDe(hijo), prob);
    }
    b.hijos.forEach(function (h) { pintar(h.b, cx + h.dx, cx + (h.b.n / 2 === b.n ? -1 : 1) * b.w / 4); });
  }
  var hermanos = [yo].concat(hermanosDe(yo)).sort(function (a, b) { return (ano(a.nacimiento) || 0) - (ano(b.nacimiento) || 0); });
  var wYo = Math.max.apply(null, hermanos.map(function (h) { return anchoMitad(h, 0) + 20; }));
  function hx(k) { return medio + (k - (hermanos.length - 1) / 2) * (wYo + 16); }
  medio = Math.max(medio, hermanos.length * (wYo + 16) / 2 + 20); total = Math.max(total, medio + hermanos.length * (wYo + 16) / 2 + 20);
  pintar(b, medio, medio);
  hermanos.forEach(function (h, k) { nodos += nodo(h, 1, hx(k) - wYo / 2, yoY, wYo, altoYo, "solo", 0); });
  for (g = G; g >= 1; g--) {
    var t = nombreFila(g), w = ancho(t, 14.5, 600) + 32;
    // Si el rótulo taparía un «?», se coloca por encima
    var choca = (dudas[g] || []).some(function (x) { return Math.abs(x - medio) < w / 2 + 20; }), ry = filas[g] - (choca ? 84 : 48);
    if (g === G && choca) sube = 36;
    rotulos += '<g class="fila"><rect x="' + (medio - w / 2) + '" y="' + ry + '" width="' + w + '" height="30" rx="15"/><text x="' + medio + '" y="' + (ry + 20) + '" text-anchor="middle">' + t + "</text></g>";
  }
  var alto = yoY + altoYo + 16 + sube;
  caja.innerHTML = '<svg width="' + total + '" height="' + alto + '" viewBox="0 ' + -sube + " " + total + " " + alto + '">' + lineas + nodos + sellos + rotulos + "</svg>";
}

function dibujarAbanico() {
  var G = generacionesVistas(), radios = [84], g, n, sector = {}, numeros = [], reparto = G > INICIO, letra = todas ? 11.5 : 13;
  // Con todas las generaciones, cada persona ocupa según los antepasados que tiene encima
  function hojas(n) { return seVe(2 * n) || seVe(2 * n + 1) ? hojas(2 * n) + hojas(2 * n + 1) : 1; }
  (function repartir(n, a0, a1) {
    if (n > 1) { sector[n] = [a0, a1]; numeros.push(n); }
    if (generacion(n) >= G || (n > 1 && reparto && !hueco[n])) return;
    if (n > 1 && reparto && !seVe(2 * n) && !seVe(2 * n + 1)) return;
    var h = hojas(2 * n), parte = !reparto ? 0.5 : h / (h + hojas(2 * n + 1));
    if (reparto && generacion(n) < 3) parte = (parte + 0.5) / 2;
    var medio = a0 + (a1 - a0) * parte;
    repartir(2 * n, a0, medio); repartir(2 * n + 1, medio, a1);
  })(1, 0, Math.PI);
  function largo(p) { return ancho(nombreCorto(p) + " " + apellidos(p), letra, 600); }
  function angulo(n) { return sector[n][1] - sector[n][0]; }
  for (g = 1; g <= G; g++) {
    var pide = 0, curva = 0, fino = 0;
    numeros.forEach(function (n) {
      if (generacion(n) !== g || !hueco[n]) return;
      var a = Math.max(ancho(nombreCorto(hueco[n]), 16, 700), ancho(apellidos(hueco[n]), 14.5));
      pide = Math.max(pide, reparto ? largo(hueco[n]) : a); curva = Math.max(curva, (a + 24) / angulo(n)); fino = Math.max(fino, (todas ? 14 : 30) / angulo(n));
    });
    // Hasta los bisabuelos, el nombre sigue la curva; más arriba va a lo largo del radio
    radios[g] = g <= 3 ? Math.max(radios[g - 1] + 100, curva + 40, reparto ? 2 * (curva + 8) - radios[g - 1] : 0) : radios[g - 1] + pide + 34;
    if (g > 3 && reparto) radios[g] = Math.max(radios[g], 2 * fino - radios[g - 1]);
  }
  var R = radios[G], cx = R + 36, cy = R + 36, s = "", defs = "", signos = "";
  function pt(r, a) { return (cx - r * Math.cos(a)).toFixed(2) + " " + (cy - r * Math.sin(a)).toFixed(2); }
  numeros.forEach(function (n) {
    var g = generacion(n), a0 = sector[n][0], a1 = sector[n][1], r0 = radios[g - 1], r1 = radios[g], p = hueco[n], am = (a0 + a1) / 2;
    var d = "M" + pt(r0, a0) + "L" + pt(r1, a0) + "A" + r1 + " " + r1 + " 0 0 1 " + pt(r1, a1) + "L" + pt(r0, a1) + "A" + r0 + " " + r0 + " 0 0 0 " + pt(r0, a0) + "z";
    if (!p) { s += '<path class="sector hueco" d="' + d + '" data-r="' + ramasDe(n) + '"/>'; return; }
    var v = claseVivo(p), rm = (r0 + r1) / 2, t = "";
    if (reparto && g > 3) {
      var gt = am * 180 / Math.PI;
      t = '<text class="' + v.trim() + '" font-size="' + letra + '" font-weight="600" text-anchor="middle" transform="translate(' + pt(rm, am) + ") rotate(" + (gt > 90 ? gt - 180 : gt) + ')" y="4">' + esc(nombreCorto(p) + " " + apellidos(p)) + "</text>";
    } else [[nombreCorto(p), 16, 700, 14, v], [apellidos(p), 14.5, 400, -6, v], [anos(p), 13, 400, -25, ""]].forEach(function (l, i) {
      if (g <= 3) {
        defs += '<path id="c' + n + "-" + i + '" d="M' + pt(rm + l[3], a0) + "A" + (rm + l[3]) + " " + (rm + l[3]) + " 0 0 1 " + pt(rm + l[3], a1) + '"/>';
        t += '<text class="' + l[4].trim() + '" font-size="' + l[1] + '" font-weight="' + l[2] + '" text-anchor="middle"><textPath href="#c' + n + "-" + i + '" startOffset="50%">' + esc(l[0]) + "</textPath></text>";
      } else if (i < 2) {
        var gr = am * 180 / Math.PI, gira = gr > 90 ? gr - 180 : gr, dy = (i ? 14 : -3);
        t += '<text class="' + l[4].trim() + '" font-size="' + (g > 5 ? 11 : 13) + '" font-weight="' + l[2] + '" text-anchor="middle" transform="translate(' + pt(rm, am) + ") rotate(" + gira + ')" y="' + dy + '">' + esc(l[0]) + "</text>";
      }
    });
    s += '<g class="nodo rama-' + ramaDeNumero(n) + (p.estado === "probable" ? " probable" : "") + '" data-persona="' + p.id + '" data-r="' + ramasDe(n) + '" role="button" tabindex="0" aria-label="' + esc(nombreCompleto(p) + ", " + parentesco(p)) + '"><path class="caja gajo" d="' + d + '"/>' + t + "</g>";
    if (tieneMas(n)) { var donde = pt(r1 + (abiertos[n] ? 0 : 18), am).split(" "); signos += abreCierra(n, +donde[0], +donde[1], 13); }
  });
  var yo = porId[YO], v1 = claseVivo(yo), r = radios[0] - 6;
  s += '<g class="nodo yo rama-0" data-persona="' + YO + '" data-r="4 5 6 7" role="button" tabindex="0" aria-label="' + esc(nombreCompleto(yo)) + '"><path class="caja" d="M' + (cx - r) + " " + cy + "A" + r + " " + r + " 0 0 1 " + (cx + r) + " " + cy + 'z"/><text class="' + v1.trim() + '" x="' + cx + '" y="' + (cy - 34) + '" text-anchor="middle" font-size="16" font-weight="700">' + esc(yo.nombre) + '</text><text class="' + v1.trim() + '" x="' + cx + '" y="' + (cy - 15) + '" text-anchor="middle" font-size="14">' + esc(apellidos(yo)) + "</text></g>";
  var W = 2 * cx, H = cy + 16;
  $("#lienzo").innerHTML = '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '"><defs>' + defs + "</defs>" + s + signos + "</svg>";
}

function dibujarArbol() {
  (vista === "clasico" ? dibujarClasico : dibujarAbanico)();
  var l = $("#lienzo"), s = l.firstElementChild;
  if (!s) return;
  medida = { w: +s.getAttribute("width"), h: +s.getAttribute("height") };
  aplicarZoom();
  var b = $("#mas-generaciones"), hay = maxGeneracion() > INICIO;
  b.hidden = !hay; b.setAttribute("aria-pressed", todas);
  b.textContent = todas ? "Ver solo las más cercanas" : "Ver las " + (maxGeneracion() + 1) + " generaciones";
  centrarEnMi();
  resaltar();
}
// Las 18 generaciones se enseñan enteras; para leer los nombres se acerca
function verTodas(si) {
  todas = si; abiertos = {}; entero = si; zoom = 1; cerrarFicha(); dibujarArbol();
  if (si) mostrarEntero();
}
// Abre o cierra a los padres de una persona sin que se mueva de su sitio
function abrirPadres(n) {
  var signo = '#lienzo [data-mas="' + n + '"]', l = $("#lienzo"), antes = $(signo).getBoundingClientRect(), lejos = entero;
  if (abiertos[n]) Object.keys(abiertos).forEach(function (k) { var m = +k; while (m > n) m >>= 1; if (m === n) delete abiertos[k]; });
  else abiertos[n] = true;
  cerrarFicha(); l.classList.add("quieto"); dibujarArbol();
  if (lejos) mostrarEntero();
  else {
    var a = $(signo).getBoundingClientRect();
    l.scrollLeft += a.left - antes.left;
    var tope = $(".barra").offsetHeight + (abiertos[n] ? 200 * zoom : 20);
    scrollBy({ top: $(signo).getBoundingClientRect().top - Math.max(antes.top, tope), behavior: "instant" });
  }
  $(signo).focus({ preventScroll: true });
}
// Abre solo el camino que lleva hasta el número n
function abrirHasta(n) {
  if (seVe(n)) return;
  for (var k = n >> 1; generacion(k) >= INICIO; k >>= 1) abiertos[k] = true;
  dibujarArbol();
}
function resaltar() {
  $("#lienzo").classList.toggle("con-rama", !!ramaActiva);
  document.querySelectorAll("#lienzo [data-r]").forEach(function (e) { e.classList.toggle("apagado", !!ramaActiva && e.dataset.r.split(" ").indexOf(ramaActiva) < 0); });
  document.querySelectorAll("#ramas button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.rama === ramaActiva); });
}
function irAMi() {
  verDeCerca();
  var l = $("#lienzo"), n = l.querySelector('[data-persona="' + YO + '"]');
  n.scrollIntoView({ block: "center", inline: "center", behavior: "smooth" });
}
function centrarEnMi() {
  var l = $("#lienzo"), n = l.querySelector('[data-persona="' + YO + '"]');
  if (!n) return;
  var a = n.getBoundingClientRect(), b = l.getBoundingClientRect();
  l.scrollLeft += a.left + a.width / 2 - b.left - b.width / 2;
}
// Tamaño del árbol: 1 es el normal; «entero» lo encoge hasta que cabe en la pantalla
var zoom = 1, entero = false, medida = { w: 1, h: 1 };
function zoomEntero() { return Math.min(1, $("#lienzo").clientWidth / medida.w, Math.max(200, innerHeight - 190) / medida.h); }
function aplicarZoom() {
  var l = $("#lienzo"), s = l.firstElementChild, minimo = zoomEntero();
  zoom = entero ? minimo : Math.max(minimo, Math.min(2, zoom));
  s.style.width = medida.w * zoom + "px"; s.style.height = medida.h * zoom + "px";
  // De lejos las líneas se engordan para que no desaparezcan
  s.style.setProperty("--grueso", Math.max(6, 1.6 / zoom) + "px");
  var sobra = l.scrollWidth > l.clientWidth + 2;
  $("#aviso").hidden = $("#ir-a-mi").hidden = !sobra;
  l.classList.toggle("movible", sobra || medida.h * zoom > innerHeight - 100);
  $("#alejar").disabled = zoom <= minimo + 0.001; $("#acercar").disabled = zoom >= 2;
  $("#entero").textContent = entero ? "Ver de cerca" : "Ver entero";
}
// Cambia el tamaño sin mover el punto (x, y) de la pantalla
function hacerZoom(nuevo, x, y) {
  var l = $("#lienzo"), s = l.firstElementChild, a = s.getBoundingClientRect(), b = l.getBoundingClientRect();
  if (x === undefined) { x = b.left + b.width / 2; y = (Math.max(64, b.top) + Math.min(innerHeight, b.bottom)) / 2; }
  var px = (x - a.left) / a.width, py = (y - a.top) / a.height;
  cerrarFicha(); entero = nuevo <= zoomEntero(); zoom = nuevo; aplicarZoom();
  a = s.getBoundingClientRect();
  l.scrollLeft += a.left + px * a.width - x;
  scrollBy({ top: s.getBoundingClientRect().top + py * a.height - y, behavior: "instant" });
}
function mostrarEntero() {
  cerrarFicha(); entero = true; aplicarZoom();
  scrollBy({ top: $("#lienzo").getBoundingClientRect().top - $(".barra").offsetHeight - 6, behavior: "instant" });
}
// Vuelve al tamaño normal si de lejos no se leen los nombres
function verDeCerca() { if (zoom < 0.7) { entero = false; zoom = 1; aplicarZoom(); } }
function prepararZoom() {
  var l = $("#lienzo"), pinza = null;
  $("#acercar").onclick = function () { hacerZoom(zoom * 1.4); };
  $("#alejar").onclick = function () { hacerZoom(zoom / 1.4); };
  $("#entero").onclick = function () {
    if (!entero) return mostrarEntero();
    entero = false; zoom = 1; aplicarZoom();
    l.querySelector(".yo").scrollIntoView({ block: "center", inline: "center", behavior: "instant" });
  };
  // Control y rueda del ratón, o dos dedos en el panel táctil
  l.addEventListener("wheel", function (e) {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    hacerZoom(zoom * Math.exp(-Math.max(-25, Math.min(25, e.deltaY)) / 100), e.clientX, e.clientY);
  }, { passive: false });
  // Pellizco con dos dedos en el móvil
  function dedos(e) { var a = e.touches[0], b = e.touches[1]; return { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 }; }
  l.addEventListener("touchstart", function (e) { if (e.touches.length === 2) { e.preventDefault(); pinza = { d: dedos(e).d, zoom: zoom }; } }, { passive: false });
  l.addEventListener("touchmove", function (e) {
    if (!pinza || e.touches.length !== 2) return;
    e.preventDefault();
    var t = dedos(e); hacerZoom(pinza.zoom * t.d / pinza.d, t.x, t.y);
  }, { passive: false });
  l.addEventListener("touchend", function () { pinza = null; });
}
// Con el ratón, se mantiene pulsado y se arrastra, como en un mapa. Con el dedo ya se desliza solo
function arrastrarArbol() {
  var l = $("#lienzo"), desde = null, movido = false;
  l.addEventListener("mousedown", function (e) {
    movido = false;
    if (e.button === 0 && l.classList.contains("movible")) desde = { x: e.clientX, y: e.clientY, izq: l.scrollLeft, alto: scrollY };
  });
  function soltar() { desde = null; l.classList.remove("arrastrando"); }
  addEventListener("mousemove", function (e) {
    if (!desde) return;
    if (!(e.buttons & 1)) return soltar();
    var dx = e.clientX - desde.x, dy = e.clientY - desde.y;
    if (!movido && Math.abs(dx) + Math.abs(dy) < 6) return;
    if (!movido) { movido = true; cerrarFicha(); l.classList.add("arrastrando"); }
    l.scrollLeft = desde.izq - dx;
    scrollTo({ top: desde.alto - dy, behavior: "instant" });
  });
  addEventListener("mouseup", function () { soltar(); setTimeout(function () { movido = false; }, 0); });
  // Al soltar después de arrastrar no se abre ninguna ficha
  addEventListener("click", function (e) { if (movido) { movido = false; e.stopPropagation(); e.preventDefault(); } }, true);
}
