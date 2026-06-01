# RealEstate Client

A standalone client (HTML + SCSS + JavaScript, bundled with **webpack**) for the
[RealEstate Spring Boot backend](https://gitlab.com/kdg-ti/programming-5/projects-25-26/acs201/roel.gjura/spring-backend).
It calls the backend's REST API over **CORS** to **search** agents and **add** new agents, as a
single-page app: the _Search_ and _Add_ sections are toggled with our own JavaScript (no Bootstrap JS).

## Prerequisites

- Node.js 18+
- The RealEstate backend running on `http://localhost:8080` (with its database). The client's origin
  (`http://localhost:9000`) is whitelisted by the backend's CORS configuration.

## Run

```bash
npm install
npm start          # webpack dev server on http://localhost:9000
```

Other scripts:

```bash
npm run build      # production bundle into dist/
npm run lint       # ESLint
npm run check      # check formatting with dprint
npm run fmt        # auto-format with dprint
```

## What it does

- **Search** — `GET /api/agents?query=...` → renders a results table, or "No agents found".
- **Add** — `POST /api/agents` → creates an agent and shows a success message; on failure it shows the
  error and keeps your input so you can resubmit.

Both calls use the Fetch API with `async/await`. The backend's Add endpoint is intentionally open
(no authentication, CSRF disabled for that one endpoint) so this separate client can use it.

## Styling

`src/css/style.scss` customizes Bootstrap through Sass — it overrides `$primary`, `$body-bg`,
`$body-color`, the heading/body font families and `$border-radius` **before** importing Bootstrap.
On top of that it adds a small "estate desk" theme (warm paper, ink text, one deep-green accent,
Fraunces + Hanken Grotesk type) using SCSS variables, nesting and a reusable `field-control` mixin.
