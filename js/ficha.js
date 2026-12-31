// Tarjeta de cada persona y visor de documentos y fotos
var fichaOrigen = null;

function lineaDato(nombre, e, conEstado) {
  var t = [fechaLarga(e), e.lugar && nombreLugar(e.lugar)].filter(Boolean).join(", ") + (e.nota ? ". " + e.nota : "");
  return "<dt>" + nombre + "</dt><dd>" + esc(t || "Sin datos") + (conEstado ? '<span class="estado">' + mayus(ESTADOS[e.estado || "familia"]) + ". " + esc(FUENTES[e.fuente || "familia"] || e.fuente) + "</span>" : "") + "</dd>";
}
function htmlFicha(p) {
  var r = rama(p), sitio = lugar((p.nacimiento || {}).lugar) || lugar((p.muerte || {}).lugar) || lugar((p.vivio || [])[0]) || lugar(p.familiaDe);
  if (sitio && !sitio.foto) sitio = null;
  var cab = p.foto ? '<div class="cabecera"><img class="' + claseVivo(p).trim() + '" src="' + esc(p.foto) + '" alt=""></div>'
    : sitio ? '<div class="cabecera"><img src="' + esc(sitio.foto.archivo) + '" alt=""><span class="pie-foto">' + esc(sitio.nombre) + ". " + esc(sitio.foto.autor) + ", " + esc(sitio.foto.licencia) + "</span></div>"
    : '<div class="cabecera sin-foto"><span class="' + claseVivo(p).trim() + '">' + esc(iniciales(p)) + "</span></div>";

  var bodas = parejasDe(p).map(function (q) { return bodaDe(p, q); }).filter(Boolean);
  var datos = [["Nacimiento", p.nacimiento]].concat(bodas.map(function (b) { return ["Boda", b]; }), [["Muerte", p.muerte]]).filter(function (d) { return d[1]; });
  // Si todo viene de la misma fuente y con el mismo estado, se dice una sola vez al final
  var origenes = [{ estado: p.estado, fuente: p.fuente }].concat(datos.map(function (d) { return d[1]; })).map(function (e) { return (e.estado || "familia") + "|" + (e.fuente || "familia"); });
  var iguales = origenes.every(function (o) { return o === origenes[0]; });
  var h = datos.map(function (d) { return lineaDato(d[0], d[1], !iguales); }).join("");
  if (!p.nacimiento) h = "<dt>Nacimiento</dt><dd>Sin datos</dd>" + h;
  if (!p.muerte) h += p.vive === false ? "<dt>Muerte</dt><dd>Falleció, sin fecha</dd>" : p.vive === true ? "<dt>Vive</dt><dd>Sí</dd>" : "<dt>Vive</dt><dd>No consta que haya fallecido</dd>";
  if (p.familiaDe) h += "<dt>Familia de</dt><dd>" + esc(nombreLugar(p.familiaDe)) + "</dd>";
  if (p.vivio) h += "<dt>Vivió en</dt><dd>" + p.vivio.map(function (l) { return esc(nombreLugar(l)); }).join(", ") + "</dd>";
  if (p.oficio) h += "<dt>Oficio</dt><dd>" + esc(p.oficio) + "</dd>";
  function lista(t, l) { if (l.length) h += "<dt>" + t + "</dt><dd>" + l.map(function (q) { return boton(q); }).join("") + "</dd>"; }
  lista("Padres", [porId[p.padre], porId[p.madre]].filter(Boolean));
  lista("Pareja", parejasDe(p)); lista("Hijos", hijosDe(p)); lista("Hermanos", hermanosDe(p));

  var docs = DOCUMENTOS.filter(function (d) { return (d.personas || []).indexOf(p.id) >= 0; });
  if (docs.length) h += "<dt>Documentos</dt><dd>" + docs.map(function (d) { return '<button type="button" class="enlace" data-documento="' + esc(d.id) + '">' + esc(d.titulo) + "</button>"; }).join("<br>") + "</dd>";
  var dia = p.eseDia ? '<p class="historia"><b>El día en que nació.</b> ' + esc(p.eseDia.texto) + ' <span class="estado">' + esc(p.eseDia.fuente) + "</span></p>" : "";
  return '<button type="button" class="cerrar" aria-label="Cerrar">×</button>' + cab + '<div class="cuerpo"><h3 class="' + claseVivo(p).trim() + '">' + esc(nombreCompleto(p)) + '</h3><p class="parentesco">' + parentesco(p) + "</p><dl>" + h + "</dl>" +
    (p.historia ? '<p class="historia">' + conNombres(p.historia) + "</p>" : "") + dia +
    '<p class="fuente">' + (iguales ? "Todos los datos: " : "Parentesco: ") + ESTADOS[p.estado || "familia"] + ". " + esc(FUENTES[p.fuente || "familia"] || p.fuente) + ".</p></div>";
}

function abrirFicha(id, origen) {
  var p = porId[id], f = $("#ficha");
  if (!p) return;
  var enArbol = document.querySelector('#lienzo [data-persona="' + id + '"]'), desdeFicha = origen && f.contains(origen);
  var ancla = origen && !desdeFicha ? origen : enArbol && f.dataset.arbol === "1" ? enArbol : null;
  if (!desdeFicha) fichaOrigen = origen || null;
  document.querySelectorAll(".nodo.marcado").forEach(function (n) { n.classList.remove("marcado"); });
  if (enArbol) enArbol.classList.add("marcado");
  f.className = "ficha rama-" + rama(p);
  f.innerHTML = htmlFicha(p);
  f.setAttribute("aria-label", "Ficha");
  f.hidden = false; f.scrollTop = 0;
  if (ancla) {
    f.dataset.arbol = ancla.closest("#lienzo") ? "1" : "";
    if (f.dataset.arbol) centrarEnLienzo(ancla);
    colocarFicha(f, ancla.getBoundingClientRect());
  }
  f.focus({ preventScroll: true });
}
function centrarEnLienzo(n) {
  var l = $("#lienzo"), a = n.getBoundingClientRect(), b = l.getBoundingClientRect();
  if (a.left < b.left || a.right > b.right) l.scrollLeft += a.left + a.width / 2 - b.left - b.width / 2;
  if (a.top < 70 || a.bottom > innerHeight) window.scrollBy({ top: a.top - innerHeight / 3, behavior: "instant" });
}
function colocarFicha(f, a) {
  var w = 370, arriba = 76, max = innerHeight - arriba - 16;
  f.style.maxHeight = max + "px";
  var h = Math.min(f.offsetHeight, max), x = a.right + 12, vw = document.documentElement.clientWidth;
  if (x + w > vw - 12) x = a.left - w - 12;
  if (x < 12) x = Math.max(12, Math.min(vw - w - 12, a.left));
  var y = Math.max(arriba, Math.min(a.top - 10, innerHeight - h - 16));
  f.style.left = x + scrollX + "px"; f.style.top = y + scrollY + "px";
}
function cerrarFicha() {
  var f = $("#ficha");
  if (f.hidden) return;
  f.hidden = true; f.dataset.arbol = "";
  document.querySelectorAll(".nodo.marcado").forEach(function (n) { n.classList.remove("marcado"); });
  if (fichaOrigen && fichaOrigen.isConnected) fichaOrigen.focus({ preventScroll: true });
}

// Visor: lista es DOCUMENTOS o FOTOS
var visorLista = [], visorPos = 0, visorZoom = 1;
function abrirVisor(lista, pos) { visorLista = lista; visorPos = pos; visorZoom = 1; cerrarFicha(); pintarVisor(); if (!$("#visor").open) $("#visor").showModal(); }
function pintarVisor() {
  var d = visorLista[visorPos], v = $("#visor"), gente = (d.personas || []).map(function (id) { return porId[id]; }).filter(Boolean);
  var tapar = gente.some(esVivo) ? ' class="vivo"' : "", tipo = /\.(mp4|webm)$/i.test(d.archivo || "") ? "video" : /\.(mp3|ogg|m4a|wav)$/i.test(d.archivo || "") ? "audio" : "img", m = d.marca;
  var media = !d.archivo ? "<p>No tenemos copia. Al lado están sus datos.</p>" : '<div class="hoja" style="--zoom:' + visorZoom + '">' + (tipo === "img" ? "<img" + tapar + ' src="' + esc(d.archivo) + '" alt="' + esc(d.titulo) + '">' : "<" + tipo + tapar + ' src="' + esc(d.archivo) + '" controls></' + tipo + ">") +
    (m ? '<span class="marca" style="left:' + m.x + "%;top:" + m.y + "%;width:" + m.ancho + "%;height:" + m.alto + '%"></span>' : "") + "</div>";
  v.innerHTML = '<button type="button" class="cerrar" aria-label="Cerrar">×</button><div class="escena">' + media + '</div><div class="panel"><h3>' + conNombres(d.titulo) + "</h3>" +
    "<p>" + esc([d.ano, nombreLugar(d.lugar)].filter(Boolean).join(", ")) + "</p>" + (d.que ? "<p>" + conNombres(d.que) + "</p>" : "") +
    (gente.length ? "<p>" + (visorLista[0].procedencia !== undefined ? "Habla de " : "Salen ") + gente.map(function (p) { return boton(p); }).join(", ") + "</p>" : "") + (d.procedencia ? "<p>Procede de " + esc(d.procedencia) + "</p>" : "") +
    '<div class="botones"><button class="pastilla" data-visor="-1" aria-label="Anterior">←</button><button class="pastilla" data-visor="1" aria-label="Siguiente">→</button>' + (tipo === "img" && d.archivo ? '<button class="pastilla" data-zoom="0.5" aria-label="Acercar">+</button><button class="pastilla" data-zoom="-0.5" aria-label="Alejar">−</button>' : "") + "</div></div>";
}
function moverVisor(d) { visorPos = (visorPos + d + visorLista.length) % visorLista.length; visorZoom = 1; pintarVisor(); }
function zoomVisor(d) { visorZoom = Math.max(1, Math.min(5, visorZoom + d)); var h = $("#visor .hoja"); if (h) h.style.setProperty("--zoom", visorZoom); }
