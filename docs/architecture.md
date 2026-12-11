# Architecture

Le projet est composé de trois parties :

- Un portail web statique développé en HTML, CSS et JavaScript.
- Des tests automatisés exécutés par GitHub Actions.
- Un hébergement sur Azure Static Web Apps.

Les données des événements seront stockées dans public/data/events.json.

Les modifications seront testées avant leur intégration dans la branche main. Les versions validées seront ensuite déployées sur Azure.
