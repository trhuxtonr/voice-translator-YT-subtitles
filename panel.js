// Panel de ajustes. Lo usan el menú de la extensión y el userscript.
// Se construye con createElement porque YouTube bloquea innerHTML.
function crearPanel({ aj, guardar, alternar, antesDeProbar = () => {} }) {
  const C = DoblajeCore, P = Plataforma, T = P.texto, S = window.speechSynthesis;
  const crear = (etiqueta, props = {}, ...hijos) => {
    const e = Object.assign(document.createElement(etiqueta), props);
    e.append(...hijos);
    return e;
  };
  const estilo = crear('style', { textContent: `
    .caja { width: 290px; padding: 10px 14px; font: 13px/1.4 -apple-system, sans-serif; text-align: left; }
    .titulo { display: flex; justify-content: space-between; font-size: 15px; font-weight: 700; }
    .estado { margin: 0 0 6px; opacity: .75; }
    .rotulo { display: block; margin: 8px 0 2px; }
    output { float: right; font-variant-numeric: tabular-nums; }
    select, input[type=range], .ancho { width: 100%; box-sizing: border-box; }
    .ancho { padding: 5px; font: inherit; margin-top: 6px; }
    .alternar { font-weight: 600; }
    .grupo { display: flex; gap: 6px; margin-bottom: 6px; }
    .grupo label { flex: 1; position: relative; }
    .grupo input { position: absolute; opacity: 0; }
    .grupo span { display: block; text-align: center; padding: 4px; border: 1px solid #8888; border-radius: 6px; cursor: pointer; }
    .grupo input:checked + span { background: #ffd23f; border-color: #ffd23f; color: #111; font-weight: 600; }
    .grupo input:focus-visible + span { outline: 2px solid #4c8dff; outline-offset: 2px; }
    .casilla { display: flex; gap: 7px; align-items: center; margin: 8px 0 2px; }
  ` });

  const estado = crear('p', { className: 'estado' });
  estado.setAttribute('role', 'status');
  const encender = crear('button', { className: 'ancho alternar', onclick: alternar });

  const idioma = crear('select', { id: 'idioma' }, ...C.codigos.map((i) => new Option(C.IDIOMAS[i].nombre, i)));
  idioma.onchange = () => { guardar({ idioma: idioma.value }); pintarVoces(); };

  const generos = ['mujer', 'hombre'].map((g) => crear('input', {
    type: 'radio', name: 'genero', value: g, onchange: () => { guardar({ genero: g }); pintarVoces(); } }));
  const grupo = crear('div', { className: 'grupo' },
    ...generos.map((i) => crear('label', {}, i, crear('span', { textContent: T(i.value) }))));
  grupo.setAttribute('role', 'radiogroup');
  grupo.setAttribute('aria-label', T('voz'));

  // Una sola lista: enseña las voces de mujer o de hombre, y recuerda la elegida de cada clase
  const voz = crear('select', { id: 'voz', onchange: () => guardar({ [C.claveVoz(aj)]: voz.value }) });
  const textoSiempre = crear('span');
  function pintarVoces() {
    const { lista, actual } = C.elegida(S.getVoices(), aj, T('mejorada'));
    voz.replaceChildren(...lista.map((x) => new Option(x.texto, x.id)));
    if (actual) voz.value = actual.id;
    else voz.append(new Option(T('sinVoz'), ''));
    voz.disabled = !actual;
    voz.setAttribute('aria-label', T('voz') + ': ' + T(aj.genero));
    textoSiempre.textContent = T('siempre_' + aj.idioma);
  }
  S.addEventListener('voiceschanged', pintarVoces);

  let prueba = null; // se conserva para que el navegador no la descarte a mitad
  const probar = crear('button', { className: 'ancho', textContent: T('probar'), onclick: () => {
    antesDeProbar();
    S.cancel();
    prueba = C.locucion(C.IDIOMAS[aj.idioma].prueba, S.getVoices(), aj, aj.velocidad);
    S.speak(prueba);
  } });

  const barras = Object.entries(C.RANGOS).map(([k, [min, max, step]]) => {
    const valor = crear('output'), r = crear('input', { type: 'range', id: k, min, max, step });
    const pintar = () => {
      valor.textContent = max === 100 ? r.value + ' %'
        : Number(r.value).toLocaleString(P.menu, { minimumFractionDigits: 2 }) + '×';
    };
    r.oninput = () => { pintar(); guardar({ [k]: Number(r.value) }); };
    return { k, r, pintar, partes: [crear('label', { className: 'rotulo', htmlFor: k }, T(k) + ' ', valor), r] };
  });
  const casillas = ['ralentizar', 'ocultar', 'siempreEs'].map((k) => {
    const c = crear('input', { type: 'checkbox', id: k });
    c.onchange = () => guardar({ [k]: c.checked });
    return { k, c, parte: crear('label', { className: 'casilla' }, c, k === 'siempreEs' ? textoSiempre : T(k)) };
  });

  const titulo = crear('div', { className: 'titulo' }, T('nombre'));
  const caja = crear('div', { className: 'caja' }, titulo, estado, encender,
    crear('label', { className: 'rotulo', htmlFor: 'idioma', textContent: T('doblarA') }), idioma,
    crear('div', { className: 'rotulo', textContent: T('voz') }), grupo, voz, probar,
    ...barras.flatMap((b) => b.partes), ...casillas.map((c) => c.parte));

  return {
    estilo, caja, titulo,
    // Situación del vídeo. null = la pestaña no es de YouTube
    pintarEstado(e) {
      estado.textContent = e ? e.estado : T('recarga');
      encender.textContent = T(e && e.activo ? 'desactivar' : 'activar');
      encender.disabled = !e;
    },
    pintarAjustes() {
      idioma.value = aj.idioma;
      for (const i of generos) i.checked = i.value === aj.genero;
      for (const b of barras) { b.r.value = aj[b.k]; b.pintar(); }
      for (const c of casillas) c.c.checked = aj[c.k];
      pintarVoces();
    }
  };
}
