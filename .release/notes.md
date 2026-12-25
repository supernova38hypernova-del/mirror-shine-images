# MIRROR SHINE — Shoeshine Stories, jeu v0.7.0 (Windows x64)

Build Windows 64 bits, exporté avec Godot 4.8 stable (rendu GL Compatibility).
Code : commit `1adf025a` de la branche `freebuff/979fa85e95f787ebc0a4097e` (dépôt `mirror-shine-game`), avec les passes 31 et 32.

## Changements depuis la v0.6.0

- Caméra à la première personne (à l'œil du cireur), main procédurale et outil en main visibles.
- Brossage refait : l'outil reste en main, progression par distance parcourue sur le cuir, pas de saut quand le pas de temps est plus grand, anneau de progression sous le curseur.
- Taches de poussière et de boue visibles sur les cuirs, halo d'aide ambre sur les zones à traiter.
- Outils rangés dans la mallette (un exemplaire de chaque), fiche d'objet parchemin au clic (nom, usage, cuirs conseillés, usure, boutons « Utiliser l'outil » / « Fermer »), FR / EN / ES.
- Tutoriel court en 3 étapes avec bouton « Passer » (ou touche P) ; patience gelée pendant le tutoriel ; premier client offert.
- Dialogues selon l'agacement du client (patient / pressé / excédé), FR / EN / ES, avec une ligne d'humeur.
- Traductions complètes (tutoriel, fiches, invites, agacement), euro affiché correctement, jour 2 au matin (8 h), notaire joignable au grand magasin.

## Fichier

`MIRROR-SHINE-v0.7.0-windows-x64.zip` — décompresser, garder `MirrorShine.exe` et `MirrorShine.pck` dans le même dossier, lancer `MirrorShine.exe`.
L'exécutable n'est pas signé : un avertissement SmartScreen peut apparaître (« Informations complémentaires » puis « Exécuter quand même »).

Fiche de test : `docs/steam/TEST_v070.md` dans le dépôt `mirror-shine-game`.
