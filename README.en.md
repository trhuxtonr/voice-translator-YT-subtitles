# voice-translator-YT-subtitles

[Español](README.md) · **English** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Русский](README.ru.md)

A Brave and Chrome extension for macOS that **reads YouTube subtitles aloud, translated into your language,** using the system voices. It dubs into Spanish, English, French, German, Italian and Russian. You choose a female or male voice, and it lowers the original audio while dubbing.

<p align="center"><img src="capturas/panel-en.png" width="318" alt="Extension settings panel"></p>

## Features

- **Dubs into six languages:** Spanish, English, French, German, Italian and Russian. If there are no subtitles in your chosen language, it uses YouTube's automatic translation.
- **Female or male voice,** chosen from the ones installed in macOS.
- **Lowers the original audio** while dubbing and restores it afterwards.
- **Follows the video:** speeds up when a sentence does not fit, and respects pauses, seeking and ads.
- **Learns the pace of each voice** and remembers it, for better timing from the first sentence.
- **Hides the subtitles** while dubbing (can be turned off).
- **Slow the video a little** (optional): if a sentence does not fit even at maximum speed, it slows the video down to 0.8×.
- **Subtitles always in your language,** even without dubbing, if CC is on (can be turned off).
- **Interface in the same six languages**, following the browser language. Any other language shows English.

## Requirements

- macOS with Brave, Chrome or another Chromium browser (version 111 or later).
- Recommended: download enhanced system voices, for example **Samantha** and **Daniel** (English), **Mónica** and **Jorge** (Spanish), **Thomas** (French), **Anna** (German), **Alice** (Italian) or **Milena** (Russian).

You will find them in System Settings → Accessibility, in the section for spoken content. Then quit the browser with ⌘Q and open it again.

## Installation

1. Download this repository (**Code → Download ZIP**) and unzip it into a permanent folder.
2. Open `brave://extensions` or `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the folder.
4. Reload YouTube.

## Usage

Click the button with the language code (**ES**, **EN**, **FR**, **DE**, **IT** or **RU**) in the video controls. It turns yellow while dubbing is on. Click the extension icon for the settings:

| Setting | What it does |
|---|---|
| Dub into | Spanish, English, French, German, Italian or Russian |
| Voice | Woman or Man, and below it the specific voice. It remembers your choice for each |
| Normal speed | Usual pace of the voice |
| Maximum speed if it does not fit | How fast it can go in long sentences |
| Original audio volume | How loud the video is while dubbing |
| Slow the video a little if it does not fit | Slows the video, down to 0.8× at most, for sentences that do not fit |
| Hide subtitles while dubbing | Removes on-screen subtitles while dubbing is on |
| Subtitles always in the chosen language | Translates the subtitles of each video if CC is on |

Defaults: normal speed 1.10×, maximum 1.30×, original audio at 15%, voice at 100%, with “Hide subtitles while dubbing” and “Subtitles always in your language” turned on.

## Limitations

- No subtitles, no dubbing.
- Quality depends on YouTube's subtitles and translation.
- A single voice reads the whole video, even when several people speak.
- A change in the YouTube player can break the extension.

## Privacy

It collects no data, has no servers of its own and does not use the microphone. It does not listen to or analyze the video's audio. Settings are stored in the browser. The only requests it makes are to YouTube, to get the subtitles. In Chrome, if you choose a “Google” voice, Google reads the text on its servers; the macOS voices work on your computer.

## License

[MIT](LICENSE). Personal project, not affiliated with YouTube, Google or Apple.
