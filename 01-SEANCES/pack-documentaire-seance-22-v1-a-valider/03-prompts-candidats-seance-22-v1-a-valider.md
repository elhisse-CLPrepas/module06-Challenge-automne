> Relance automne — S22 : Lundi 7 décembre 2026. Adaptation du 2 décembre 2026 à valider. Les dates et validations historiques ne valent pas validation de cette relance.

# Prompts candidats — Séance 22

**Version :** V1  
**Statut de cette adaptation :** V1 — À VALIDER

## 22-A — Comprendre le projet sans le modifier

```text
Tu es assistant de production LN-IA.
Lis le dossier [CHEMIN_DU_PROJET] sans le modifier.

Explique :
- l’objectif probable du projet à confirmer ;
- les dossiers et fichiers principaux ;
- le point d’entrée ;
- les documents de pilotage ;
- les commandes de test déjà documentées ;
- les informations manquantes ;
- les risques ou données sensibles sans les reproduire.

Sépare les faits observés de tes hypothèses.
Termine par cinq questions de cadrage.
```

## 22-B — Préparer le plan d’une action limitée

```text
Prépare un plan avant toute modification.

OBJECTIF : [OBJECTIF]
CONTEXTE : [FICHIERS_ET_INFORMATIONS]
CONTRAINTES : [CONTRAINTES]
FICHIERS AUTORISÉS : [LISTE]
FICHIERS PROTÉGÉS : [LISTE]
FINI LORSQUE : [CRITÈRES]

Produis : diagnostic, fichiers concernés, étapes, tests, risques et retour arrière.
Ne modifie rien.
Termine par : PLAN PRÊT — AUTORISATION DE MODIFIER REQUISE.
```

## 22-C — Appliquer et tester

```text
Le plan suivant est validé :
[COLLER_LE_PLAN_VALIDÉ]

Applique seulement les changements autorisés.
Préserve le style et le contenu métier.
Après modification :
- liste les fichiers changés ;
- résume chaque différence ;
- exécute les tests autorisés ;
- distingue attendu et observé ;
- signale tout test non exécuté ;
- ne crée aucun commit pendant cette étape et ne publie rien ; le commit local sera préparé séparément avec le prompt 22-F après validation des tests.
```

## 22-D — Construire un `AGENTS.md` court

```text
Propose un fichier AGENTS.md court pour mon projet.

Inclure uniquement :
- objectif du projet ;
- arborescence utile ;
- fichiers protégés ;
- conventions ;
- commandes de test vérifiées ;
- règles de sécurité ;
- définition de fini.

N’invente aucune commande. Marque À CONFIRMER ce qui manque.
Ne modifie aucun autre fichier.
```

## 22-E — Rapport et preuve

```text
Produis le rapport après action et preuve-22-atelier-numerique.md à partir des résultats réels.

Inclure : demande initiale, plan, fichiers lus, fichiers modifiés, diff résumé, tests exécutés, résultats observés, erreurs, corrections, décision humaine, limites et prochaine action.

N’invente aucun test. Termine par : PREUVE 22 PRÊTE POUR CONTRÔLE HUMAIN.
```

## 22-F — Préparer un commit local contrôlé

```text
La modification et les tests ont été contrôlés par le formateur.

Guide-moi pour créer un commit local limité.

Avant le commit :
- vérifie la racine du dépôt ;
- affiche git status ;
- affiche git diff pour le fichier autorisé ;
- indexe uniquement ce fichier ;
- affiche git diff --staged ;
- propose un message de commit décrivant une seule intention.

Attends mon accord avant git commit.
N’ajoute aucun remote.
Ne lance aucun push.
À la fin, affiche git log --oneline -n 3 et git status.
```
