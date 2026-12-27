# HotHatch Garage AI frontend

The Next.js App Router frontend provides the private dashboard, vehicle and modification dialogs, AI tools, account settings, and public profile pages.

See the [project README](../README.md) for backend setup, credentials, deployment, and the Git workflow.

See the [design system guide](../docs/design-system.md) for theme values, component choices, and visual review.

## Local development

Use Node.js `>=22 <25` and npm. Start the Express backend using the root setup guide; the example configuration uses port `3010`.

From the `client` directory:

```powershell
npm ci
Copy-Item .env.example .env.local
```

Copy the environment file during initial setup, then replace its placeholders. The backend URL includes the API prefix:

```env
NEXT_PUBLIC_API_URL=http://localhost:3010/api/v1
GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/google/callback
```

Google sign-in also needs `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `GOOGLE_OAUTH_COOKIE_SECRET` from the root setup guide. The backend uses the same Google client ID. The callback URL must be registered in Google Cloud Console.

Start Next.js:

```powershell
npm run dev
```

Open [localhost:3000](http://localhost:3000). Keep the backend and frontend running in separate terminals.

### Using another frontend port

For port `3100`, set these values before starting the applications:

| File | Variable | Value |
| --- | --- | --- |
| `server/.env` | `CLIENT_URL` | `http://localhost:3100` |
| `client/.env.local` | `GOOGLE_REDIRECT_URI` | `http://localhost:3100/api/auth/google/callback` |

The API URL remains `http://localhost:3010/api/v1` while the backend stays on port `3010`. Register the matching OAuth callback in Google Cloud Console.

From `client`:

```powershell
npm.cmd run dev -- --port 3100
```

These PowerShell examples use `npm.cmd` so script arguments reach Next.js unchanged.

Restart the applications after changing environment variables. Use the same hostname consistently when configuring the frontend origin and OAuth callback.

If the default development bundler stalls while compiling, the project can also run with Webpack:

```powershell
npm.cmd run dev -- --webpack --port 3100
```

## Running a production build locally

Stop the development server before building or starting the production server; both use the same `.next` directory. From `client`, using the configured local environment:

```powershell
npm.cmd run build
npm.cmd run start -- --hostname 127.0.0.1 --port 3100
```

Open [localhost:3100](http://localhost:3100), matching the frontend origin configured above. Keep the local backend running separately. Stop the production server with Ctrl+C before restarting development. A local production frontend against a development backend does not validate deployed cookies, provider credentials, or hosting settings.

## Routes

| Route | Purpose | Access |
| --- | --- | --- |
| `/` | Product introduction and account entry links | Public |
| `/login`, `/register` | Sign in and registration | Public |
| `/forgot-password`, `/reset-password` | Password recovery | Public |
| `/verify-email`, `/resend-verification` | Email verification | Public |
| `/u/[username]` | Shared profile and optional public garage | Depends on the owner's privacy settings |
| `/dashboard` | Vehicle, modification, recorded-cost, and saved-advice overview | Authenticated |
| `/garage` | Vehicle list, search, and pagination | Authenticated |
| `/garage/[id]` | Vehicle details and modification management | Vehicle owner |
| `/ai`, `/ai/recommend-car`, `/ai/history` | Car recommendations and their history | Authenticated |
| `/settings` | Profile, appearance, privacy, and account controls | Authenticated |

Vehicle-specific AI routes under `/garage/[id]` are `build-plan`, `next-upgrade`, `build-review`, `cost-analysis`, and `ai-history`.

## Request and session flow

Interactive components call the service layer in `services/`. In the browser, its Axios instance sends module requests through the same-origin `/api/backend/[...path]` route, which forwards requests and authentication cookies to Express.

Server Components call the service layer directly against Express. Protected data loaders use `lib/auth/server-auth.ts` to verify the session through `/auth/me` and obtain the cookie header for the data request.

`proxy.ts` redirects visitors without authentication cookies to login. Cookie presence is an initial navigation check; the backend validates authentication and resource ownership.

When a protected server request receives a 401, it redirects through `/api/auth/refresh` to `/session/refresh`. The mounted page starts a POST refresh and returns to a validated internal path. GET navigation does not rotate refresh tokens, so prefetching the restoration route cannot consume them. Browser requests share an in-flight refresh request through `lib/axios.ts`.

## UI conventions

- `PageContainer`, `PageHeader`, and `GlassPanel` provide the shared page structure.
- `FormDialog` hosts vehicle and modification forms. Validation errors keep the form open; successful saves close it. Closing is blocked while a save is in progress.
- Modification statuses are `planned`, `ordered`, `installed`, and `removed`. A recorded cost is an entered amount across these statuses; it does not establish payment.
- The navbar account label uses the username when available, otherwise the email prefix. The account menu retains the full email.
- Saved AI advice is rendered as Markdown, with tables contained in their own horizontally scrollable region.

## Commands

Run these from `client`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local development |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript |
| `npm run build` | Create a production build |
| `npm run start` | Serve an existing production build |

Use the [V1 manual verification guide](../docs/v1-manual-verification.md) for the current review results and remaining release checks.
