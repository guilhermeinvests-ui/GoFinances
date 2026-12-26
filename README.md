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

- Node.js
- Yarn classic (1.x)
- Docker (for the local PostgreSQL database)

## Running locally

```bash
# 1. Start PostgreSQL (localhost:5433, databases gostack_desafio06
#    and gostack_desafio06_tests are created by docker/init.sql)
docker compose up -d

# 2. Install dependencies
yarn

# 3. Run the database migrations
yarn typeorm migration:run

# 4. Start the API in development mode
yarn dev:server
```

The API listens on http://localhost:3333.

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
