# QA Report: ToDo Stack

Date: 2026-04-16

| Test Case | Name | Status | Duration | Evidence |
| --- | --- | --- | --- | --- |
| TC-UNIT-101 | Reject missing and blank task titles | Passed | Included in backend Jest run, total suite time `1.634 s` | [backend/src/backend.qa.test.js](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/src/backend.qa.test.js) |
| TC-UNIT-102 | Accept valid task payload | Passed | Included in backend Jest run, total suite time `1.634 s` | [backend/src/backend.qa.test.js](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/src/backend.qa.test.js) |
| TC-UNIT-103 | Create task with trimmed values and defaults | Passed | Included in backend Jest run, total suite time `1.634 s` | [backend/src/backend.qa.test.js](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/src/backend.qa.test.js) |
| TC-UNIT-104 | Return null for unknown toggle target | Passed | Included in backend Jest run, total suite time `1.634 s` | [backend/src/backend.qa.test.js](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/src/backend.qa.test.js) |
| TC-UNIT-003 | Toggle completion flips in-memory task state | Passed | Included in backend Jest run, total suite time `1.634 s` | [backend/src/taskStore.test.js](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/src/taskStore.test.js) |
| TC-API-101 | GET `/tasks` returns JSON array | Passed | Included in backend API QA script run | [backend/qa-api-tests.js](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/qa-api-tests.js) |
| TC-SMOKE-101 | Backend starts and serves tasks | Passed | Included in backend API QA script run | [backend/qa-api-tests.ps1](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/qa-api-tests.ps1) |
| TC-API-102 | POST `/tasks` rejects missing title | Passed | Included in backend API QA script run | [backend/qa-api-tests.js](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/qa-api-tests.js) |
| TC-INT-101 | Create task then fetch it | Passed | Included in backend API QA script run | [backend/qa-api-tests.js](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/qa-api-tests.js) |
| TC-API-104 | Created task matches API contract | Passed | Included in backend API QA script run | [backend/qa-api-tests.js](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/qa-api-tests.js) |
| TC-SMOKE-103 | Task creation API path works | Passed | Included in backend API QA script run | [backend/qa-api-tests.js](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/qa-api-tests.js) |
| TC-INT-102 | First toggle marks task complete | Passed | Included in backend API QA script run | [backend/qa-api-tests.js](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/qa-api-tests.js) |
| TC-INT-103 | Second toggle marks task incomplete | Passed | Included in backend API QA script run | [backend/qa-api-tests.js](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/qa-api-tests.js) |
| TC-REG-101 | Core create and toggle flow still works | Passed | Included in backend API QA script run | [backend/qa-api-tests.js](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/qa-api-tests.js) |
| TC-API-103 | PATCH unknown ID returns 404 | Passed | Included in backend API QA script run | [backend/qa-api-tests.js](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/qa-api-tests.js) |
| TC-SEC-101 | Reject empty and whitespace-only titles | Passed | Included in backend API QA script run | [backend/qa-api-tests.js](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/qa-api-tests.js) |
| TC-REG-102 | Validation rules still reject bad input | Passed | Included in backend API QA script run | [backend/qa-api-tests.js](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/qa-api-tests.js) |
| TC-SEC-103 | Large notes payload does not crash server | Passed | Included in backend API QA script run | [backend/qa-api-tests.js](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/backend/qa-api-tests.js) |
| TC-FE-101 | Title field is required in UI | Passed | Included in frontend Vitest run, total run time `7.77s` | [frontend/src/App.test.jsx](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/frontend/src/App.test.jsx) |
| TC-FE-102 | Form clears after successful save | Passed | Individual test reported at about `1054ms` | [frontend/src/App.test.jsx](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/frontend/src/App.test.jsx) |
| TC-FE-103 | Error message displays when initial load fails | Passed | Included in frontend Vitest run, total run time `7.77s` | [frontend/src/App.test.jsx](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/frontend/src/App.test.jsx) |
| TC-FE-104 | Toggle button label matches completion state | Passed | Included in frontend Vitest run, total run time `7.77s` | [frontend/src/App.test.jsx](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/frontend/src/App.test.jsx) |
| TC-ACC-101 | User manages task from creation to completion | Passed | Individual test reported at about `900ms` | [frontend/src/App.test.jsx](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/frontend/src/App.test.jsx) |
| TC-SEC-102 | Script-like input renders as plain text | Passed | Included in frontend Vitest run, total run time `7.77s` | [frontend/src/App.test.jsx](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/todo-app/frontend/src/App.test.jsx) |

## Summary

| Metric | Value |
| --- | --- |
| Backend Jest | `2` suites passed, `5` tests passed |
| Backend API QA | `7` grouped API checks passed |
| Frontend Vitest | `1` file passed, `6` tests passed |
| Total Covered Checks | `24` report rows |

## Not Yet Automated

| Test Case | Name | Status | Duration | Evidence |
| --- | --- | --- | --- | --- |
| TC-E2E-101 | User creates a task through the UI in a real browser | Not Automated | N/A | Planned from [generated-test-cases.md](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/testing-prompts/generated-test-cases.md) |
| TC-E2E-102 | User marks a task complete then undone in a real browser | Not Automated | N/A | Planned from [generated-test-cases.md](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/testing-prompts/generated-test-cases.md) |
| TC-PERF-101 | GET `/tasks` performance under repeated reads | Not Automated | N/A | Planned from [generated-test-cases.md](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/testing-prompts/generated-test-cases.md) |
| TC-PERF-102 | POST `/tasks` performance under repeated creates | Not Automated | N/A | Planned from [generated-test-cases.md](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/testing-prompts/generated-test-cases.md) |
| TC-ACC-102 | User gets feedback for invalid submission in acceptance flow | Not Automated | N/A | Planned from [generated-test-cases.md](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/testing-prompts/generated-test-cases.md) |
| TC-SMOKE-102 | Full browser-level frontend smoke check | Not Automated | N/A | Planned from [generated-test-cases.md](/c:/Users/2000114884/Desktop/AI%20lab/Module-5-and-6/module-06-test-driven-development/testing-prompts/generated-test-cases.md) |
