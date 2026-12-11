# HotHatch Garage AI project walkthrough

This walkthrough is designed for a five-minute portfolio demonstration followed by a technical discussion. It uses an existing owned vehicle and saved advice so the main demonstration has a predictable path.

## Prepare the demonstration

Run the reviewed code using the [setup instructions](../README.md#getting-started). Check which branch or deployment you are presenting; ongoing V1 changes in `develop` may differ from the live application.

Sign in before the demonstration and choose a vehicle with real specifications, a recorded modification, and an existing saved AI answer. Choose records suitable for the audience. Restore the normal browser viewport after any mobile demonstration.

## Five-minute product demonstration

| Time | Show | Explain |
| --- | --- | --- |
| 0:00–0:30 | Public landing page | The product organizes a vehicle build and connects its records to AI planning. |
| 0:30–1:10 | `/dashboard` | Summaries distinguish modification status and recorded cost, with links back to the underlying vehicles and saved advice. |
| 1:10–2:00 | An owned vehicle | Specifications and modification status provide the context for build decisions. Planned parts are not installed parts, and recorded costs do not establish payment. |
| 2:00–2:40 | Edit vehicle or modification dialog, then Cancel | Forms load existing values. Shared dialogs manage the surrounding interaction while the form owns validation and submission. |
| 2:40–3:30 | Vehicle AI history | Open a saved answer and its table, then collapse it and return to the vehicle. Identify it as an existing saved recommendation. |
| 3:30–5:00 | One implementation trace | Follow modification creation from the form to the service, Express route, ownership check, and database. Finish with the release checks still outstanding. |

An optional live AI example should use an actual goal and budget the owner wants to evaluate. Generation calls Groq and saves a new answer. Allow for provider latency; if it fails, show the application error and continue with the already saved history.

## Technical discussion prompts

Prepare explanations in your own words, using the linked implementation as evidence.

| Question | Code to inspect |
| --- | --- |
| Why does the frontend use both a proxy cookie check and a server-side session check? What does Express still verify? | [Proxy](../client/proxy.ts), [server session](../client/lib/auth/server-auth.ts), [auth middleware](../server/src/middlewares/auth.middleware.ts) |
| Why does GET session restoration avoid rotating a refresh token? Where does the POST happen? | [Refresh route](../client/app/api/auth/refresh/route.ts), [restoration component](../client/app/session/refresh/_components/SessionRefresh.tsx), [shared refresh request](../client/lib/axios.ts) |
| What happens when a user requests a vehicle they do not own? | `findOwnedCarOrFail` in [car services](../server/src/modules/car/car.service.ts) |
| Why does vehicle deletion need a transaction? What deployment requirement follows from that? | `deleteCarService` in [car services](../server/src/modules/car/car.service.ts) |
| How are planned costs, missing costs, and a recorded zero represented in the summary? | [Modification statistics](../server/src/modules/modification/modification.stats.ts), [summary UI](../client/app/(dashboard)/dashboard/_components/DashboardSummary.tsx) |
| What stays open when a save fails, and what prevents closing the form during a save? | [ModificationForm](../client/app/(dashboard)/garage/_components/forms/ModificationForm.tsx), [FormDialog](../client/components/shared/FormDialog.tsx) |
| How does the AI receive vehicle context, and how can a saved answer be viewed without calling Groq again? | [AI services](../server/src/modules/ai/ai.service.ts), [prompt builders](../server/src/modules/ai/ai.prompts.ts), [recommendation persistence](../server/src/modules/ai/ai.repository.ts) |
| Which flows were manually checked, and which still need release validation? | [V1 manual verification](v1-manual-verification.md) |

The [case study](project-case-study.md) summarizes the product scope and architectural tradeoffs. The [root README](../README.md) provides setup and deployment context.
