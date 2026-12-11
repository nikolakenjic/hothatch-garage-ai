# V1 release preparation

This guide separates local build evidence from the checks needed before promoting `develop` to `main`. The hosting values below are release targets unless explicitly marked as observed.

## Local verification — 11 December 2026

Code: `90eea61` on `develop` (PR #68). Environment: Windows PowerShell, Node.js 22.15.0, npm 10.9.2.

| Check | Result |
| --- | --- |
| Backend `npm run build` | Passed |
| Frontend `npm run lint` | Passed |
| Frontend `npm run build` | Passed with Next.js 16.2.6 and Turbopack; TypeScript and static-page generation completed |
| Frontend production start on port 3100 | Passed with `npm.cmd run start -- --hostname 127.0.0.1 --port 3100` |
| Existing session restoration | Returned from the session-restoration screen to the owned vehicle without another login |
| Existing vehicle | Displayed saved specifications, modification status, and recorded cost |
| Dashboard | Displayed the existing three vehicles, one modification, and recorded-cost total |

The frontend used `http://localhost:3010/api/v1` and the running local development backend. These results do not validate the deployed backend, production cookie behavior, Google callbacks, email delivery, or new AI generation. No automated tests were run and no user records were changed. See the [manual verification guide](v1-manual-verification.md) for the wider smoke-review results and remaining functional checks.

Use `npm.cmd` for PowerShell commands that forward flags to Next.js. In this environment, `npm run start -- --hostname 127.0.0.1 --port 3100` lost its flags and failed; the explicit Windows command forwarded them correctly. See [frontend setup](../client/README.md#running-a-production-build-locally).

## Hosting configuration

| Service | Setting | Release target |
| --- | --- | --- |
| Vercel | Root directory | `client` |
| Vercel | Framework | Next.js |
| Vercel | Production branch | `main` |
| Vercel | Install / build | `npm ci` / `npm run build` |
| Render | Root directory | `server` |
| Render | Branch | `main` |
| Render | Build command | `npm ci && npm run build` |
| Render | Start command | `npm start` |
| Render | Health check path | `/api/v1/health` |
| Both | Node.js | A version supported by both package manifests: `>=22 <25` |

Read-only Render observation on 11 December: branch `main`, root `server`, start `npm start`, and last successful commit `6003e20`. Its build command was `npm install && npm run build`; the Health Check Path was empty. Apply the target build command and health path before release. These settings were not changed during the review.

Vercel build, production-branch, and environment settings remain unverified: the dashboard loaded only part of its interface during the review. Render environment values also remain unverified.

### Environment alignment

Review values in the hosting dashboards without copying secrets into issues, PRs, or screenshots. The example files list the variable names: [backend](../server/.env.example) and [frontend](../client/.env.example).

- Vercel `NEXT_PUBLIC_API_URL`: the Render HTTPS origin followed by `/api/v1`. Use the intended value when building; public Next.js variables can be embedded in the build.
- Render `NODE_ENV`: `production`. Use the platform's port and a MongoDB deployment that supports transactions.
- Render `CLIENT_URL`: the exact production frontend origin, also used for account links. Keep preview and production configuration intentional; a preview must not accidentally use an unrelated backend.
- Leave `COOKIE_DOMAIN` unset or empty for the current same-origin Next.js proxy. It forwards backend authentication cookies to the frontend origin; setting a Render domain would prevent those cookies from being accepted on the Vercel origin.
- Configure backend JWT secrets, Groq and Resend credentials, and the verified `EMAIL_FROM` sender in Render.
- Configure the frontend Google client ID, client secret, and 64-character hexadecimal OAuth cookie secret. Use the same Google client ID in the backend.
- Set `GOOGLE_REDIRECT_URI` to the production frontend origin plus `/api/auth/google/callback` and register that exact URI with Google. Confirm the intended OAuth audience; Testing mode only permits authorized test users.

## Promotion and deployed verification

1. Complete the remaining functional checks in the manual guide. Confirm the intended release commit and both hosting configurations; record any accepted limitation explicitly.
2. Open a release PR from `develop` into `main`. Review its full diff and record the currently working deployment commits before merging.
3. After the owner merges, verify that both services deploy the intended release code. A Vercel preview on `develop` does not establish that the production alias has changed.
4. Open the deployed API's `/api/v1/health` endpoint. Check the public landing page and guest redirects, then sign in and verify dashboard totals, garage search, the owned vehicle, and saved AI history.
5. Verify session restoration, logout, Google sign-in, and account email delivery against the deployed configuration. Use intended owner-approved data for write checks; do not create placeholder portfolio records.
6. Record the date, frontend/backend deployed commits, outcome, and unresolved issues. If a release fails, restore the known working frontend/backend versions together only after checking compatibility with any data changes; recheck health and sign-in.

Do not mark V1 released on the strength of the local build alone. Deployment, authentication, and the remaining functional checks are separate release gates.
