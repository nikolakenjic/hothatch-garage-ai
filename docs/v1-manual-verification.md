# V1 manual verification

The local V1 smoke review covered account entry, garage navigation, form validation, saved AI advice, and guest access. These results describe the reviewed development code and the existing data used during the review.

Review dates: **9–10 December 2026**. Code reviewed through **`d5073a2` on `develop`**, including the theme-provider and navbar-label fixes in PRs #65 and #66.

## Verified flows

“Direct” means observed while operating the local application. “Owner confirmed” means the project owner performed the check and reported its result.

| Flow | Expected behavior | Result |
| --- | --- | --- |
| Existing authenticated session | Open an owned vehicle without entering credentials again | Passed — direct |
| Vehicle search | A known model returns the matching saved vehicle | Passed — direct |
| Search without matches | Show a no-results message; clearing the search restores the vehicle list | Passed — direct |
| Empty add-vehicle form | Show required brand and model errors and keep the dialog open | Passed — direct |
| Edit-vehicle dialog | Load saved specifications; Cancel closes without altering the vehicle | Passed — direct |
| Empty add-modification form | Show a required-title error; Cancel closes the dialog | Passed — direct |
| Edit-modification dialog | Load saved title, category, status, and cost; Cancel preserves them | Passed — direct |
| Vehicle AI history | Open the existing saved recommendations for the selected vehicle | Passed — direct |
| Expanded AI answer | Display the complete saved build plan and its Markdown table | Passed — direct |
| Mobile AI answer | At a 375 px viewport, keep table overflow within its container | Passed — direct DOM layout measurement |
| Collapse and return | Collapse the saved answer and return to the vehicle with the same data | Passed — owner confirmed |
| Theme selection | Light, Dark, and System work; restoring the original selection and reloading keeps the expected appearance | Passed — owner confirmed |
| Navbar account label | An account without a username shows the email prefix; the menu retains its full email | Passed — direct |
| Guest landing page | Show Sign in and Create garage in an isolated Incognito session | Passed — owner confirmed |
| Guest protected routes | Direct visits to `/dashboard`, `/garage`, `/ai`, and `/settings` redirect to login | Passed — owner confirmed |

The preceding public-page review also confirmed that an existing public profile with a private garage receives no public vehicle or statistics data. An unavailable username displays the profile-unavailable page and offers a return to the landing page.

## Scope of this review

The review used existing records. Blank-form submissions exercised client validation; no new vehicle, modification, or AI response was created. Editing dialogs were closed with Cancel. Account privacy and credentials were not changed.

These local smoke checks do not certify a production release. No automated test suite or production build was run as part of this manual review.

The [release preparation record](v1-release.md) also records the 11 December build, the 13 December production authentication follow-up, and the [14 December candidate review](v1-release.md#candidate-review--14-december-2026). The original table above describes the 9–10 December review; later results have their own commit and environment scope.

The [16 December checkpoint](v1-release.md#candidate-checkpoint--16-december-2026) adds the current candidate builds and the scoped follow-up results for AI error handling, deletion confirmations, cost precision, unchanged-value saves, and page recovery. The [16–17 December functional follow-up](v1-release.md#functional-follow-up--1617-december-2026) adds a real saved AI answer and status update, isolated API create/update/delete checks, and browser form checks. Provider failures, public email delivery, and deployed release verification remain separate checks.

## Write and persistence follow-up — 16–17 December 2026

The follow-up used application code from `523a2c8`; `caa80e9` only adds release documentation. These results extend the original smoke review rather than changing its historical scope.

| Flow | Evidence and result |
| --- | --- |
| Real new AI generation | On 16 December, the owner generated a build plan. History increased from two to three records; reopening after reload retained the same normalized rendered answer. |
| Real modification status | The owned tyres record persisted as Ordered at EUR 500. Reloaded vehicle, edit form, dashboard count and status total agreed. The status save itself was not observed by the agent. |
| Browser vehicle creation | In an isolated local copy, Add vehicle closed its dialog and dashboard count increased from three to four. |
| Browser modification creation and updates | Add modification saved zero cost; edits persisted EUR 19.99 and then an empty cost after reload. Each successful save closed its dialog. |
| Zero versus unknown cost | Zero counted as a recorded amount. Clearing it displayed Cost not recorded and reduced recorded-cost count from two to one without removing the modification. The dashboard total changed from EUR 500 to EUR 519.99 and back to EUR 500. |
| Optional vehicle fields | Clearing power and torque through the copied vehicle form persisted and displayed Not added after reload. The API also cleared all six optional fields and restored the copied specifications. |
| API validation and omitted fields | Negative and sub-cent costs returned 400 without changing the stored value; a title-only update retained its existing cost. |
| Ownership | Another copied account could not update/delete the owner's car or modification, add a modification to that car, or read its AI history; all six requests returned 404. |
| API deletion and related records | Deleting a copied vehicle removed its modification and all three saved AI records. Direct database reads confirmed removal while unrelated records remained. Modification deletion updated totals; a repeated delete returned 404. |
| API pagination | With four copied vehicles and limit 1, page 4 returned one vehicle with totalCars 4 and totalPages 4. Browser pagination controls were not exercised. |

The 17 December review exercised 23 API checkpoints with the actual Express routes, authentication/ownership middleware and Mongoose models against a temporary local MongoDB replica set. A separate physical copy of the Next.js frontend exercised the browser forms against another temporary database. Both databases contained copies of existing records; creates and destructive operations were confined to those copies. The browser's final destructive confirmation was not clicked; deletion was verified through the API.

Fresh temporary tokens identified the copied accounts. These checks do not verify password login, Google callbacks, refresh rotation, or production cookie settings. No new automated test suite or framework was added, and no external AI or email request was made on 17 December.

Before/after fingerprints of the reviewed source records matched. The source retained three vehicles, one Ordered modification at EUR 500, and three saved AI answers. Temporary services were stopped; local token files and the copied frontend were removed. The original account, credentials, privacy settings and source records were not changed by the isolated review.

## Checks remaining before release

Use the intended release candidate and appropriate owner-approved data to verify the following. Email-domain setup is deferred as recorded in the [release limitation](v1-release.md#email-delivery-limitation-and-deferred-domain-setup); public email onboarding remains incomplete until delivery is configured and verified.

- A public profile with an intentionally shared, non-empty garage displays its vehicle cards and statistics. The available profile in this review kept its garage private.
- Browser pagination controls and the final destructive confirmation with intentionally disposable data. Local API create/update/delete, ownership, cascading deletion and pagination passed in the isolated follow-up; repeat relevant write checks against the intended deployed release.
- Live provider failure handling, truncated answers, and generation-limit behavior. New generation and saved-answer persistence passed locally on 16 December; provider failures and quota exhaustion were not forced.
- Email verification and password recovery delivery, Google sign-in beyond the owner's configured test audience, and session revocation after credential/account operations. The follow-up record covers ordinary sign-in, refresh, and logout.
- Password change and account deletion, using an account whose owner intends those operations.
- Promotion and smoke checks of the intended deployed release, including its environment and OAuth configuration. Local candidate builds and existing production behavior are recorded separately.

Existing backend test commands and their scope are documented in the [project README](../README.md#backend-tests).

## Repeating the core checks

1. In a guest Incognito window, check the landing page and direct navigation to the four protected route groups above.
2. In the normal signed-in session, search for an existing vehicle, try a query without matches, and clear the search.
3. Open the add-vehicle and add-modification dialogs with blank required fields. Confirm validation errors, then cancel.
4. Open existing vehicle and modification edit dialogs, compare their values with the saved record, then cancel.
5. Open vehicle AI history, expand and collapse a saved answer, then return to the vehicle.
6. Check the narrow viewport and theme choices, restoring the normal viewport and the original theme afterward.

Record the date, commit, result, and any failed step when repeating the review. Keep credentials and private account data out of shared reports.
