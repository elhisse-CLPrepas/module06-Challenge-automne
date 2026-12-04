# Notes formateur S20

Lundi 30 novembre 2026 · 19 h 00 GMT · 22 vues · 90 minutes proposées

## 1. Une V2 utile, un paquet vérifiable

Développement web LN-IA · Module 05 · S20

- 30 novembre 2026 : 19 h 00 GMT (UTC+0)
- Point de départ : Votre V1 S19 et sa fiche cible

Geste : Ouvrez votre dossier de projet.

Parole du formateur : Présenter le socle lecteur puis le prolongement technique facultatif. Les résultats seront recueillis pendant les essais, jamais présumés. Affiche à commenter : Produire, contrôler et prouver. Objectif S20 : un paquet essayé, corrigé et documenté.

## 2. Une page doit permettre un geste

Le lecteur explique le projet puis atteint la bonne fiche.

- Ce qui est observable : Ses mots, son hésitation, le lien choisi et le titre atteint.
- Ce qui reste à établir : L’effet de votre correction sur un second essai.

Geste : Gardez une consigne neutre, sans montrer le bouton.

Parole du formateur : Faire reformuler la tâche. Une préférence graphique ne constitue pas une preuve de réussite.

## 3. Le même projet traverse le module

Les pièces antérieures donnent du sens à la V2.

- S17 · 20 novembre / S18 · 23 novembre : Plan de page, puis contenu étayé par une source.
- S19 · 27 novembre / S20 · 30 novembre : V1 conservée, puis correction et deux essais documentés.

Geste : Retrouvez plan, contenu, V1 et preuves depuis votre index.

Parole du formateur : Distinguer la progression documentaire du démonstrateur technique. S21 reprend les fichiers pour organiser le suivi du projet avec Git et GitHub ; sa date reste à communiquer. Affiche à commenter : Le parcours du Module 05. Vue technique du module ; les chemins d’automne sont ceux des instructions.

## 4. S19 a déjà séparé données et interface

Le projet Vite et Bootstrap charge un fichier JSON.

- Chaîne de traitement : fetch → statut HTTP → JSON → validation → DOM.
- Interaction : Filtres et flashcards utilisent les données validées.

Geste : Dans S19, repérez src/data.js et public/data/.

Parole du formateur : Le S19 V2 réel contient trois ressources au contrat français. Son laboratoire commun contient six ressources enrichies au contrat anglais. Ces fichiers ne sont pas interchangeables. Affiche à commenter : S19 · JSON et préparation PWA. Le laboratoire illustré emploie projets.json ; le projet S19 V2 réel utilise le contrat français expliqué dans la séance.

## 5. Deux contrats JSON sont présents

Le nom des champs dépend du programme qui les lit.

- S19 V2 · 3 ressources : id, titre, description, categorie, niveau, question, reponse, lien.
- Laboratoire intégré · 6 ressources : id, title, category, level, description, objectives, activity, deliverable, question, answer, link.

Geste : Lisez le validateur avant de remplacer un JSON.

Parole du formateur : Montrer un objet réel de chaque source. Un JSON syntaxiquement correct peut être incompatible avec le schéma attendu. Ne pas renommer automatiquement les fichiers.

## 6. Une réponse reçue peut être une erreur

fetch ne transforme pas une réponse 404 en succès métier.

- Contrôle HTTP : Tester response.ok avant de convertir le corps.
- Contrôle des données : Vérifier tableau, champs, types et identifiants avant l’affichage.

Geste : Repérez la première étape qui échoue.

Parole du formateur : Distinguer erreur réseau, statut HTTP, syntaxe JSON et schéma. Afficher du texte reçu avec textContent. Refuser les protocoles de liens non autorisés. Affiche à commenter : Les concepts web de S19. Rappel du 27 novembre : URL, HTTP, DOM, JSON, CORS et PWA.

## 7. Sept scénarios rendent les erreurs visibles

Chaque scénario correspond à une attente vérifiable.

- Données reçues : Succès, tableau vide, 404 et JSON invalide.
- Données refusées : Réponse non-tableau, schéma invalide et lien dangereux.

Geste : Après l’essai, rétablissez le scénario succès.

Parole du formateur : Le vide est un chargement réussi sans résultat. Saisir le comportement réel et l’écart dans le carnet technique. Les résultats techniques ne remplissent pas les observations du lecteur.

## 8. Le carnet distingue deux preuves

Chaque résultat garde son contexte et ses limites.

- Socle commun : V1 → essai lecteur → correction V2 → second essai.
- Approfondissement facultatif : JSON, manifeste, worker, cache, hors connexion et mise à jour.

Geste : Choisissez votre parcours et renseignez l’environnement.

Parole du formateur : Une page Markdown peut satisfaire le socle documentaire mais ne prouve ni PWA ni exécution JavaScript. Ne pas bloquer le socle sur les essais techniques facultatifs. Affiche à commenter : Cadrer le projet avant de produire. Choisir le besoin et les données avant de coder ; PWA selon le parcours choisi. Documents à ouvrir : INSTRUCTIONS-ATELIER-S20.md, PROMPT-MAITRE-PRODUCTION-S20.md, AGENTS.md.

## 9. V1 reste votre référence

La V2 doit pouvoir être comparée au fichier de départ.

- Avant de modifier : Conserver V1 et la fiche, noter leur chemin.
- Au moment de remettre : Garder V1 intacte et V2 dans un fichier distinct.

Geste : Ouvrez V1 depuis une copie du dossier.

Parole du formateur : Le carnet importe les anciens carnets JSON et les pages HTML simples autonomes. Une application Vite complète se modifie dans son éditeur ; elle ne doit pas être aplatie par cet import. Documents à ouvrir : INSTRUCTIONS-ATELIER-S20.md.

## 10. Le premier essai décrit un fait

Consigne : « Expliquez ce projet puis ouvrez la fiche proposée. »

- Contexte : Lecteur, date, appareil, largeur et navigateur.
- Trace : Geste, mots exacts et titre de la fiche réellement atteinte.

Geste : Laissez agir sans aide orale pendant le geste.

Parole du formateur : Si V1 fonctionne, garder ce succès et chercher un autre point observable. Ne pas fabriquer un problème pour justifier une V2.

## 11. Une correction répond à une observation

Le changement choisi doit avoir un motif identifiable.

- Application de référence : Le laboratoire V2 charge projets.json, valide six ressources et affiche cartes et flashcards.
- Page d’accès à comparer : Proposition : placer le lien vers le protocole JSON sous l’accroche. Son effet reste à observer.

Geste : Écrivez le fait initial, l’extrait avant/après et l’effet attendu.

Parole du formateur : Montrer le laboratoire réel, puis ses pages d’accès pédagogiques V1/V2. Le code du laboratoire gère déjà les erreurs simulées : ne pas les présenter comme des défauts constatés de la production. La comparaison lecteur porte sur la page d’accès au protocole.

## 12. Le second essai garde la même tâche

La comparaison porte sur ce que le lecteur accomplit.

- Conditions : Même consigne et conditions consignées ; autre lecteur si possible.
- Conclusion située : Comparer le geste et le titre atteint, puis noter les limites.

Geste : Avec le même lecteur, signalez l’apprentissage possible.

Parole du formateur : Une réussite isolée ne prouve pas une amélioration générale. Conserver aussi les essais qui échouent et les résultats inattendus.

## 13. Le paquet doit survivre au déplacement

Un lien relatif s’évalue depuis l’emplacement de sa page.

- Dans 04-WEB/ : page-simple-v1.html, page-simple-v2.html et pieces/fiche-cible.html.
- Essai de remise : Extraire le ZIP ailleurs puis ouvrir les deux pages et leur action.

Geste : Vérifiez le titre atteint après déplacement.

Parole du formateur : Le ZIP du carnet prépare les fichiers S20. Les plans et preuves antérieurs sont à joindre depuis le dossier personnel. Le README distingue ce qui est inclus et ce qui manque. Affiche à commenter : Produire le livrable S20. La correction et les contrôles précèdent la remise et la publication.

## 14. Une PWA ajoute une capacité technique

Le manifeste décrit l’application ; le worker traite des requêtes.

- Manifeste : Nom, icônes, start_url et scope cohérents avec le sous-dossier.
- Service worker : Installation, activation et contrôle de la page sur localhost ou HTTPS.

Geste : Le double-clic file:// ouvre le carnet, sans démontrer la PWA.

Parole du formateur : Le démonstrateur isolé utilise un worker et un cache propres. L’installation dépend du navigateur ; ne pas confondre bouton installé et preuve de fonctionnement hors ligne.

## 15. Le cache ne remplace pas une recette

Un indicateur « hors ligne » ne prouve pas que la page fonctionne.

- Avant de couper : Charger les ressources utiles et vérifier la page contrôlée.
- Après la coupure : Recharger puis ouvrir une fiche déjà prévue ; essayer aussi une adresse absente.

Geste : Notez la portée, le cache observé et les ressources réellement disponibles.

Parole du formateur : Éprouver le comportement prévu par le worker, y compris le repli. Les données non mises en cache ne sont pas automatiquement accessibles hors connexion.

## 16. Une mise à jour doit devenir visible

L’ancien worker peut encore contrôler les onglets ouverts.

- Démonstrateur S20 : Modifier le contenu puis la VERSION du worker ; chercher la version en attente.
- S19 construit avec Vite : Le build calcule sa version ; reconstruire avant de servir dist.

Geste : Appliquez la version proposée puis refaites l’essai hors ligne.

Parole du formateur : Ne pas transposer les commandes entre deux architectures. Dans S19, le mode développement ne fournit pas la recette PWA de production. Vérifier les caches isolés par portée.

## 17. Un échec se localise par couches

Le symptôme visible guide la prochaine vérification.

- Chargement ou affichage : Adresse, statut HTTP, JSON, schéma puis DOM et état d’interface.
- PWA ou diffusion : URL de base, manifeste, portée, contrôleur, cache puis version servie.

Geste : Dans le carnet : attendu → observé → écart → prochain geste.

Parole du formateur : CORS concerne les échanges entre origines et se règle côté serveur autorisé. Un hébergement statique ne fait pas exécuter PHP ; garder les secrets hors du JavaScript public.

## 18. GitHub Pages : publier puis vérifier

Après correction V2 et recette locale, suivre le workflow du dépôt.

- Préparer et publier : Settings → Pages → GitHub Actions. Relire puis transférer ; lancer deploy.yml pour publier dist/.
- Contrôler l’URL retournée : Lire Actions, ouvrir le site public, tester lien, mobile et PWA prévue. Corriger puis rejouer.

Geste : Conserver le commit, le lien Actions, l’URL réelle et la preuve du contrôle public.

Parole du formateur : Ouvrir les instructions, étape 6 : base et sous-dossier, artefact, configuration Pages, transfert relu, déclenchement manuel et contrôle public. Le pack reste portable avec base relative. Une application autonome a sa propre racine à publier. La publication est exécutée selon le mandat réel et la destination identifiée ; elle ne remplace pas la validation du pilote. Un push ou un build réussi ne prouve pas la recette publique.

## 19. Quatre preuves rendent le parcours relisible

L’index doit ouvrir de vrais fichiers.

- S17 et S18 : Le plan, le contenu et leurs sources.
- S19 et S20 : La V1, la V2, les deux essais et la correction motivée.

Geste : Joignez les pièces antérieures avant la revue du module.

Parole du formateur : Le carnet n’invente pas les preuves absentes. Le bilan global nomme chaque pièce rouverte et ses points ouverts. La preuve PWA facultative reste distincte.

## 20. La revue appartient au pilote

Les cases et le quiz préparent une décision humaine.

- À montrer : Deux versions, fiche, essais, index et quatre preuves.
- À consigner : Nom, date, observation, décision et pièce encore attendue.

Geste : Gardez séparés statut pédagogique, essais techniques et diffusion.

Parole du formateur : Ne pas déduire VALIDÉ du score du quiz. Une modification après revue exige de reprendre la décision. Le paquet peut être prêt à relire tout en restant non publié. Documents à ouvrir : INSTRUCTIONS-ATELIER-S20.md, AGENTS.md. La preuve de déploiement indique le commit, le lien Actions, l’URL, les tests publics et leurs limites.

## 21. S21 reprend un dossier explicable

Le relais prépare le suivi avec Git et GitHub.

- Entrées : Racine, README, sources, V1, V2, fiche, index et preuves.
- Premier geste : Inventorier ce qui doit être suivi et choisir les exclusions.

Geste : Nommez le prochain essai et le fichier à ouvrir.

Parole du formateur : Ne pas attribuer de date ni d’horaire à S21. Préserver la trace du problème non résolu au lieu de déclarer une clôture artificielle. Affiche à commenter : Relais vers le Module 06. Projection vers la suite du parcours ; aucune date S21 n’est fixée ici. Transmettre aussi le statut de publication et les contrôles publics restant à faire.

## 22. Du Module 05 au Module 06 : garder la trace

Après la V2 : suivre les changements avec Git et GitHub.

- En local · Git : Créer des commits pour conserver les étapes, comparer les changements et retrouver une version.
- À distance · GitHub : Partager un dépôt distant : push transmet les commits ; pull récupère et intègre les changements.

Geste : Premier geste du Module 06 : ouvrir le dossier, examiner les changements et préparer un premier commit.

Parole du formateur : Conclure S20 avec l’affiche du professeur et son ordinateur. Le Module 05 a produit et éprouvé V1 puis V2 ; le Module 06 organise leur suivi. Un commit Git garde localement un état des fichiers suivis et un message expliquant le changement, même sans connexion. GitHub héberge un dépôt distant pour partager les commits et collaborer : push transmet les commits locaux ; pull récupère les changements du distant et les intègre. Des conflits peuvent demander une résolution. Un push n’est ni un déploiement GitHub Pages ni une validation pédagogique. Conserver les observations du carnet et nommer le premier changement à versionner, sans inventer de date pour S21.
