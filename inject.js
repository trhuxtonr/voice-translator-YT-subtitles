// Corre en la propia página de YouTube: recoge los subtítulos que descarga el reproductor
// y le pide la pista en el idioma elegido (o su traducción automática).
(() => {
  const MARCA = 'doblaje-yt';
  const NOMBRES = { es: 'Español', en: 'English', fr: 'Français', de: 'Deutsch', it: 'Italiano', ru: 'Русский' };
  const REGIONES = { es: 'es-ES', en: 'en-US', fr: 'fr-FR', de: 'de-DE', it: 'it-IT', ru: 'ru-RU' };
  const direcciones = new Map(); // vídeo -> última dirección de subtítulos que funcionó
  let anterior = null;           // pista que tenías antes de doblar
  let turno = 0;                 // cada petición nueva anula la que estuviera en marcha

  const avisar = (tipo, datos) => window.postMessage({ marca: MARCA, de: 'pagina', tipo, ...datos }, location.origin);
  const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
  const reproductor = () => document.getElementById('movie_player');
  const esIdioma = (codigo, idioma) => new RegExp('^' + idioma + '(-|$)', 'i').test(codigo || '');

  // ---------- recoger subtítulos ----------
  const esDeSubtitulos = (url) => url.includes('/api/timedtext');
  function recoger(url, cuerpo) {
    try {
      const u = new URL(url, location.href), video = u.searchParams.get('v');
      const json = typeof cuerpo === 'string' ? JSON.parse(cuerpo) : cuerpo;
      if (!video || !json || !json.events) return;
      direcciones.set(video, u.href);
      avisar('subtitulos', { video, idioma: u.searchParams.get('tlang') || u.searchParams.get('lang') || '', json });
    } catch { /* vacío o en otro formato: no sirve */ }
  }

  const abrir = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (metodo, url, ...resto) {
    const u = String(url);
    if (esDeSubtitulos(u)) {
      this.addEventListener('load', () => {
        const r = this.response;
        recoger(u, r instanceof ArrayBuffer ? new TextDecoder().decode(r) : r);
      });
    }
    return abrir.call(this, metodo, url, ...resto);
  };
  const pedir = window.fetch;
  window.fetch = function (recurso, ...resto) {
    const respuesta = pedir.call(this, recurso, ...resto);
    const u = recurso instanceof Request ? recurso.url : String(recurso);
    if (esDeSubtitulos(u)) respuesta.then((r) => r.clone().text()).then((t) => recoger(u, t)).catch(() => {});
    return respuesta;
  };

  // ---------- elegir pista ----------
  // Mejor subtítulos escritos a mano que automáticos, y mejor una pista propia que una traducción
  function elegirPista(pistas, idioma) {
    const aMano = (p) => p.kind !== 'asr';
    const propias = pistas.filter((p) => esIdioma(p.languageCode, idioma));
    const directa = propias.find((p) => aMano(p) && [idioma, REGIONES[idioma]].includes(p.languageCode)) ||
      propias.find(aMano) || propias[0];
    if (directa) return directa;
    const auto = pistas.find((p) => p.kind === 'asr'); // dice en qué idioma se habla
    const origen = (auto && pistas.find((p) => aMano(p) && p.languageCode === auto.languageCode)) ||
      pistas.find((p) => aMano(p) && /^en/i.test(p.languageCode)) || auto || pistas[0];
    return { ...origen, translationLanguage: { languageCode: idioma, languageName: NOMBRES[idioma] } };
  }
  const pistaActual = () => reproductor().getOption('captions', 'track') || {};
  const ponerPista = (p) => reproductor().setOption('captions', 'track', p);

  // Pistas del vídeo cuando el reproductor esté listo. null = no tiene subtítulos
  async function esperarPistas(video, vigente) {
    for (let i = 0; i < 40 && vigente(); i++) {
      try {
        const j = reproductor(), r = j.getPlayerResponse();
        if (r.videoDetails.videoId === video) {
          if (!r.captions || !r.captions.playerCaptionsTracklistRenderer) return null;
          j.loadModule('captions');
          const pistas = j.getOption('captions', 'tracklist', { includeAsr: true }) || [];
          if (pistas.length) return pistas;
        }
      } catch { /* aún no está listo */ }
      await esperar(250);
    }
    return null;
  }

  // Solo cambia los subtítulos en pantalla. YouTube a veces vuelve a poner los suyos al terminar de cargar: se repasa
  async function traducir(pista, idioma, vigente) {
    for (const ms of [0, 1200, 2000]) {
      await esperar(ms);
      if (!vigente()) return;
      try {
        const a = pistaActual();
        if (!esIdioma(a.translationLanguage ? a.translationLanguage.languageCode : a.languageCode, idioma)) ponerPista(pista);
      } catch { /* nada */ }
    }
  }

  async function cargar(video, idioma, soloVer) {
    const mio = ++turno, vigente = () => mio === turno;
    const pistas = await esperarPistas(video, vigente);
    if (!vigente()) return;
    if (!pistas) { if (!soloVer) avisar('sin-subtitulos', { video }); return; }
    const pista = elegirPista(pistas, idioma);
    if (soloVer) { traducir(pista, idioma, vigente); return; }
    try { anterior = anterior || pistaActual(); ponerPista(pista); } catch { /* queda el plan B */ }

    // Plan B: repetir la petición del reproductor pidiendo el otro idioma
    await esperar(4000);
    if (!vigente() || !direcciones.has(video)) return;
    const u = new URL(direcciones.get(video));
    if (esIdioma(u.searchParams.get('tlang') || u.searchParams.get('lang'), idioma)) return;
    u.searchParams.set('tlang', idioma);
    u.searchParams.set('fmt', 'json3');
    window.fetch(u.href).catch(() => {});
  }

  function restaurar(mantener) {
    turno++;
    const conservar = mantener && anterior && anterior.languageCode; // «siempre en tu idioma» con CC encendido
    try { if (anterior && !conservar) ponerPista(anterior.languageCode ? anterior : {}); } catch { /* nada */ }
    anterior = null;
  }

  window.addEventListener('message', ({ source, data: d }) => {
    if (source !== window || !d || d.marca !== MARCA || d.de !== 'doblaje') return;
    if (d.tipo === 'cargar') cargar(String(d.video), Object.hasOwn(NOMBRES, d.idioma) ? d.idioma : 'en', !!d.soloVer);
    if (d.tipo === 'restaurar') restaurar(!!d.mantener);
  });
})();
