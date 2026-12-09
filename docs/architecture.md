# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

Record your plan here before editing code.

- Presentation tier decision: Implement one routed React view per capability under `octofit-tracker/frontend/src`, using the shared API client for URL construction and fetch behavior. Render accessible loading, empty, success, and error states consistently.
- Logic tier decision: Add explicit Express route handlers and service functions under `octofit-tracker/backend/src`. Services will validate references and implement aggregation or recommendation behavior, while routes translate outcomes into deliberate 4xx responses.
- Data tier decision: Define required Mongoose fields and defaults in the data models, with model validation kept in schemas. Add idempotent seed upserts that preserve unrelated records and reconcile fixture team memberships.
- Activity tracking approach: Validate `userId` and `teamId` as well-formed IDs that exist in the database before creating an activity. Store the submitted references, type, and minutes plus computed points and `occurredAt`; reject all invalid inputs with a 4xx response.
- Team management approach: Validate a team name in the service and schema. Preserve submitted team name and mascot and default/create `members` as an array of user IDs.
- Leaderboard approach: Aggregate activity points by team, sort descending, and return `teamName`, `totalPoints`, and a 1-based `rank`.
- Workout suggestions approach: Look up the seeded user by email and select workout suggestions matching the user's recent activity or fitness goal. Return a 404 for unknown users and include a reason tied to the matching activity or goal.

## Test plan

Record the commands you run and what each failure means.

- Data-tier command: `npm run test:data --prefix octofit-tracker/backend`
  - Current result: 4 of 5 tests fail.
  - Meaning: Mongoose validation is incomplete for users, teams, activities, and workouts; the remaining seed test is currently passing.
- API command: `npm run test:api --prefix octofit-tracker/backend`
  - Current result: 4 of 4 tests fail.
  - Meaning: Activity and team endpoints are placeholders, leaderboard aggregation is missing, and workout-suggestion behavior is not implemented.
- Frontend command: `npm test --prefix octofit-tracker/frontend`
  - Current result: 15 of 15 tests fail.
  - Meaning: Routed capability views and shared API behavior are incomplete, including loading, empty, success, and accessible error states.
- Backend build command: `npm run build --prefix octofit-tracker/backend`
  - Current result: passes.
- Frontend build command: `npm run build --prefix octofit-tracker/frontend`
  - Current result: passes.

Implementation order:
1. Implement Mongoose validation and required fields in the data models.
2. Implement idempotent seed data and reconcile the Mona demo fixture across team memberships.
3. Implement team and activity services/routes, including deliberate 4xx responses for invalid IDs and missing references.
4. Implement leaderboard aggregation and workout-suggestion matching.
5. Implement the presentation routes and shared API client usage, including accessible loading, empty, success, and error states.
6. Re-run the tier-specific tests after each implementation step, then run both build commands.
