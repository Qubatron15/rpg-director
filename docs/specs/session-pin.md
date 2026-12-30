# Session PIN

Draft. Resolve the TODOs with the user before implementing.

**Status:** planned.

## Goal

Several sessions can be saved in the app, using a session PIN code.

**Today:** there is no session concept: all scenes are in one list (`src/features/scenes/`, described in `docs/specs/scenes.md`). Scenes are not saved permanently, because the backend is a mock; see `docs/decisions.md`.

## Behavior

- `TODO`: Is the PIN an identifier of the session, or protection against opening it?
- `TODO`: How are sessions created and switched?
- `TODO`: What belongs to a session besides its scenes?

## Edge cases

- `TODO`: What happens when the PIN is wrong or forgotten?
- `TODO`: What happens to scenes that exist before sessions are introduced?

## Out of scope

- Everything under "Deliberately not in the app" in `docs/product.md`, especially player-facing features and real-time collaboration

## Done when

- `TODO`: Agree on observable results once the behavior is decided.
