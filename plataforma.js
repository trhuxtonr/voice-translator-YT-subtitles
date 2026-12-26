// Lo que cambia entre la extensión y el userscript: idioma del navegador y dónde se guardan los ajustes.
const Plataforma = {
  menu: Textos.menuPara(chrome.i18n.getUILanguage()),
  texto: (k) => Textos.texto(Plataforma.menu, k),
  leer: () => chrome.storage.local.get(null),
  guardar: (cambios) => chrome.storage.local.set(cambios),
  alCambiar: (avisar) => chrome.storage.onChanged.addListener((c, zona) => { if (zona === 'local') avisar(); })
};
