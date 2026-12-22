# MIRROR SHINE — captures v2 (passe rendu du 22 décembre 2026)

18 captures **1280 × 720** du jeu Godot 4.8 (rendu réel OpenGL logiciel llvmpipe sous Xvfb), prises après la
passe « rendu » : ciel peint de Paris au matin, soleil d'orient qui entre par le bout est de la rue, pierre de
taille, zinc, pavés, auvents rayés, vitrines chaudes, enseigne dorée, établi en noyer.

Les personnages visibles sont encore les **figurines v1 en porcelaine blanche** : les personnages v2 sont
fabriqués par trois autres chats et seront intégrés ensuite (les 18 captures seront alors régénérées et ces
fichiers remplacés, mêmes noms).

| # | Fichier | Contenu |
|---|---|---|
| 01 | `01_rue_depart.png` | rue au départ : cireur, 2 clients, tabouret, boutique MIRROR SHINE |
| 02 | `02_rue_client.png` | client au banc, étiquette « Prendre en charge » |
| 03 | `03_rue_ensemble.png` | vue large de la rue sans HUD |
| 04 | `04_rue_boniment.png` | boniment au passant (accepté) |
| 05 | `05_rue_boniment_reponse.png` | le passant accepté rejoint le banc |
| 06 | `06_rue_marche.png` | le cireur en marche devant la boutique |
| 07 | `07_rue_a_louer_300.png` | caisse à 300 €, bouton « Louer l'échoppe » |
| 08 | `08_rue_achat_pancarte_coussin.png` | pancarte, coussin et brosse large achetés |
| 09 | `09_panneau_ameliorations.png` | panneau des améliorations |
| 10 | `10_etabli_poncage.png` | établi, étape 1 : ponçage |
| 11 | `11_etabli_lissage.png` | établi, étape 2 : lissage |
| 12 | `12_etabli_mallette_lustrage.png` | établi, étape 3 : lustrage au chiffon |
| 13 | `13_etabli_paiement.png` | paiement du client |
| 14 | `14_rue_facade_boulangerie.png` | façade : boulangerie, auvent, étages |
| 15 | `15_rue_facade_mirror_shine.png` | façade : devanture MIRROR SHINE, balcons, corniche |
| 16 | `16_rue_vers_est.png` | la rue vers l'est, soleil du matin, ombres portées |
| 17 | `17_jour_de_paie.png` | écran « Le jour de paie » |
| 18 | `18_fin_ecran.png` | écran de fin de démo |

## Régénérer

```bash
cd docs/steam/game
~/tools/bin/godot --headless --path . --import
~/tools/bin/godot --headless --path . --script res://scripts/smoke_test.gd
~/tools/bin/xrun ~/tools/bin/godot --path . --rendering-driver opengl3 --resolution 1280x720 -s res://scripts/capture.gd
```

Les 18 fichiers sont écrits dans `docs/steam/game/captures/` (~30 s).
