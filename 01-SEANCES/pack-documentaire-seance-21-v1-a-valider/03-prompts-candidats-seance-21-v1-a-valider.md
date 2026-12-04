> Relance automne — S21 : Vendredi 4 décembre 2026. Adaptation du 2 décembre 2026 à valider. Les dates et validations historiques ne valent pas validation de cette relance.

# Prompts candidats — Séance 21

**Règle :** exécuter dans l’ordre. Remplacer les champs. Contrôler chaque sortie. Les prompts 21-A à 21-C ne modifient aucun fichier.

## 21-A — Inventorier sans modifier

```text
Tu es assistant d’organisation numérique dans le cadre LN-IA.
Analyse en lecture seule le dossier [CHEMIN_DE_LA_COPIE_DE_TRAVAIL].

Objectif du projet : [OBJECTIF].
Livrable principal : [LIVRABLE].

Produis :
1. l’arborescence actuelle ;
2. un inventaire par type et par fonction ;
3. les noms ambigus ;
4. les doublons possibles sans les supprimer ;
5. les fichiers volumineux ou reproductibles ;
6. les emplacements susceptibles de contenir des données sensibles sans afficher ces données ;
7. les questions à me poser.

Ne renomme, ne déplace et ne supprime rien.
Termine par : DIAGNOSTIC D’ORGANISATION À VALIDER.
```

## 21-B — Proposer une arborescence

```text
À partir de l’inventaire validé de mon projet, propose une arborescence simple.

Contraintes :
- conserver les dossiers existants utiles ;
- classer par fonction ;
- prévoir 06-workflows et 07-portfolio ;
- éviter les dossiers sans usage ;
- signaler les liens qui pourraient casser après un déplacement ;
- ne rien modifier.

Pour chaque dossier, explique son rôle en une phrase.
Ajoute un tableau : ancien chemin, nouveau chemin proposé, raison, risque, validation requise.
```

## 21-C — Construire la convention de nommage

```text
Construis une convention de nommage adaptée à mon projet [NOM_DU_PROJET].

Format de base : sujet-version-statut.extension.
Statuts : brouillon, a-completer, a-corriger, a-valider, valide, archive.

Produis :
- les règles ;
- dix exemples avant/après à partir de mon inventaire ;
- les cas particuliers pour images, preuves et versions ;
- les mots à éviter ;
- une checklist de contrôle.

Ne renomme aucun fichier.
```

## 21-D — Appliquer uniquement les déplacements validés

```text
Applique uniquement les opérations explicitement validées dans le tableau ci-dessous :
[COLLER_LES_OPERATIONS_VALIDEES]

Avant l’action :
- confirme le dossier cible ;
- vérifie les conflits de noms ;
- vérifie les liens relatifs concernés ;
- propose un plan de retour arrière ;
- arrête si une ambiguïté subsiste.

Après l’action :
- liste les changements réels ;
- contrôle les fichiers déplacés ;
- vérifie les liens concernés ;
- ne supprime aucun doublon ;
- produis un rapport après action.
```

## 21-E — Produire la preuve

```text
À partir de mes notes et des résultats réellement observés, rédige preuve-21-organisation.md.

Inclure : objectif, état initial, inventaire, arborescence proposée, règles de nommage, actions réellement effectuées, tests, erreurs, corrections, données exclues, décision humaine et prochaine action.

N’invente aucun résultat. Marque NON TESTÉ ou À COMPLÉTER si nécessaire.
Termine par : PREUVE 21 PRÊTE POUR CONTRÔLE HUMAIN.
```
