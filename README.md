# RSVP Web

[![CI](https://github.com/RafaelZacca/rsvp-web/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/RafaelZacca/rsvp-web/actions/workflows/ci.yml)

Installable web client for [rsvp-backend](https://github.com/RafaelZacca/rsvp-backend), a GraphQL API for creating events, inviting people and answering invitations. This is the project foundation: a placeholder page that shows whether the API is reachable, with the structure, checks, container and PWA setup that the features build on.

Built with React 19, TypeScript, Vite, Tailwind CSS, Vitest with Testing Library, ESLint, vite-plugin-pwa, and nginx in Docker.

## Run with Docker

You need Docker with Compose v2. Node is not required.

```bash
git clone https://github.com/RafaelZacca/rsvp-web.git
cd rsvp-web
cp .env.example .env
docker compose up -d --build --wait
```

Open <http://localhost:5173>. `--wait` returns once the container is healthy. To stop it, run `docker compose down`.

The page works without the API, but then shows "API unreachable". See the next section to start it.

| Variable   | Default in `.env.example`       | What it is                                                                                                                                                                                     |
| ---------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `WEB_PORT` | `5173`                          | Port on this machine (loopback only) where the app is served                                                                                                                                   |
| `API_URL`  | `http://localhost:4000/graphql` | GraphQL endpoint the browser calls, so it must be reachable from the browser. An `http://` or `https://` URL without a query string; the container stops with a clear message if it is invalid |

Both are required. After changing `.env`, run `docker compose up -d` again: no image rebuild is needed. The container writes `API_URL` to `/config.json` when it starts, and the app reads that file on every load.

## Start the API

In another folder:

```bash
git clone https://github.com/RafaelZacca/rsvp-backend.git
cd rsvp-backend
cp .env.example .env
docker compose up -d --build --wait
```

The API is then at `http://localhost:4000/graphql`. The two stacks need no shared network, because the browser calls the API directly.

## Development

You need [nvm](https://github.com/nvm-sh/nvm). The Node version is in `.nvmrc`.

```bash
nvm install
npm ci
npm run dev
```

Open <http://localhost:5174>. The API URL comes from [`public/config.json`](public/config.json).

The port is not Docker's 5173 on purpose. A browser that opened the Docker build keeps its service worker for `localhost:5173`, which would answer with that build instead of the development server.

React's StrictMode runs effects twice in development, so the API check appears twice in the network log. The production build sends it once.

## Scripts

| Command                 | What it does                                          |
| ----------------------- | ----------------------------------------------------- |
| `npm run lint`          | ESLint and formatting check, with no warnings allowed |
| `npm run typecheck`     | TypeScript, without emitting files                    |
| `npm test`              | Unit tests                                            |
| `npm run test:coverage` | Unit tests with a coverage report in `coverage/`      |
| `npm run build`         | Production build in `dist/`                           |
| `npm run format`        | Formats every file with Prettier                      |

## Project structure

Imports go one way: `app` > `pages` > `features` > `shared`.

| Folder in `src/`  | What belongs there                                                  | May import                    |
| ----------------- | ------------------------------------------------------------------- | ----------------------------- |
| `app`             | Entry point, root component and global styles                       | Any layer                     |
| `pages`           | One component per screen, which puts features together              | `pages`, `features`, `shared` |
| `features/<name>` | One capability: its components, hooks and API calls                 | Its own files and `shared`    |
| `shared/ui`       | Presentational components used by more than one feature             | `shared`                      |
| `shared/behavior` | Components and hooks that add behaviour without a look of their own | `shared`                      |
| `shared/lib`      | Plain functions with no UI, such as reading the runtime config      | `shared`                      |
| `shared/stores`   | Client state used by more than one feature                          | `shared`                      |

A feature never imports another feature: code that two features need moves to `shared`. `npm run lint` enforces these rules for relative paths and for the `@/` alias (`src/`), and rejects a source file outside these folders or an import of a repository file outside `src/`. Tests sit next to the code they cover.

## PWA

The production build can be installed from the browser and opens in its own window.

- **Cached:** the app shell only (HTML, JavaScript, CSS, manifest and icons).
- **Never cached:** `/config.json` and API responses.
- **Offline:** any app route still opens, and the page shows "API unreachable".
- **Updates:** the browser looks for a new build on each load. When it finds one, the new build takes over and the page reloads itself once, a few seconds later.

A service worker belongs to its origin. After a `WEB_PORT` change, a browser that visited the old port still shows the cached app there, and another project served on that port has the same problem. Clearing the site data for that address fixes it.

## Continuous integration

Every pull request into `main` and every push to `main` runs the [CI workflow](.github/workflows/ci.yml):

- `docker-compose.yml` is valid with `.env.example`, with no warnings
- `npm ci`, with Node from `.nvmrc`
- lint, with no warnings allowed
- typecheck
- unit tests with coverage
- production build
- Docker image build, without pushing it

On a pull request, it also measures the base branch and fails if line, branch or function coverage drops by more than 0.1 percentage points ([`coverage-compare.js`](.github/scripts/coverage-compare.js)). A drop of exactly 0.1 passes. Every source file counts, including the ones no test imports. A base branch whose tests fail is an error. When the base has no project yet, or on a push to `main`, the numbers are only printed.

## License

[MIT](LICENSE)
