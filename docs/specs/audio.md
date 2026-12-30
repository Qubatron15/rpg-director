# Audio

**Status:** implemented. Planned: volume control, the track title in the player, and the other player items in `docs/product.md`.

Checked on web. Not checked on Android or iOS, including playback with the screen locked or the app in the background.

## Goal

The game master plays the soundtrack of any scene during a session, without leaving the current screen.

## Behavior

**Player bar**

1. The bar is at the bottom of the scene list and the scene view, but not of the form. All bars control the same track.
2. Play and pause act on the current track, and resume from the same position. Before any track is chosen, play does nothing.
3. The volume buttons do nothing, and the title is always the word "title".
4. The playlist button opens the playlist.

**Playlist**

1. It lists every scene that has a soundtrack, under the scene's name.
2. Pressing a track plays it from the start and stops the previous one. Pressing the track that is playing pauses it, and pressing it again resumes it.
3. The "Add music by editing scene data" button is always disabled and only serves as a hint. The soundtrack URL is set in the scene form.
4. Clicking outside the playlist closes it. The music keeps playing.

Only `http://` and `https://` URLs are played. Pressing a track with any other URL does nothing.

## Edge cases

Expected:

- Only one track plays at a time, also when a second one is pressed before the first has loaded.
- Music keeps playing when the user moves between screens. Opening a scene does not start its soundtrack.
- On Android and iOS the music pauses when the app goes to the background and resumes when it comes back. On iOS the silent switch mutes it. Music from other apps keeps playing, more quietly on Android. This follows from the code and was not checked on a device.
- Android and iOS release builds block plain `http://` by default, so such soundtracks may play only on web and in development.

Known flaws, not fixed yet:

- **Track end:** when a track ends, the player still shows it as playing. The next press only changes the icon, and the one after that plays the track from the start.
- **Broken URL:** the player shows the track as playing, but there is no sound and no message. Pressing the same track again does not retry loading it. Choosing another track works.
- **Android, not checked on a device:** when headphones are unplugged, the music pauses, but the player still shows it as playing. During a phone call, a track may not start, although the player shows it as playing. A track that is still loading when the app goes to the background may start playing there. After a broken URL, music from other apps may stay quieter until the user presses pause or the app goes to the background. Headphone and Bluetooth buttons may pause or resume the music without the player showing it.
- Scenes with the same soundtrack URL are treated as one track, so all of them show as playing.
- Deleting the scene whose soundtrack is playing does not stop the music. The track disappears from the playlist, and only the bar can pause it.

Dark mode and accessibility gaps: `docs/design.md`.

## Out of scope

- Editing the soundtrack URL: `docs/specs/scenes.md`
- Sound effects and local music files: planned as separate features, see `docs/product.md`

## Done when

- A track started from the playlist can be paused and resumed from the bar and from the playlist, from the same position.
- Starting a second track stops the first one.
- A track started on the scene list can be paused in the scene view.
- Scenes without a soundtrack are not in the playlist.
