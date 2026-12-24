# Passe 14 — ombres, miroirs MSAA 2×, audio réel, souris réelle, partie complète

Captures 1280×720 rendues par le jeu (Xvfb :98 + `--rendering-driver opengl3` + llvmpipe), sans retouche :
- `avant/`, `apres/`, `apres_msaa0/` : comparatifs des ombres et des miroirs (banc hors dépôt `work/capture14_ombres.gd`) — `avant` = passe 13 (atlas 1024, personnages v2 projetants, miroir sans MSAA) ; `apres` = passe 14 (atlas 512 par salle + capsule d'ombre sous chaque personnage, miroir MSAA 2×) ; `apres_msaa0` = miroirs de la passe 14 avec MSAA 0× dans le SubViewport ;
- `partie/` : 8 captures prises pendant la partie complète jouée au clavier et à la souris réels (`tests-h24/partie_p14.gd`, `xdotool` sous Xvfb) ;
- `audio/` : `mix_p14.wav` (mix du bus Master capté par ALSA, 185,28 s, stéréo 44,1 kHz), 8 extraits WAV, `spectres_p14.png`, `resultats.json`.

## 1) Comparatifs ombres et miroirs

| Plan | Avant → Après | MSAA 0× → 2× (même code) |
|---|---|---|
| `05_echoppe` | ombres des meubles et des personnages conservées (capsule douce sous les clientes) → aspect quasi identique, diff moy. 1,14 / 255 (28 325 px > 12) | diff moy. 0,70 |
| `07_boutique` | idem, miroir un peu lissé ; diff moy. 3,93 (68 115 px) | diff moy. 0,41 |
| `08_grand_magasin` | ombres des colonnes, présentoirs et clientes conservées ; diff moy. 1,60 (28 391 px) | diff moy. 0,11 |

Crops : `crop_05_miroir` (reflet du miroir de l'échoppe), `crop_08_miroir` (reflet du grand magasin), `crop_08_sol` (ombres au sol du grand magasin ; pas de variante MSAA 0× pour ce crop).

Mesure A/B llvmpipe (médianes de 5 intervalles dans un même run, ms/image) :

| Config | Échoppe | Grand magasin |
|---|---|---|
| ombres : `ref_p13` (atlas 1024, personnages v2 projetants) | 1 551 | 1 059 |
| ombres : atlas 512 seul | 1 262 | 834 |
| ombres : portée réduite (6 / 9 m) | 1 391 | 860 |
| ombres : `BAKE_STATIC` | 1 614 | 976 |
| **ombres : `final` (atlas 512 + capsules d'ombre)** | **1 169** (−25 %) | **795** (−25 %) |
| ombres : sans ombre (référence basse) | 730 | 647 |
| miroirs : sans miroir | 362 | 449 |
| miroirs : MSAA 0× | 414 | 473 |
| **miroirs : MSAA 2× (défaut)** | **483** (+121) | **717** (+268, intervalles 675–1037) |
| miroirs : MSAA 4× | 462 | 740 |
| miroirs : MSAA 2× + atlas miroir 256 | 479 | 830 |

Le surcoût venait des personnages v2 : en échoppe, 1,57 M des 1,62 M triangles à portée des lampes à ombre (marius 474 574, rose 369 258, leon 368 186, client_ouvrier 194 944, client_vieux 166 045) ; meubles seuls : 382 531 (boutique), 763 091 (grand magasin). D'où : atlas 512 par salle (1024 rue) + capsule `SHADOWS_ONLY` 0,27 × 1,30 m sous chaque personnage en salle, maillages v2 sans ombre en salle, restaurés rue / établi ; portées (8,5 / 12 / 12 m) et bake dynamique inchangés.

## 2) Partie complète (`partie/`)

| Image | Moment |
|---|---|
| `01_rue_depart.png` | rue au départ : HUD objectif 300 €, panneau, deux clients assis, LE PRÊTRE |
| `02_boniment.png` | boniment réussi au clic réel : « LE PRÊTRE accepte… » |
| `03_etabli_lissage.png` | établi, étape « Lisser » aux touches 1/2/3 + M + ESPACE maintenue ; patience 82/100, toast « Mauvais outil » (ESPACE restée tenue au changement d'étape) |
| `04_fin_echoppe.png` | écran de fin « L'échoppe est à toi. » (3 vignettes, 3 boutons) |
| `05_echoppe.png` | échoppe : 3 clientes, fauteuils, toast de bienvenue (après rotation caméra au clic droit, yaw −0,52 → −0,05) |
| `06_boutique.png` | boutique : miroir, présentoirs, clientes |
| `07_vente_presentoir.png` | vente au clic sur l'article du présentoir : « Vendu : Pinceau à cirage — 9 € (Étagère murale). », caisse 9 €, article suivant « Mocassins souples (22 €) » |
| `08_grand_magasin.png` | grand magasin : « Bienvenue dans le grand magasin : 5 clients t'attendent. » |

Déroulé : boniment LE PRÊTRE (3,1 s) → client LE VIEUX MONSIEUR → établi (Poncer, Lisser, Lustrer + M) **+17 €** → clic HUD « Louer l'échoppe — 300 € » → « Entrer dans l'échoppe » → clic droit (caméra) → clic porte → rue → clic HUD « Agrandir : la boutique — 900 € » → clic porte du n° 14 (3,3 s) → marche réelle touche Z jusqu'au présentoir 0 → clic article **+9 €** → clic porte → rue (4,8 s) → clic HUD « Agrandir : le grand magasin — 3 000 € » → clic porte → grand magasin (5,1 s). 8 captures, 0 souci. Aide déclarée : caisse portée à 300 / 900 / 3 000 € et `demo = false` (une session ne rapporte que 17 € + 9 €).

Ce qui a coincé : porte du n° 14 côté rue non cliquable (bug corrigé dans `game_base.gd` : `_cible_encore_valide("door")` vaut rue + salle) ; caméra qui garde le lacet de la rue à l'entrée de l'échoppe (moitié d'écran noire avant rotation) ; « Mauvais outil » si ESPACE reste tenue au changement d'étape ; vue 3D de l'établi sans chaussure visible au cadre ; cible 3D projetée sous le panneau HUD « OBJECTIF » non cliquable ; passant mouvant à viser à sa projection courante.

## 3) Audio (`audio/`)

`mix_p14.wav` : 185,28 s, stéréo 44,1 kHz, crête 18162/32767, capté par ALSA (`type file` → FIFO → pompe temps réel) pendant une session scriptée : rue → pas → boniment → location → échoppe → pas → sortie → boutique → vente → rue.

| Événement | Corrélation normalisée au gabarit | Spectre (dominante, bande) |
|---|---|---|
| caisse (1×, 159,27 s) | r 0,88 | −22,0 dBFS, 1760 Hz, 66 % aigu |
| cloche de porte (4× : 72,44 / 112,17 / 123,55 / 176,95 s) | r 0,95 / 1,00 / 0,98 / 1,00 | −24,1 dBFS, 1318 Hz, 80 % médium |
| seuil d'échoppe (2× : 70,62 / 121,36 s) | r 0,90 / 0,82 | −18,5 dBFS, 196 Hz, 63 % grave |
| achat (121,19 s) | r 0,62 | −18,5 dBFS, 196 Hz, 57 % médium |
| boniment_ok (68,28 s) | r 0,93 | −22,4 dBFS, 880 Hz, 98 % médium |
| dialogues (résidu après retrait de boniment_ok, amplitude 0,50) | dialogue_1 @ 0,98 (appel) r 0,69 ; dialogue_2 @ 1,16 (réponse) r 0,42 | idem boniment + dialogues |
| pas (9 rue 64,10–67,00 s ; 5 échoppe 96,17–102,37 s) | r 0,78–0,92 | −30,7 dBFS, 93 Hz, 81 % grave |
| ambiance rue | | −39,2 dBFS, dominante 9 Hz, centroïde 644 Hz |
| ambiance intérieur | | −40,8 dBFS, dominante 39 Hz, centroïde 540 Hz |

Ambiances : 265 fenêtres de 1 s (pas 0,5 s) entre 52 et 185,3 s ; |corr rue| max 0,98, |corr intérieur| max 0,98 ; 63 fenêtres rue seule, 172 intérieur seule, **0 fenêtre avec les deux ≥ 0,30** (30 sans aucune des deux : transitions de porte, duck) ; corrélation croisée rue/intérieur max 0,15 (moy. 0,13), intérieur/rue max 0,14 (moy. 0,12). Segments rue : 53,2–67,8 ; 68,8–70,2 ; 73,2–74,2 ; 113,8–120,8 ; 124,2–125,2 ; 178,2–184,8 s — intérieur : 75,2–111,8 ; 125,8–158,8 ; 160,2–176,8 s. Spectrogramme et courbes : `spectres_p14.png`. Extraits : `extrait_pas_rue.wav`, `extrait_dialogue_boniment.wav`, `extrait_caisse_vente.wav`, `extrait_cloche_porte.wav`, `extrait_ambiance_rue.wav`, `extrait_ambiance_interieur.wav`, `extrait_transition_echoppe.wav`, `extrait_retour_rue.wav`.

## 4) Souris réelle et suites

`probe_p14_souris.gd` (xdotool sous Xvfb 1280×720) : 54 OK, 0 KO — caméra (clic droit glissé, molette, clic gauche seul), passant, client, panneau, bouton Fermer, HUD Louer / Agrandir, boutons Entrer, portes, article du présentoir à portée et à 1,5 m, comptoir, flux SFX caisse + pièces. `probe_p14.gd` 39 OK ; `probe_p12.gd` 62 OK ; `probe_p13.gd` 132 OK ; `probe_p4.gd` 15/15 ; `probe_p11.gd` 29 OK ; `probe_p6_room.gd` OK ; `probe_rue.gd` OK ; `h24_carriere.gd` 1 335 OK ; `test_systems.gd` 415 OK ; `test_echoppe.gd` 174 OK ; `smoke_test.gd` 126 OK — 0 `SCRIPT ERROR`.
