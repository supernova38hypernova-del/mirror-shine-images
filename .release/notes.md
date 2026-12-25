Version jouable de MIRROR SHINE — Shoeshine Stories (Godot 4.8, Windows 64 bits), état de la branche `freebuff/979fa85e95f787ebc0a4097e` au commit `aea5598c`.

Téléchargez `MIRROR-SHINE-v0.5.0-windows-x64.zip`, décompressez-le, puis lancez `MirrorShine.exe` (gardez `MirrorShine.pck` dans le même dossier).

Nouveautés depuis la v0.4.0 :
- Nuit beaucoup plus sombre que le jour (rue à 23 h environ deux fois moins lumineuse, lampadaires en points chauds locaux), cirage toujours lisible.
- Ourlet des robes : les 9 clientes portent des plis bombés et un ourlet ondulé (reconstruction du maillage seul, aucun os ni poids touché) ; assises, la doublure ne s'ouvre plus entre les genoux.
- Sol du grand magasin en carrelage 4×4 (16 carreaux tous différents, joints fins) à la place du damier répété.
- Textures allégées : images 1024² et normales en BC5 ; sons des menus et des pas adoucis ; saleté adaptative ; saut un peu plus haut (0,27 m).
- Mains des hommes détendues (index un peu écarté) et panneau 3D « CAISSE » décalé à l'entrée du grand magasin (il ne masque plus le HUD).

Limites connues : exécutable non signé (avertissement SmartScreen possible), validation faite en cloud (tests automatisés, rendu logiciel llvmpipe) : le son n'a jamais été écouté, la fluidité n'a pas été vue sur un vrai GPU, aucune partie complète n'a été jouée à la main sur Windows.
