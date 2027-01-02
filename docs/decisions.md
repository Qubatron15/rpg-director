# Decisions

Newest first. Each entry says what was decided, why, and what was rejected, in 2–3 sentences.

## 2027-01-02: Scene list in a `FlatList`

Every scene carries its full image, so the list renders only the scenes near the visible area. `FlatList` cannot change its number of columns, so switching between list and tiles creates a new list, which starts at the top. Rejected: the earlier `ScrollView`, which kept the scroll position but rendered every image at once.

## 2026-12-30: No secrets in the app, and the backend checks its own data

No API key or database credential ships in the app, because anything in the bundle can be extracted. The future backend must validate scene data itself, including the soundtrack URL, because the check in `src/shared/utils/soundtrack-url.ts` can be bypassed. Rejected: sending an API key from the client, as the old Neurelo integration was written to do, and relying only on the checks in the app.

## 2026-12-30: `expo-audio` instead of `expo-av`

`expo-av` is deprecated and gets no releases after SDK 54, so it would block every later Expo upgrade. The audio mode in `audio-service.ts` and the permission settings in `app.json` are there on purpose: the defaults of `expo-audio` stop the music of other apps, it asks for the right to play in the background, which the app doesn't do, and it and `expo-image-picker` ask for the microphone, which the app never uses. Rejected: staying on `expo-av`, and the `useAudioPlayer` hook from `expo-audio`, because it ties the player to one component and the music has to survive a change of screen.

## 2026-12-30: `expo-asset` listed in `package.json`, `query-string` not

`expo-asset` is not imported in `src/`, but `expo-audio` requires it as a peer dependency. Without the entry, npm installs the newest version, which may belong to a different Expo SDK. `query-string` was a direct dependency until the upgrade to Expo SDK 54, when `expo-router` started to declare it itself. Since SDK 58 nothing uses it. Keeping it just in case was rejected: it is an extra version to maintain at each upgrade.

## 2026-12-28: Code grouped by feature

Code in `src/` is grouped by feature (`features/scenes`, `features/audio`), not by type (all components together, all hooks together). AI agents write most of the code, and this way one task loads one folder. Grouping by type was rejected because a single change would be spread across the whole project.

## 2026-12-28: Mocked backend in memory

The app uses a mock that keeps scenes in memory (commit `97bab5f`) instead of the earlier Neurelo REST API, because Neurelo is no longer available. The mock is temporary: a real remote backend is planned, but not chosen yet. It should replace the function bodies in `src/services/backend/backend-service.ts`, so that the rest of the app stays the same.

## 2025-04-06: Images as base64 inside the scene

A scene image is saved as a base64 string in the scene itself, so the whole scene is one record and no separate file storage is needed. Storing files and keeping only their URLs was rejected for that reason. The cost is that loading the scene list also loads every image.
