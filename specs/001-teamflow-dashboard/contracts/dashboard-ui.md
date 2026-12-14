# Dashboard UI Contract

## Interface

The feature exposes one read-only dashboard page to a visitor. Its entry point is the application's
home page. The baseline uses sample content stored temporarily in browser LocalStorage and provides
no account or remote-service behavior.

## Required regions

1. **Header**: TeamFlow name and brand mark, an informational notification icon, and a static
   sample profile.
2. **Primary navigation**: Dashboard, Projects, Tasks, Team Members, Reports, and Settings.
   Dashboard is the current destination. Other labels do not open workflows in this phase.
3. **Welcome and summary**: A welcome message and four totals: Total Projects, Active Projects,
   Total Tasks, and Completed Tasks.
4. **Recent content**: At least three projects and three activities when available, newest first.
   Project entries identify their name and status; activity entries identify the event, actor or
   source, and occurrence time.

## Responsive behavior

- Desktop presents the sidebar alongside dashboard content.
- Tablet and mobile layouts adapt the navigation and dashboard regions to the available space.
- On narrow layouts, a visible control opens and dismisses navigation. Its expanded/collapsed state
  is exposed to assistive technology, and the control is keyboard operable.
- Normal dashboard use must not require horizontal scrolling.

## Accessibility and content rules

- Use semantic headings and a navigation landmark; use ordinary links for navigation destinations.
- The mobile disclosure is a button, not an ARIA menu/menubar widget.
- Give icon-only controls an accessible name and show the current Dashboard destination
  programmatically as well as visually.
- Status and totals must be understandable without relying on color alone.
- Long names and descriptions must not overlap controls or neighboring content.
- Empty project or task collections show a zero total and a clear empty state.

## Out of scope

Authentication, notification management, editable profile details, project/task CRUD, destination
pages for non-dashboard navigation labels, data synchronization, and durable persistence.
