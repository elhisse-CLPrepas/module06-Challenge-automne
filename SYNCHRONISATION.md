# Dossier commun et synchronisation éditoriale — Module 06

Ce dossier autonome regroupe S21 à S24. Ouvrir parcours-module06.html pour naviguer entre les séances et le studio commun 03-MESSAGES-WhatsApp/index.html.

## Sources actives

- assets/data/module06-sessions.json : titres, dates, durée, objectifs, préparation, livrables, contrôles et liens de communication des quatre séances.
- contenus/seance-22.md à seance-24.md : contenus pédagogiques adaptés des supports formateur d’été.
- 01-SEANCES/ : packs documentaires complémentaires ; 02-GUIDES/ et 03-MODELES/ : ressources.
- references-ete/module06/ : copies historiques non modifiées et manifeste SHA256. Le dossier C:/DEV/CHALLENGE-01-Juin-2026 reste une référence de lecture.

## Actualiser sans divergence

Modifier les sources actives ci-dessus, puis depuis ATELIERS-MODULE-06 exécuter :

```text
python tools/synchroniser-module06.py
```

La commande régénère les pages S22–S24, le parcours commun et les 17 modèles de messages. Toute sortie existante modifiée est d’abord sauvegardée dans ../_ARCHIVES/2026-12-02-synchronisation-module06/.
Les brouillons personnalisés du navigateur ne sont pas écrasés par la régénération ; exporter/reprendre les espaces JSON pour les transporter. Les fichiers générés ne doivent pas servir de source de modification.

S21 conserve son contenu interactif existant ; son calendrier visible dans index.html est contrôlé par la commande à partir du JSON commun. Si les quatre dates doivent changer, mettre à jour le cadrage et les documents de séance avec le pilote avant régénération. Les pages des ateliers frères et les ZIP déjà livrés sont des livraisons distinctes : ils ne sont pas recopiés automatiquement.
L’horaire reste à préciser tant que le pilote ne l’a pas communiqué. Les liens de connexion, supports et replay ne doivent pas être inventés.

## Périmètre

Synchronisation locale de contenu, sans surveillance de fichiers, service distant, tâche planifiée, push ou publication. Aucun envoi de message. Le dossier d’été sur C: et le studio Module 05 ne sont pas modifiés.
Pour tester le mini-site, utiliser le serveur local indiqué dans README.md. Le studio peut aussi s’ouvrir directement en fichier local ; exporter son espace JSON pour une sauvegarde portable.
Statut : adaptation d’automne V2 — À VALIDER. Les validations et chiffres historiques ne sont pas des résultats des séances de décembre.
