// Lógica pura, sin página ni navegador: subtítulos -> frases con tiempos, elección de voz y velocidad.
const DoblajeCore = (() => {
  // ---------- idiomas ----------
  const IDIOMAS = {
    es: { nombre: 'Español', region: 'es-ES', preferidas: /m[óo]nica|jorge/i, prueba: 'Hola, así sonará el doblaje de tus vídeos.' },
    en: { nombre: 'English', region: 'en-US', otra: 'en-GB', preferidas: /samantha|ava|zoe|daniel|evan|nathan|tom\b|alex/i, prueba: 'Hello, this is how your dubbed videos will sound.' },
    fr: { nombre: 'Français', region: 'fr-FR', preferidas: /thomas|aur[ée]lie|audrey|marie/i, prueba: 'Bonjour, voici la voix qui doublera vos vidéos.' },
    de: { nombre: 'Deutsch', region: 'de-DE', preferidas: /anna|petra|markus|yannick|viktor/i, prueba: 'Hallo, so werden deine Videos klingen.' },
    it: { nombre: 'Italiano', region: 'it-IT', preferidas: /alice|federica|emma|luca/i, prueba: 'Ciao, ecco come suonerà il doppiaggio dei tuoi video.' },
    ru: { nombre: 'Русский', region: 'ru-RU', preferidas: /milena|katya|yuri|милена|катя|юрий/i, prueba: 'Привет, так будет звучать озвучка ваших видео.' }
  };
  const codigos = Object.keys(IDIOMAS);
  const esIdioma = (codigo, idioma) => new RegExp('^' + idioma + '([-_]|$)', 'i').test(codigo || '');
  // Ajuste donde se guarda la voz elegida: voz, vozHombre, vozEn, vozHombreEn, vozFr…
  const claveVoz = ({ genero, idioma }) => (genero === 'hombre' ? 'vozHombre' : 'voz') +
    (idioma === 'es' ? '' : idioma[0].toUpperCase() + idioma[1]);

  // ---------- ajustes ----------
  const porDefecto = (menu) => ({
    idioma: menu,                                      // idioma al que se dobla
    genero: 'mujer',                                   // mujer u hombre
    ...Object.fromEntries(codigos.flatMap((idioma) => ['mujer', 'hombre'].map((genero) => [claveVoz({ genero, idioma }), '']))), // '' = la mejor que haya
    velocidad: 1.1, maxima: 1.3, original: 15, volumenVoz: 100,
    ralentizar: false, ocultar: true, siempreEs: true,
    ritmos: {}                                         // lo rápido que habla cada voz, aprendido con el uso
  });
  const RANGOS = { velocidad: [0.7, 1.6, 0.05], maxima: [1, 2.5, 0.05], original: [0, 100, 5], volumenVoz: [10, 100, 5] };
  const OPCIONES = { idioma: codigos, genero: ['mujer', 'hombre'] };

  // Ajustes guardados + los de fábrica en lo que falte o no valga
  function validar(guardado, menu) {
    const res = porDefecto(menu);
    for (const k in res) {
      const v = guardado ? guardado[k] : undefined;
      if (v === undefined || v === null || typeof v !== typeof res[k]) continue;
      if (OPCIONES[k] && !OPCIONES[k].includes(v)) continue;
      if (RANGOS[k] && !(v >= RANGOS[k][0] && v <= RANGOS[k][1])) continue;
      res[k] = v;
    }
    return res;
  }

  // ---------- subtítulos -> frases ----------
  const limpiar = (t) => t
    .replace(/[\u200b\ufeff]/g, '')
    .replace(/\[[^\]]*\]|\([^)]*\)/g, ' ')   // [Música], (aplausos)
    .replace(/[♪♫]|>>+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^\s*[-–—]\s+/, '')
    .trim();

  // json3 de YouTube -> palabras con su inicio y su fin, en segundos
  function palabras(json) {
    const lineas = (json.events || [])
      .filter((e) => e.segs && !e.aAppend)
      .map((e) => ({
        ini: (e.tStartMs || 0) / 1000,
        dur: (e.dDurationMs || 3000) / 1000,
        texto: limpiar(e.segs.map((s) => s.utf8 || '').join(''))
      }))
      .filter((l) => l.texto)
      .sort((a, b) => a.ini - b.ini);
    return lineas.flatMap((l, i) => {
      const sig = lineas[i + 1];
      // Las líneas de los subtítulos automáticos se solapan: cada una acaba donde empieza la siguiente
      const dur = sig && sig.ini > l.ini ? Math.min(l.dur, sig.ini - l.ini) : l.dur;
      const porLetra = dur / l.texto.length;
      let pos = 0;
      return l.texto.split(' ').map((p) => {
        const ini = l.ini + pos * porLetra, fin = ini + p.length * porLetra;
        pos += p.length + 1;
        return { p, ini, fin };
      });
    });
  }

  const ABREVIATURA = /^(sr|sra|srta|dr|dra|ud|uds|etc|ej|núm|pág|vs|mr|mrs|ms|mm|mme|mlle|bzw|usw|nr|ca|z\.b|d\.h|u\.a|prof|sig|sigg|ecc|dott|г|ул|т\.е|т\.д)\.$/i;
  const PAUSA = 0.7, CORTA = 12, LARGA = 90, TOPE = 160; // segundos; caracteres

  function frases(json, idioma) {
    const res = [];
    let f = null;
    const cerrar = () => { if (f && /[\p{L}\p{N}]/u.test(f.texto)) res.push(f); f = null; };
    for (const w of palabras(json)) {
      if (f && w.ini - f.fin > PAUSA) cerrar();
      f = f ? { ini: f.ini, fin: w.fin, texto: f.texto + ' ' + w.p } : { ini: w.ini, fin: w.fin, texto: w.p };
      const n = f.texto.length;
      const punto = /[.!?…]["»”“']?$/.test(w.p) && !ABREVIATURA.test(w.p) &&
        !(idioma === 'de' && /^\d{1,2}\.$/.test(w.p)); // «am 3. Oktober»
      if ((punto && n >= CORTA) || (/[,;:]$/.test(w.p) && n > LARGA) || n > TOPE) cerrar();
    }
    cerrar();
    return res;
  }

  // Frase por la que seguir tras un salto o una pausa: la próxima, o la actual si va por la primera mitad
  function indiceEn(lista, t) {
    const i = lista.findIndex((f) => f.ini >= t - 0.3 || t < (f.ini + f.fin) / 2);
    return i < 0 ? lista.length : i;
  }

  // ---------- velocidad ----------
  const RITMO = 15;          // caracteres por segundo a velocidad 1, hasta conocer la voz
  const FRENO_MINIMO = 0.8;  // lo más que se ralentiza el vídeo
  const limitarRitmo = (r) => Math.min(30, Math.max(8, r));
  const claveRitmo = (voz) => (voz ? voz.voiceURI + '|' + voz.name : '');
  function ritmoDe(ritmos, voz) {
    const r = ritmos[claveRitmo(voz)];
    return Number.isFinite(r) ? limitarRitmo(r) : RITMO;
  }

  // Velocidad de la voz y del vídeo para que la frase quepa en su hueco (segundos)
  function encajar(texto, hueco, ritmo, aj) {
    const dura = texto.length / ritmo, maxima = Math.max(aj.velocidad, aj.maxima);
    const h = Math.max(hueco, 0.2);
    const voz = Math.min(maxima, Math.max(aj.velocidad, dura / h));
    const sobra = dura / voz / h;
    const video = aj.ralentizar && sobra > 1.03 ? Math.max(FRENO_MINIMO, 1 / sobra) : 1;
    return { voz, video };
  }

  // ---------- voces ----------
  // Nombres de las voces de macOS, para saber cuáles son de hombre y cuáles de mujer
  const HOMBRES = /^(jorge|juan|diego|carlos|eddy|reed|rocko|grandpa|alex|daniel|fred|tom|aaron|arthur|gordon|rishi|oliver|nathan|evan|lee|ralph|albert|junior|thomas|jacques|nicolas|markus|yannick|viktor|martin|luca|yuri|юрий)(?![\p{L}])/iu;
  const MUJERES = /^(m[óo]nica|marisol|paulina|ang[ée]lica|isabela|soledad|francisca|jimena|flo|sandy|shelley|grandma|samantha|ava|allison|susan|zoe|karen|moira|tessa|kate|serena|fiona|kathy|victoria|martha|catherine|nicky|joelle|noelle|stephanie|matilda|isha|am[ée]lie|aur[ée]lie|audrey|marie|chantal|anna|petra|helena|alice|federica|emma|paola|milena|katya|милена|катя)(?![\p{L}])/iu;
  // Voces de broma de macOS
  const BROMA = /^(bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|deranged|hysterical|pipe organ)\b/i;
  // Las que no conocemos salen en las dos listas
  const encaja = (v, genero) => !BROMA.test(v.name) && !(genero === 'hombre' ? MUJERES : HOMBRES).test(v.name);

  const MEJORADA = /enhanced|mejorad|am[ée]lior|optimis|verbessert|erweitert|migliorat|ottimizzat|улучшен/i;
  function peso(v, idioma) { // menos es mejor
    const s = v.name + v.voiceURI, l = IDIOMAS[idioma], region = v.lang.replace('_', '-');
    return (region === l.region || region === l.otra ? 0 : 10) + (l.preferidas.test(s) ? 0 : 3) + (v.localService === false ? 20 : 0) +
      (/premium/i.test(s) ? 0 : MEJORADA.test(s) ? 1 : 2);
  }

  // Voces para la lista, la mejor primero. Dos pueden llamarse igual (Mónica y Mónica mejorada): se numeran
  function listarVoces(voces, genero, idioma, mejorada = 'enhanced') {
    const vistas = {};
    return voces.filter((v) => esIdioma(v.lang, idioma)).map((v) => {
      const base = claveRitmo(v), n = (vistas[base] = (vistas[base] || 0) + 1);
      const calidad = /premium/i.test(v.voiceURI) && !/premium/i.test(v.name) ? ' · premium'
        : /enhanced/i.test(v.voiceURI) && !MEJORADA.test(v.name) ? ' · ' + mejorada : '';
      return { id: base + '|' + n, voz: v, texto: v.name + calidad + (n > 1 ? ` (${n})` : '') + ' — ' + v.lang };
    }).filter((e) => encaja(e.voz, genero)).sort((a, b) => peso(a.voz, idioma) - peso(b.voz, idioma));
  }

  function elegida(voces, aj, mejorada) {
    const lista = listarVoces(voces, aj.genero, aj.idioma, mejorada);
    return { lista, actual: lista.find((x) => x.id === aj[claveVoz(aj)]) || lista[0] || null };
  }

  // Frase lista para leer con los ajustes actuales
  function locucion(texto, voces, aj, velocidad) {
    const { actual } = elegida(voces, aj), u = new SpeechSynthesisUtterance(texto);
    if (actual) u.voice = actual.voz;
    u.lang = actual ? actual.voz.lang : IDIOMAS[aj.idioma].region;
    u.rate = velocidad;
    u.volume = aj.volumenVoz / 100;
    return u;
  }

  return { IDIOMAS, codigos, porDefecto, validar, RANGOS, frases, indiceEn, encajar, limitarRitmo, claveRitmo, ritmoDe, esIdioma, claveVoz, elegida, locucion };
})();
if (typeof module !== 'undefined') module.exports = DoblajeCore;
