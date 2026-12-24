# MIRROR SHINE — captures de la passe 16 (24 décembre 2026)

Rendu réel : Godot 4.8, OpenGL 3 sur llvmpipe, Xvfb :98, 1280 × 720, `--audio-driver Dummy`.

| Fichier | Contenu |
|---|---|
| `p16_05_echoppe.png` | Échoppe (plan 05 de `capture_p16.gd`, même caméra que `capture_p13.gd`) : le miroir du fond reflète la pièce (verre de secours chaud de la passe 15 remplacé par le vrai reflet), lambris vert bouteille recalibré pour l'intérieur, papier peint et porte sur la rue. |
| `p16_07_boutique.png` | Boutique (plan 07) : présentoir central en verre transparent avec ses articles visibles (plus de bloc blanc lumineux en passe 15), miroir doré, cabine, rayon vitré, comptoir. |
| `comparaison_echoppe_p15_p16.png` | Haut : capture de la passe 15 (autre caméra, bandeau retiré) — le miroir est un panneau noir. Bas : capture p16 (plan 05). |
| `comparaison_boutique_p15_p16.png` | Haut : capture de la passe 15 (autre caméra) — le présentoir central est un bloc blanc lumineux. Bas : capture p16 (plan 07). |
| `carte_berthe_p16.png` | Rue, première carte du dialogue de Mme Berthe (`probe_p15_souris.gd`, xdotool réel) : bandeau « CARNET DE GRAND-PÈRE · CHAPITRE I — LE BANC », carte « MME BERTHE · 1/13 » (13 répliques dans la version 165 cartes), nom seulement dans la carte. |
| `carte_prologue_p16.png` | Rue, première carte du prologue (`probe_p15_souris.gd`) : « LOUIS · 1/11 », la mallette de grand-père près du tabouret. |

Vérifications associées (dans le dépôt du jeu, `docs/steam/tests-h24/`) :
`probe_p16.gd` 112 OK (dont restes visuels : `bt_vitre`, présentoir central, lambris, verre de secours du miroir hors champ shader actif à 0/1) ;
`probe_p15_souris.gd` 48 OK ; les 23 suites vertes. Détail : `tests-h24/BUGS_H24.md` (Passe 16).
