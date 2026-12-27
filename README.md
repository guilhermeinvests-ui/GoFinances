# GoFinances (backend)

Backend of GoFinances, originally built in 2020 as Rocketseat GoStack
Desafio 6 (database and file upload in Node.js) and revived in 2026 with
minimal changes — just enough to get it running again (CORS for the web
frontend, fixed build/start scripts, environment-based database config,
and the `pg` driver updated within its existing semver range, since the
2020 lockfile version cannot connect to a modern PostgreSQL). The web frontend
lives at https://github.com/guilhermeinvests-ui/GoFinances-Web.

## Stack

Node.js, TypeScript, Express, TypeORM, PostgreSQL, multer (CSV upload),
csv-parse, Jest + supertest.

## Prerequisites

- Docker (for the full-stack Compose setup), or
- Node.js + Yarn classic (1.x) to run the API directly

## Running the full stack (Docker Compose)

This repo owns the full-stack `docker-compose.yml`: PostgreSQL, this
backend (migrations run automatically on container start), and the
frontend, which is built from the sibling checkout — clone both repos
side by side:

```bash
git clone https://github.com/guilhermeinvests-ui/GoFinances.git
git clone https://github.com/guilhermeinvests-ui/GoFinances-Web.git
cd GoFinances
docker compose up --build
```

- Frontend: http://localhost:3000
- API: http://localhost:3333
- PostgreSQL: localhost:5433 (databases `gostack_desafio06` and
  `gostack_desafio06_tests`, created by `docker/init.sql`)

If the frontend checkout lives elsewhere, point `FRONTEND_CONTEXT` at it.
To run only the database (e.g. for the test suite): `docker compose up -d db`.

## Running the API directly

```bash
docker compose up -d db   # PostgreSQL only
yarn                      # install dependencies
yarn typeorm migration:run
yarn dev:server           # API on http://localhost:3333
```

For a production-style run: `yarn build` followed by `yarn start`.

## Endpoints

| Method | Route                  | Description                                  |
| ------ | ---------------------- | -------------------------------------------- |
| GET    | `/transactions`        | List transactions and the balance            |
| POST   | `/transactions`        | Create a transaction                         |
| DELETE | `/transactions/:id`    | Delete a transaction                         |
| POST   | `/transactions/import` | Import transactions from a CSV file (`file`) |

CSV format (header row plus one transaction per line):

```csv
title, type, value, category
Loan, income, 1500, Others
Website Hosting, outcome, 50, Others
Ice cream, outcome, 3, Food
```

## Tests

```bash
yarn test
```

The tests run against the `gostack_desafio06_tests` database, so the
Docker Compose database above must be up first.

## Environment variables

Database connection settings are read from the environment, falling back
to local-development defaults that match `docker-compose.yml`:

| Variable      | Default            |
| ------------- | ------------------ |
| `DB_HOST`     | `localhost`        |
| `DB_PORT`     | `5433`             |
| `DB_USERNAME` | `postgres`         |
| `DB_PASSWORD` | `postgres`         |
| `DB_NAME`     | `gostack_desafio06` |

> The default credentials are for local development only, and the API
> has no authentication. Do not expose it publicly as-is.
