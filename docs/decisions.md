# Decisions

Newest first. Each entry says what was decided, why, and what was rejected, in 2–3 sentences.

## 2026-12-30: `expo-asset` and `query-string` as direct dependencies

Both are listed in `package.json` although nothing in `src/` imports them, because the web build fails without them: Expo's build tooling needs `expo-asset` at the top level of `node_modules`, and `expo-router` 4 imports `query-string` without declaring it. Relying on npm to place them there was rejected, because an ordinary update can move or drop them. Check whether they are still needed at each Expo SDK upgrade.

## 2026-12-28: Code grouped by feature

Code in `src/` is grouped by feature (`features/scenes`, `features/audio`), not by type (all components together, all hooks together). AI agents write most of the code, and this way one task loads one folder. Grouping by type was rejected because a single change would be spread across the whole project.

## 2026-12-28: Mocked backend in memory

The app uses a mock that keeps scenes in memory (commit `97bab5f`) instead of the earlier Neurelo REST API, because Neurelo is no longer available. The mock is temporary: a real remote backend is planned, but not chosen yet. It should replace the function bodies in `src/services/backend/backend-service.ts`, so that the rest of the app stays the same.

## 2025-04-06: Images as base64 inside the scene

A scene image is saved as a base64 string in the scene itself, so the whole scene is one record and no separate file storage is needed. Storing files and keeping only their URLs was rejected for that reason. The cost is that loading the scene list also loads every image.
