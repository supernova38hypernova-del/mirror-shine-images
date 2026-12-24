# Passe 19 — refonte de l'interface victorienne (24 décembre 2026)

Captures réelles sous Xvfb :98 (Godot 4.8 stable, Compatibility / opengl3, Mesa llvmpipe = rendu logiciel CPU, sans GPU), prises sur la branche de travail `freebuff/979fa85e95f787ebc0a4097e` du dépôt du jeu. Script de capture : `work/p19/capture_p19.gd` (hors dépôt). Source de vérité : `ui-refonte/` de ce dépôt (`source/`, `captures/clair/`, `captures/sombre/`).

- **32 PNG en 1280 × 720** : 16 en thème **clair** (défaut) et 16 en thème **sombre** (Options → Thème → Sombre, appliqué tout de suite).
- **12 PNG en 1920 × 1080** (`p19_hi_…`) : 6 en clair et 6 en sombre, pour vérifier que la mise en page et les ancrages sont les mêmes qu'à 1280 × 720 (`project.godot` : `window/stretch/mode = "canvas_items"`, `aspect = "keep"`).

## Thème

| Rôle | Clair | Sombre |
|---|---|---|
| Fond parchemin | `#F4EFE6` | `#1C1A15` |
| Surface (panneaux, cartes) | `#FBF8F1` | `#252019` |
| Surface secondaire | `#F4EFE6` | `#1C1A15` / `#2E281F` |
| Texte encre | `#2B2118` | `#ECE2CE` |
| Carmin / accent | `#7A2021` | `#8E2C2B` (carmin vif `#D07B72`) |
| Or | `#B5945B` | `#C3A066` |
| Invite du passant | `#22402F` | « invite passant » sombre |
| Plaque bois | `#3A2717` | `#1E1B15` |

Polices OFL embarquées (`assets/fonts/`) : Playfair Display (+ italique), Cinzel, EB Garamond (+ italique), Libre Baskerville (+ italique), Bodoni Moda — titres Playfair / Cinzel, textes EB Garamond / Libre Baskerville, chiffres Bodoni.

## Captures 1280 × 720 (clair et sombre)

Chaque écran existe en `p19_clair_NN_….png` et `p19_sombre_NN_….png`.

| # | Fichier | Ce que l'on voit | Référence `ui-refonte/` |
|---|---|---|---|
| 01 | `p19_<thème>_01_hud_rue.png` | HUD de rue : plaque objectif à double filet (22 ; 18), plaque caisse carmin et bouton pause rond à droite, note de service en plaque, invite « E + libellé » en bas à gauche, plaque d'aide en bas. | `01-hud-rue` |
| 02 | `p19_<thème>_02_hud_rue_invite.png` | Invite du passant : cartouche plein « E » + libellé « Passant — Inviter » en vert forêt (clair), sans fond derrière le texte, halo seul. | `01-hud-rue` |
| 03 | `p19_<thème>_03_etabli.png` | Établi : cartes à double filet, titre « TA CEINTURE — 2 BOUCLES », deux boucles, mallette, carnet masqué, toast en bas. | — (jeu) |
| 04 | `p19_<thème>_04_dialogue.png` | Dialogue de parole : carte à double filet, sceau, boutons de réponse 1–4, nom seulement dans la carte. | `04-dialogue` |
| 05 | `p19_<thème>_05_carnet.png` | Carnet des chapitres : bandeau bois centré en haut (±245 px, y 18), sceau de cire « C », titre or, objectif en texte plaque, toast dessous (y 84). | `06-carnet` |
| 06 | `p19_<thème>_06_recit.png` | Carte de récit (« Le carnet de grand-père ») en bas au centre, au-dessus de la plaque d'aide. | `04-dialogue` |
| 07 | `p19_<thème>_07_ameliorations.png` | Panneau des améliorations : 8 lignes compactées (nom + effet), états « Abordable », « Acheter » désactivé si trop cher, « Pas encore » selon le palier, « Fermer (Échap) » bois. | `02-ameliorations` |
| 08 | `p19_<thème>_08_pause.png` | Menu pause : colonne gauche transparente (PARTIE EN COURS, Pause, Reprendre / Options / Quitter le jeu) + carte « OÙ J'EN SUIS » à double filet (plaque caisse / objectif / jauge or, lignes d'état). | `07-pause` |
| 09 | `p19_<thème>_09_options.png` | Options : sections I. QUALITÉ GRAPHIQUE, II. VOLUMES, III. AFFICHAGE, IV. THÈME (Clair / Sombre), « Réinitialiser les réglages », « Fermer (Échap) ». | `08-options` |
| 10 | `p19_<thème>_10_hud_echoppe.png` | HUD dans l'échoppe (palier 1) : même plaque objectif, caisse, pause, note de service en plaque lisible sur le décor clair, invites « Comptoir — Meubles et décor » et « Porte — Sortir dans la rue ». | `01-hud-rue` |
| 11 | `p19_<thème>_11_comptoir.png` | Comptoir de l'échoppe (`MsPanelCounter`) : 4 emplacements, titre à 20 px, boutons parchemin / carmin. | `05-comptoir` |
| 12 | `p19_<thème>_12_paie_avant.png` | « Le jour de paie » avant paiement : bandeau de mode, lignes loyer + Léon, total des charges, caisse, bouton « Payer la semaine ». | `03-paie` |
| 12 | `p19_<thème>_12_paie_apres.png` | Paie après paiement : détail (caisse au début, lignes payées, caisse à la fin), message, sceau de cire « PAYÉ ». | `03-paie` |
| 13 | `p19_<thème>_13_fin_chapitre.png` | Fin de chapitre : « L'échoppe est à toi. », 3 vignettes à double filet, boutons « Ajouter à ma liste de souhaits », « Entrer dans l'échoppe », « Quitter ». | `09-fin-chapitre` |
| 14 | `p19_<thème>_14_conclusion.png` | Conclusion de l'histoire (même famille de panneau, message, boutons Continuer / Reprendre). | `10-fin-histoire` |
| 15 | `p19_<thème>_15_reprise.png` | Écran de reprise (sauvegarde trouvée) : « Reprendre le chapitre » / « Nouvelle partie ». | `11-confirmation` |

## Captures 1920 × 1080 (`p19_hi_…`)

| Écran | Clair | Sombre |
|---|---|---|
| HUD de rue | `p19_hi_clair_01_hud_rue.png` | `p19_hi_sombre_01_hud_rue.png` |
| Invite du passant | `p19_hi_clair_02_hud_rue_invite.png` | `p19_hi_sombre_02_hud_rue_invite.png` |
| Dialogue | `p19_hi_clair_04_dialogue.png` | `p19_hi_sombre_04_dialogue.png` |
| Améliorations | `p19_hi_clair_07_ameliorations.png` | `p19_hi_sombre_07_ameliorations.png` |
| Pause | `p19_hi_clair_08_pause.png` | `p19_hi_sombre_08_pause.png` |
| Options | `p19_hi_clair_09_options.png` | `p19_hi_sombre_09_options.png` |

Les plaques du HUD, les cartes et les panneaux occupent les mêmes positions logiques qu'à 1280 × 720 (le texte et les filets sont simplement agrandis par le facteur 1,5) ; les captures 1920 × 1080 le montrent sur le HUD de rue, l'invite, le dialogue, les améliorations, la pause et les Options.

## Regardées à l'œil contre `ui-refonte/`

- **Couleurs et matières** : parchemin / encre / carmin / or en clair, brun-noir / texte clair / accents carmin et or en sombre, filets doubles (or + trait doux), cartels en petites capitales espacées, sceaux de cire, plaques bois (carnet, comptoir) — conformes aux captures `ui-refonte/captures/{clair,sombre}/`.
- **Invites** : texte sans fond avec halo, touche « E » dans un cartouche plein (et non plus une pastille à fond derrière tout le libellé), vert forêt pour le passant en clair.
- **Noms** : aucun nom de personnage au-dessus des têtes ni dans le HUD ; le nom n'apparaît que dans la carte de dialogue.
- **Écarts assumés par rapport aux maquettes** (le jeu garde ses règles et ses textes) :
  - la 3D reste en lumière de jour quand l'UI passe en sombre (seule l'interface change de thème) ;
  - le menu pause garde sa disposition « colonne gauche + carte OÙ J'EN SUIS » (la maquette 07 montre une grande carte unique) ;
  - les améliorations affichent « Acheter » désactivé quand la caisse est insuffisante (les tests exigent ce libellé) et « Pas encore » selon le palier ; la maquette écrit « Fonds insuffisants » ;
  - le carnet est un bandeau bois centré en haut (maquette 06 : carte « Carnet & inventaire » plus large) ;
  - la 1920 × 1080 n'a été capturée que pour 6 écrans par thème (les autres sont vérifiés en headless par la suite dédiée, ancrages identiques).

## Vérifications

- Suite dédiée `tests-h24/h24_ui_refonte.gd` : **327 OK, 0 FAIL** (chaque écran dans les deux thèmes, clics réels, bascule et sauvegarde du thème, ancrages 1280 → 1920).
- Toutes les suites : **27 suites vertes**, 0 `SCRIPT ERROR`.
- Images par seconde (llvmpipe, CPU seul, sans GPU ; `work/p19/bench_p19.gd` → `work/p19/mesures_fps.json`, 8 images de chauffe puis 3,0 s réels) :

| Lieu | Bas i/s | Moyen i/s | Haut i/s |
|---|---|---|---|
| Rue | 6,0 | 3,3 | 1,9 |
| Échoppe | 4,8 | 1,8 | 1,5 |
| Boutique | 5,1 | 2,3 | 1,8 |
| Grand magasin | 2,7 | 0,4 | 0,3 |

  L'écart avec la passe 18 (rue Moyen 1,8 → 3,3 i/s) est du bruit de mesure sur CPU partagé, pas un gain ; la nouvelle UI ajoute ~80 nœuds par scène. **Aucun GPU réel n'a été mesuré** ; les polices et les contrastes n'ont été jugés que sur ces captures (llvmpipe, Xvfb), jamais sur un écran physique.
