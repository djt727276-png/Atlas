# Legacy TypeScript objects

These files were ported verbatim from the earlier plain-TypeScript exercise at
the repository root (`../../../..`). They model an **in-memory** domain and are
kept here for reuse in later lessons.

They are intentionally NOT wired into the Atlas connection screen. The live API
user contract is modelled separately and accurately in
`src/app/core/users/user.ts`. In particular, the legacy `models/User.ts`
(`username` / `emailAddress` / `permissions` / `password` / `role` / `isActive`)
does **not** match the API's `UserResponse`, so it is not used as the API type.

Nothing here is imported by `main.ts`, so it does not affect `ng build`.
