# voice-translator-YT-subtitles

[Español](README.md) · [English](README.en.md) · **Français** · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Русский](README.ru.md)

Extension pour Brave et Chrome sur macOS qui **lit à voix haute les sous-titres YouTube, traduits dans votre langue,** avec les voix du système. Elle double en espagnol, anglais, français, allemand, italien et russe. Vous choisissez une voix de femme ou d’homme, et le son original baisse pendant le doublage.

<p align="center"><img src="capturas/panel-fr.png" width="318" alt="Panneau de réglages de l’extension"></p>

## Fonctions

- **Double en six langues :** espagnol, anglais, français, allemand, italien et russe. S’il n’y a pas de sous-titres dans la langue choisie, elle utilise la traduction automatique de YouTube.
- **Voix de femme ou d’homme,** au choix parmi celles installées dans macOS.
- **Baisse le son original** pendant le doublage et le rétablit à la fin.
- **S’adapte à la vidéo :** accélère la voix si une phrase est trop longue, et respecte les pauses, les sauts et les publicités.
- **Apprend le rythme de chaque voix** et le mémorise, pour être mieux synchronisée dès la première phrase.
- **Masque les sous-titres** pendant le doublage (désactivable).
- **Ralentir un peu la vidéo** (facultatif) : si une phrase est trop longue même à la vitesse maximale, la vidéo ralentit jusqu’à 0,8×.
- **Sous-titres toujours dans votre langue,** même sans doublage, si CC est activé (désactivable).
- **Interface dans ces six langues**, selon celle du navigateur. Dans toute autre langue, elle s’affiche en anglais.

## Configuration requise

- macOS avec Brave, Chrome ou un autre navigateur basé sur Chromium (version 111 ou ultérieure).
- Une voix macOS dans la langue choisie, de préférence améliorée : par exemple **Thomas** pour le français.

Les voix se téléchargent dans Réglages Système → Accessibilité, dans la section consacrée à la lecture à voix haute. Quittez ensuite le navigateur avec ⌘Q et rouvrez-le.

## Installation

1. Téléchargez ce dépôt (**Code → Download ZIP**) et décompressez-le dans un dossier permanent.
2. Ouvrez `brave://extensions` ou `chrome://extensions` et activez le **mode développeur**.
3. Cliquez sur le bouton pour charger une extension non empaquetée (**Load unpacked**) et choisissez le dossier.
4. Rechargez YouTube.

## Utilisation

Cliquez sur le bouton portant le code de la langue (**ES**, **EN**, **FR**, **DE**, **IT** ou **RU**) dans les commandes de la vidéo. Il devient jaune quand le doublage est actif. Les réglages s’ouvrent depuis l’icône de l’extension :

| Réglage | Effet |
|---|---|
| Doubler en | Espagnol, anglais, français, allemand, italien ou russe |
| Voix | Femme ou Homme, puis la voix précise. Votre choix est mémorisé pour chacune |
| Vitesse normale | Rythme habituel de la voix |
| Vitesse maximale si trop long | Limite d’accélération pour les phrases longues |
| Volume de l’audio original | Niveau sonore de la vidéo pendant le doublage |
| Ralentir un peu la vidéo si trop long | Ralentit la vidéo, jusqu’à 0,8× au plus, pour les phrases trop longues |
| Masquer les sous-titres au doublage | Retire les sous-titres de l’écran quand le doublage est actif |
| Sous-titres toujours dans la langue choisie | Traduit les sous-titres de chaque vidéo si CC est activé |

Par défaut : vitesse normale 1,10×, maximale 1,30×, son original à 15 %, voix à 100 %. Les sous-titres sont masqués pendant le doublage et toujours dans votre langue.

## Limites

- Sans sous-titres, pas de doublage.
- La qualité dépend des sous-titres et de la traduction de YouTube.
- Une seule voix lit toute la vidéo, même si plusieurs personnes parlent.
- Un changement dans le lecteur YouTube peut empêcher l’extension de fonctionner.

## Confidentialité

L’extension ne collecte aucune donnée, n’a pas de serveur et n’utilise pas le micro. Elle n’écoute pas et n’analyse pas le son de la vidéo. Les réglages sont enregistrés dans le navigateur. Ses seules requêtes vont à YouTube, pour obtenir les sous-titres. Dans Chrome, si vous choisissez une voix « Google », c’est Google qui lit le texte sur ses serveurs ; les voix de macOS fonctionnent sur votre ordinateur.

## Licence

[MIT](LICENSE). Projet personnel, sans lien avec YouTube, Google ou Apple.
