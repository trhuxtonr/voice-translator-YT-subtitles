# voice-translator-YT-subtitles

[Español](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Italiano** · [Русский](README.ru.md)

Estensione per Brave e Chrome su macOS che **legge ad alta voce i sottotitoli di YouTube, tradotti nella tua lingua,** con le voci di sistema. Doppia in spagnolo, inglese, francese, tedesco, italiano e russo. Scegli una voce femminile o maschile, e l’audio originale si abbassa durante il doppiaggio.

<p align="center"><img src="capturas/panel-it.png" width="318" alt="Pannello delle impostazioni dell’estensione"></p>

## Funzioni

- **Doppia in sei lingue:** spagnolo, inglese, francese, tedesco, italiano e russo. Se non ci sono sottotitoli nella lingua scelta, usa la traduzione automatica di YouTube.
- **Voce femminile o maschile,** a scelta tra quelle installate in macOS.
- **Abbassa l’audio originale** durante il doppiaggio e poi lo ripristina.
- **Si adatta al video:** accelera la voce se una frase non ci sta, e rispetta pause, salti e pubblicità.
- **Impara il ritmo di ogni voce** e lo ricorda, per essere più precisa fin dalla prima frase.
- **Nasconde i sottotitoli** durante il doppiaggio (si può disattivare).
- **Rallentare un po’ il video** (facoltativo): se una frase non ci sta nemmeno alla velocità massima, rallenta il video fino a 0,8×.
- **Sottotitoli sempre nella tua lingua,** anche senza doppiaggio, se CC è attivo (si può disattivare).
- **Interfaccia nelle stesse sei lingue**, secondo quella del browser. Con qualsiasi altra lingua appare in inglese.

## Requisiti

- macOS con Brave, Chrome o un altro browser basato su Chromium (versione 111 o successiva).
- Una voce di macOS nella lingua scelta, meglio se migliorata: per esempio **Alice** per l’italiano.

Le voci si scaricano in Impostazioni di Sistema → Accessibilità, nella sezione dedicata alla lettura ad alta voce. Poi chiudi il browser con ⌘Q e riaprilo.

## Installazione

1. Scarica questo repository (**Code → Download ZIP**) e decomprimilo in una cartella definitiva.
2. Apri `brave://extensions` o `chrome://extensions` e attiva la **modalità sviluppatore**.
3. Fai clic sul pulsante per caricare un’estensione non pacchettizzata (**Load unpacked**) e scegli la cartella.
4. Ricarica YouTube.

## Uso

Fai clic sul pulsante con il codice della lingua (**ES**, **EN**, **FR**, **DE**, **IT** o **RU**) nei controlli del video. Diventa giallo quando il doppiaggio è attivo. Le impostazioni si aprono dall’icona dell’estensione:

| Impostazione | Cosa fa |
|---|---|
| Doppia in | Spagnolo, inglese, francese, tedesco, italiano o russo |
| Voce | Donna o Uomo e, sotto, la voce precisa. Ricorda la scelta per ciascuna |
| Velocità normale | Ritmo abituale della voce |
| Velocità massima se non ci sta | Quanto può accelerare nelle frasi lunghe |
| Volume dell’audio originale | Quanto si sente il video durante il doppiaggio |
| Rallenta un po’ il video se non ci sta | Rallenta il video, al massimo a 0,8×, nelle frasi che non ci stanno |
| Nascondi i sottotitoli nel doppiaggio | Toglie i sottotitoli dallo schermo quando il doppiaggio è attivo |
| Sottotitoli sempre nella lingua scelta | Traduce i sottotitoli di ogni video se CC è attivo |

Valori iniziali: velocità normale 1,10×, massima 1,30×, audio originale al 15%, voce al 100%. I sottotitoli sono nascosti durante il doppiaggio e sempre nella tua lingua.

## Limiti

- Senza sottotitoli non c’è doppiaggio.
- La qualità dipende dai sottotitoli e dalla traduzione di YouTube.
- Una sola voce legge tutto il video, anche se parlano più persone.
- Una modifica al lettore di YouTube può impedire all’estensione di funzionare.

## Privacy

Non raccoglie dati, non ha server propri e non usa il microfono. Non ascolta né analizza l’audio del video. Le impostazioni si salvano nel browser. Le uniche richieste che fa sono a YouTube, per ottenere i sottotitoli. In Chrome, se scegli una voce «Google», è Google a leggere il testo sui suoi server; le voci di macOS funzionano sul tuo computer.

## Licenza

[MIT](LICENSE). Progetto personale, senza legami con YouTube, Google o Apple.
