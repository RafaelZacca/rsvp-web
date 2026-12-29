# RSVP Web

[![CI](https://github.com/RafaelZacca/rsvp-web/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/RafaelZacca/rsvp-web/actions/workflows/ci.yml)

Installable web client for [rsvp-backend](https://github.com/RafaelZacca/rsvp-backend), a GraphQL API for creating events, inviting people and answering invitations. This is the app shell: the navigation, the design tokens and the shared components, with the structure, checks, container and PWA setup that the features build on. Every screen opens and says that its feature isn't available yet.

Built with React 19, React Router, TypeScript, Vite, Tailwind CSS, Vitest with Testing Library, ESLint, vite-plugin-pwa, and nginx in Docker.

## Run with Docker

You need Docker with Compose v2. Node is not required.

```bash
git clone https://github.com/RafaelZacca/rsvp-web.git
cd rsvp-web
cp .env.example .env
docker compose up -d --build --wait
```

Open <http://localhost:5173>. `--wait` returns once the container is healthy. To stop it, run `docker compose down`.

The app opens without the API, with a notice that it can't reach the server and a "Try again" button. See the next section to start the API.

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

## Screens and layout

| Address          | Screen         |
| ---------------- | -------------- |
| `/`              | Home           |
| `/agenda`        | Agenda         |
| `/friends`       | Friends        |
| `/notifications` | Notifications  |
| `/profile`       | Profile        |
| `/events/new`    | Create event   |
| Anything else    | Page not found |

- **Below 1024 px:** a header, and a bottom bar with Home, Friends, Create, Notifications and Profile. Agenda opens from the Home header. Agenda and Create event have a link to Home in place of the logo.
- **From 1024 px:** a sidebar with Create event and the five other screens. The breakpoint is `64rem`, so a browser set to larger text switches to the phone layout sooner.

The routes are in [`AppRoutes.tsx`](src/app/AppRoutes.tsx), and their addresses, labels and icons in [`destinations.ts`](src/app/layout/destinations.ts). After a change of screen, the focus moves to the new title.

The app decides that a page doesn't exist, not nginx, so an unknown address answers 200. A missing file, such as `/missing.png`, is a 404.

In development there is one more address, `/gallery`, for the [shared components](#shared-components). The production build treats it as any other unknown address.

## API notice

The app sends one small query (`{ __typename }`) when it loads, and none when the screen changes. If the API doesn't answer within 5 seconds, or answers with an error, a notice appears above every screen. "Try again" repeats the check, and the notice goes away once the API answers.

The code is in [`features/api-status`](src/features/api-status).

## Design tokens

Colours, text sizes, spacing, corners and shadows are defined once, in the `@theme` block of [`index.css`](src/app/index.css). Names say what a value is for, and Tailwind turns each one into classes:

| Token                  | Example classes              |
| ---------------------- | ---------------------------- |
| `--color-surface`      | `bg-surface`, `ring-surface` |
| `--color-danger`       | `bg-danger`, `border-danger` |
| `--text-title`         | `text-title`                 |
| `--radius-card`        | `rounded-card`               |
| `--shadow-raised`      | `shadow-raised`              |
| `--breakpoint-desktop` | `desktop:flex`               |

Tailwind's own colours, text sizes, corners, shadows and breakpoints are removed, so a class such as `bg-teal-700` or `text-sm` has no effect. Text sizes are in `rem` and spacing is in `px`: with larger text, the extra room goes to the words.

Two colours are repeated where CSS can't reach. `surface` is also `theme_color` in [`vite.config.ts`](vite.config.ts) and the `theme-color` tag in [`index.html`](index.html), and `canvas` is also `background_color` in `vite.config.ts`. Change them together.

There is only a light theme, also when the system is set to dark.

## Shared components

These are in [`shared/ui`](src/shared/ui). To see them in every state, run `npm run dev` and open <http://localhost:5174/gallery>.

| Component      | What it is                                                                                                  |
| -------------- | ----------------------------------------------------------------------------------------------------------- |
| `Button`       | Primary, secondary or danger, with a loading state. `ButtonLink` is a link with the same look               |
| `EmptyState`   | A title and a text for a screen or list with nothing to show, with an optional action                       |
| `Card`         | A coloured title and its content. The whole card can be one link. If it isn't, it can have a row of actions |
| `StatusBadge`  | An icon and a word: Pending, Accepted, Declined, Maybe or Host                                              |
| `Tabs`         | One panel at a time, chosen by click or with the arrow keys, Home and End                                   |
| `TextInput`    | A single-line field with its label, and an optional hint and error message                                  |
| `Avatar`       | The initials of a username, or a person icon when there is none                                             |
| `LoadingState` | A spinner and a text, which screen readers announce half a second later                                     |

The gallery exists only in development. The build drops its route and its code, and [`index.css`](src/app/index.css) tells Tailwind to skip `src/pages/gallery`, so its classes don't reach the production styles. [`gallery.css`](src/app/gallery.css) adds them back and loads only with the gallery. Keep code that only the gallery needs in that folder.

## Project structure

Imports go one way: `app` > `pages` > `features` > `shared`.

| Folder in `src/`  | What belongs there                                                  | May import                    |
| ----------------- | ------------------------------------------------------------------- | ----------------------------- |
| `app`             | Entry point, routes, layout, navigation, global styles and fonts    | Any layer                     |
| `pages`           | One component per screen, which puts features together              | `pages`, `features`, `shared` |
| `features/<name>` | One capability: its components, hooks and API calls                 | Its own files and `shared`    |
| `shared/ui`       | Presentational components used by more than one feature             | `shared`                      |
| `shared/behavior` | Components and hooks that add behaviour without a look of their own | `shared`                      |
| `shared/lib`      | Plain functions with no UI, such as reading the runtime config      | `shared`                      |
| `shared/stores`   | Client state used by more than one feature                          | `shared`                      |

A feature never imports another feature: code that two features need moves to `shared`. `npm run lint` enforces these rules for relative paths and for the `@/` alias (`src/`), and rejects a source file outside these folders or an import of a repository file outside `src/`. Tests sit next to the code they cover.

## PWA

The production build can be installed from the browser and opens in its own window.

- **Cached:** the app shell only (HTML, JavaScript, CSS, fonts, manifest and icons).
- **Never cached:** `/config.json` and API responses.
- **Offline:** every screen still opens, also one not visited before, with the API notice.
- **Updates:** the browser looks for a new build on each load. When it finds one, the new build takes over and the page reloads itself once, a few seconds later.
- **Name, colours and icons of an installed app:** the browser decides when to refresh these, and may keep the old icon. If it does, install the app again.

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

The app also includes work by others, and serves their licences with it:

- [Figtree](https://github.com/erikdkennedy/figtree), the typeface: [SIL Open Font License 1.1](public/licenses/figtree.txt)
- [Lucide](https://lucide.dev), the icons: [ISC, and MIT for the ones from Feather](public/licenses/lucide.txt)
