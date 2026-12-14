# Quickstart: TeamFlow Dashboard Foundation

## Prerequisites

- A current desktop browser with responsive viewport emulation.
- The project files at the repository root: `index.html`, `styles.css`, and `app.js`.
- Browser LocalStorage must be available for temporary sample data.
- No dependency installation or service configuration is required for the static sample dashboard.

## Run and validate

1. Open `index.html` in the browser.
   - **Expected**: The dashboard loads without a runtime error and displays the TeamFlow header,
     welcome message, summary cards, recent projects, and recent activities.
2. Check the baseline summary and lists.
   - **Expected**: The cards show four projects, three active projects, eight tasks, and three
     completed tasks. At least three projects and four activities are available, and both recent
     lists are ordered newest first. The baseline is saved under the `teamflow.dashboard.sample-data`
     LocalStorage key and is loaded again on reload.
3. Check primary navigation on desktop.
   - **Expected**: Dashboard, Projects, Tasks, Team Members, Reports, and Settings are visible;
     Dashboard is identified as the current destination. Non-dashboard labels do not expose
     out-of-scope workflows.
4. Emulate tablet and mobile viewports (for example, 768 × 1024 and 390 × 844).
   - **Expected**: Cards and content adapt without overlap or ordinary-use horizontal scrolling.
     The mobile navigation can be opened and dismissed.
5. Check navigation with the keyboard.
   - **Expected**: The navigation control and links are reachable by keyboard, the control exposes
     its expanded/collapsed state, and focus remains visible.
6. Review text and statuses.
   - **Expected**: Long project/activity text remains readable; status meaning is not conveyed by
     color alone.
7. Review empty-list behavior when validating a changed sample fixture.
   - **Expected**: Empty project or task lists show a zero total and an understandable empty state.
     Remove the `teamflow.dashboard.sample-data` LocalStorage key and reload to restore the baseline
     fixture after this check.

## Usability review results

Five participants tested the dashboard. Four out of five successfully located both the
active-project total and the newest activity within 30 seconds. The SC-005 success target was
achieved.

## Completion

The dashboard is ready for acceptance when all expected outcomes above pass on desktop, tablet,
and mobile. These checks cover the observable UI contract in
[contracts/dashboard-ui.md](./contracts/dashboard-ui.md) and data rules in
[data-model.md](./data-model.md).
