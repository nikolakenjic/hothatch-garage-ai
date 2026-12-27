# HotHatch Garage AI

**A full-stack garage management platform with AI-powered automotive recommendations.**

HotHatch Garage AI helps car enthusiasts manage their vehicles, track modifications and costs, and plan future upgrades with AI assistance.

Built with Next.js, React, TypeScript, Node.js, Express, MongoDB, and Groq.

**Live application:** [HotHatch Garage AI](https://hothatch-garage-ai.vercel.app/)

Current V1 development is reviewed through pull requests into `develop`. Release work is promoted to `main` separately; the live deployment may differ from unreleased development work.

**Demo access limitation:** Email registration and password recovery are limited by the reviewed Resend test sender. Existing verified accounts can sign in; general Google sign-in access still needs OAuth audience verification. See the [release scope and email limitation](docs/v1-release.md#email-delivery-limitation-and-deferred-domain-setup).

- [Portfolio case study](docs/project-case-study.md)
- [Five-minute walkthrough and technical discussion](docs/project-walkthrough.md)
- [Frontend setup and architecture](client/README.md)
- [V1 manual verification and remaining release checks](docs/v1-manual-verification.md)
- [V1 release preparation and deployment checks](docs/v1-release.md)

---

## Features

### Authentication & Account Management

- Email/password registration and login
- Google OAuth authentication
- JWT access and refresh token authentication
- HttpOnly authentication cookies
- Persistent sessions and refresh token rotation
- Email verification
- Password recovery and reset
- Profile and account settings
- Multi-device session support

### Garage Management

- Add, view, update, and delete vehicles
- Private dashboard with vehicle totals, modification status, recorded costs, and recent saved advice
- Manage personal vehicle collections
- Search vehicles by brand, model, or nickname and paginate results
- View detailed vehicle information
- User-based resource ownership protection

### Modifications

- Create and manage vehicle modifications
- Track planned, ordered, installed, and removed modifications
- Record optional costs and view totals grouped by status
- Create and edit modifications in dialogs
- Associate modifications with owned vehicles

Recorded modification costs are entered amounts across all statuses, including planned upgrades. They are not a payment ledger.

### AI Garage Advisor

- AI-powered vehicle recommendations
- Vehicle-specific upgrade recommendations
- Personalized build plans
- Next-upgrade suggestions
- Build reviews
- Modification cost analysis
- AI recommendation history

AI recommendations are generated through the Groq API and are intended as informational guidance.

### User Profile & Settings

- Edit profile information
- Update password for password-based accounts
- Manage preferences and privacy settings
- View account statistics
- Access public profiles where permitted

---

## Tech Stack

| Layer          | Technologies                                     |
| -------------- | ------------------------------------------------ |
| Frontend       | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| UI             | shadcn/ui, Radix UI, Lucide React                |
| Forms          | React Hook Form, Zod                             |
| Backend        | Node.js 22+, Express 5, TypeScript               |
| Database       | MongoDB Atlas, Mongoose                          |
| Authentication | JWT, bcryptjs, Google OAuth / OpenID Connect     |
| AI             | Groq SDK                                         |
| Email          | Resend                                           |
| Deployment     | Vercel, Render                                   |
| Validation     | Zod                                              |

Supported Node.js versions follow the project engine constraint: `>=22 <25`.

---

## Project Architecture

The repository contains two main applications:

```text
hothatch-garage-ai/
├── client/                 # Next.js frontend
│   ├── app/                # App Router pages and API routes
│   ├── components/         # Shared UI components
│   ├── context/            # React context providers
│   ├── lib/                # Utilities and authentication helpers
│   ├── services/           # API service layer
│   └── types/              # TypeScript definitions
│
├── server/                 # Express backend
│   └── src/
│       ├── config/         # Environment configuration
│       ├── constants/      # Shared constants
│       ├── middlewares/    # Validation, auth and error handling
│       ├── modules/        # Feature-based backend modules
│       └── utils/          # Shared utilities
│
└── README.md
```

### Backend Design

The Express backend follows a feature-based architecture with separate routes, controllers, services, models, and validation schemas.

Typical request flow:

```text
HTTP Request
    ↓
Route / Middleware
    ↓
Zod Validation
    ↓
Controller
    ↓
Service / Business Logic
    ↓
Mongoose / MongoDB
```

Key architectural decisions include centralized error handling, reusable ownership checks, TypeScript types, and separation of HTTP handling from business logic.

### Frontend Design

The frontend uses Next.js App Router, combining Server Components for server-side data access with Client Components for interactive functionality.

Browser requests use the service layer through a same-origin Next.js backend proxy. Server Components call Express directly with the authenticated cookie header. Express validates authentication and ownership for protected resources.

The private entry point is `/dashboard`. Public profiles live at `/u/[username]`; garage visibility controls whether their vehicles and statistics are shared. Saved AI recommendations remain part of the authenticated workspace.

See the [frontend guide](client/README.md#request-and-session-flow) for session restoration, routes, and shared UI conventions.

### Google OAuth Flow

```text
Browser
   ↓
Next.js OAuth Start Route
   ↓
Google Authorization
   ↓
Next.js OAuth Callback
   ↓
Express ID Token Verification
   ↓
MongoDB User + Session
   ↓
HttpOnly Authentication Cookies
   ↓
Authenticated Dashboard
```

The OAuth flow uses state, nonce, PKCE, and an encrypted short-lived transaction cookie. Existing email/password accounts are not automatically linked to Google identities.

---

## Security

The application includes the following security measures:

- HttpOnly authentication cookies
- Short-lived access tokens and refresh token rotation
- Hashed refresh tokens stored in database sessions
- Password hashing using bcrypt
- Input validation using Zod
- API rate limiting
- Resource ownership checks
- Centralized error handling
- Helmet security middleware
- Environment-based CORS configuration
- Google ID token verification
- OAuth state, nonce, and PKCE protection

Security controls reduce risk but do not replace independent security auditing.

---

## Getting Started

### Prerequisites

- Node.js 22, 23, or 24
- npm
- MongoDB deployment with transaction support (MongoDB Atlas or a local replica set)
- Groq API key
- Resend API key and configured sender address
- Google OAuth credentials for Google sign-in

### 1. Clone the Repository

```bash
git clone https://github.com/nikolakenjic/hothatch-garage-ai.git
cd hothatch-garage-ai
```

### 2. Configure the Backend

```bash
cd server
npm ci
```

Copy `server/.env.example` to `server/.env` and replace the placeholders with your own configuration.

Important variables include:

| Variable             | Purpose                               |
| -------------------- | ------------------------------------- |
| `NODE_ENV`           | Application environment               |
| `PORT`               | Express server port                   |
| `MONGO_URI`          | MongoDB connection string             |
| `JWT_SECRET`         | Access token signing secret           |
| `JWT_REFRESH_SECRET` | Refresh token signing secret          |
| `GROQ_API_KEY`       | Groq API credentials                  |
| `RESEND_API_KEY`     | Email provider credentials            |
| `EMAIL_FROM`         | Verified sender address               |
| `CLIENT_URL`         | Allowed frontend origin               |
| `COOKIE_DOMAIN`      | Optional authentication cookie domain |
| `GOOGLE_CLIENT_ID`   | Google OAuth audience verification    |

Password changes, password resets, account deletion, and vehicle deletion use MongoDB transactions. Configure `MONGO_URI` with a MongoDB Atlas cluster or a local replica set. A standalone MongoDB instance does not support these transactions; see the [MongoDB transaction deployment requirements](https://www.mongodb.com/docs/manual/core/transactions-production-consideration/#availability).

Start the backend:

```bash
npm run dev
```

### 3. Configure the Frontend

From the repository root:

```bash
cd client
npm ci
```

Copy `client/.env.example` to `client/.env.local`.

Configure:

| Variable                     | Purpose                              |
| ---------------------------- | ------------------------------------ |
| `NEXT_PUBLIC_API_URL`        | Express API base URL                 |
| `GOOGLE_CLIENT_ID`           | Google OAuth Client ID               |
| `GOOGLE_CLIENT_SECRET`       | Google OAuth Client Secret           |
| `GOOGLE_REDIRECT_URI`        | OAuth callback URL                   |
| `GOOGLE_OAUTH_COOKIE_SECRET` | 32-byte encryption key in hex format |

Generate the OAuth transaction encryption key:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

For local development with the backend running on port `3010`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3010/api/v1
GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/google/callback
```

Start the frontend:

```bash
npm run dev
```

Open http://localhost:3000. Keep both development servers running in separate terminals. The example backend configuration uses port `3010`, and its `CLIENT_URL` must match the frontend origin.

For a frontend on port `3100` or a Webpack development fallback, follow the [frontend port instructions](client/README.md#using-another-frontend-port).

Configure the corresponding local redirect URI in Google Cloud Console before using Google sign-in.

**Never commit real `.env` files, API keys, JWT secrets, or OAuth credentials.**

---

## API Overview

Express API base path:

```text
/api/v1
```

### Authentication

| Method | Endpoint                    | Description                        |
| ------ | --------------------------- | ---------------------------------- |
| POST   | `/auth/register`            | Register an account                |
| POST   | `/auth/login`               | Email/password login               |
| POST   | `/auth/google`              | Verify Google ID token and sign in |
| POST   | `/auth/logout`              | Log out                            |
| GET    | `/auth/me`                  | Get authenticated user             |
| POST   | `/auth/refresh`             | Refresh authentication             |
| POST   | `/auth/verify-email`        | Verify email address               |
| POST   | `/auth/resend-verification` | Resend verification                |
| POST   | `/auth/forgot-password`     | Request password reset             |
| POST   | `/auth/reset-password`      | Reset password                     |

Google browser authentication begins through the Next.js route `/api/auth/google/start`.

### Garage & Modifications

The backend provides authenticated CRUD APIs for vehicles and their modifications under `/cars` and `/modifications`.

#### Vehicle photos

| Method | Endpoint | Access |
| ------ | -------- | ------ |
| PUT | `/cars/:id/photo` | Owner can upload or replace the vehicle photo |
| GET | `/cars/:id/photo` | Owner can download the photo |
| DELETE | `/cars/:id/photo` | Owner can remove the photo |
| GET | `/users/:username/cars/:id/photo` | Available while the profile and garage are public |

Both photo reads accept `?size=thumbnail` for a smaller WebP on vehicle cards.
Older uploads and photos already within the thumbnail size return the original
when a thumbnail is unavailable. The same access rules apply to either size.

Send the image as the raw request body with `Content-Type: image/jpeg`, `image/png`, or `image/webp`. The API accepts one static image up to 4 MB (4,000,000 bytes) and 24 megapixels. The server stores a WebP up to 1600 pixels on the longest edge in MongoDB, with image metadata such as EXIF and GPS removed. Vehicle responses include optional `photo` metadata with the dimensions and last update time.

Resources are associated with their owners, and protected operations enforce ownership checks.

### AI Garage Advisor

| Method | Endpoint                         | Description                    |
| ------ | -------------------------------- | ------------------------------ |
| POST   | `/ai/recommend`                  | Recommend a vehicle            |
| GET    | `/ai/recommendations`            | List AI recommendation history |
| GET    | `/ai/recommendations/car/:carId` | View recommendations for a car |
| POST   | `/ai/build-plan/:carId`          | Generate a build plan          |
| POST   | `/ai/next-upgrade/:carId`        | Suggest the next upgrade       |
| POST   | `/ai/build-review/:carId`        | Review a vehicle build         |
| POST   | `/ai/cost-analysis/:carId`       | Analyze modification costs     |

AI endpoints require authentication and generation endpoints are rate-limited.

---

## Development Commands

### Frontend

```bash
npm run dev
npm run build
npm run start
npm run lint
```

### Backend

```bash
npm run dev
npm run build
npm run start
```

### Backend Tests

Run the existing backend test suite from the repository root:

```bash
npm --prefix server test
```

For watch mode during development:

```bash
npm --prefix server run test:watch
```

The suite uses Vitest and Supertest. Current coverage includes:

- Registration and duplicate-email rejection.
- Email verification, resending links, invalid/expired tokens, and authentication-method validation.
- Password reset, single-use tokens under concurrent requests, session revocation, and transaction rollback.
- Authenticated password changes, outstanding reset-link invalidation, and rollback if session revocation fails.
- Invalid JSON, oversized request bodies, validation errors, and generic server-error responses.

Follow the backend environment setup above before running tests: importing the application still validates its environment variables. The test setup creates a temporary local MongoDB replica set through `mongodb-memory-server` to support transactions; it does not connect to the database configured by `MONGO_URI`. Email delivery is mocked in the current test suites.

Test hooks have a 60-second timeout to allow for replica-set startup and cleanup. Individual tests have a 15-second timeout to accommodate password hashing on slower machines. These limits are configured in `server/vitest.config.ts` and apply to both the regular test command and watch mode.

Broader integration coverage and frontend end-to-end tests remain planned.

---

## Deployment

The application is deployed using:

- **Vercel:** Next.js frontend
- **Render:** Express API
- **MongoDB Atlas:** Hosted database

Development follows a branch-based Git workflow:

```text
feature/fix branch
       ↓
Pull Request
       ↓
develop
       ↓
Release Pull Request
       ↓
main
       ↓
Production Deployment
```

The `main` branch is used for production releases.

For the Render backend, use root `server`, build command `npm ci --include=dev && npm run build`, start command `npm start`, and `NODE_ENV=production`. The build explicitly includes development dependencies because TypeScript and its declarations are needed to compile the server. This does not select development mode at runtime.

Follow the [release preparation guide](docs/v1-release.md#current-verification-and-production-mode-correction) for the configuration order and deployed verification.

---

## Current Limitations & Roadmap

V1 focuses on the core production application.

Known limitations and future improvements:

- Google sign-in has been used by the owner. Access for a fresh Google account outside the configured test list still needs an end-to-end check.
- Broader automated integration and end-to-end test coverage is planned.
- Further observability, reliability improvements, and usability refinements are planned.
- Additional functionality will be considered after the V1 feature freeze.

---

## Project Status

**V1 stabilization in develop**

A live application is available. The current V1 changes are being prepared for a separate release to `main`, with documentation, portfolio preparation, and the remaining release checks tracked before promotion.

Core local smoke checks are recorded in the [manual verification guide](docs/v1-manual-verification.md). The guide also identifies flows that still need release validation.

**Live demo:** [HotHatch Garage AI](https://hothatch-garage-ai.vercel.app/)
