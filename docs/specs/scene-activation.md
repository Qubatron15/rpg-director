# Scene activation

Draft. Resolve the TODOs with the user before implementing.

**Status:** planned.

## Goal

The game master activates a whole scene at once.

**Today:** nothing exists. Opening a scene only shows it and does not start its soundtrack. Scenes are described in `docs/specs/scenes.md` and playback in `docs/specs/audio.md`; their code is in `src/features/scenes/` and `src/features/audio/`.

## Behavior

- `TODO`: What does activating do: start the music, mark the scene as current, something else?
- `TODO`: Where does the user activate a scene?
- `TODO`: Can a scene be deactivated, and what happens then?

## Edge cases

- `TODO`: What happens when another scene is already active?
- `TODO`: What happens when the scene has no soundtrack, or another track is playing?

## Out of scope

- Everything under "Deliberately not in the app" in `docs/product.md`, especially player-facing features

## Done when

- `TODO`: Agree on observable results once the behavior is decided.
