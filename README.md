# QuickBite

QuickBite is a food-ordering web app: browse restaurants, explore their menus, fill a cart, and place an order. This repository contains the frontend, a React single-page app. It works with **OnlineOrder**, a separate Spring Boot backend.

## Features

- Browse restaurants, filter by cuisine, sort by name, and search by restaurant or dish
- View and search a restaurant's menu
- Save favorite restaurants, stored in the browser
- Sign up, sign in, and sign out, with the session kept in sync across tabs
- Add items to the cart, check out, and view an order confirmation

Checkout submits the order only; no payment details are collected. Items already in the cart cannot be edited or removed.

## Tech stack

- React 19, TypeScript, and Vite
- React Router for routing
- TanStack Query for server state
- Tailwind CSS v4 and Radix UI for styling and components
- Oxlint for linting

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+
- The OnlineOrder backend, checked out next to this repository:

  ```text
  parent-folder/
  ├── OnlineOrder/
  └── quickbite/
  ```

- For the backend: JDK 21, and Docker or your own PostgreSQL server

### 1. Start the backend

From `../OnlineOrder`, start PostgreSQL and then the server (Windows commands; use `./gradlew` on macOS or Linux):

```powershell
docker compose up -d
```

```powershell
.\gradlew.bat bootRun
```

The backend listens on http://localhost:8080.

> [!WARNING]
> By default, the backend **drops and recreates its tables on every start**, which deletes all accounts, carts, and other saved data. To keep existing data, set the environment variable `INIT_DB=never` before starting it. Leave the default in place for the first run so that the tables are created.

### 2. Start the frontend

From this directory:

```powershell
npm install
```

```powershell
npm run dev
```

Open http://localhost:5173. Changes hot-reload, and Vite forwards `/api/*` requests to the backend with the path unchanged.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run build:backend` | Build, then copy the result into the OnlineOrder backend |
| `npm run lint` | Run Oxlint |
| `npm run preview` | Serve the production build locally; run `npm run build` first |

There is no automated test suite yet. Use `npm run build` and `npm run lint` to check changes.

## Configuration

All settings are optional. To override one, create a `.env.local` file in this directory; Git ignores it.

| Variable | Default | Description |
| --- | --- | --- |
| `API_PROXY_TARGET` | `http://localhost:8080` | Backend address used by the development server |
| `VITE_API_BASE_URL` | `/api` | Base URL for API requests |
| `VITE_LOGOUT_PATH` | `/logout` | Logout path, appended to the base URL |

`VITE_*` values are embedded in the browser bundle, so never put secrets in them.

## Serving the app from the backend

The backend can serve the frontend and the API from the same origin, with no separate frontend server:

1. Run `npm run build:backend` in this directory. It copies `dist/` into `../OnlineOrder/src/main/resources/public/`, which the backend repository ignores.
2. Start or restart the backend.
3. Open http://localhost:8080.

Repeat these steps after each frontend change. Old files in the destination are not removed, so delete the `public/` folder first if you want a clean copy.

**Known limitation:** the backend has no fallback route for client-side pages. Start from the home page: opening or refreshing a URL such as `/cart` or `/restaurants/1` on port 8080 does not load the app. Those URLs work on the development server.

## API

Paths below include the default `/api` base URL. Authentication uses a server session cookie.

| Method | Path | Sign-in required | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/restaurants/menu` | No | List restaurants |
| `GET` | `/api/restaurant/{id}/menu` | No | Get a restaurant's menu |
| `POST` | `/api/signup` | No | Create an account |
| `POST` | `/api/login` | No | Sign in (form-encoded `username` and `password`) |
| `POST` | `/api/logout` | No | Sign out |
| `GET` | `/api/cart` | Yes | Get the current cart |
| `POST` | `/api/cart` | Yes | Add a menu item to the cart |
| `POST` | `/api/cart/checkout` | Yes | Place the order |

The email address used at signup is the login `username`. JSON fields use snake_case, such as `menu_id` and `first_name`.

## Project structure

```text
src/
├── components/   Shared components; ui/ holds the base primitives
├── lib/          API client, queries, session, and helpers
├── pages/        Discover, restaurant, sign-in/sign-up, and cart pages
├── App.tsx       Routes
├── index.css     Theme and styles
└── main.tsx      Entry point and providers
scripts/          Copies the build into the backend
```
