# Product

**User:** a tabletop RPG game master.

**Problem:** keeping scene notes, props and music at hand while running a session.

## Features today

- Browse scenes as a list or as tiles with images.
- Add, edit and delete scenes. Editing also works from the scene view.
- Scene image from the gallery or the camera.
- Checklist for each scene, for example props. Items can be ticked while viewing the scene.
- One soundtrack per scene, given as a URL, with a player and a playlist of all scene soundtracks.

## Incomplete

- The map view is a placeholder.
- The volume buttons, the player title and the "IDK - move?" menu item do nothing.
- Load and save errors are not shown to the user.

## Planned

Smaller items come first, then the larger features. Each larger feature has a draft spec with open questions.

### 1. Smaller items

In no particular order:

- Error handling
- Toast after a successful action
- Music title in the bottom player
- Volume up and down
- Badge on the playlist icon while a sound or soundtrack is playing
- Bottom player disabled if no music is playing
- Placeholder image for scenes without one
- Confirmation before deleting a scene
- Copy a scene
- Sort scenes alphabetically on load

### 2. Larger features, high priority

- **Sound effects:** a separate library for additional sounds, with its own form to add them (not soundtracks). Draft: `docs/specs/sound-effects.md`
- **Scene activation:** activate a whole scene at once. Draft: `docs/specs/scene-activation.md`

### 3. Larger features, later

- **Scenes map:** a map view, with a map position saved for each scene. Draft: `docs/specs/scenes-map.md`
- **Session PIN:** a PIN code, so that several sessions can be saved. Draft: `docs/specs/session-pin.md`
- **Local music:** add music files from the phone's storage. Draft: `docs/specs/local-music.md`

## Deliberately not in the app

- Player-facing features
- Player statistics, equipment or state
- Game rules and dice
- Real-time collaboration
