// Sincroniza la voz con el vídeo y controla el volumen, el freno y el botón del reproductor.
function crearMotor({ alPintar = () => {}, alPonerBoton = () => {} } = {}) {
  const C = DoblajeCore, P = Plataforma, T = P.texto, S = window.speechSynthesis;
  const MARCA = 'doblaje-yt';
  const aj = C.validar(null, P.menu);
  let activo = false, estado = T('desactivado');

  const idVideo = () => new URLSearchParams(location.search).get('v') || '';
  const reproductor = () => document.getElementById('movie_player');
  const hayAnuncio = () => !!reproductor()?.classList.contains('ad-showing');
  const pedir = (tipo, datos) => window.postMessage({ marca: MARCA, de: 'doblaje', tipo, ...datos }, location.origin);

  function ponerEstado(t) {
    estado = t;
    const b = document.querySelector('.dyt-boton');
    if (b) {
      b.title = T('doblaje') + ': ' + t;
      b.setAttribute('aria-pressed', String(activo));
      b.firstChild.textContent = aj.idioma.toUpperCase();
    }
    alPintar();
  }

  // ---------- volumen del vídeo ----------
  const volumen = {
    tuyo: null, puesto: null, // null = no se ha tocado
    ajustar() {
      if (this.tuyo === null) this.tuyo = video.volume;
      const v = hayAnuncio() ? this.tuyo : this.tuyo * aj.original / 100;
      if (Math.abs(video.volume - v) > 0.005) { this.puesto = v; video.volume = v; }
    },
    alCambiar() {
      if (!activo || this.tuyo === null) return;
      if (this.puesto !== null && Math.abs(video.volume - this.puesto) < 0.005) return;
      this.tuyo = video.volume; // lo has movido tú: es la nueva referencia
      this.ajustar();
    },
    restaurar() {
      if (video && this.tuyo !== null) video.volume = this.tuyo;
      this.tuyo = this.puesto = null;
    }
  };

  // ---------- velocidad del vídeo ----------
  const freno = {
    tuya: 1, puesta: null, // null = sin frenar
    get base() { return this.puesta === null ? video.playbackRate || 1 : this.tuya; },
    poner(factor) {
      const base = this.base, v = Math.round(base * factor * 100) / 100;
      if (v >= base) { this.soltar(); return; }
      this.tuya = base;
      this.puesta = v;
      video.playbackRate = v;
    },
    soltar() {
      if (this.puesta === null) return;
      this.puesta = null;
      if (video) video.playbackRate = this.tuya;
    },
    alCambiar() { // la has cambiado tú mientras estaba frenado: manda la tuya
      if (this.puesta !== null && Math.abs(video.playbackRate - this.puesta) > 0.005) this.puesta = null;
    }
  };

  // ---------- voz ----------
  let dicha = null;            // frase que está sonando
  let avisaInicio = true;      // algunas voces no avisan al empezar
  let repetida = -1;           // última frase reintentada

  function callar() {
    dicha = null;
    freno.soltar();
    S.cancel();
  }

  function leer(f, siguiente) {
    const voces = S.getVoices(), voz = (C.elegida(voces, aj).actual || {}).voz;
    const ritmo = C.ritmoDe(aj.ritmos, voz);
    const hueco = ((siguiente ? siguiente.ini : f.fin + 1.5) - video.currentTime) / freno.base;
    const v = C.encajar(f.texto, hueco, ritmo, aj);
    freno.poner(v.video);
    const u = C.locucion(f.texto, voces, aj, v.voz);
    const yo = dicha = { u, pedida: performance.now(), empezo: 0, previsto: f.texto.length / ritmo / v.voz };
    u.onstart = () => { yo.empezo = performance.now(); };
    u.onend = () => {
      if (dicha !== yo) return;
      dicha = null;
      if (yo.empezo) aprender(voz, f.texto, (performance.now() - yo.empezo) / 1000, v.voz, ritmo);
      else avisaInicio = false;
      tic(); // la siguiente, sin esperar
    };
    u.onerror = (e) => {
      if (dicha !== yo) return;
      dicha = null;
      freno.soltar();
      if (e.error === 'not-allowed') ponerEstado(T('hazClic'));
      else if (e.error !== 'canceled' && e.error !== 'interrupted') ponerEstado(T('errorVoz') + ': ' + e.error);
    };
    S.speak(u);
  }

  // Cada voz habla a su ritmo: se mide y se guarda, para calcular bien desde la primera frase
  function aprender(voz, texto, segundos, velocidad, ritmo) {
    if (!voz || segundos < 0.8 || texto.length <= 20) return;
    const medido = texto.length / segundos / velocidad;
    const nuevo = Math.round(C.limitarRitmo(ritmo * 0.7 + medido * 0.3) * 10) / 10;
    if (aj.ritmos[C.claveRitmo(voz)] === nuevo) return;
    guardar({ ritmos: { ...aj.ritmos, [C.claveRitmo(voz)]: nuevo } });
  }

  // Una voz puede quedarse colgada: se corta y se reintenta la frase una sola vez
  function vigilarVoz() {
    const ahora = performance.now();
    if (!S.speaking && !S.pending && ahora - dicha.pedida > 1500) dicha = null; // terminó sin avisar
    else if (dicha.empezo) {
      if (ahora - dicha.empezo > (dicha.previsto * 2.5 + 5) * 1000) callar();
    } else if (avisaInicio && ahora - dicha.pedida > 4000) {
      callar();
      if (repetida !== indice) { repetida = indice; indice--; }
    }
  }

  // ---------- vídeo y frases ----------
  let video = null;
  let pedido = '';             // vídeo + idioma pedidos
  let pedidoEn = 0;            // cuándo, mientras no lleguen
  let lista = null, indice = 0; // frases del vídeo actual (null = aún no han llegado)
  let traducido = '';          // vídeo cuyos subtítulos en pantalla ya se han traducido
  const guardadas = new Map(); // vídeo + idioma -> frases
  const clave = () => idVideo() + '|' + aj.idioma;

  function recolocar() {
    if (!activo) return;
    callar();
    if (lista) indice = C.indiceEn(lista, video.currentTime);
  }
  const EVENTOS = {
    pause: recolocar, seeking: recolocar, timeupdate: () => { if (activo) tic(); },
    volumechange: () => volumen.alCambiar(), ratechange: () => freno.alCambiar()
  };
  function engancharVideo() {
    const v = document.querySelector('#movie_player video');
    if (v === video) return;
    if (video) for (const e in EVENTOS) video.removeEventListener(e, EVENTOS[e]);
    video = v;
    volumen.tuyo = volumen.puesto = freno.puesta = null;
    if (video) for (const e in EVENTOS) video.addEventListener(e, EVENTOS[e]);
  }

  function usarFrases(frases) {
    lista = frases;
    pedidoEn = 0;
    indice = video ? C.indiceEn(lista, video.currentTime) : 0;
    ponerEstado(T(lista.length ? 'activo' : 'subsVacios'));
  }

  // Al abrir otro vídeo (o cambiar de idioma) se piden sus subtítulos
  function prepararVideo() {
    if (clave() === pedido) return;
    callar();
    if (hayAnuncio()) { lista = null; return; } // las pistas llegan con el vídeo, no con el anuncio
    pedido = clave();
    lista = null;
    indice = 0;
    repetida = -1;
    const id = idVideo();
    if (!id) { ponerEstado(T('abreVideo')); return; }
    traducido = id;
    pedir('cargar', { video: id, idioma: aj.idioma });
    if (guardadas.has(pedido)) { usarFrases(guardadas.get(pedido)); return; }
    pedidoEn = Date.now();
    ponerEstado(T('buscando'));
  }

  // Sin doblaje: una vez por vídeo y solo con CC encendido, para respetar lo que elijas después
  function traducirEnPantalla() {
    const id = idVideo();
    if (!aj.siempreEs || !id || id === traducido || hayAnuncio()) return;
    if (document.querySelector('#movie_player .ytp-subtitles-button')?.getAttribute('aria-pressed') !== 'true') return;
    traducido = id;
    pedir('cargar', { video: id, idioma: aj.idioma, soloVer: true });
  }

  function tic() {
    ponerBoton();
    if (!activo) { traducirEnPantalla(); return; }
    engancharVideo();
    if (video) volumen.ajustar();
    prepararVideo();
    if (pedidoEn && Date.now() - pedidoEn > 18000) { pedidoEn = 0; ponerEstado(T('sinEntregar')); }
    if (!video || !lista) return;
    if (video.paused || video.seeking || hayAnuncio()) { if (dicha) callar(); return; }
    if (dicha) vigilarVoz();
    if (dicha) return;
    const t = video.currentTime;
    while (indice < lista.length - 1 && t - lista[indice].fin > 4) indice++; // muy retrasado: salta a lo de ahora
    const f = lista[indice];
    if (!f || t < f.ini - 0.1) { freno.soltar(); return; }
    indice++;
    leer(f, lista[indice]);
  }

  function alternar() {
    activo = !activo;
    if (activo) { pedido = ''; ponerEstado(T('iniciando')); }
    else {
      callar();
      volumen.restaurar();
      pedidoEn = 0;
      pedir('restaurar', { mantener: aj.siempreEs });
      ponerEstado(T('desactivado'));
    }
    ocultarSubtitulos();
    tic();
  }

  // ---------- botón ----------
  const ocultarSubtitulos = () => document.documentElement?.classList.toggle('dyt-ocultar', activo && aj.ocultar);
  function ponerBoton() {
    const barra = document.querySelector('#movie_player .ytp-right-controls-left') ||
      document.querySelector('#movie_player .ytp-right-controls');
    if (!barra || barra.querySelector('.dyt-boton')) return;
    document.querySelectorAll('.dyt-boton').forEach((x) => x.remove());
    const b = document.createElement('button');
    b.className = 'ytp-button dyt-boton';
    b.setAttribute('aria-label', T('doblaje'));
    b.append(document.createElement('span'));
    b.addEventListener('click', (e) => { e.stopPropagation(); alternar(); });
    barra.prepend(b);
    alPonerBoton(b);
    ponerEstado(estado);
  }

  // ---------- ajustes ----------
  function aplicar(nuevos) {
    const cambia = (k) => k in nuevos && nuevos[k] !== aj[k];
    const idioma = cambia('idioma'), siempre = cambia('siempreEs');
    Object.assign(aj, nuevos);
    if (idioma || siempre) traducido = activo ? idVideo() : '';
    if (idioma) ponerEstado(estado);
    if (!aj.ralentizar) freno.soltar();
    ocultarSubtitulos();
  }
  function guardar(cambios) {
    aplicar(cambios);
    try { Promise.resolve(P.guardar(cambios)).catch(() => {}); } catch { /* la extensión se ha recargado */ }
  }
  const cargarAjustes = async () => aplicar(C.validar(await P.leer(), P.menu));

  window.addEventListener('message', ({ source, data: d }) => {
    if (source !== window || !d || d.marca !== MARCA || d.de !== 'pagina') return;
    if (d.tipo === 'subtitulos') {
      const idioma = C.codigos.find((i) => C.esIdioma(d.idioma, i));
      if (!idioma) return;
      const k = d.video + '|' + idioma;
      guardadas.set(k, C.frases(d.json, idioma));
      if (guardadas.size > 20) guardadas.delete(guardadas.keys().next().value);
      if (activo && k === pedido && !lista) usarFrases(guardadas.get(k));
    }
    if (d.tipo === 'sin-subtitulos' && activo && d.video === idVideo() && !lista) {
      pedidoEn = 0;
      ponerEstado(T('sinSubs'));
    }
  });
  window.addEventListener('pagehide', () => { if (activo) S.cancel(); });
  S.getVoices(); // el navegador las carga la primera vez que se piden
  P.alCambiar(cargarAjustes);
  cargarAjustes().then(() => setInterval(tic, 100));

  return { aj, guardar, alternar, callar, get activo() { return activo; }, get estado() { return estado; } };
}
// --- arranque de la extensión ---
const motor = crearMotor();
chrome.runtime.onMessage.addListener((m, _quien, responder) => {
  if (m.tipo === 'alternar') motor.alternar();
  responder({ activo: motor.activo, estado: motor.estado });
});
