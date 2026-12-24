# Passe 21 — le cirage, un vrai geste, et son tuto (24 décembre 2026)

Captures réelles sous Xvfb :98 (Godot 4.8 stable, Compatibility / opengl3, Mesa llvmpipe = rendu logiciel CPU, **sans GPU**), 1280 × 720, prises sur la branche de travail `freebuff/979fa85e95f787ebc0a4097e` du dépôt privé `mirror-shine-game` (13 PNG, `work/p21/capture_p21.gd`).

La 3e étape de l'établi s'appelle **Cirer** : une mallette 3D est posée à côté de la chaussure (on l'ouvre, on la referme, on prend la brosse et la boîte de cirage qu'elle contient), la caméra se rapproche du pied de la chaussure quand on cire, le joueur frotte lui-même à la souris (la brillance monte selon la distance, la vitesse et la régularité du geste, avec reflet, mousse et sons), la chaussure passe du terne au brillant et le client réagit et paie selon la qualité. Un tuto guidé en 4 gestes s'affiche la première fois (invites « touche + libellé » sans fond, comme dans la rue), jamais rejoué ensuite. Étapes 1–2 (Poncer, Lisser), rue, paliers 1–3 et interface inchangés.

**Pilotage des captures** : le jeu est piloté par de **vraies entrées** — touches `E` (`Input.parse_input_event`) et souris (`root.warp_mouse` ; le jeu lit `get_viewport().get_mouse_position()`, la vraie position du pointeur de la fenêtre Xvfb, à chaque image de cirage). L'avance est manuelle (pas de 16 ms) pour des poses nettes ; l'arbre est mis en pause pendant la prise de vue (la mousse reste en vol). `parole_interface = false` pour que la rue et le toast restent visibles après le paiement.

## Ce que montrent les captures

| # | Fichier | Ce que l'on voit |
|---|---|---|
| 01 | `p21_01_etabli_mallette_fermee_tuto_1sur4.png` | **Établi, étape 3 « Cirer »** (vue d'ensemble) : mallette 3D **fermée** à gauche de la chaussure (une seule mallette, le décor statique a disparu), chaussure **terne**, jauge « Brillance de la chaussure » à 0 %, invite sans fond **« E — Ouvrir la mallette »** et **TUTO 1/4 · Ouvre la mallette (E).** Toast « Étape suivante : Cirer — ouvre la mallette (E) et prends la brosse ». |
| 02 | `p21_02_mallette_ouverte_tuto_2sur4.png` | `E` réel : la mallette est **ouverte** (couvercle levé), on voit la **brosse** et la **boîte de cirage** dedans ; invite **« E — Prendre la brosse »**, **TUTO 2/4 · Prends la brosse (E).** |
| 03 | `p21_03_survol_mallette_refermer.png` | Souris au-dessus de la mallette ouverte : deuxième invite **« E — Refermer la mallette »** (la mallette se referme avec `E`). |
| 04 | `p21_04_brosse_prise_camera_gros_plan_tuto_3sur4.png` | `E` réel : la **brosse est prise** (celle de la mallette a disparu, la boîte reste), la **caméra s'est rapprochée du pied de la chaussure** (1,58 m → 0,85 m, chaussure au centre sous les cartes), la brosse à la main est posée sur le cuir, invite **« Souris — Frotte la chaussure »**, **TUTO 3/4 · Frotte la chaussure à la souris.** |
| 05 | `p21_05_cirage_en_cours.png` | **Frottement réel à la souris** (allers-retours rapides), 60 % : la brosse suit la souris sur le cuir, **reflet** allumé sur le coup de pied, **mousse** en vol, le cuir commence à lustrer ; jauge 60 %, invites **« Souris — Frotte la chaussure »** et **« E — Rendre la chaussure »**, TUTO 3/4. |
| 06 | `p21_06_brillance_100_tuto_4sur4.png` | **Brillance 100 %** : cuir brun profond lustré, reflet au maximum, invite **« E — Rendre la chaussure »**, **TUTO 4/4 · Rends la chaussure (E).**, toast « La chaussure brille comme un miroir — E : rendre la chaussure. » |
| 07 | `p21_07_chaussure_brillante_sans_hud.png` | La même **sans HUD** : la chaussure brillante (à comparer à la chaussure terne de la capture 01/04), brosse sur le cuir, mallette ouverte à gauche. |
| 08 | `p21_08_client_miroir.png` | `E` réel « Rendre la chaussure » : retour dans la rue, **LE VIEUX MONSIEUR** (clip `paiement`), toast « LE VIEUX MONSIEUR paie 18 € — « Miroir ! » (brillance 100 %, patience restante 75 %) ». |
| 09 | `p21_09_2e_client_sans_tuto_mallette_ouverte.png` | **2e client** (chaussure noire) : la mallette est rouverte, **aucune ligne TUTO** (le tuto n'est pas rejoué), seule l'invite « E — Prendre la brosse » reste. |
| 10 | `p21_10_2e_client_51_sans_tuto.png` | 2e client, cirage rendu tôt à **53 %** : deux invites (« Souris — Frotte la chaussure », « E — Rendre la chaussure »), pas de TUTO. |
| 11 | `p21_11_client_mitige.png` | Retour rue : **L'OUVRIER ENDIMANCHÉ** paie au rabais — toast « L'OUVRIER ENDIMANCHÉ paie 11 € — « Correct, sans plus. » (brillance 53 %, patience restante 78 %) », clip `paiement`. |
| 12 | `p21_12_client_decu.png` | **3e client**, cirage bâclé (28 %) : **LA BOURGEOISE** — toast « LA BOURGEOISE paie 10 € à contrecœur — « À peine cirée… » (brillance 28 %, patience restante 79 %) », clip neutre `repos_debout` (pas de `paiement`). |
| 13 | `p21_13_mallette_ouverte_gros_plan.png` | **Gros plan sur la mallette ouverte** (caméra libre, sans HUD) : coffret en bois à coins et serrure en laiton, couvercle levé, plateau feutré avec la **brosse** et la **boîte de cirage** (cire noisette, étiquette crème, couvercle en laiton posé à côté). |

## Rejouer les captures

```bash
work/xrun.sh tools/Godot_v4.8-stable_linux.x86_64 --path work/steam/game --rendering-driver opengl3 \
    --resolution 1280x720 --audio-driver Dummy -s "$PWD/work/p21/capture_p21.gd"
# → 13 PNG dans work/p21/shots/ (~40 s sous llvmpipe)
```

## Limites

- llvmpipe et Xvfb uniquement : aucun GPU, aucun écran physique, aucune main humaine ; le geste « réel » est la souris de la fenêtre Xvfb déplacée image par image (`root.warp_mouse`).
- Le reflet du ciel sur un cuir trop miroir virait au bleu-violet : le « brillant » garde un cuir brun profond (spéculaire mesurée 0,55, métal 0, rugosité 0,05–0,14).
- Le tuto n'est joué qu'au premier client ; les captures 09–12 sont sur des clients suivants (tournées neuves).
- La brillance n'est pas sauvegardée : chaque client repart d'une chaussure terne.
- Pas de mesure de FPS pour cette passe.
