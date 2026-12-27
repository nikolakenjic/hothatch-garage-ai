# HotHatch Garage AI case study

HotHatch Garage AI is a personal full-stack portfolio project for managing hot hatch vehicles, tracking modifications, and saving AI advice based on a vehicle's recorded build.

The frontend uses Next.js, React, and TypeScript. An Express and TypeScript backend owns authentication, resource authorization, MongoDB persistence, and calls to Groq. V1 work is reviewed in `develop` before a separate release to `main`.

## Problem and product scope

A useful build record needs to distinguish a planned upgrade from an installed part, an unknown specification from a recorded value, and an estimated cost from a payment. Advice also needs enough context to relate to the actual vehicle.

The application brings those records into a private garage. A dashboard summarizes vehicles, modification status, recorded costs, recent changes, and saved advice. Owners can share a public profile while keeping its garage private.

The AI tools support car selection, build planning, build review, cost analysis, and choosing a next upgrade. For vehicle-specific tools, the backend supplies recorded vehicle and modification context to the prompts, then saves generated answers for later review.

## Architecture

```mermaid
flowchart LR
    Browser["Browser Client Components"] --> Proxy["Next.js API routes"]
    Server["Next.js Server Components"] --> API["Express feature modules"]
    Proxy --> API
    API --> DB[("MongoDB")]
    API --> Groq["Groq API"]
```

Browser module requests pass through the same-origin Next.js proxy. Protected Server Components verify the session and call Express through the service layer with the cookie header. The backend validates authentication and resource ownership independently of the UI.

The Express code is grouped by feature: auth, user, car, modification, and AI. Routes and controllers handle the HTTP boundary, while services contain domain operations. The AI module also separates prompt construction, provider calls, and recommendation persistence.

## Decisions and tradeoffs

| Decision | Benefit | Tradeoff and code reference |
| --- | --- | --- |
| Separate Next.js UI and Express API | Keeps domain operations and ownership checks behind an explicit API boundary | Adds deployment, origin, and cookie-forwarding configuration. See the [frontend request flow](../client/README.md#request-and-session-flow). |
| Server-backed refresh sessions with JWT access tokens | Supports refresh rotation and revocation through stored session records; refresh tokens are stored as hashes | Requires session lifecycle and concurrency handling. See [auth services](../server/src/modules/auth/auth.service.ts), the [session model](../server/src/modules/auth/session.model.ts), and [browser refresh coordination](../client/lib/axios.ts). |
| Ownership checks in backend services | Vehicle-specific modification and AI operations verify the requested vehicle belongs to the authenticated user | Each resource entry point must enforce the same boundary. See `findOwnedCarOrFail` in [car services](../server/src/modules/car/car.service.ts) and the [modification services](../server/src/modules/modification/modification.service.ts). |
| MongoDB transactions for related deletion | Vehicle deletion groups the vehicle, its modifications, and associated AI records in one transaction | Requires a MongoDB deployment with transaction support. See `deleteCarService` in [car services](../server/src/modules/car/car.service.ts). |
| Explicit cost and status semantics | Shared backend aggregation computes recorded totals and counts by status; a missing cost differs from a recorded zero | The per-vehicle frontend summary must stay aligned with the backend fields. Compare [backend aggregation](../server/src/modules/modification/modification.stats.ts) and [frontend summary](../client/lib/modification-summary.ts). |
| AI generation behind the backend | Prompts can include owned vehicle data, modification status, and unknown-field markers; saved answers can be reopened without another generation request | Remote inference adds latency and failure cases, and answers remain advisory. See [prompt construction](../server/src/modules/ai/ai.prompts.ts), the [provider client](../server/src/modules/ai/ai.client.ts), and [persistence](../server/src/modules/ai/ai.repository.ts). |
| Shared form dialogs with separate form logic | Vehicle and modification forms share layout, focus handling, scrolling, and saving-state controls | Form schemas and API operations still belong to the relevant form and service. See [FormDialog](../client/components/shared/FormDialog.tsx) and [ModificationForm](../client/app/(dashboard)/garage/_components/forms/ModificationForm.tsx). |

## Trace one feature through the code

Adding a modification connects UI validation, HTTP validation, authorization, persistence, and the refreshed vehicle view:

1. [ModificationForm](../client/app/(dashboard)/garage/_components/forms/ModificationForm.tsx) validates the title, category, status, and optional cost with React Hook Form and Zod.
2. [AddModificationForm](../client/app/(dashboard)/garage/_components/forms/AddModificationForm.tsx) calls the [modification service](../client/services/modification.service.ts).
3. The browser sends the request through the Next.js backend proxy to `POST /api/v1/modifications/:carId`.
4. The [Express route](../server/src/modules/modification/modification.routes.ts) applies authentication and validates the route parameter and body.
5. `createModificationService` checks ownership before creating the MongoDB record.
6. The successful response refreshes the vehicle view and closes the dialog. A failed request leaves the form open and displays an error.

This flow illustrates why client-side validation improves interaction while backend validation and authorization remain necessary for API requests.

## Validation and release status

The [manual verification record](v1-manual-verification.md) identifies the local flows checked directly and those confirmed by the owner. It also lists the remaining release cases. Existing backend tests are described in the [root README](../README.md#backend-tests).

The next release work includes completing those checks, building the production candidate, confirming deployment configuration, and reviewing the release PR to `main`.

## Portfolio summary

HotHatch Garage AI combines a private vehicle dashboard, modification tracking, and contextual AI advice in a Next.js and Express application. The project demonstrates cookie-based authentication, refresh token rotation, backend resource ownership, MongoDB transactions, shared form components, and persisted AI recommendation history.

Use the [project walkthrough](project-walkthrough.md) to demonstrate the product and connect its behavior to the implementation.
