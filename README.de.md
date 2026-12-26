# voice-translator-YT-subtitles

[Español](README.md) · [English](README.en.md) · [Français](README.fr.md) · **Deutsch** · [Italiano](README.it.md) · [Русский](README.ru.md)

Erweiterung für Brave und Chrome auf macOS, die **YouTube-Untertitel in deiner Sprache laut vorliest,** mit den Stimmen des Systems. Sie synchronisiert auf Spanisch, Englisch, Französisch, Deutsch, Italienisch und Russisch. Du wählst eine Frauen- oder Männerstimme, und der Originalton wird dabei leiser.

<p align="center"><img src="capturas/panel-de.png" width="318" alt="Einstellungen der Erweiterung"></p>

## Funktionen

- **Synchronisiert in sechs Sprachen:** Spanisch, Englisch, Französisch, Deutsch, Italienisch und Russisch. Gibt es keine Untertitel in der gewählten Sprache, nutzt sie die automatische Übersetzung von YouTube.
- **Frauen- oder Männerstimme,** wählbar aus den in macOS installierten Stimmen.
- **Senkt den Originalton** beim Vorlesen und stellt ihn danach wieder her.
- **Passt sich dem Video an:** spricht schneller, wenn ein Satz nicht passt, und beachtet Pausen, Sprünge und Werbung.
- **Lernt das Tempo jeder Stimme** und merkt es sich, damit das Timing schon beim ersten Satz stimmt.
- **Blendet die Untertitel aus,** während vorgelesen wird (abschaltbar).
- **Video leicht verlangsamen** (optional): Passt ein Satz selbst bei Höchsttempo nicht, läuft das Video langsamer, bis 0,8×.
- **Untertitel immer in deiner Sprache,** auch ohne Synchronisation, wenn CC eingeschaltet ist (abschaltbar).
- **Oberfläche in denselben sechs Sprachen**, je nach Browsersprache. Bei allen anderen Sprachen erscheint sie auf Englisch.

## Voraussetzungen

- macOS mit Brave, Chrome oder einem anderen Chromium-Browser (Version 111 oder neuer).
- Eine macOS-Stimme in der gewählten Sprache, am besten eine verbesserte: für Deutsch zum Beispiel **Anna**.

Die Stimmen lassen sich in den Systemeinstellungen → Bedienungshilfen laden, im Bereich für gesprochene Inhalte. Beende danach den Browser mit ⌘Q und öffne ihn erneut.

## Installation

1. Lade dieses Repository herunter (**Code → Download ZIP**) und entpacke es in einen dauerhaften Ordner.
2. Öffne `brave://extensions` oder `chrome://extensions` und schalte den **Entwicklermodus** ein.
3. Klicke auf die Schaltfläche zum Laden einer entpackten Erweiterung (**Load unpacked**) und wähle den Ordner.
4. Lade YouTube neu.

## Verwendung

Klicke in der Videosteuerung auf die Schaltfläche mit dem Sprachkürzel (**ES**, **EN**, **FR**, **DE**, **IT** oder **RU**). Sie ist gelb, solange die Synchronisation läuft. Die Einstellungen öffnest du über das Symbol der Erweiterung:

| Einstellung | Wirkung |
|---|---|
| Synchronisieren auf | Spanisch, Englisch, Französisch, Deutsch, Italienisch oder Russisch |
| Stimme | Frau oder Mann, darunter die genaue Stimme. Die Auswahl wird für beide gemerkt |
| Normales Tempo | Übliches Sprechtempo |
| Höchsttempo, wenn es nicht passt | So schnell darf die Stimme bei langen Sätzen werden |
| Lautstärke des Originaltons | Lautstärke des Videos beim Vorlesen |
| Video leicht verlangsamen, wenn nötig | Verlangsamt das Video auf höchstens 0,8×, wenn ein Satz nicht passt |
| Untertitel beim Vorlesen ausblenden | Entfernt die Untertitel vom Bildschirm, solange vorgelesen wird |
| Untertitel immer in der gewählten Sprache | Übersetzt die Untertitel jedes Videos, wenn CC eingeschaltet ist |

Voreinstellung: normales Tempo 1,10×, Höchsttempo 1,30×, Originalton 15 %, Stimme 100 %. Untertitel werden beim Vorlesen ausgeblendet und sind immer in deiner Sprache.

## Einschränkungen

- Ohne Untertitel keine Synchronisation.
- Die Qualität hängt von den Untertiteln und der Übersetzung von YouTube ab.
- Eine einzige Stimme liest das ganze Video, auch wenn mehrere Personen sprechen.
- Änderungen am YouTube-Player können die Erweiterung unbrauchbar machen.

## Datenschutz

Die Erweiterung sammelt keine Daten, hat keine eigenen Server und nutzt das Mikrofon nicht. Der Ton des Videos wird weder abgehört noch ausgewertet. Die Einstellungen werden im Browser gespeichert. Anfragen gehen nur an YouTube, um die Untertitel zu holen. Wählst du in Chrome eine „Google“-Stimme, liest Google den Text auf seinen Servern vor; die Stimmen von macOS arbeiten auf deinem Computer.

## Lizenz

[MIT](LICENSE). Persönliches Projekt, ohne Verbindung zu YouTube, Google oder Apple.
