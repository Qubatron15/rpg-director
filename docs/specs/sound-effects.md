# Sound effects

Draft. Resolve the TODOs with the user before implementing.

**Status:** planned.

## Goal

The game master has a separate library of additional sounds, with its own form to add them. These are not scene soundtracks.

**Today:** the only sounds are scene soundtracks, and only one sound can play at a time. The player and the playlist are described in `docs/specs/audio.md`, and their code is in `src/features/audio/`.

## Behavior

- `TODO`: Do effects play over the soundtrack, or replace it?
- `TODO`: Are effects global or assigned to a scene?
- `TODO`: Where does the user find the library and play an effect?
- `TODO`: What does the form contain, and where does the sound come from?

## Edge cases

- `TODO`: Can several effects play at once?
- `TODO`: What does the user see when a sound cannot be loaded?

## Out of scope

- Scene soundtracks: `docs/specs/audio.md`
- Music files from the phone's storage: `docs/specs/local-music.md`
- Everything under "Deliberately not in the app" in `docs/product.md`

## Done when

- `TODO`: Agree on observable results once the behavior is decided.
