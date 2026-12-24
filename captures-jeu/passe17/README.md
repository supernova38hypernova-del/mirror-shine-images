# Passe 17 — captures du panneau de parole (PNJ vivants)

Captures réelles 1280 × 720 (Xvfb :98, X11, llvmpipe, clavier et souris réels `xdotool`), prises par
`tests-h24/probe_p17_souris.gd` (23 OK, 0 KO) après les correctifs d'interface.

| Fichier | Ce que l'on voit |
|---|---|
| `p17_parole_passant_accepte.png` | Passant qui a accepté (LA FLEURISTE) : carte papier crème centrée en bas, 4 réponses (« 1 · Saluer et passer son chemin — sans effet » … « 4 · Raconter le carnet de grand-père — carte à débloquer, réputation +1 »), thème laiton, plaque d'aide du bas masquée sous le panneau. |
| `p17_parole_passant_refuse.png` | Passant qui a refusé (LE PRÊTRE) : les 4 réponses de la scène `passant_refuse` (Saluer / Draguer / Mentir / Insulter — réputation −4, il part fâché) ; le texte du panneau est la dernière phrase du PNJ. |
| `p17_parole_client_paye.png` | Client payé (LE VIEUX MONSIEUR, 18 €) : Saluer / Négocier un pourboire — +2 € sur ce client, réputation −1 / Offrir un cirage — réputation +2, le client revient / Raconter le carnet de grand-père. |
| `p17_parole_apres_pub.png` | Après la touche « 2 » (Faire de la pub) : toast « LA FLEURISTE : « … » — Réputation +2 », note du HUD « Réputation : 102 · Cartes : 0 », bulles revenues. |
| `p17_parole_insulte.png` | Après un clic réel sur « Insulter » : toast « LE PRÊTRE : « Mon enfant… nous prierons pour vous. Adieu. » — Réputation −4 », note « Réputation : 98 · Cartes : 0 ». |
| `p17_parole_negocier.png` | Après un clic réel sur « Négocier » (LE VIEUX MONSIEUR) : caisse 18 → 20 €, toast « … — Pourboire +2 € », réputation inchangée. |

Détail complet : `tests-h24/BUGS_H24.md` (Passe 17) et `game/README.md`.
