# voice-translator-YT-subtitles

**Español** · [English](README.en.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Русский](README.ru.md)

Extensión para Brave y Chrome en macOS que **lee en voz alta los subtítulos de YouTube, traducidos a tu idioma,** con las voces del sistema. Dobla al español, inglés, francés, alemán, italiano y ruso. Eliges voz de mujer o de hombre, y baja el audio original mientras dobla.

<p align="center"><img src="capturas/panel-es.png" width="318" alt="Panel de ajustes de la extensión"></p>

## Qué hace

- **Dobla a seis idiomas:** español, inglés, francés, alemán, italiano y ruso. Si no hay subtítulos en el idioma elegido, usa la traducción automática de YouTube.
- **Voz de mujer o de hombre,** a elegir entre las que tengas instaladas en macOS.
- **Baja el audio original** mientras dobla y lo restaura al terminar.
- **Se ajusta al vídeo:** acelera la voz si una frase no cabe, y respeta pausas, saltos y anuncios.
- **Aprende el ritmo de cada voz** y lo recuerda, para calcular mejor desde la primera frase.
- **Oculta los subtítulos** mientras dobla (se puede quitar).
- **Ralentizar un poco el vídeo** (opcional): si una frase no cabe ni a la velocidad máxima, frena el vídeo hasta 0,8×.
- **Subtítulos siempre en tu idioma,** aunque no uses el doblaje, si CC está encendido (se puede quitar).
- **Interfaz en los mismos seis idiomas**, según el del navegador. Con cualquier otro sale en inglés.

## Requisitos

- macOS con Brave, Chrome u otro navegador basado en Chromium (versión 111 o posterior).
- Recomendado: descargar las voces **Mónica (mejorada)** y **Jorge (mejorada)** para español, y voces mejoradas como **Samantha** y **Daniel** para inglés.

Para los demás idiomas, descarga una voz de mujer y otra de hombre, mejor si son mejoradas: por ejemplo **Thomas** (francés), **Anna** (alemán), **Alice** (italiano) o **Milena** (ruso).

En macOS 27: Ajustes del Sistema → Accesibilidad → Lectura y voz → ⓘ de «Voz del sistema» → el idioma que quieras → Voz. Después, cierra el navegador con ⌘Q y vuelve a abrirlo.

## Instalación

1. Descarga este repositorio (**Code → Download ZIP**) y descomprímelo en una carpeta fija.
2. Abre `brave://extensions` o `chrome://extensions` y activa el **Modo de desarrollador**.
3. Pulsa **Cargar descomprimida** y elige la carpeta.
4. Recarga YouTube.

## Uso

Pulsa el botón con el código del idioma (**ES**, **EN**, **FR**, **DE**, **IT** o **RU**) de los controles del vídeo. Se pone amarillo cuando el doblaje está activo. Los ajustes están en el icono de la extensión:

| Ajuste | Qué hace |
|---|---|
| Doblar al | Español, inglés, francés, alemán, italiano o ruso |
| Voz | Mujer u Hombre, y debajo la voz concreta. Recuerda la que elijas de cada una |
| Velocidad normal | Ritmo habitual de la voz |
| Velocidad máxima si no cabe | Tope al que puede acelerar en las frases largas |
| Volumen del audio original | Cuánto se oye el vídeo mientras se dobla |
| Ralentizar un poco el vídeo si no cabe | Frena el vídeo, como mucho a 0,8×, en las frases que no caben |
| Ocultar los subtítulos al doblar | Quita los subtítulos de la pantalla con el doblaje activo |
| Subtítulos siempre en el idioma elegido | Traduce los subtítulos de cada vídeo si CC está encendido |

De fábrica: velocidad normal 1,10×, máxima 1,30×, audio original al 15 %, voz al 100 %, y activados «Ocultar los subtítulos al doblar» y «Subtítulos siempre en tu idioma».

## Limitaciones

- Si el vídeo no tiene subtítulos, no hay doblaje.
- La calidad depende de los subtítulos y de la traducción de YouTube.
- Una sola voz lee todo el vídeo, aunque hablen varias personas.
- Un cambio en el reproductor de YouTube puede romper la extensión.

## Privacidad

No recoge datos, no tiene servidores propios y no usa el micrófono. No escucha ni analiza el audio del vídeo. Los ajustes se guardan en el navegador. Las únicas peticiones que hace son a YouTube, para obtener los subtítulos. En Chrome, si eliges una voz «Google», es Google quien lee el texto en sus servidores; las de macOS funcionan en tu equipo.

## Cómo está hecha

- `inject.js`: recoge los subtítulos que carga el reproductor y pide la pista en el idioma elegido.
- `core.js`: une los subtítulos en frases, elige la voz y calcula las velocidades.
- `content.js`: sincroniza la voz con el vídeo y controla el volumen y la velocidad.
- `panel.js`, `popup.html` y `popup.js`: ajustes.
- `textos.js`: textos en los seis idiomas.
- `plataforma.js`: idioma del navegador y guardado de ajustes.
- `_locales/`: descripción de la extensión en cada idioma.

## Licencia

[MIT](LICENSE). Proyecto personal, sin relación con YouTube, Google ni Apple.
