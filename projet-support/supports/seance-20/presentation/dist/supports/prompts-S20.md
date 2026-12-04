# Prompts S20

## A · Inventorier le dossier

Entrée : Plan S17, contenu S18, V1, fiche et preuves

Limite : Ne créer aucune pièce antérieure fictive

Sortie : Inventaire avec chemins présents/manquants

Contrôle : Rouvrir chaque entrée

Vous êtes mon assistant LN-IA. L’humain décide. Ne fabriquez ni observation ni validation. Inventoriez mes pièces [liste]. Distinguez socle documentaire et application JSON/PWA. Identifiez les contrats de données et les chemins réels ; signalez les absences sans les combler.

## B · Préparer le premier essai

Entrée : V1, fiche et public

Limite : Ne pas suggérer le bouton au lecteur

Sortie : Consigne neutre et grille vierge

Contrôle : Le lecteur explique puis ouvre la fiche sans aide

Vous êtes mon assistant LN-IA. L’humain décide. Ne fabriquez ni observation ni validation. Préparez un essai sur [V1, fiche, public]. Gardez la consigne « Expliquez ce projet puis ouvrez la fiche proposée ». Prévoyez lecteur, date, appareil, geste, paroles et titre atteint. Laissez les résultats vierges.

## C · Corriger une observation

Entrée : V1, source et fait observé

Limite : Conserver V1 et les faits source

Sortie : V2 distincte et tableau avant/après

Contrôle : Le changement répond à l’observation

Vous êtes mon assistant LN-IA. L’humain décide. Ne fabriquez ni observation ni validation. Observation réelle : [fait]. Proposez une correction ciblée de [V1]. Justifiez-la avec la source [extrait]. Produisez V2 séparément et un motif. Si V1 réussit, gardez ce constat et recherchez un autre point réel.

## D · Comparer les deux essais

Entrée : Consigne et deux observations datées

Limite : Ne pas inventer de gain ni généraliser

Sortie : Comparaison et limites

Contrôle : Même tâche, contexte et apprentissage explicités

Vous êtes mon assistant LN-IA. L’humain décide. Ne fabriquez ni observation ni validation. Comparez [observations V1 et V2]. Distinguez effet attendu et résultat constaté. Signalez les conditions différentes et l’apprentissage possible. N’attribuez aucun résultat absent.

## E · Préparer la remise

Entrée : V1, V2, fiche, index et quatre preuves

Limite : Ne pas publier ni valider à la place du pilote

Sortie : README, écarts et relais S21

Contrôle : Extraire ailleurs puis rouvrir pages, fiche et index

Vous êtes mon assistant LN-IA. L’humain décide. Ne fabriquez ni observation ni validation. Préparez mon paquet [inventaire]. Employez 04-WEB et 06-PORTFOLIO. Conservez les pièces antérieures réelles. Vérifiez les liens relatifs. Préparez README, bilan et relais S21, avec essais effectués et non testés. Laissez la décision au pilote.

## F · Diagnostiquer JSON et PWA

Entrée : Projet réel, contrat, URL et symptôme

Limite : Approfondissement facultatif, aucune réussite supposée

Sortie : Diagnostic par couches et preuve technique vierge

Contrôle : Rejouer le scénario puis rétablir succès

Vous êtes mon assistant LN-IA. L’humain décide. Ne fabriquez ni observation ni validation. Diagnostiquez [projet, contrat JSON, environnement, symptôme]. Contrôlez HTTP, syntaxe, schéma, DOM puis manifeste, worker, portée et cache selon le symptôme. Distinguez S19 Vite et app-module-05. Proposez un seul correctif vérifiable et une grille attendu/observé/écart. Gardez les résultats NON TESTÉ avant exécution.
