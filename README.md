# — Testing & Quality Assurance

## Présentation

Mini-projet Cloud Computing : portail d'événements
universitaires avec une chaîne CI/CD et un déploiement
prévu sur Azure Static Web Apps.

- Responsable des tests : Imane Idhaddou
- Branche : testing-deployment
- Framework de test : Jest

## Fonctionnalités du portail

- Affichage dynamique des événements depuis JSON.
- Recherche par titre, lieu, description et catégorie.
- Filtrage par catégorie.
- Tri par date et par titre.
- Consultation des détails des événements.
- Export du calendrier au format ICS.
- Affichage du prochain événement avec compte à rebours.
- Statistiques des événements par catégorie.

## Tests automatisés

| Fichier | Nombre de tests |
|---|---:|
| events.test.js | 10 |
| validation.test.js | 7 |
| filters.test.js | 3 |
| **Total** | **20** |

## Contributions et corrections

- Validation des données des événements.
- Vérification des identifiants uniques.
- Validation des dates, horaires, places et durées.
- Tests de normalisation, filtrage et tri.
- Correction de la recherche avec ou sans accents.
- Recherche insensible aux majuscules et minuscules.
- Gestion d'une liste d'événements vide.
- Tests fonctionnels manuels.
- Documentation et captures des tests PASS/FAIL.

## Exécution des tests

Installer les dépendances :

    npm install

Exécuter les tests :

    npm test -- --verbose

## Documentation


- [Capture PASS](docs/screenshots/PASS.png)
- [Capture FAIL](docs/screenshots/FAIL.png)

## Intégration CI/CD

Les tests automatisés permettent de détecter les anomalies
et de prévenir les régressions avant le déploiement.