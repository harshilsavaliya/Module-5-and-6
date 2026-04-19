# Generated Test Cases For The ToDo Stack

This document is a fresh test-case pack for the React + Node ToDo app in `module-06-test-driven-development/todo-app`.
It keeps the QA-style format from `test-cases.md`, but expands the coverage across different types of testing and adds suggested automation directions inspired by the more structured README style you referenced.

## Highlights

- Covers unit, integration, end-to-end, front-end, API, performance, security, regression, smoke, and acceptance testing.
- Based on the live app shape observed from the current workspace.
- Uses concrete backend and frontend URLs.
- Includes suggested tools for turning each case into executable tests later.

## Test Environment

- Backend URL: `http://localhost:4000`
- Frontend URL: `http://localhost:5173`
- Backend state observed during validation: the in-memory list already contained task records.
- Runtime behavior observed:
  - `GET /tasks` returns a JSON array.
  - The frontend root HTML loads successfully from the Vite dev server.
- Test data rule: prefer unique titles such as `QA task <timestamp>` to avoid confusion with existing in-memory tasks.

## Suggested Tooling By Test Type

- Unit testing: `Jest`
- Integration testing: `Jest + Supertest`
- Front-end testing: `Jest + React Testing Library`
- End-to-end testing: `Playwright` or `Cypress`
- API contract testing: `Postman/Newman` or `Supertest`
- Performance testing: `k6` or `Artillery`
- Security testing: targeted negative tests plus `OWASP ZAP`
- Regression and smoke testing: lightweight CI jobs or pre-release scripts

## 1. Unit Testing

### TC-UNIT-101: Reject Missing Task Title

- Objective: Verify validation rejects a payload with no usable `title`.
- Suggested Automation: Jest unit test against `validateTaskPayload`.
- Preconditions: `validateTaskPayload` is imported from the backend task logic.
- Test Data:
  - `{}`
  - `{ title: "" }`
  - `{ title: "   " }`
- Steps:
  1. Call `validateTaskPayload` with each invalid payload.
  2. Capture the returned result.
- Expected Result:
  - A validation error string is returned for each invalid payload.
  - No task object creation path should proceed.
- Priority: High

### TC-UNIT-102: Accept Valid Task Payload

- Objective: Verify validation accepts a normal task payload.
- Suggested Automation: Jest unit test.
- Preconditions: `validateTaskPayload` is available for import.
- Test Data: `{ title: "Prepare lab notes", due: "2026-04-20", notes: "Bring reference sheet" }`
- Steps:
  1. Call `validateTaskPayload` with the valid payload.
  2. Record the returned value.
- Expected Result:
  - Validation returns `null` or equivalent success value.
  - Optional fields do not cause rejection.
- Priority: High

### TC-UNIT-103: Toggle Completion Flips False To True

- Objective: Verify `toggleCompletion` flips `completed` for an in-memory task.
- Suggested Automation: Jest unit test using the in-memory task array.
- Preconditions: Task store exports `tasks` and `toggleCompletion`.
- Test Data: `{ id: "task-1", title: "Write test", completed: false }`
- Steps:
  1. Seed the in-memory task list with the test task.
  2. Call `toggleCompletion("task-1")`.
  3. Inspect the returned task and the original in-memory task object.
- Expected Result:
  - `completed` becomes `true`.
  - The returned object matches the updated in-memory task.
- Priority: High

### TC-UNIT-104: Toggle Completion Returns Null For Unknown ID

- Objective: Verify toggle behavior is safe for a missing task ID.
- Suggested Automation: Jest unit test.
- Preconditions: In-memory task list is empty or does not contain the target ID.
- Test Data: `missing-task-id`
- Steps:
  1. Call `toggleCompletion("missing-task-id")`.
  2. Inspect the return value.
- Expected Result:
  - The result is `null` or equivalent not-found value.
  - No exception is thrown by the store logic.
- Priority: Medium

## 2. Integration Testing

### TC-INT-101: Create Task Then Fetch It

- Objective: Verify a created task is immediately retrievable from the backend list.
- Suggested Automation: Jest + Supertest.
- Preconditions: Backend server or Express app is running.
- Test Data: `{ title: "Integration create task", notes: "Created in integration flow", due: null }`
- Steps:
  1. Send `POST /tasks` with the payload.
  2. Verify the response status is `201`.
  3. Send `GET /tasks`.
  4. Search the returned array for the created task ID.
- Expected Result:
  - The created task exists in the list.
  - The task contains `id`, `title`, `createdAt`, and `completed: false`.
- Priority: High

### TC-INT-102: Create Task Then Toggle It

- Objective: Verify create and toggle flows work together on the live API.
- Suggested Automation: Jest + Supertest.
- Preconditions: Backend server is running.
- Test Data: `{ title: "Integration toggle task" }`
- Steps:
  1. Send `POST /tasks`.
  2. Store the created task ID.
  3. Send `PATCH /tasks/:id/complete`.
  4. Inspect the response.
- Expected Result:
  - `POST` returns `201`.
  - `PATCH` returns `200`.
  - The task response shows `completed: true`.
- Priority: High

### TC-INT-103: Toggle Same Task Twice

- Objective: Verify the second toggle returns the task to incomplete state.
- Suggested Automation: Jest + Supertest.
- Preconditions: Backend server is running.
- Test Data: Newly created task from the same test flow.
- Steps:
  1. Create a new task.
  2. Send the first `PATCH /tasks/:id/complete`.
  3. Confirm `completed` is `true`.
  4. Send the second `PATCH /tasks/:id/complete`.
  5. Confirm `completed` is `false`.
- Expected Result:
  - Toggling is reversible.
  - No duplicate task is created during the toggle flow.
- Priority: High

## 3. End-To-End Testing

### TC-E2E-101: User Creates A Task Through The UI

- Objective: Verify the full user flow from form entry to visible task card.
- Suggested Automation: Playwright or Cypress.
- Preconditions:
  - Backend is running on `http://localhost:4000`.
  - Frontend is running on `http://localhost:5173`.
- Test Data:
  - Title: `E2E create task <timestamp>`
  - Due date: valid future date
  - Notes: `Created in browser flow`
- Steps:
  1. Open the frontend in a browser.
  2. Fill the title, due date, and notes fields.
  3. Click `Save task to backend`.
  4. Wait for the list to refresh.
- Expected Result:
  - A success message is shown.
  - The new task appears in the task list.
  - The task displays its title and metadata.
- Priority: High

### TC-E2E-102: User Marks A Task Complete Then Undone

- Objective: Verify the UI correctly reflects backend completion toggles.
- Suggested Automation: Playwright or Cypress.
- Preconditions:
  - Frontend and backend are running.
  - At least one visible task exists.
- Test Data: Existing task or task created during TC-E2E-101.
- Steps:
  1. Click `Mark complete`.
  2. Observe the updated task styling and button label.
  3. Click `Mark undone`.
  4. Observe the task styling again.
- Expected Result:
  - The first click marks the task complete.
  - The second click returns it to the incomplete state.
  - The button label switches correctly between the two states.
- Priority: High

## 4. Front-End Testing

### TC-FE-101: Required Title Blocks Empty Submission

- Objective: Verify the form cannot be submitted without a title.
- Suggested Automation: React Testing Library.
- Preconditions: Frontend form component is rendered in a test environment.
- Test Data:
  - Title: empty
  - Due date: blank
  - Notes: blank
- Steps:
  1. Render the app or form component.
  2. Leave the title field empty.
  3. Trigger form submission.
- Expected Result:
  - Submission is blocked by the required input.
  - No API creation call is made.
- Priority: High

### TC-FE-102: Successful Save Clears The Form

- Objective: Verify local form state resets after a successful save.
- Suggested Automation: React Testing Library with mocked `fetch`.
- Preconditions: Frontend component is rendered with a successful backend mock.
- Test Data:
  - Title: `Frontend reset task`
  - Due date: `2026-04-25`
  - Notes: `Reset behavior check`
- Steps:
  1. Fill all form fields.
  2. Submit the form.
  3. Inspect the input values afterward.
- Expected Result:
  - Title is cleared.
  - Due date is cleared.
  - Notes are cleared.
  - Success status is displayed.
- Priority: Medium

### TC-FE-103: Load Failure Shows Error Message

- Objective: Verify a failed `GET /tasks` request produces a visible UI error.
- Suggested Automation: React Testing Library with mocked failed `fetch`.
- Preconditions: Frontend component mounts while backend calls are mocked to fail.
- Steps:
  1. Render the app.
  2. Allow the initial load request to fail.
  3. Observe the status message area.
- Expected Result:
  - An error message is displayed.
  - The page does not crash.
  - The task list stays in a controlled state.
- Priority: Medium

### TC-FE-104: Toggle Button Label Matches Completion State

- Objective: Verify button text reflects whether a task is complete or incomplete.
- Suggested Automation: React Testing Library.
- Preconditions: Render the task list with mocked task data.
- Test Data:
  - Task A: `completed: false`
  - Task B: `completed: true`
- Steps:
  1. Render the component with both tasks.
  2. Inspect the action buttons.
- Expected Result:
  - Incomplete tasks show `Mark complete`.
  - Complete tasks show `Mark undone`.
- Priority: Medium

## 5. API Testing

### TC-API-101: GET Tasks Returns JSON Array

- Objective: Verify `GET /tasks` returns the expected collection type.
- Suggested Automation: Postman/Newman or Supertest.
- Preconditions: Backend server is running.
- Steps:
  1. Send `GET /tasks`.
  2. Inspect the status and response body type.
- Expected Result:
  - Status code is `200`.
  - Response body is a JSON array.
- Priority: High

### TC-API-102: POST Requires Title

- Objective: Verify invalid task creation is rejected.
- Suggested Automation: Postman/Newman or Supertest.
- Preconditions: Backend server is running.
- Test Data: `{ notes: "Missing title payload" }`
- Steps:
  1. Send `POST /tasks` with no title.
  2. Inspect the response.
- Expected Result:
  - Status code is `400`.
  - Response body contains an error message.
  - No new task is added.
- Priority: High

### TC-API-103: PATCH Unknown ID Returns 404

- Objective: Verify the completion endpoint handles missing IDs safely.
- Suggested Automation: Postman/Newman or Supertest.
- Preconditions: Backend server is running.
- Test Data: `missing-task-id`
- Steps:
  1. Send `PATCH /tasks/missing-task-id/complete`.
  2. Inspect the response.
- Expected Result:
  - Status code is `404`.
  - Response body contains `Task not found.` or equivalent text.
- Priority: High

### TC-API-104: Created Task Shape Matches Contract

- Objective: Verify newly created tasks include the fields the frontend depends on.
- Suggested Automation: Postman schema assertions or Supertest.
- Preconditions: Backend server is running.
- Test Data: `{ title: "Schema validation task", due: null, notes: "" }`
- Steps:
  1. Send `POST /tasks`.
  2. Inspect the response payload fields and types.
- Expected Result:
  - The response contains:
    - `id` as a string
    - `title` as a string
    - `notes` as a string
    - `due` as `null` or a string
    - `completed` as a boolean
    - `createdAt` as a string timestamp
- Priority: High

## 6. Performance Testing

### TC-PERF-101: GET Tasks Stays Fast Under Repeated Reads

- Objective: Verify repeated list reads remain responsive in local development.
- Suggested Automation: `k6` or `Artillery`.
- Preconditions: Backend server is running.
- Load Profile: 100 requests to `GET /tasks`.
- Steps:
  1. Send 100 requests to `GET /tasks`.
  2. Record response times and failures.
  3. Review average and 95th percentile latency.
- Expected Result:
  - Error rate remains 0%.
  - Average response time stays below 150 ms in local testing.
  - 95th percentile stays below 300 ms in local testing.
- Priority: Medium

### TC-PERF-102: POST Handles Repeated Task Creation

- Objective: Verify repeated valid creates do not stall the server.
- Suggested Automation: `k6` or `Artillery`.
- Preconditions: Backend server is running.
- Load Profile: 50 valid `POST /tasks` requests with unique titles.
- Steps:
  1. Generate 50 unique payloads.
  2. Submit them to `POST /tasks`.
  3. Record response status and timing.
  4. Check the server still answers `GET /tasks`.
- Expected Result:
  - All requests return `201`.
  - No duplicate IDs are generated.
  - Follow-up list requests still succeed.
- Priority: Medium

## 7. Security Testing

### TC-SEC-101: Reject Empty And Whitespace Titles

- Objective: Verify invalid titles are not accepted by the API.
- Suggested Automation: Negative API tests.
- Preconditions: Backend server is running.
- Test Data:
  - `{ title: "" }`
  - `{ title: "   " }`
- Steps:
  1. Send both payloads to `POST /tasks`.
  2. Observe the results.
- Expected Result:
  - Both requests return `400`.
  - No invalid task is inserted into the in-memory list.
- Priority: High

### TC-SEC-102: Script-Like Input Is Rendered Safely

- Objective: Verify task titles containing script-like text are treated as plain content.
- Suggested Automation: E2E test plus UI assertion.
- Preconditions:
  - Frontend and backend are running.
  - The frontend renders task titles from backend data.
- Test Data: `{ title: "<script>alert('xss')</script>" }`
- Steps:
  1. Create the task through the API or UI.
  2. Load the task list in the frontend.
  3. Observe browser behavior and rendered text.
- Expected Result:
  - No script executes.
  - The app remains usable.
  - The text is escaped or rendered safely by React.
- Priority: High

### TC-SEC-103: Large Notes Payload Does Not Crash The Server

- Objective: Verify the backend handles unusually large content without failing uncontrollably.
- Suggested Automation: Negative API test.
- Preconditions: Backend server is running.
- Test Data: payload with notes containing several thousand characters.
- Steps:
  1. Send a large payload to `POST /tasks`.
  2. Observe the response.
  3. Send `GET /tasks` immediately afterward.
- Expected Result:
  - The server returns a controlled response.
  - The process remains alive.
  - Subsequent API requests still work.
- Priority: Medium

## 8. Regression Testing

### TC-REG-101: Core Create And Toggle Flow Still Works

- Objective: Verify the main app workflow remains stable after changes.
- Suggested Automation: CI smoke-regression suite.
- Preconditions:
  - Latest backend and frontend code is running.
  - Recent changes are included in the branch under test.
- Steps:
  1. Create a new task.
  2. Toggle it complete.
  3. Toggle it incomplete again.
  4. Confirm the final state is correct.
- Expected Result:
  - The user flow remains functional end to end.
  - No behavior regression is visible in the API or UI.
- Priority: High

### TC-REG-102: Validation Rules Still Reject Bad Input

- Objective: Verify backend validation does not loosen accidentally after refactors.
- Suggested Automation: unit plus API regression suite.
- Preconditions: Latest backend code is running.
- Test Data:
  - missing title
  - empty title
  - whitespace title
- Steps:
  1. Submit each invalid payload.
  2. Check status and error messages.
- Expected Result:
  - Each request still returns `400`.
  - Invalid tasks are still blocked.
- Priority: High

## 9. Smoke Testing

### TC-SMOKE-101: Backend Starts And Serves Tasks

- Objective: Verify the backend is usable before deeper testing starts.
- Suggested Automation: shell script or CI smoke step.
- Preconditions: Backend dependencies are installed.
- Steps:
  1. Start the backend.
  2. Send `GET /tasks`.
- Expected Result:
  - Backend starts without fatal error.
  - `GET /tasks` returns `200`.
  - Response body is a JSON array.
- Priority: Critical

### TC-SMOKE-102: Frontend Root Loads

- Objective: Verify the Vite frontend is reachable.
- Suggested Automation: shell check or E2E preflight.
- Preconditions: Frontend dependencies are installed.
- Steps:
  1. Start the frontend dev server.
  2. Request `http://localhost:5173`.
- Expected Result:
  - HTML loads successfully.
  - The page contains the React root element.
  - No startup failure prevents the app from loading.
- Priority: Critical

### TC-SMOKE-103: Task Creation API Path Works

- Objective: Verify the most important backend action works quickly.
- Suggested Automation: curl, PowerShell, or Newman.
- Preconditions: Backend server is running.
- Test Data: `{ title: "Smoke task <timestamp>" }`
- Steps:
  1. Send `POST /tasks`.
  2. Inspect the response.
- Expected Result:
  - Status code is `201`.
  - Response includes the new task object.
- Priority: Critical

## 10. Acceptance Testing

### TC-ACC-101: User Manages A Task From Creation To Completion

- Objective: Verify the app satisfies its main user story.
- Suggested Automation: BDD scenario, Playwright, or manual UAT.
- User Story: As a user, I want to add a task and mark it complete so that I can track my work.
- Preconditions:
  - Frontend and backend are running.
  - The user can access the frontend.
- Acceptance Criteria:
  - The user can create a task with a title.
  - The user may add a due date and notes.
  - The saved task appears in the list.
  - The user can toggle the task to complete and back again.
- Steps:
  1. Open the frontend.
  2. Enter a valid title.
  3. Optionally enter due date and notes.
  4. Submit the form.
  5. Confirm the task appears.
  6. Mark it complete.
  7. Mark it incomplete.
- Expected Result:
  - The full workflow succeeds.
  - The final task state matches the last action.
- Priority: High

### TC-ACC-102: User Gets Feedback For Invalid Submission

- Objective: Verify the app guides the user when required input is missing.
- Suggested Automation: manual UAT or front-end acceptance test.
- User Story: As a user, I want clear feedback when I miss required information so I can correct it.
- Preconditions: Frontend is running.
- Acceptance Criteria:
  - Empty title cannot be submitted.
  - The user gets visible feedback or native form blocking.
  - No invalid task is created.
- Steps:
  1. Open the frontend.
  2. Leave the title empty.
  3. Attempt to submit the form.
- Expected Result:
  - Submission is blocked.
  - The user can fix the issue and try again.
- Priority: High
