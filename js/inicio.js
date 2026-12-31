// Pone todo en marcha: buscador, ojo, pulsaciones y teclado
(function () {
  function recordar(v) { try { if (v === undefined) return localStorage.getItem("ojo") === "1"; localStorage.setItem("ojo", v ? "1" : "0"); } catch (e) { return false; } }
  function ojo(v) { document.body.classList.toggle("ojo", v); $("#ojo").setAttribute("aria-pressed", v); }
  ojo(recordar());
  $("#ojo").onclick = function () { var v = !document.body.classList.contains("ojo"); ojo(v); recordar(v); };

  pintarPortada(); pintarParientes(); pintarAnecdotas(); pintarGalerias(); pintarRecorrido(); pintarLugares(); pintarApellidos(); pintarPlan();

  // Buscador
  var campo = $("#buscar"), lista = $("#sugerencias"), sel = -1;
  function sugerir() {
    var t = sinAcentos(campo.value.trim()).split(/\s+/).filter(Boolean);
    var l = t.length ? PERSONAS.filter(function (p) { var n = sinAcentos(nombreCompleto(p) + " " + parentesco(p)); return t.every(function (x) { return (" " + n).indexOf(" " + x) >= 0; }); }).slice(0, 8) : [];
    sel = l.length ? 0 : -1;
    lista.innerHTML = l.map(function (p, i) { return '<li role="option" id="op' + i + '" aria-selected="' + (i === 0) + '" data-id="' + p.id + '">' + punto(rama(p)) + '<span><span class="' + claseVivo(p).trim() + '">' + esc(nombreCompleto(p)) + "</span><small>" + parentesco(p) + "</small></span></li>"; }).join("") || (t.length ? "<li>No hay nadie con ese nombre</li>" : "");
    lista.hidden = !t.length; campo.setAttribute("aria-expanded", !!t.length); marcar();
  }
  function marcar() { lista.querySelectorAll("[data-id]").forEach(function (o, i) { o.setAttribute("aria-selected", i === sel); }); campo.setAttribute("aria-activedescendant", sel >= 0 ? "op" + sel : ""); }
  function elegir(id) {
    campo.value = ""; sugerir(); campo.blur();
    if (numeroDe[id] && generacion(numeroDe[id]) > LIMITE && !todas) verTodas(true, id);
    if (numeroDe[id]) verDeCerca();
    var n = document.querySelector('#lienzo [data-persona="' + id + '"]');
    if (n) centrarEnLienzo(n);
    abrirFicha(id, n || campo);
  }
  campo.oninput = sugerir; campo.onfocus = sugerir;
  campo.onkeydown = function (e) {
    var o = lista.querySelectorAll("[data-id]");
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (o.length) sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + o.length) % o.length; marcar(); }
    else if (e.key === "Enter" && o[sel]) { e.preventDefault(); elegir(o[sel].dataset.id); }
    else if (e.key === "Escape") { campo.value = ""; sugerir(); }
  };

  document.addEventListener("click", function (e) {
    var t = e.target, x;
    if ((x = t.closest("#sugerencias [data-id]"))) return elegir(x.dataset.id);
    if (!t.closest(".buscador")) lista.hidden = true;
    if ((x = t.closest("[data-persona]"))) { var enVisor = $("#visor").open; if (enVisor) $("#visor").close(); return abrirFicha(x.dataset.persona, enVisor ? $("#documentos") : x); }
    if (t.closest(".cerrar")) { $("#visor").open ? $("#visor").close() : cerrarFicha(); return; }
    if ((x = t.closest("[data-visor]"))) return moverVisor(+x.dataset.visor);
    if ((x = t.closest("[data-zoom]"))) return zoomVisor(+x.dataset.zoom);
    if ((x = t.closest("[data-foto]"))) return abrirVisor(FOTOS, +x.dataset.foto);
    if ((x = t.closest("[data-indice]"))) return abrirVisor(DOCUMENTOS, +x.dataset.indice);
    if ((x = t.closest("[data-documento]"))) { var i = DOCUMENTOS.findIndex(function (d) { return d.id === x.dataset.documento; }); if (i >= 0) abrirVisor(DOCUMENTOS, i); return; }
    if (!t.closest("#ficha")) cerrarFicha();
    if (t.closest("#mas-generaciones")) return verTodas(!todas);
    if ((x = t.closest("[data-mas]"))) return verTodas(true, x.dataset.mas);
    if ((x = t.closest("[data-rama]"))) { ramaActiva = ramaActiva === x.dataset.rama ? null : x.dataset.rama; return resaltar(); }
    if ((x = t.closest("[data-vista]"))) {
      vista = x.dataset.vista;
      document.querySelectorAll("#vistas button").forEach(function (b) { b.setAttribute("aria-pressed", b === x); });
      return dibujarArbol();
    }
    if ((x = t.closest("[data-filtro]"))) {
      var activo = x.getAttribute("aria-pressed") !== "true";
      document.querySelectorAll("[data-filtro]").forEach(function (b) { b.setAttribute("aria-pressed", activo && b === x); });
      document.querySelectorAll("#documentos .miniatura").forEach(function (m) { m.hidden = activo && m.dataset.ramas.split(" ").indexOf(x.dataset.filtro) < 0; });
    }
  });
  document.addEventListener("keydown", function (e) {
    if ($("#visor").open) { if (e.key === "ArrowLeft") moverVisor(-1); if (e.key === "ArrowRight") moverVisor(1); if (e.key === "+") zoomVisor(0.5); if (e.key === "-") zoomVisor(-0.5); return; }
    if (e.key === "Escape") cerrarFicha();
    var m = e.target.closest && e.target.closest("[data-mas]");
    if (m && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); return verTodas(true, m.dataset.mas); }
    var n = e.target.closest && e.target.closest(".nodo");
    if (n && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); abrirFicha(n.dataset.persona, n); }
  });
  $("#ver-parientes").onclick = function () { var p = $("#parientes"); p.hidden = !p.hidden; this.setAttribute("aria-expanded", !p.hidden); };
  $("#ir-a-mi").onclick = irAMi;
  arrastrarArbol(); prepararZoom();

  // Los textos se miden con la tipografía ya cargada para que no se corte ninguno
  var listo = document.fonts ? Promise.all(["400 16px Figtree", "700 16px Figtree"].map(function (f) { return document.fonts.load(f); })) : Promise.resolve();
  listo.then(dibujarArbol, dibujarArbol);
  // Al recargar, el navegador recupera el desplazamiento anterior: se vuelve a centrar
  addEventListener("pageshow", function () { setTimeout(centrarEnMi, 60); });
  var anchoPrevio = innerWidth, espera;
  addEventListener("resize", function () {
    if (innerWidth === anchoPrevio) return;
    anchoPrevio = innerWidth; clearTimeout(espera);
    espera = setTimeout(function () { cerrarFicha(); dibujarArbol(); var r = $("#recorrido")._redibujar; if (r) r(); }, 150);
  });
})();
