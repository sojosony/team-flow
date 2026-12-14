# Tasks: TeamFlow Dashboard Foundation

**Input**: Design documents from `specs/001-teamflow-dashboard/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/dashboard-ui.md`, `quickstart.md`

**Tests**: No automated test tasks are included; the feature spec does not request TDD or a test suite. Manual acceptance validation is included in the final polish phase.

**Organization**: Tasks are grouped by user story to enable independent implementation and validation.

## Phase 1: Setup

**Purpose**: Create the static application entry point and establish the files chosen in the implementation plan.

- [X] T001 Create the HTML5 page shell with viewport metadata, semantic header/navigation/main placeholders, and references to `styles.css` and deferred `app.js` in `index.html`.

## Phase 2: Foundational

**Purpose**: Establish shared presentation and script foundations required by all user stories.

- [X] T002 [P] Define global typography, color, spacing, box-sizing, and visible focus styles in `styles.css`.
- [X] T003 [P] Add DOM-ready initialization and clearly named dashboard-rendering and navigation function entry points in `app.js`.

**Checkpoint**: The page shell, shared styles, and browser-native script entry point are ready.

## Phase 3: User Story 1 - Review the TeamFlow Overview (Priority: P1) - MVP

**Goal**: Show the welcome message, accurate project/task totals, and recent sample projects and activities.

**Independent Test**: Open `index.html` with the baseline fixture and verify the four totals (4 projects, 3 active projects, 8 tasks, 3 completed tasks), at least three recent projects and four activities, correct newest-first order, and clear zero/empty states when a fixture collection is empty.

### Implementation for User Story 1

- [X] T004 [P] [US1] Add the baseline fixture of four projects (three Active), eight tasks (three Completed), and at least four activities plus aggregate and sorting helpers in `app.js`; follow the canonical definitions in [data-model.md: Project.id], [data-model.md: Project.name], [data-model.md: Project.status], [data-model.md: Project.updatedAt], [data-model.md: Project.owner], [data-model.md: Project.progress], [data-model.md: Project.dueDate], [data-model.md: Task.id], [data-model.md: Task.title], [data-model.md: Task.projectId], [data-model.md: Task.status], [data-model.md: Activity.id], [data-model.md: Activity.actor], [data-model.md: Activity.action], [data-model.md: Activity.relatedType], [data-model.md: Activity.relatedId], and [data-model.md: Activity.occurredAt].
- [X] T005 [P] [US1] Add semantic headings, the welcome message, four labeled summary-card containers, recent-projects list, recent-activities list, and empty-state containers with stable selectors in `index.html`.
- [X] T006 [US1] Render fixture-derived totals, newest-first recent entries, and empty states into the selectors from `index.html` using functions in `app.js`.
- [X] T007 [P] [US1] Style the welcome area, summary cards, recent lists, and empty states using the shared design tokens in `styles.css`; keep totals and statuses understandable without color alone.

**Checkpoint**: User Story 1 is independently testable with the baseline sample fixture and without navigation destinations or project/task editing.

## Phase 4: User Story 2 - Use the Dashboard Navigation (Priority: P2)

**Goal**: Present the TeamFlow identity, sample profile, notification icon, and all required navigation labels, with an operable mobile disclosure.

**Independent Test**: Verify the header and six labels on desktop; at a mobile viewport, open and dismiss the navigation by keyboard and pointer, confirm its expanded state is exposed, and confirm only Dashboard navigates to the implemented dashboard.

### Implementation for User Story 2

- [X] T008 [US2] Populate the header and navigation placeholders in `index.html` with TeamFlow branding, an informational notification icon with an accessible name, a sample-profile region, a labeled mobile disclosure button, and Dashboard, Projects, Tasks, Team Members, Reports, and Settings entries; mark Dashboard as current and the other entries as inactive placeholders.
- [X] T009 [P] [US2] Render the sample profile and implement a keyboard-operable mobile navigation toggle with expanded-state updates and Dashboard dismissal behavior in `app.js`; follow the canonical definitions in [data-model.md: User Profile.displayName], [data-model.md: User Profile.initials], and [data-model.md: User Profile.role].
- [X] T010 [P] [US2] Style the TeamFlow header, desktop sidebar, current Dashboard state, profile, notification icon, and navigation control in `styles.css`.

**Checkpoint**: User Story 2 is independently testable for identity, navigation labels, current-page state, and mobile menu behavior.

## Phase 5: User Story 3 - View the Dashboard Across Devices (Priority: P3)

**Goal**: Keep navigation and dashboard content readable and usable on desktop, tablet, and mobile.

**Independent Test**: Check the dashboard at desktop, tablet (for example 768 × 1024), and mobile (for example 390 × 844); verify the intended sidebar/disclosure behavior, readable content, and no ordinary-use horizontal scrolling.

### Implementation for User Story 3

- [X] T011 [US3] Add responsive desktop, tablet, and mobile layout rules for the sidebar, navigation disclosure, summary cards, recent lists, and long text in `styles.css`.

**Checkpoint**: User Story 3 is independently testable at the target viewport categories without requiring project/task management workflows.

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Validate the integrated dashboard against the project acceptance guide and verify the first-use experience.

- [X] T012 Run the scenarios in `specs/001-teamflow-dashboard/quickstart.md` against `index.html`, `styles.css`, and `app.js`; correct any acceptance failures in those files and keep the verified procedure accurate in `specs/001-teamflow-dashboard/quickstart.md`.
- [X] T013 Conduct the SC-005 first-use review with five participants, verify at least four locate the active-project total and newest activity within 30 seconds, and record aggregate results in `specs/001-teamflow-dashboard/quickstart.md`.

**Checkpoint**: All implementation scenarios pass, and the SC-005 five-person usability review has been conducted and its aggregate results recorded.

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; establishes the referenced root files.
- **Foundational (Phase 2)**: Depends on Setup; blocks all user-story implementation.
- **User Story 1 (Phase 3)**: Depends on the foundation; its sample data and dashboard content establish the MVP.
- **User Story 2 (Phase 4)**: Depends on the foundation; profile rendering uses the User Profile sample fields and navigation markup is integrated after the dashboard shell.
- **User Story 3 (Phase 5)**: Depends on the dashboard and navigation layouts so responsive rules cover the complete interface.
- **Polish (Phase 6)**: Depends on all selected stories. T013 follows T012 so participants review the integrated dashboard after the quickstart scenarios have been checked.

### User Story Dependency Graph

```text
                     -> US1 --\
Setup -> Foundational          -> US3 -> Polish (T012 -> T013)
                     -> US2 --/
```

US1 and US2 have independent acceptance criteria and can be implemented after the foundation. US3 adapts the completed dashboard and navigation layouts. For a single working tree, implement US1 then US2 in priority order because both modify the same root files; keep each story independently reviewable at its checkpoint.

### Within-Story Dependencies

- **US1**: T004 and T005 can run in parallel. T006 depends on T004 and T005. T007 depends on T005 and can run alongside T006.
- **US2**: T008 provides the markup. T009 and T010 depend on T008 and can run in parallel because they edit different files.
- **US3**: T011 follows the base dashboard and navigation styles so it can adapt the complete UI.
- **Polish**: T012 must be completed before T013. T013 requires the integrated dashboard and records the five-person review results in `quickstart.md`.

### Parallel Opportunities

- **Setup/foundation**: T002 and T003 can run in parallel after T001.
- **US1**: Run T004 (fixture and calculations in `app.js`) alongside T005 (dashboard markup in `index.html`). After both complete, T006 (rendering in `app.js`) and T007 (dashboard styling in `styles.css`) can run in parallel.
- **US2**: After T008, run T009 (profile and behavior in `app.js`) alongside T010 (header/sidebar styling in `styles.css`).
- **US3**: No safe intra-story parallel tasks; responsive styling is concentrated in `styles.css`.
- **Polish**: T012 and T013 must run sequentially because the usability review should use the verified integrated dashboard.
- Do not parallelize different user-story phases against the same root files; complete and review each phase before starting the next.

## Implementation Strategy

### MVP First (User Story 1)

1. Complete Setup and Foundational phases.
2. Complete User Story 1.
3. Validate summary accuracy, recent lists, sorting, and empty states.
4. Stop for review; the dashboard overview provides the first usable increment.

### Incremental Delivery

1. Deliver the dashboard overview (US1).
2. Add the header and navigation shell (US2), then validate its mobile disclosure behavior.
3. Apply and validate responsive layouts across desktop, tablet, and mobile (US3).
4. Run all scenarios in the quickstart guide before accepting the feature.
5. Conduct the SC-005 first-use review with five participants and record the aggregate results in the quickstart guide.

## Phase 7: Convergence

- [X] T014 [CRITICAL] Resolve the storage mismatch by routing dashboard sample data through temporary browser LocalStorage behind an isolated, replaceable helper while preserving read-only behavior per Constitution II and plan: storage decision (contradicts).
