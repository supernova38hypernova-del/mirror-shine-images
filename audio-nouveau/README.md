# audio-nouveau — Musique originale de MIRROR SHINE (Shoeshine Stories)

Les 4 nouvelles musiques (remplaçantes des anciennes `musique_*.wav` synthétiques) sont livrées hors de ce dépôt, sans aucune modification du code du jeu.

| Lieu | Titre | Fichier | Durée | Niveau | Description |
|---|---|---|---|---|---|
| Rue animée | Le Cireur de la Rue | `musique_rue.wav` / `.ogg` | 1 min 48,75 s | -16,6 LUFS | Valse musette vive : accordéon, violon, clarinette, flûte, piano, guitare, contrebasse, percussions légères. |
| Échoppe | L'Atelier | `musique_echoppe.wav` / `.ogg` | 1 min 53,68 s | -17,4 LUFS | Valse lente intimiste : piano, clarinette, flûte, guitare, contrebasse, shaker discret. |
| Boutique | La Boutique du Boulevard | `musique_boutique.wav` / `.ogg` | 1 min 49,57 s | -17,0 LUFS | Valse de salon élégante : piano, violon, clarinette, flûte, cordes, harpe, guitare, contrebasse, percussions légères. |
| Grand magasin | Les Grands Magasins | `musique_grand_magasin.wav` / `.ogg` | 1 min 54,78 s | -16,6 LUFS | Page ample et majestueuse : violon, flûte, clarinette, piano, cordes, cors, violoncelle, harpe, contrebasse, timbales, percussions d'orchestre, glockenspiel. |

- **Téléchargement (dossier complet : WAV 16 bits/44,1 kHz stéréo, OGG Vorbis, extraits 30 s, spectrogrammes PNG, MIDI, mesures)** : https://gofile.io/d/b8LfYrzB
- **Dépôt public dédié (rapport, crédits/licences, mesures)** : https://github.com/supernova38hypernova-del/mirror-shine-audio
  - Rapport : https://github.com/supernova38hypernova-del/mirror-shine-audio/blob/main/RAPPORT.md
  - Licences : https://github.com/supernova38hypernova-del/mirror-shine-audio/blob/main/CREDITS-LICENCES.md
- **Release v1.0** : https://github.com/supernova38hypernova-del/mirror-shine-audio/releases/tag/v1.0

## Intégration (à faire dans le dépôt de jeu, pas fait ici)

1. Remplacer les contenus de `docs/steam/game/assets/audio/musique_rue.wav`, `musique_echoppe.wav`, `musique_boutique.wav`, `musique_grand_magasin.wav` par les nouveaux fichiers (mêmes noms, même format 16 bits/44,1 kHz, mais **stéréo** et 1 min 48 à 1 min 55 au lieu de 25–29 s).
2. Activer la lecture en boucle dans l'import : les fichiers actuels ont `edit/loop_mode=0` ; passer en boucle avant (forward) pour un enchaînement sans coupure (les boucles sont calées sur un nombre entier de mesures, sans silence de fin).
3. Les niveaux sont dans la plage demandée (-18 à -16 LUFS intégré) : baisser de 1 à 3 dB dans le bus musique si les effets sonores sont masqués.

Aucune branche du dépôt `mirror-shine-game` n'a été touchée : tout est livré ici, dans `mirror-shine-audio` et dans le dossier Gofile ci-dessus. Détails, mesures et limites dans le [RAPPORT](https://github.com/supernova38hypernova-del/mirror-shine-audio/blob/main/RAPPORT.md).
