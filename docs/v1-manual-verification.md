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

The [16 December checkpoint](v1-release.md#candidate-checkpoint--16-december-2026) adds the current candidate builds and the scoped follow-up results for AI error handling, deletion confirmations, cost precision, unchanged-value saves, and page recovery. These follow-ups do not close the remaining create/delete, provider-failure, or public-email checks below.

## Checks remaining before release

Use the intended release candidate and appropriate owner-approved data to verify the following. Email-domain setup is deferred as recorded in the [release limitation](v1-release.md#email-delivery-limitation-and-deferred-domain-setup); public email onboarding remains incomplete until delivery is configured and verified.

- A public profile with an intentionally shared, non-empty garage displays its vehicle cards and statistics. The available profile in this review kept its garage private.
- Successful vehicle and modification writes, deletion behavior, and pagination with enough records to exercise multiple pages.
- New AI generation, provider failure handling, and generation limits. Existing saved responses were used in this review.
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
