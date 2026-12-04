# S20 — Sources et choix été / automne

Le cadre de cette production est le mandat seance-20-paquet-deployable-v2-a-valider.md, complété pour la relance d’automne, et le prompt maître actualisé. Il fixe S20 au lundi 30 novembre 2026, semaine 10. L’horaire de S20 est 19 h 00 GMT (UTC+0). Les 90 minutes sont une proposition d’animation.

## La progression retenue

S17 : concevoir le plan et choisir une action. S18 : rédiger et étayer les formulations. S19 : assembler la V1 et éprouver le lien depuis une copie. S20 : observer un lecteur extérieur, motiver une correction, produire une V2 puis clôturer les quatre preuves du module.

Le cas de référence S20 est le laboratoire V2 de app-module-05 : six ressources dans projets.json, chargement HTTP, validation, cartes, filtres et flashcards. Les pages d’accès à ses protocoles permettent la comparaison V1/V2 ; leurs résultats restent à observer.

## Documents consultés

- PROMPT-MAITRE-MODULE-05(5).md fourni par le formateur.
- MODULE-05-12-novembre-2026(5).zip : fiche S20, pack documentaire, manifestes, workers, décisions et rapports des PWA V1 / V2 d’été.
- seance-20-paquet-deployable-v2-a-valider.md et les onze Markdown du pack documentaire joint. Leur identité avec les fichiers du ZIP a été vérifiée.
- Logo LN-IA joint, repris sans redessin.
- Sources des S17 à S19 déjà produites dans ce projet, réutilisées pour la continuité de l’interface et du carnet.

Les liens S13 à S16 ont été fournis comme références de forme. Leur consultation web n’a pas abouti pendant cette génération. La continuité visuelle repose sur le pack S19 disponible : bleu nuit, or, blanc, navigation à 11 rubriques et composants Bootstrap.

## Adaptations explicites

L’été vise le paquet PWA déployable. La relance d’automne recentre S20 sur la V2 et la clôture. Le démonstrateur PWA conserve donc sa place comme approfondissement séparé, avec activation volontaire du worker dans son seul sous-dossier.

Les statuts historiques « V1 validée » et « V2 prête à déployer » ne valident pas le nouveau paquet. Les dates d’août et les anciens chemins publics ne sont pas repris comme rendez-vous ou adresse actuelle.

Le temps oral d’été totalisait 195 secondes malgré l’intitulé trois minutes. La nouvelle trame dure 180 secondes : 30 + 45 + 60 + 45.

Les preuves antérieures du participant ne sont pas fabriquées. Elles restent à joindre depuis son dossier avant de vérifier les liens de l’index. Les quatre pages d’accès sont pédagogiques et n’attestent pas une expérience personnelle.

## Noms utilisés

04-WEB/page-simple-v1.html et page-simple-v2.html, fiche commune sous pieces/, 06-PORTFOLIO/preuve-S20.md, preuves-module-05.md et relais-S21.md. Ces noms de bilan et de relais sont des conventions de ce pack.

S21 relève du Module 06 : organiser, versionner, documenter et suivre le projet avec Git et GitHub. La date n’est pas donnée dans les sources S20.

## Références techniques

- https://getbootstrap.com/docs/5.3/getting-started/vite/
- https://vite.dev/guide/static-deploy.html
- https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers
- https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest

Le manifeste décrit l’application. Le worker et sa stratégie de cache sont distincts. Leur fonctionnement réel dépend des essais sur localhost ou HTTPS, du navigateur et de la portée observée.

## Production du 30 novembre 2026 · édition 2.2

La présentation et le carnet prennent en compte la production S19 réelle située dans le dossier voisin atelier-seance-19-v2, ainsi que app-module-05. Les deux contrats JSON (français à 3 ressources, anglais enrichi à 6 ressources) sont expliqués séparément. Une copie de la distribution S19 et une copie de référence du produit Module 05 sont accessibles sous public/continuite et dist/continuite. Les originaux restent conservés.

La présentation HTML, le PDF et le PPTX utilisent src/seance.json. Le carnet garde le format de sauvegarde lnia-s20 version 1 et ajoute des champs techniques facultatifs. Les observations du lecteur restent distinctes de la recette technique. La validation finale appartient au pilote.
