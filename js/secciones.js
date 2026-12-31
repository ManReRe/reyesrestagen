function seccion(id, titulo, frase, html) {
  var s = $("#" + id);
  s.classList.toggle("vacia", !html);
  s.innerHTML = "<h2>" + esc(html && TITULOS[id] || titulo) + "</h2>" + (html || "<p>" + frase + "</p>");
  return s;
}
function plural(n, uno, varios) { return n + " " + (n === 1 ? uno : varios); }

function pintarPortada() {
  var yo = porId[YO];
  $("#titular").innerHTML = "Familia<br>" + esc(apellidos(yo));
  document.title = "Familia " + apellidos(yo);
  var pueblos = LUGARES.filter(function (l) { return !l.sinPueblo; }), as = sucesos().filter(function (s) { return !s.e.aprox; }).map(function (s) { return ano(s.e); }).filter(Boolean);
  $("#resumen").textContent = plural(PERSONAS.length, "persona", "personas") + " de " + plural(maxGeneracion() + 1, "generación", "generaciones") + ", entre " + plural(pueblos.length, "ciudad o pueblo", "ciudades y pueblos") + ". " +
    (as.length ? "La fecha exacta más antigua es de " + Math.min.apply(null, as) + "." : "Todavía no conocemos ninguna fecha.");
  $("#ramas").innerHTML = [4, 5, 6, 7].map(function (r) {
    var p = hueco[r];
    return '<button type="button" class="rama-' + r + '" data-rama="' + r + '" aria-pressed="false">' + punto(r) + '<span class="' + (p ? claseVivo(p).trim() : "") + '">' + esc(p ? apellidos(p) : NOMBRE_RAMA[r]) + "</span></button>";
  }).join("");
}

function pintarParientes() {
  // Una lista por cada pareja de antepasados, con sus otros hijos y descendientes
  var h = "";
  function lista(l) {
    return "<ul>" + l.map(function (p) { var c = hijosDe(p); return "<li>" + boton(p) + "<small>" + parentesco(p) + (anos(p) !== "Sin fechas" ? ", " + anos(p) : "") + "</small>" + parejasDe(p).map(function (q) { return "<small>Pareja: " + boton(q) + "</small>"; }).join("") + (c.length ? lista(c) : "") + "</li>"; }).join("") + "</ul>";
  }
  Object.keys(hueco).map(Number).filter(function (n) { return n > 1; }).forEach(function (n) {
    var p = hueco[n], l = hermanosDe(p).filter(function (q) { return !numeroDe[q.id]; });
    if (l.length) h += "<div><h3>" + esc(apellidos(p)) + "</h3><p><small>" + "Hermanos de mi " + parentesco(p).toLowerCase() + "</small></p>" + lista(l) + "</div>";
  });
  $("#parientes").innerHTML = h;
  $("#leyenda").innerHTML = [4, 5, 6, 7].map(function (r) { return "<span>" + punto(r) + NOMBRE_RAMA[r] + " y sus antepasados</span>"; }).join("") +
    '<span><svg width="34" height="22" aria-hidden="true"><g class="sello"><rect x="1" y="1" width="32" height="20" rx="10"/><circle cx="14" cy="11" r="5"/><circle cx="20" cy="11" r="5"/></g></svg>Pareja</span>' +
    '<span><svg width="34" height="22" aria-hidden="true"><rect x="2" y="2" width="30" height="18" rx="6" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/></svg>Parentesco probable</span>' +
    '<span><svg width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/><text x="12" y="17" text-anchor="middle" font-size="14" fill="currentColor">?</text></svg>Padres por encontrar</span>' +
    '<span><svg width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/><text x="12" y="17" text-anchor="middle" font-size="14" fill="currentColor">+</text></svg>Hay más antepasados</span>';
}

function pintarAnecdotas() {
  seccion("anecdotas", "Anécdotas", "Todavía no hay historias.", ANECDOTAS.length && '<div class="columnas">' + COLUMNAS.map(function (c, i) {
    var l = ANECDOTAS.filter(function (a) { return a.columna === i; });
    return "<div><h3>" + c + "</h3>" + (l.map(function (a) {
      return '<article class="anecdota">' + punto(a.rama) + "<h4>" + conNombres(a.titulo) + "</h4><p>" + conNombres(a.texto) + "</p>" + (a.documento ? '<button type="button" class="enlace" data-documento="' + esc(a.documento) + '">Ver el documento</button>' : "") + "</article>";
    }).join("") || '<p class="nada">Todavía no hay ninguna.</p>') + "</div>";
  }).join("") + "</div>");
}

function ramasDocumento(d) { return (d.personas || []).map(function (id) { return porId[id] ? rama(porId[id]) : 0; }); }
function miniatura(d, i, tipo) {
  var imagen = d.archivo && !/\.(mp4|webm|mp3|ogg|m4a|wav)$/i.test(d.archivo), vivo = (d.personas || []).some(function (id) { return porId[id] && esVivo(porId[id]); });
  var titulo = esc(d.titulo).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, function (_, id, t) { return '<span class="' + (porId[id] ? claseVivo(porId[id]).trim() : "") + '">' + t + "</span>"; });
  return '<button type="button" class="miniatura" data-' + tipo + '="' + i + '" data-ramas="' + ramasDocumento(d).join(" ") + '">' + (imagen ? '<img loading="lazy" class="' + (vivo ? "vivo" : "") + '" src="' + esc(d.archivo) + '" alt="">' : '<span class="sin-copia">' + (d.archivo ? "Reproducir" : "Sin copia") + "</span>") + "<b>" + titulo + "</b><small>" + esc([d.ano, nombreLugar(d.lugar)].filter(Boolean).join(", ")) + "</small></button>";
}
function pintarGalerias() {
  function porAno(a, b) { return (a.ano || 9999) - (b.ano || 9999); }
  FOTOS.sort(porAno); DOCUMENTOS.sort(porAno);
  seccion("fotos", "Fotos", "Todavía no hay fotos de la familia.", FOTOS.length && '<div class="galeria">' + FOTOS.map(function (d, i) { return miniatura(d, i, "foto"); }).join("") + "</div>");
  seccion("documentos", "Documentos", "Todavía no hay documentos.", DOCUMENTOS.length && '<div class="filtros">' + [4, 5, 6, 7].map(function (r) { return '<button type="button" class="rama-' + r + '" data-filtro="' + r + '" aria-pressed="false">' + punto(r) + NOMBRE_RAMA[r] + "</button>"; }).join("") + '</div><div class="galeria">' + DOCUMENTOS.map(function (d, i) { return miniatura(d, i, "indice"); }).join("") + "</div>");
}

// Recorrido por los años
var reloj = null;
function pintarRecorrido() {
  var con = sucesos().filter(function (s) { return ano(s.e); }).sort(function (a, b) { return String(a.e.fecha).localeCompare(String(b.e.fecha)); });
  var s = seccion("recorrido", "Recorrido", "El recorrido por los años empezará cuando tengamos la primera fecha.", con.length && '<div class="ano" id="ano"></div><p class="frase" id="frase"></p><div class="reproductor"><button type="button" class="principal" id="reproducir">Reproducir</button><input type="range" id="barra-anos" aria-label="Año"></div><div id="filas"></div><p class="nota" id="sin-lugar"></p>');
  if (!con.length) return;
  var anosT = con.map(function (x) { return ano(x.e); }), min = Math.min.apply(null, anosT), max = Math.max.apply(null, anosT), barra = $("#barra-anos");
  if (min === max) max = min + 1;
  barra.min = min; barra.max = max; barra.value = min;
  var sitios = LUGARES.filter(function (l) { return con.some(function (x) { return x.e.lugar === l.id; }); });
  function frase(x) {
    var p = x.personas[0], en = (x.e.lugar ? " en " + nombreLugar(x.e.lugar) : "") + (x.e.aprox ? ", en fecha aproximada" : "");
    var n = "[[" + p.id + "|" + nombreCompleto(p) + "]]";
    if (x.tipo === "boda") return (x.personas[1] ? n + " y [[" + x.personas[1].id + "|" + nombreCompleto(x.personas[1]) + "]] se casaron" : n + " se casó") + en + ".";
    return n + (x.tipo === "nacimiento" ? " nació" : " murió") + en + ".";
  }
  function dibujar() {
    var W = Math.max(300, $("#filas").clientWidth), izq = W < 600 ? 104 : 170, esc2 = function (a) { return izq + 12 + (a - min) / (max - min) * (W - izq - 30); }, H = sitios.length * 46 + 10;
    var h = '<svg class="linea-tiempo" height="' + H + '" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Momentos por pueblo">';
    sitios.forEach(function (l, i) {
      var y = i * 46 + 26, usados = {};
      h += '<text x="0" y="' + (y + 5) + '">' + esc(l.nombre) + '</text><path d="M' + izq + " " + y + "H" + W + '" stroke="var(--raya)" stroke-width="1.5"/>';
      con.filter(function (x) { return x.e.lugar === l.id; }).forEach(function (x) {
        var a = ano(x.e), k = usados[a] = (usados[a] || 0) + 1, cx = esc2(a), cy = y - (k - 1) * 11, c = 'class="rama-' + x.rama + '" data-ano="' + a + '"';
        h += x.tipo === "boda" ? "<path " + c + ' d="M' + cx + " " + (cy - 8) + "l8 8-8 8-8-8z" + '" fill="var(--c)"/>' : "<circle " + c + ' cx="' + cx + '" cy="' + cy + '" r="6.5" ' + (x.tipo === "nacimiento" ? 'fill="var(--c)"' : 'fill="var(--gris)" stroke="var(--c)" stroke-width="3"') + "/>";
      });
    });
    $("#filas").innerHTML = h + '<path id="aguja" stroke="var(--tinta)" stroke-width="2"/></svg>';
    aguja = function (a) { $("#aguja").setAttribute("d", "M" + esc2(a) + " 0V" + H); };
    poner(+barra.value);
  }
  var aguja = function () {};
  function poner(a) {
    barra.value = a; $("#ano").textContent = a; aguja(a);
    var hoy = con.filter(function (x) { return ano(x.e) === a; }), antes = con.filter(function (x) { return ano(x.e) < a; });
    $("#frase").innerHTML = hoy.length ? hoy.map(function (x) { return conNombres(frase(x)); }).join(" ") : "Antes, en " + ano(antes[antes.length - 1].e) + ": " + conNombres(frase(antes[antes.length - 1]));
    document.querySelectorAll("#filas [data-ano]").forEach(function (e) { e.style.opacity = +e.dataset.ano <= a ? 1 : 0.22; });
  }
  function parar() { clearInterval(reloj); reloj = null; $("#reproducir").textContent = "Reproducir"; }
  barra.oninput = function () { parar(); poner(+barra.value); };
  $("#reproducir").onclick = function () {
    if (reloj) return parar();
    if (+barra.value >= max) poner(min);
    this.textContent = "Pausa";
    reloj = setInterval(function () {
      var sig = anosT.filter(function (a) { return a > +barra.value; })[0];
      if (sig === undefined) return parar();
      poner(sig);
    }, 1900);
  };
  var sin = con.filter(function (x) { return !lugar(x.e.lugar); }).length;
  $("#sin-lugar").textContent = "Círculo lleno, nacimiento; rombo, boda; círculo hueco, muerte." + (sin ? " " + plural(sin, "momento no tiene", "momentos no tienen") + " lugar conocido y no " + (sin === 1 ? "sale" : "salen") + " en las filas." : "");
  dibujar();
  s._redibujar = dibujar;
}

function kilometros(a, b) {
  var r = Math.PI / 180, x = Math.sin((b.lat - a.lat) * r / 2), y = Math.sin((b.lon - a.lon) * r / 2);
  return 12742 * Math.asin(Math.sqrt(x * x + Math.cos(a.lat * r) * Math.cos(b.lat * r) * y * y));
}
function pintarLugares() {
  if (!LUGARES.length) return seccion("lugares", "Lugares", "Todavía no hay lugares.");
  var c = LUGARES[0], otros = LUGARES.slice(1).filter(function (l) { return !l.cerca; }), C = 320, max = Math.max.apply(null, otros.filter(function (l) { return !l.sinPueblo; }).map(function (l) { return kilometros(c, l); }).concat(1)), m = "", r = Math.PI / 180;
  m += '<circle class="aro" cx="' + C + '" cy="' + C + '" r="110"/><circle class="aro" cx="' + C + '" cy="' + C + '" r="220"/><text class="km" x="' + C + '" y="34" text-anchor="middle">Norte</text><path d="M' + C + ' 44v24" stroke="#cdb2c1" stroke-width="2"/>';
  otros.forEach(function (l) {
    var km = kilometros(c, l), dx = (l.lon - c.lon) * Math.cos((l.lat + c.lat) / 2 * r), dy = l.lat - c.lat, a = Math.atan2(dy, dx);
    var d = l.sinPueblo ? 270 : 220 * Math.max(0.18, Math.sqrt(km / max)), x = C + d * Math.cos(a), y = C - d * Math.sin(a), n = l.ramas.length || 1;
    (l.ramas.length ? l.ramas : ["0"]).forEach(function (q, i) {
      var o = (i - (n - 1) / 2) * 7, ox = o * Math.sin(a), oy = o * Math.cos(a);
      m += '<path class="rama-' + q + '" d="M' + (C + ox) + " " + (C + oy) + "L" + (x + ox) + " " + (y + oy) + '" stroke="var(--c)" stroke-width="5" stroke-linecap="round"' + (l.probable || l.sinPueblo ? ' stroke-dasharray="1 10"' : "") + "/>";
    });
    var der = x > C + 150, tx = der ? x : x + 16, anc = der ? "middle" : "start", ty = der ? y - 34 : y;
    m += '<circle class="rama-' + (l.ramas[0] || 0) + '" cx="' + x + '" cy="' + y + '" r="9" fill="' + (l.sinPueblo ? "var(--ciruela)" : "var(--c)") + '" stroke="var(--c)" stroke-width="3"/><text x="' + tx + '" y="' + ty + '" text-anchor="' + anc + '">' + esc(l.nombre) + '</text><text class="km" x="' + tx + '" y="' + (ty + 19) + '" text-anchor="' + anc + '">' + (l.sinPueblo ? "pueblo por saber" : Math.round(km) + " km") + "</text>";
  });
  m += '<circle cx="' + C + '" cy="' + C + '" r="13" fill="#f9eef4"/><text x="' + (C - 22) + '" y="' + (C + 6) + '" text-anchor="end" style="font-size:21px">' + esc(c.nombre) + "</text>";
  var verbo = { nacimiento: "Nacimiento", boda: "Boda", muerte: "Muerte" };
  var textos = LUGARES.map(function (l) {
    // Los sucesos más antiguos van plegados para no alargar la lista
    function antiguo(s) { return s.personas.every(function (p) { return numeroDe[p.id] && generacion(numeroDe[p.id]) > LIMITE; }); }
    var todos = sucesos().filter(function (s) { return s.e.lugar === l.id && ano(s.e); }).sort(function (a, b) { return ano(a.e) - ano(b.e); });
    function lineas(x) { return x.map(function (s) { return "<br>" + verbo[s.tipo] + " de " + s.personas.map(function (p) { return boton(p); }).join(" y ") + ", " + (s.e.aprox ? "hacia " : "") + ano(s.e) + "."; }).join(""); }
    var h = lineas(todos.filter(function (s) { return !antiguo(s); })), viejos = todos.filter(antiguo);
    var dist = l.cerca ? "A " + Math.round(kilometros(l, lugar(l.cerca))) + " km de " + nombreLugar(l.cerca) + "." : "";
    return '<div class="sitio"><h3>' + esc(l.nombre) + "</h3><p>" + (dist || conNombres(l.texto || "")) + (l.texto || dist ? h : h.replace("<br>", "")) + "</p>" +
      (viejos.length ? '<details><summary>' + plural(viejos.length, "momento más antiguo", "momentos más antiguos") + "</summary><p>" + lineas(viejos).replace("<br>", "") + "</p></details>" : "") + "</div>";
  }).join("");
  var album = LUGARES.filter(function (l) { return l.foto; }).map(function (l) { return '<figure><img loading="lazy" src="' + esc(l.foto.archivo) + '" alt="' + esc(l.foto.pie) + '"><figcaption>' + esc(l.foto.pie) + "<small>" + esc(l.foto.autor) + ", " + esc(l.foto.licencia) + "</small></figcaption></figure>"; }).join("");
  seccion("lugares", "Lugares", "", '<div class="dos"><svg class="mapa" viewBox="0 0 640 640" role="img" aria-label="Mapa de los lugares de la familia">' + m + "</svg><div>" + textos + '</div></div><div class="album">' + album + "</div>");
}

function pintarApellidos() {
  // Cada generación aporta el apellido de las mujeres de la anterior; el segundo apellido adelanta el de su madre
  var h = "", antiguas = "", G = maxGeneracion() + 1;
  for (var g = 1; g <= G; g++) {
    var ns = []; for (var n = Math.pow(2, g); n < Math.pow(2, g + 1); n++) if (g === 1 || n % 2) ns.push(n);
    var b = ns.map(function (n) {
      var p = hueco[n], hijo = hueco[Math.floor(n / 2)];
      if (!p && !hijo) return "";
      // Muy atrás solo se ponen los apellidos conocidos, y cada persona una vez
      if (g > LIMITE && (!p || !p.ap1 || numeroDe[p.id] !== n)) return "";
      var a = p ? p.ap1 : hijo.ap2, q = p || hijo;
      return '<button type="button" aria-expanded="false" class="rama-' + ramaDeNumero(n) + (a ? "" : " pendiente") + '" data-quien="' + q.id + '" data-via="' + (p ? "" : "madre") + '" data-falta="' + (a ? "" : "1") + '">' + esc(a || "Por saber") + "</button>";
    }).join("");
    var t = g === 1 ? "El padre y la madre" : g === 2 ? "Las abuelas" : "Las " + nombreFila(g).toLowerCase().replace(/buelos$/, "buelas");
    if (g > 5) t = "Las mujeres de " + nombreFila(g).toLowerCase();
    b = b && '<div class="generacion"><p>' + t + '</p><div class="apellidos" style="--t:' + ["", "clamp(52px,8vw,104px)", "clamp(42px,6vw,76px)", "clamp(33px,4.2vw,54px)", "clamp(27px,3vw,38px)"][Math.min(g, 4)] + '">' + b + '</div><p class="de-quien" hidden></p></div>';
    if (g > LIMITE) antiguas += b; else h += b;
  }
  if (antiguas) h += '<details class="antiguas"><summary>Apellidos más antiguos</summary>' + antiguas + "</details>";
  var primero = porId[YO].ap1, o = ORIGEN_APELLIDO;
  h += '<div class="origen"><h3>De dónde viene ' + esc(primero) + "</h3>" + (o.documentado || o.leyenda ? (o.documentado ? "<p><b>Documentado.</b> " + esc(o.documentado) + "</p>" : "") + (o.leyenda ? "<p><b>Leyenda.</b> " + esc(o.leyenda) + "</p>" : "") + '<p class="nota">' + esc(o.fuente) + "</p>" : "<p>Todavía no lo hemos investigado.</p>") + "</div>";
  seccion("apellidos", "Apellidos", "", h).addEventListener("click", function (ev) {
    var x = ev.target.closest("[data-quien]"); if (!x) return;
    var caja = x.closest(".generacion").querySelector(".de-quien"), abierto = x.getAttribute("aria-expanded") === "true", p = porId[x.dataset.quien];
    x.parentNode.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
    caja.hidden = abierto; if (abierto) return;
    x.setAttribute("aria-expanded", "true");
    caja.innerHTML = (x.dataset.falta ? "Falta el segundo apellido de " : x.dataset.via ? "Viene de la madre de " : "Viene de ") + boton(p) + ", " + parentesco(p).toLowerCase() + ".";
  });
}

function pintarPlan() {
  var h = Object.keys(hueco).map(Number).filter(function (n) { return n > 1 && generacion(n) <= LIMITE; }).sort(function (a, b) { return a - b; }).map(function (n) {
    var p = hueco[n], pl = PLAN[p.id] || {}, f = [];
    if (!p.ap2) f.push("segundo apellido");
    if (!p.nacimiento) f.push("nacimiento");
    else { if (!p.nacimiento.fecha) f.push("fecha de nacimiento"); if (!p.nacimiento.lugar) f.push("lugar de nacimiento"); else if ((lugar(p.nacimiento.lugar) || {}).sinPueblo) f.push("pueblo de nacimiento"); }
    var q = parejasDe(p)[0]; if (n % 2 === 0 && q && !(bodaDe(p, q) || {}).fecha) f.push("boda");
    if (p.vive === false && !(p.muerte || {}).fecha) f.push("muerte");
    if (!hueco[2 * n]) f.push("padres");
    if (!p.oficio) f.push("oficio");
    if (!f.length) return "";
    return '<article class="tarea rama-' + ramaDeNumero(n) + '"><h3>' + boton(p) + "</h3><small>" + parentesco(p) + "</small><p><b>Falta:</b> " + f.join(", ") + ".</p>" + (pl.donde ? "<p><b>Dónde puede estar:</b> " + esc(pl.donde) + "</p>" : "") + (pl.paso ? "<p><b>Siguiente paso:</b> " + esc(pl.paso) + "</p>" : "") + "</article>";
  }).join("");
  var lejos = PERSONAS.filter(function (p) { return numeroDe[p.id] && generacion(numeroDe[p.id]) > LIMITE; }).length;
  if (lejos) h += '<article class="tarea rama-6"><h3>Antepasados más antiguos</h3><small>' + plural(lejos, "persona", "personas") + '</small><p><b>Falta:</b> leer sus partidas. Por ahora sus parentescos son probables.</p><p><b>Dónde puede estar:</b> Libros de la parroquia de Villapalacios, en el Archivo Diocesano de Albacete.</p><p><b>Siguiente paso:</b> Empezar por las más recientes y subir de una en una.</p></article>';
  seccion("plan", "Plan", "No falta nada por buscar.", h && '<div class="tareas">' + h + "</div>");
}
