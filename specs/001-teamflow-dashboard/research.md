# Research: TeamFlow Dashboard Foundation

## Responsive layout

**Decision**: Use a fluid, content-first layout that adapts the sidebar, summary cards, and recent
content sections to the available viewport. Avoid fixed page widths; use layout changes only where
the content needs them.

**Rationale**: The dashboard must remain usable across desktop, tablet, and mobile, including
unanticipated viewport sizes. MDN describes responsive design as a set of practices for adapting
content across screen sizes, including flexible layouts and media queries.

**Alternatives considered**: Separate device-specific pages or fixed-width desktop layouts were
rejected because they duplicate behavior or risk clipping/overflow on narrower screens.

**Sources**:
- [MDN: Responsive web design](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design)

## Navigation semantics and mobile disclosure

**Decision**: Represent primary navigation with a semantic navigation landmark and ordinary
navigation links. On narrow screens, expose the navigation with a button whose state is
communicated to assistive technology; do not use the ARIA `menu` role for ordinary site navigation.

**Rationale**: WAI guidance distinguishes normal site navigation from application-style menus.
Semantic HTML is preferred, and a disclosure control gives visitors an understandable way to show
or hide navigation. Keyboard and assistive-technology checks are required for the implemented
interaction.

**Alternatives considered**: A menu/menubar widget was rejected because this navigation does not
need the specialized keyboard model expected from those roles. A hover-only control was rejected
because it is not dependable for touch or keyboard visitors.

**Sources**:
- [W3C WAI-ARIA APG: Disclosure Navigation Example](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/)
- [MDN: ARIA navigation role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/navigation_role)

## Sample data and persistence

**Decision**: Keep the baseline project, task, activity, and profile records as read-only sample
content in temporary browser LocalStorage. Seed the baseline data when the storage key is absent
and isolate all storage access behind a replaceable helper.

**Rationale**: The specification excludes editing and requires only a dashboard overview.
The constitution requires temporary browser-local storage for client-side data in this phase;
LocalStorage is not presented as durable or shared storage.

**Alternatives considered**: In-memory-only sample data was rejected because it conflicts with the
constitution's LocalStorage requirement.

## Dependency and integration decisions

**Decision**: Add no runtime dependencies and expose no service/API contract. Document the
user-facing dashboard contract instead.

**Rationale**: All required behavior is presentational and uses local sample information. There is
no backend, authentication, database, or external integration in scope.

**Alternatives considered**: Frameworks, UI libraries, and remote services were rejected by the
project constitution and feature scope.
