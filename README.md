# EventQueue Frontend

Vite + React 19 + Tailwind CSS 4 single-page app for EventQueue: discover and
book events and venues, buy tickets and shop products, and take part in blogs
and communities — with organizer and admin dashboards.

## Features

- **Events** — listing, detail, calendar, create event, recommendations,
  my tickets, ticket download and refunds
- **Venues** — listing, detail, booking, my venue bookings
- **Shop** — products, product detail/reviews, cart, checkout, my orders
- **Blogs & communities** — list, detail, create
- **Payments** — eSewa/Khalti success & failure flows and verification
- **Auth** — signup/login (incl. Google), email verification, forgot/reset
  password, profile
- **Organizer** — request to host, organizer dashboard (events, bookings)
- **Admin** — dashboard, analytics, events, venues, products, event/venue
  bookings, orders, organizer requests
- **Realtime** — Socket.io notifications (test routes `/payment/test` and
  `/test/notifications` exist only in local dev builds)

## Tech stack

React 19, React Router 7, Vite 7, Tailwind CSS 4 (via `@tailwindcss/vite`),
Axios, Formik + Yup, Zustand, Recharts, Socket.io client, Lucide icons.

## Run locally

Prerequisites: Node.js 20+ and the EventQueue backend running
(default `http://localhost:3000`).

```bash
npm ci
cp .env.example .env   # optional locally; defaults already point at localhost:3000
npm run dev            # http://localhost:5173
```

Other scripts:

```bash
npm run build    # production build into dist/
npm run preview  # preview the production build
npm run lint     # ESLint
```

## Environment variables

All API/socket URLs come from `src/config.js` — nothing is hardcoded.
See [`.env.example`](.env.example).

| Variable | Required | Example | Notes |
| --- | --- | --- | --- |
| `VITE_API_URL` | In production | `https://your-backend.example.com/api` | With or without trailing `/api` both work; normalized to `<origin>/api`. Defaults to `http://localhost:3000/api` when unset. |
| `VITE_SOCKET_URL` | No | `https://your-backend.example.com` | Socket.io origin. Defaults to the API origin; set only if sockets live elsewhere. |
| `VITE_ESEWA_TEST_MODE` | No | `false` | Only honoured in local dev builds; keep `false` in production. |

> Vite inlines `VITE_*` variables at **build time**. After changing them in
> Vercel you must redeploy for the new values to take effect. Never put
> secrets in `VITE_*` variables — they are visible in the browser bundle.

## Deploy on Vercel

**Order matters: deploy the backend first**, note its public URL, then deploy
this frontend pointing at it. (The backend also needs this frontend's Vercel
origin in its CORS / allowed-origins and OAuth/payment callback settings.)

1. Push/merge to `main` on GitHub (`DreaminProjects/EventQueue_Frontend`).
2. In [Vercel](https://vercel.com): **Add New → Project**, import
   `DreaminProjects/EventQueue_Frontend`.
3. Framework preset: **Vite** (auto-detected; `vercel.json` in this repo also
   pins build command `npm run build`, output `dist`, and the SPA rewrite so
   deep links like `/events/:id` work on refresh). Root directory: `./`.
4. Before the first deploy, open **Environment Variables** and add
   (Production, and Preview if you want previews to work):

   ```text
   VITE_API_URL=https://your-backend.example.com/api
   VITE_SOCKET_URL=https://your-backend.example.com
   VITE_ESEWA_TEST_MODE=false
   ```

   Replace `your-backend.example.com` with the real deployed backend host.
   `VITE_SOCKET_URL` can be omitted if sockets are on the same origin as the
   API. `VITE_API_URL` also accepts `https://your-backend.example.com`
   (no `/api`) — the app normalizes it.
5. Click **Deploy** and wait for the build to finish.
6. Open the production URL and smoke-test: home loads events, login works,
   Google sign-in redirects to the backend (not localhost), an event detail
   page survives a hard refresh, and notifications connect.
7. If anything still points at localhost, the env vars were missing at build
   time: fix them in **Project Settings → Environment Variables**, then
   **Deployments → ⋯ → Redeploy** (env changes do not apply to old builds).

## Project structure

```text
src/
  config.js       # API_BASE_URL / API_ORIGIN / SOCKET_URL from env (single source)
  Pages/          # route pages (events, venues, shop, blogs, communities,
                  #   admin, organizer, payment, auth, profile, static, misc)
  components/     # shared UI (header/footer, cards, admin, tickets, home)
  context/        # Auth, Cart, Socket, Notification, Toast providers
  services/       # API clients per domain (all use src/config.js)
  stores/         # Zustand stores
  validations/    # Yup schemas
vercel.json       # Vite build + SPA rewrites for Vercel
.env.example      # documented environment variables
```

Note: the folder is `src/Pages` (capital P) — imports must match that case,
otherwise the build fails on Linux/Vercel even if it worked on Windows/macOS.
