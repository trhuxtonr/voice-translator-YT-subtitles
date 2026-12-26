// Menú de la extensión: el panel de ajustes, conectado con la pestaña de YouTube.
(async () => {
  document.documentElement.lang = Plataforma.menu;
  document.title = Plataforma.texto('nombre');
  const aj = DoblajeCore.validar(await Plataforma.leer(), Plataforma.menu);
  const guardar = (cambios) => { Object.assign(aj, cambios); Plataforma.guardar(cambios); };
  const [pestana] = await chrome.tabs.query({ active: true, currentWindow: true });
  const pedir = async (tipo) => {
    let e = null;
    try { e = await chrome.tabs.sendMessage(pestana.id, { tipo }); } catch { /* no es YouTube, o falta recargarla */ }
    panel.pintarEstado(e);
  };
  const panel = crearPanel({ aj, guardar, alternar: () => pedir('alternar') });
  panel.pintarAjustes();
  document.body.append(panel.estilo, panel.caja);
  await pedir('estado');
  setInterval(() => pedir('estado'), 700);
})();
