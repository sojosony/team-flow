# Data Model: TeamFlow Dashboard Foundation

The model describes read-only sample content loaded from browser LocalStorage and seeded with
the baseline fixture when absent. It does not imply account management, durable/shared storage,
or a backend.

## Project

Represents one initiative shown in the project summary and recent-project list.

| Field | Meaning | Validation |
|---|---|---|
| `id` | Stable project identifier | Unique and non-empty |
| `name` | Human-readable project name | Non-empty |
| `status` | Project state | `Active` or `Completed` for the baseline sample |
| `updatedAt` | Most recent project update time | Valid date/time; used for newest-first ordering |
| `owner` | Optional sample owner display | Optional, human-readable |
| `progress` | Optional displayed completion measure | If shown, a numeric percentage from 0 to 100 |
| `dueDate` | Optional planned completion date | If shown, a valid date |

## Task

Represents a unit of work associated with a project and contributes to task totals.

| Field | Meaning | Validation |
|---|---|---|
| `id` | Stable task identifier | Unique and non-empty |
| `title` | Human-readable task name | Non-empty |
| `projectId` | Related project identifier | Must reference an existing project |
| `status` | Work state | One of `To do`, `In progress`, or `Completed` |

## Activity

Represents a recent event shown in the activity list.

| Field | Meaning | Validation |
|---|---|---|
| `id` | Stable activity identifier | Unique and non-empty |
| `actor` | Person or source associated with the event | Non-empty |
| `action` | Human-readable event description | Non-empty |
| `relatedType` | Related entity category | `Project` or `Task` |
| `relatedId` | Related project or task identifier | Must reference an entity of `relatedType` |
| `occurredAt` | Event time | Valid date/time; used for newest-first ordering |

## User Profile

Represents the static identity shown in the dashboard header.

| Field | Meaning | Validation |
|---|---|---|
| `displayName` | Sample profile name | Non-empty |
| `initials` | Short visual identifier | One to three readable characters |
| `role` | Optional sample role label | Optional, human-readable |

## Relationships and aggregate rules

- One Project may be associated with zero or more Tasks.
- Each Task references exactly one Project.
- Each Activity references one Project or Task.
- Total Projects is the number of project records; Active Projects counts records whose status
  is `Active`.
- Total Tasks is the number of task records; Completed Tasks counts records whose status is
  `Completed`.
- The baseline sample has four Projects (three Active and one Completed), eight Tasks (three
  Completed), and at least four Activities.
- Recent projects sort by `updatedAt` descending; activities sort by `occurredAt` descending. Equal
  timestamps retain a stable order.
- Empty collections produce zero totals and an understandable empty state for the associated list.
