# Passe 22 — la musique d'époque dans le jeu + les 9 points du testeur 4 (24 décembre 2026)

Captures réelles sous Xvfb :98 (Godot 4.8 stable, Compatibility / opengl3, Mesa llvmpipe = rendu logiciel CPU, **sans GPU**), 1280 × 720, prises sur la branche de travail `freebuff/979fa85e95f787ebc0a4097e` du dépôt privé `mirror-shine-game` (8 PNG, `work/p22/capture_p22.gd`).

Les quatre valses livrées remplacent les quatre boucles générées de la passe 16 : valse de rue le jour, silence la nuit dehors (l'ambiance de rue passe en sourdine), valse d'échoppe / de boutique / de grand magasin à toute heure, fondu enchaîné au changement de lieu, baisse en fondu sous un dialogue, curseur Volume musique réel dans Options (qui agit en direct sur le bus Musique), et un **écran titre** au lancement (Jouer / Options / Quitter).

**Pilotage des captures** : le jeu tourne **en vrai** (frames réelles, horloge et fondus en temps réel) ; les clics sur les boutons de l'écran titre sont de **vrais clics souris** (`root.warp_mouse` + `InputEventMouseButton`), Échap est une vraie touche (`Input.parse_input_event`). Les fondus sont attendus sur condition (sous llvmpipe à 1–2 i/s, une attente en secondes réelles ne suffit pas toujours).

## Ce que montrent les captures

| # | Fichier | Ce que l'on voit |
|---|---|---|
| 01 | `p22_01_ecran_titre.png` | **Écran titre** au lancement : « PARIS 1880 — UNE HISTOIRE DE CIRAGE », **MIRROR SHINE** / *Shoeshine Stories*, les 3 vignettes (Le banc de grand-père / L'échoppe n° 14 / La boutique et le grand magasin), le message de Petit Louis et la note de commandes, boutons **Jouer / Options / Quitter** — sans HUD ni bandeau de carnet (la rue et sa valse sont déjà derrière, assombries par le voile). |
| 02 | `p22_02_titre_options_musique_60.png` | Clic réel sur « Options » depuis le titre : panneau **Options** ouvert (overlay titre rangé), **Volume musique réglé à 60 %** (bus Musique −16,44 dB : −12 dB de base + 20·log₁₀ 0,6) ; la valse de rue continue derrière à plein niveau. |
| 03 | `p22_03_rue_jour_musique_rue.png` | Clic réel sur « Jouer » : retour dans la rue à 12 h 30 (JOURNÉE), HUD, carnet du prologue, toast « À toi de jouer, Louis — approche-toi d'un client ou d'un passant (E). » — **valse de rue** en lecture (musique\_rue, niveau 1,00, volume 60 %). |
| 04 | `p22_04_pause.png` | Échap réel en jeu : **menu pause** (Reprendre / Options / Quitter le jeu, carte « OÙ J'EN SUIS ») ; la valse de rue continue derrière. |
| 05 | `p22_05_rue_nuit_sans_musique.png` | **Rue la nuit à 22 h 40** (NUIT · 22 H 40), au point de départ : **plus de musique** (fondu de sortie fini, lecteurs arrêtés), l'ambiance de rue reste en sourdine à −9 dB ; ruelle éclairée par les lampadaires et les vitrines, clients assis au banc. |
| 06 | `p22_06_dialogue_musique_baisser.png` | **Dialogue du prologue** ouvert (carte de récit en bas, le reste du HUD rangé) : la valse de rue joue toujours mais **s'est effacée à 0,40** (−7,9 dB mesurés dans le mix), sans coupure. |
| 07 | `p22_07_ecran_echoppe_a_toi.png` | Le terme de 300 € payé (bourse de grand-père complétée après les 5 pratiques) : écran « **L'échoppe est à toi.** » (vignettes, « Entrer dans l'échoppe »). |
| 08 | `p22_08_echoppe_musique_echoppe.png` | « Entrer dans l'échoppe » : **échoppe n° 14** à 12 h 48, 3 clients assis, valse d'échoppe (« L'Atelier ») à plein niveau après le fondu enchaîné rue → échoppe (les deux lecteurs jouent ensemble un instant, jamais de coupure nette). |

## Rejouer les captures

```bash
bash work/p16/start_xvfb.sh   # Xvfb :98, 1280×720
work/xrun.sh tools/Godot_v4.8-stable_linux.x86_64 --path work/steam/game --rendering-driver opengl3 \
    --resolution 1280x720 --audio-driver Dummy -s "$PWD/work/p22/capture_p22.gd"
# → 8 PNG dans work/p22/shots/ (~2 min sous llvmpipe)
```

## Limites

- llvmpipe et Xvfb uniquement : aucun GPU, aucun écran physique, aucune main humaine ; les clics « réels » sont des événements souris envoyés à la fenêtre Xvfb.
- **Le son n'a jamais été écouté** : la musique est vérifiée par mesure (`h24_musique_p22.gd` : niveaux, boucle, mix via `AudioEffectCapture` sur le bus Master) ; ces captures ne montrent que l'état du jeu (titre, Options à 60 %, lieux, nuit, dialogue).
- La capture ALSA → FIFO → WAV de la passe 14 n'a pas pu être rejouée dans cette VM (`libasound` / `libpulse` absentes).
- Le bandeau du carnet reste centré en haut (maquette de la refonte p19, 490 × 54 px).
