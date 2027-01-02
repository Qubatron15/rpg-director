# Scenes

**Status:** implemented. Planned: the map view, now only a placeholder (`docs/specs/scenes-map.md`), and the scene items in `docs/product.md`.

Checked on web. Not checked on Android or iOS.

## Goal

The game master prepares scenes before a session, then opens them during play to see the image, the description and the checklist in one place.

## Behavior

**Browse**

1. The app opens on the list of all scenes, in the order they were added.
2. The switcher changes between list, tiles and map. Next to it is the number of scenes, hidden in the map view. The refresh button in the header loads the scenes again.
3. Pressing a scene opens it. A long press opens a menu: View, Edit, Delete, and "IDK - move?", which does nothing.
4. Delete removes the scene at once, without confirmation.
5. When there are no scenes, the list and tiles show a short text saying so and how to add the first one. It is hidden while scenes are loading and after a failed load.

**View**

1. The screen shows the image, name, description and checklist. Missing parts are left out. The full name is on the image, on as many lines as it needs.
2. Pressing a checklist item ticks or unticks it. Ticks are saved when the user leaves the screen, not on each press.
3. The pencil button in the header opens the form.

**Add and edit**

1. The plus button opens an empty form; Edit opens it filled in. The title is "Add" or "Edit" and the scene name, such as "Edit Whispering Forest". It follows the name field as the user types, says "scene" while the name is empty, and is cut to one line. Below the image are three sections: Details (name and description), Soundtrack (the link to the audio) and Scene items (the checklist). The description field grows with its text, so all of it is visible.
2. Only the name is required. The soundtrack must be empty or an `http://` or `https://` URL. A hint under the field says so; when the URL is not valid, an error replaces it. The save button, "Add scene" or "Save changes", stays visible at the bottom of the screen. It is active once something has changed and both fields are valid.
3. The image comes from the gallery or the camera. Without an image, the form shows "Gallery" and "Camera" buttons. With one, "Change image" opens a menu with the same two choices, and the new image replaces the previous one. The app asks for camera permission as soon as the form opens.
4. In the checklist, the plus button or Enter adds the typed item (Enter keeps the focus, so several can be typed in a row), a press ticks an item, the cross removes it, and a long press renames it. The check button or Enter confirms the new name; a long press on another item also confirms it. An item name cannot be empty or only spaces, and is saved without spaces around it.
5. Saving returns to the previous screen. Going back without saving discards the changes, without a warning.

## Edge cases

Expected:

- Opening the link of a scene that is not loaded, for example after a page reload, redirects to the list.
- Without an image, the scene has a plain background.

Known flaws, not fixed yet:

- **Lost edits:** after saving the form, tick an item and leave the scene view before the list has loaded again (about 0.3 s). The scene goes back to its state from before the edit (from the code, not reproduced).
- **Overwritten typing:** after ticking an item and opening the form at once, the tick is still being saved. When it finishes, the form resets and loses what was typed.
- Renaming a ticked item unticks it.
- Saving the form drops a rename that was not confirmed, and a new item that was typed but not added.
- A scene name made only of spaces is accepted.
- After a page reload, the edit form is empty and titled "Add scene", so saving would create a new scene.
- If updating a scene fails, the form still closes as if it was saved (from the code, not reproduced).
- Every picked image is saved as `image/jpeg`, even a PNG. Browsers still show it.
- In the map view, the player moves to the top of the screen.
- On web, the browser's back button resets the switcher to the list. The arrow in the header keeps it.

Missing error state and accessibility gaps: `docs/design.md`.

## Out of scope

- Playing the soundtrack: `docs/specs/audio.md`
- Saving scenes permanently: the backend is a mock, see `docs/decisions.md`
- Everything under "Deliberately not in the app" in `docs/product.md`

## Done when

- The seed scenes appear after start, as a list and as tiles.
- An added scene appears at the end of the list, and a deleted one disappears.
- An edited name shows in the scene view and on the list.
- Two items ticked in the scene view are still ticked after going back and opening the scene again.
- The form cannot be saved with an empty name.
- The form cannot be saved with a soundtrack like `file:///x.mp3`, and shows an error. It can be saved with an empty one, `http://…` or `https://…`.
