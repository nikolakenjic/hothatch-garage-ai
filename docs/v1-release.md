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

## Candidate review — 14 December 2026

Candidate code: `11befd8` on `develop`, after PR #71. Production still runs `6003e20`; this review did not promote `main`.

| Check | Evidence and result |
| --- | --- |
| Frontend production build | Passed with Next.js 16.2.6 and Turbopack, including TypeScript and generation of all 23 static pages |
| Vercel commit status | GitHub reported success for the candidate's [Vercel deployment](https://vercel.com/nikolanico89-9761/hothatch-garage-ai/5TaayGexhaNasfkTEfcH96BP8zti); its preview UI was not reviewed here |
| Local production start and sign-in | Passed; the owner signed into the existing three-vehicle account |
| Dashboard and owned vehicle | Displayed three vehicles, one modification, recorded cost of EUR 500, and the GTD's 170 hp / 350 Nm; tyres remained Planned |
| Other account's vehicle API | Returned Car not found with no vehicle data |
| Other account's vehicle AI-history API | Returned Car not found with no recommendation data |
| Other account's vehicle page | Displayed the Vehicle not found screen |
| Malformed vehicle ID | Displayed the Vehicle not found screen |
| Existing saved AI advice | Listed two records; the saved build plan expanded with its Markdown table, collapsed, and returned to the unchanged owned vehicle |

The browser checks used a production frontend build on localhost:3100 against the current local development backend on port 3010. Both account/vehicle sets already existed. No vehicle, modification, AI response, or account-setting changes were made, and no automated test suite was run. The development frontend was restored after the review.

### Authentication follow-up — 13 December

On the existing `6003e20` production deployment, email/password sign-in and an explicitly invoked refresh navigation returned to the owned garage. The owner also confirmed that Google sign-in worked for the configured account.

After the waiting period, a browser visit to `/api/auth/me` returned Not authorized, no token. Normal navigation to `/garage` then restored access without entering credentials or manually opening a refresh route; a second `/api/auth/me` visit confirmed an authenticated response. Activity and the account changed during the wait, so this establishes missing-access-token recovery rather than a precisely timed expiry test of an unchanged session. Repeat the recovery scenario on the intended deployed release because `develop` uses a newer restoration implementation.

PR #71's logout change was checked locally: an unavailable backend produced a visible error while retaining the authenticated dashboard; after restarting the backend, logout returned to login and a direct protected-route visit redirected to login. Frontend TypeScript and ESLint passed for that change. This does not cover password-reset, password-change, or account-deletion revocation.

## Candidate checkpoint — 16 December 2026

Candidate: **`523a2c8` on `develop`**, after PR #77. `main` remains `6003e20`; this checkpoint did not promote or deploy the candidate.

Windows PowerShell, Node.js 22.15.0, Next.js 16.2.6. The frontend build used the local backend URL on port 3010. The development frontend was stopped for the build and restored afterward.

| Check | Result |
| --- | --- |
| Backend `npm.cmd run build` | Passed |
| Frontend `npm.cmd run lint` | Passed across the frontend |
| Frontend `npm.cmd run build` | Passed with Turbopack; TypeScript and the 23/23 page-generation step completed |
| Hosting or production promotion | Not performed |

### Follow-up verification

These results were observed while preparing the changes subsequently merged into the candidate. They are scoped to those checks, rather than a claim that every application flow was repeated on the final production build.

| Change | Evidence and limits |
| --- | --- |
| [PR #73: AI limit feedback](https://github.com/nikolakenjic/hothatch-garage-ai/pull/73) | JSON errors match the frontend reader, and the proxy forwards Retry-After. TypeScript and targeted ESLint passed; a live user quota was not exhausted. |
| [PR #74: Incomplete AI answers](https://github.com/nikolakenjic/hothatch-garage-ai/pull/74) | The provider client rejects completion-limit truncation before persistence. Backend build passed; a real truncated Groq response was not forced. |
| [PR #75: Deletion confirmation](https://github.com/nikolakenjic/hothatch-garage-ai/pull/75) | Existing vehicle and modification dialogs identify the record. Cancel/Escape and focus return worked; the vehicle dialog fit a 375 px viewport. No record was deleted. |
| [PR #76: Cost precision](https://github.com/nikolakenjic/hothatch-garage-ai/pull/76) | Form/create/update schemas accepted zero, cent amounts and omitted cost, and rejected negative or sub-cent amounts. The edit form showed the inline error for 19.999; Cancel preserved the actual saved cost. |
| [PR #77: Page recovery](https://github.com/nikolakenjic/hothatch-garage-ai/pull/77) | During a real local backend outage, Try again retained the error. After restart and health 200, the same button restored the garage, navigation and account menu while preserving search=GTD, without reloading or entering credentials. |

On 14 December, saving the existing vehicle and modification values also closed their dialogs; reloading retained 170 hp, 350 Nm and the existing EUR 500 cost. This covers unchanged-value saves, not a new-value create/update/delete cycle.

No automated suite was run in this checkpoint. No user records were created or deleted, no account privacy or credentials changed, and no new AI request was generated. The remaining functional checks are listed in the [manual verification guide](v1-manual-verification.md#checks-remaining-before-release).

## Functional follow-up — 16–17 December 2026

Application code remained `523a2c8`; `caa80e9` is the subsequent documentation-only merge. Production `main` remained `6003e20`. This follow-up did not promote or deploy the candidate.

On 16 December, the owner generated a new build plan for an existing vehicle. Saved history increased from two to three records. Reloading and reopening the new entry retained the same normalized rendered text. The existing modification also persisted as Ordered at EUR 500, with matching vehicle and dashboard totals; the agent observed the saved result rather than the status submission itself.

On 17 December, 23 API checkpoints passed against a temporary local MongoDB replica set using the application's Express routes, authentication/ownership middleware and Mongoose models. They covered zero, unknown and decimal costs; omitted-field preservation; invalid-cost rejection; optional vehicle fields; cross-account denials; vehicle/modification creation and deletion; totals; and page 4 of a four-record result. Direct database reads confirmed that deleting the copied vehicle removed its modification and three saved AI answers while preserving unrelated records.

A separate copy of the Next.js development frontend then verified vehicle and modification creation, decimal and empty-cost updates, optional-field clearing, dialog closure, reload persistence, and dashboard totals. Zero remained a recorded amount; clearing cost removed it from the recorded-cost count. After deleting the temporary vehicle through the API, the refreshed dashboard returned to three vehicles, one modification and EUR 500. The final browser deletion confirmation and browser pagination controls were not exercised.

All 17 December writes used isolated copies of existing data. Source fingerprints matched before and after both isolated reviews. Temporary local tokens identified copied accounts; this did not repeat sign-in, OAuth or refresh verification. Temporary services, token files and the copied frontend were cleaned up. No source records, credentials or privacy settings were changed, no external provider/email request was sent, and no new automated suite or framework was added.

No application defect was found in these scenarios, so this follow-up changes documentation only. The 16 December build results above still apply to the unchanged application code; builds were not repeated for this documentation update. See the [manual follow-up](v1-manual-verification.md#write-and-persistence-follow-up--1617-december-2026) for the coverage and [remaining checks](v1-manual-verification.md#checks-remaining-before-release). Isolated local success does not certify the deployed release or remove the email-delivery limitation below.

## V1-02 functional verification

On 19 December 2026, the [isolated review of `d475ce6`](v1-manual-verification.md#v1-02-functional-verification) verified guest visibility, browser pagination and final vehicle deletion. The API also removed the disposable account and its related records. Simulated provider failures left AI history unchanged. Failed attempts counted toward the generation limit, and the proxy returned 429 with `Retry-After` on request 21.

**Release decision.** A password change revoked refresh sessions immediately. Two previously issued access tokens still worked immediately afterward and can remain valid until expiry, up to 15 minutes from issuance. Decide whether this interval is acceptable before release.

This local review used a development frontend and a simulated AI provider. No production build, automated suite, live provider failure, email delivery, Google sign-in or deployment was part of this run. See the [remaining checks](v1-manual-verification.md#checks-remaining-before-release).

## Email delivery limitation and deferred domain setup

The Render sender inspected on 14 December used the `resend.dev` testing domain. Resend restricts that sender to the address associated with the Resend account; sending to other recipients requires a verified domain and a matching sender. See the [Resend error reference](https://resend.com/docs/api-reference/errors). Domain setup is deferred; no domain purchase, DNS change, or email-provider migration is part of this checkpoint.

Email/password login requires a verified email. Consequently, unrestricted email registration and password-recovery delivery are not ready with the reviewed sender configuration. Existing verified-account access can be demonstrated; Google sign-in was confirmed for the owner, while access beyond the configured OAuth audience remains unverified.

Application and portfolio work can continue while this setup is deferred. Keep public onboarding readiness marked as incomplete, retain verification requirements, and verify delivery before advertising those flows as available to general users.

## V1-04 production sign-in review

On 22 December 2026, the existing production frontend returned 200 for the landing page, login and registration. A guest visiting the garage was redirected to login, and the current-user endpoint returned 401 for the guest. A refresh request without cookies also redirected to login.

The Google start route returned 307 to Google and sent the callback `https://hothatch-garage-ai.vercel.app/api/auth/google/callback`. The requested scopes were `openid email profile`. This confirms the outgoing callback value. Google Cloud registration, consent for a fresh account and the successful return to the garage still need confirmation. [Google's audience guidance](https://support.google.com/cloud/answer/15549945?hl=en) describes an exception to the test-user restriction for these basic sign-in scopes. Check the project's audience, scopes and registered callback before deciding whether to change its publishing status.

Keep the current demo scope until availability is confirmed. Existing verified accounts can sign in. New reviewers can explore the [live landing page](https://hothatch-garage-ai.vercel.app/). Offer an interactive garage walkthrough while general sign-up remains unverified.

When building V1 with the restricted Resend sender, set `NEXT_PUBLIC_LIMITED_ACCOUNT_EMAIL=true` in Vercel for the relevant build environment. The registration, forgotten-password and resend forms then explain the delivery limit before submission. This flag only controls the message. After verifying a sender and delivery to an outside inbox, remove the flag or set it to `false` and rebuild. Next.js embeds the setting at build time. See [Next.js environment variables](https://nextjs.org/docs/app/guides/environment-variables).

Sign in with a Google account you control that is outside the configured test list and verify the redirect back to the dashboard. Reload the garage, then revisit it after the access token expires and check that the session restores without another sign-in. Sign out and confirm a direct garage visit returns to login. Repeat on the intended V1 deployment because its session handling differs from the existing production version.

## Hosting configuration

| Service | Setting | Release target |
| --- | --- | --- |
| Vercel | Root directory | `client` |
| Vercel | Framework | Next.js |
| Vercel | Production branch | `main` |
| Vercel | Install / build | `npm ci` / `npm run build` |
| Render | Root directory | `server` |
| Render | Branch | `main` |
| Render | Build command | `npm ci --include=dev && npm run build` |
| Render | Start command | `npm start` |
| Render | Health check path | `/api/v1/health` |
| Both | Node.js | A version supported by both package manifests: `>=22 <25` |

### Current verification and production-mode correction

On 12 December, Render was verified with branch `main`, root `server`, start `npm start`, and health path `/api/v1/health`. Saving the build command `npm ci && npm run build` and the health path triggered successful deployments of the existing `6003e20` commit. The API then returned 200 from its health endpoint.

On 13 December, the owner identified `NODE_ENV=development` and applied the correction below. A subsequent direct review confirmed `NODE_ENV=production`, `CLIENT_URL=https://hothatch-garage-ai.vercel.app`, no `COOKIE_DOMAIN`, build command `npm ci --include=dev && npm run build`, and health path `/api/v1/health`. The new deployment of `6003e20` was marked succeeded and live; the public health endpoint returned 200. Use the same order when configuring a new environment:

1. In Render **Settings**, save Build Command as `npm ci --include=dev && npm run build`. Wait for a successful deployment.
2. In Render **Environment**, change only `NODE_ENV` to `production` and save with rebuild/deploy. Keep the existing frontend origin and omit `COOKIE_DOMAIN`.
3. Wait for the new deployment to become live, confirm the saved environment value and health response, then verify sign-in and session restoration over HTTPS.

The compiler and TypeScript declarations are in `server/package.json` under `devDependencies`. npm normally omits those packages when `NODE_ENV=production`; `--include=dev` explicitly installs the build tools. It does not change the application's environment to development. `npm start` still runs the compiled `dist/server.js` with production settings. See the [npm ci configuration reference](https://docs.npmjs.com/cli/v10/commands/npm-ci/#include).

The backend enables authentication-cookie `Secure` and its reverse-proxy configuration only in production mode. A healthy API response alone does not verify those authentication settings.

Vercel was verified with the Next.js preset, root `client`, Node.js 24, production branch `main`, and automatic build/install commands without overrides. Google variable names were present for Production; `NEXT_PUBLIC_API_URL` was scoped to Production and Preview. Their saved values are write-only, so their exact alignment remains unverified.

A read-only check on 13 December confirmed that the deployed Google start endpoint redirects to Google with the production callback, `state`, `nonce`, and PKCE S256. Its transaction cookie had `HttpOnly`, `Secure`, and path `/api/auth/google`. This verifies the start of the flow; completing Google authorization, backend audience validation, and session restoration remain separate checks. The existing public profile returned 200 through both the backend and frontend proxy; its private garage data remained absent. The first proxy attempt timed out before the backend responded; a retry succeeded. The cause of that delay is unconfirmed.

### Environment alignment

Review values in the hosting dashboards without copying secrets into issues, PRs, or screenshots. The example files list the variable names: [backend](../server/.env.example) and [frontend](../client/.env.example).

- Vercel `NEXT_PUBLIC_API_URL`: the Render HTTPS origin followed by `/api/v1`. Use the intended value when building; public Next.js variables can be embedded in the build.
- Render `NODE_ENV`: `production`. Use the platform's port and a MongoDB deployment that supports transactions.
- Render `CLIENT_URL`: the exact production frontend origin, also used for account links. Keep preview and production configuration intentional; a preview must not accidentally use an unrelated backend.
- Leave `COOKIE_DOMAIN` unset or empty for the current same-origin Next.js proxy. It forwards backend authentication cookies to the frontend origin; setting a Render domain would prevent those cookies from being accepted on the Vercel origin.
- Configure backend JWT secrets, Groq and Resend credentials, and the verified `EMAIL_FROM` sender in Render.
- Configure the frontend Google client ID, client secret, and 64-character hexadecimal OAuth cookie secret. Use the same Google client ID in the backend.
- Set `GOOGLE_REDIRECT_URI` to the production frontend origin plus `/api/auth/google/callback` and register that exact URI with Google. Check the intended Google OAuth audience and confirm sign-in with a fresh account. See the scope exception in the V1-04 review.

## Promotion and deployed verification

The updated frontend can send `null` when clearing optional fields; the older backend rejects those updates. Arrange backend availability before the new frontend starts serving production traffic. A proposed rollout is to disable Vercel's automatic domain assignment before merging the release PR, then promote its staged production build after Render is ready. See [staging and promoting a production deployment](https://vercel.com/docs/deployments/promoting-a-deployment#staging-and-promoting-a-production-deployment). This review did not change the promotion setting or deploy `develop` to production.

1. Complete the remaining functional checks in the manual guide. Confirm the intended release commit and both hosting configurations; record any accepted limitation explicitly.
2. Open a release PR from `develop` into `main`. Review its full diff and record the currently working deployment commits before merging.
3. After the owner merges, wait for the Render deployment of the intended release code and check API health. Once the staged Vercel production build succeeds, promote it and verify the production alias. A preview on `develop` does not establish that the production alias has changed. Restore the prior automatic domain-assignment setting after the coordinated rollout if that remains the owner's chosen workflow.
4. Open the deployed API's `/api/v1/health` endpoint. Check the public landing page and guest redirects, then sign in and verify dashboard totals, garage search, the owned vehicle, and saved AI history.
5. Verify session restoration, logout, Google sign-in, and account email delivery against the deployed configuration. Use intended owner-approved data for write checks; do not create placeholder portfolio records.
6. Record the date, frontend/backend deployed commits, outcome, and unresolved issues. If a release fails, restore the known working frontend/backend versions together only after checking compatibility with any data changes; recheck health and sign-in.

Do not mark V1 released on the strength of the local build alone. Deployment, authentication, and the remaining functional checks are separate release gates.
