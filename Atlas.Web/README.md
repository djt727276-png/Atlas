# Atlas.Web

Angular 22 client for the Atlas API — **Lesson 8.1: prove a real end-to-end
connection** to the existing ASP.NET Core / EF Core / SQL Server backend.

This is deliberately small. It renders one screen that calls the real
`GET /api/Users` endpoint and shows loading / success / failure states. The full
application shell, CRUD screens, auth UI and dashboard come in later lessons.

## Prerequisites

- **Node.js** `^22.22.3`, `^24.15.0`, or `^26.0.0` (Node 24 LTS recommended).
  Check with `node -v`.
- The **Atlas API** runnable locally on the **https** profile
  (`https://localhost:7111`) against SQL Server `.\ATLASDB` / `AtlasDb`.

## Install

```
npm install
```

> Package versions are pinned with `^22.0.0` caret ranges for the Angular
> packages. If you want exact pins, run `npm install` once and copy the resolved
> versions from `package-lock.json`.

## Run the end-to-end connection

1. Start the API on the **https** profile (Visual Studio's "https" profile, or):

   ```
   dotnet run --launch-profile https --project ..\..\source\repos\Atlas\Atlas.Api
   ```

   (Adjust the path to wherever `Atlas.Api` lives. It must listen on
   `https://localhost:7111`, which is what the proxy targets.)

2. In another terminal, start Angular through the proxy:

   ```
   npm start
   ```

   Open http://localhost:4200. You should see **Atlas → Enterprise Work
   Management**, then the seeded users loaded from SQL Server with a count.

3. Stop the API and click **Retry Connection** — you should see the failure
   state. Restart the API and click **Retry Connection** again — the real data
   returns.

## How the API connection works

- The browser only ever calls the **relative** URL `/api/Users` (see
  `src/app/core/users/users-api.ts`). No host or port appears in any component
  or service.
- `proxy.conf.json` forwards `/api` to `https://localhost:7111` with
  `secure: false` (accepts the local ASP.NET Core dev certificate). It is wired
  into `ng serve` via `angular.json` → `serve.options.proxyConfig`, so `npm
  start` uses it automatically.
- `provideHttpClient()` is configured in `src/app/app.config.ts`.

## Response contract

`GET /api/Users` returns a **plain JSON array** (no wrapper, no pagination).
ASP.NET Core serializes with its default **camelCase** policy and the
`UserStatus` enum as an **integer**. The TypeScript interface in
`src/app/core/users/user.ts` mirrors that exactly.

## Test (non-watch)

```
npm test -- --watch=false --browsers=ChromeHeadless
```

Covers: the service requests the correct relative endpoint; the screen's success
state renders real data + count; the failure state shows and **Retry** restores
the data.

## Build

```
npm run build
```

## Legacy TypeScript objects

Your earlier exercise's `models/` and `services/` were ported into
`src/app/legacy/` (see `src/app/legacy/README.md`). They are not used by the
connection screen and do not affect the build.

## Note on how this project was generated

These files were authored directly (not via `ng new`) because the environment
that produced them could not reach the npm registry to run the scaffolder. The
structure follows Angular 22 conventions (standalone, `provideRouter` /
`provideHttpClient`, `@angular/build` application builder, signals, native
control flow). It uses zone-based change detection (`zone.js` in
`angular.json` polyfills) — the most broadly compatible choice; nothing extra
is configured. If `npm install` reports an Angular peer-version issue, it will
name the exact constraint — adjust the caret versions in `package.json` to the
current published 22.x and re-run.
