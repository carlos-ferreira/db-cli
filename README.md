# db-cli

`db-cli` is a database command-line tool designed to work with multiple database providers.

PostgreSQL is currently the included local example, but the CLI is not limited to PostgreSQL.  
Additional providers can be implemented and added over time.

## Providers

- **Current local example:** PostgreSQL 17
- **Design intent:** support multiple providers (PostgreSQL and others)

## Local test environment (PostgreSQL + Pagila)

This repository includes a Docker Compose setup that starts PostgreSQL 17 and loads the
[devrimgunduz/pagila](https://github.com/devrimgunduz/pagila) sample database.

The schema is loaded first, followed by the repository's faster `COPY`-based data file.

This environment is meant for local CLI testing only.

## Start

From this directory:

```powershell
docker compose up --build -d
docker compose ps
```

The first build downloads the official Pagila SQL files from GitHub. The first
start creates and seeds the database. Later starts reuse the named volume.

## Example provider connection (PostgreSQL)

```text
Host: localhost
Port: 5432
Database: pagila
User: postgres
Password: postgres
```

## Example test

Verify the sample DB:

```powershell
docker compose exec postgres psql -U postgres -d pagila -c "SELECT COUNT(*) FROM film;"
```

Expected result: `1000`.

After this, run `db-cli` commands against this local test database.

## Stop or reset

Stop while retaining the database:

```powershell
docker compose down
```

Delete the local database volume so the next start seeds it again:

```powershell
docker compose down --volumes
docker compose up --build -d
```

## Notes

- PostgreSQL here is an example provider, not a product limitation.
- The included password is intentionally simple and suitable only for local development.
