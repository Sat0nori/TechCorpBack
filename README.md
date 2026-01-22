# Internal Tools API

## Technologies

- Langage: [Typescript]
- Framework: [NestJS]
- Base de données: MySQL
- Port API: [3000]

## Quick Start

1. `docker-compose --profile mysql up -d`

2. npm i
3. npm run start
4. API disponible sur http://localhost:[3000]
5. Documentation: http://localhost:[port]/[chemin_docs]

## Configuration

- Configuration DB: mettre en .env -> DATABASE_URL="mysql://dev:dev123@localhost:3306/internal_tools"

## Tests

npm run test - Tests unitaires + intégration

## Architecture

- [Justification_choix_tech]
- [Structure_projet_expliquee]
