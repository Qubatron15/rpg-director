# Refactor plan: AI-friendly project structure

## Context

RPG Director is an Expo app (SDK 52, Expo Router 4, Redux Toolkit, React Native Paper) that lets a tabletop RPG game master prepare and run scenes: image, description, checklist, soundtrack. AI agents will write most of its code from now on.

Today all code, including components, store and mocked backend, lives in `app/`, where Expo Router treats every file as a route. Components call services directly, dead code is mixed in, and the only documentation is the Expo template README.

Outcome: thin routes, one folder per feature, a clear dependency direction, and short docs that give an agent only the context its task needs. **The app behaves exactly as before.**

## How to run this plan

- One iteration = one thread = one commit. Run them **in order**, because they touch the same files.
- Iteration 1 copies this file to `docs/refactor-plan.md`. Start each later thread with:
  > Implement iteration N from `docs/refactor-plan.md`. Read "Rules for every iteration", "Target structure" and that iteration first. Do only that iteration.
- Work on branch `claude-structure-documentation`, or a branch cut from its latest commit. Every earlier iteration must already be in it.

| # | Iteration | Status |
|---|---|---|
| 1 | Entry docs: `CLAUDE.md`, `product.md`, README | done |
| 2 | Remove dead code | done |
| 3 | Move `app/` to `src/app/` | done |
| 4 | Extract shared types, backend, store setup | done |
| 5 | Extract the audio feature | todo |
| 6 | Extract the scenes feature, thin routes | todo |
| 7 | Audio hook | todo |
| 8 | Scene list and scene view hooks | todo |
| 9 | Scene form hook | todo |
| 10 | Color tokens and `design.md` | todo |
| 11 | `architecture.md` and `decisions.md` | todo |
| 12 | Specs for existing features | todo |
| 13 | Draft specs for planned features, close the refactor | todo |

## Rules for every iteration

1. **No logic changes, no bugfixes, no tests or test tooling, no dependency changes.** If you find a bug, leave it and mention it in your final message.
2. Move files with `git mv`. Keep moved code as it is, apart from imports and the renames listed here. No reformatting. Keep existing `TODO` comments.
3. Keep Redux names and strings (`mongoDbApi`, `scenesList`, `audio`), even where the name is outdated.
4. Update the status table above, and any existing doc your change makes wrong, in the same commit. Do not push unless asked.
5. If the code no longer matches this plan, stop and ask.

**Verify every code iteration:**
- `npx tsc --noEmit` reports 7 errors before the refactor: `AddSceneForm.tsx` 1, `ScenesListItem.tsx` 2, `ViewScene.tsx` 3, `app.tsx` 1 (navigation and state typing). The same errors may move with their code. Add no new ones, and don't hide them with casts or `@ts-ignore`.
- Start the web app (`web` in `.claude/launch.json`, port 8081) and do the **smoke check**: seeded scenes load → switch list/tiles/map → refresh → open a scene → tick two items, go back, reopen, both are still ticked → edit the name and save → add a scene → long-press and delete it → play, pause and resume a track from the bar and from the playlist. No new console errors.
- If port 8081 is already in use, starting `web` fails. When that server runs from the folder you are working in, open `http://localhost:8081` instead. When it runs from another folder (for example, you are in a separate worktree), it serves other code: ask the user to stop it. Never stop a server you did not start.
- Console baseline before the refactor: one error, the `findDOMNode is deprecated` warning. The `missing the required default export` route warnings are also known, and disappear by iteration 6.
- The browser tools have no long-press action. Dispatch `mousedown` on the scene tile with a script, wait 900 ms, then dispatch `mouseup`.
- After moving routes or changing `tsconfig.json`, start once with `npx expo start --web --clear`. If a server you did not start is running, ask the user to stop it first.
- Do not run `npm run lint`: ESLint is not installed, and the command would add it.
- The mocked backend keeps data in memory, so a page reload resets it to the seed scenes.

## Target structure

```
src/
├── app/                       # Expo Router: route files only
│   ├── _layout.tsx            # providers and Stack
│   ├── index.tsx
│   ├── view-scene.tsx
│   └── scene-form.tsx
├── features/
│   ├── scenes/
│   │   ├── screens/           # ScenesScreen, ViewSceneScreen, SceneFormScreen
│   │   ├── components/        # ScenesBrowser, ScenesList, ScenesListItem, SceneTile,
│   │   │                      # ScenesMap, SceneChecklist, LoaderIndicator
│   │   ├── hooks/
│   │   └── store/             # scenesListSlice.ts, scenesApi.ts
│   └── audio/
│       ├── components/        # BottomPlayer, ModalPlaylist
│       ├── hooks/             # useAudioPlayer.ts
│       ├── services/          # audio-service.ts (expo-av)
│       └── store/             # audioSlice.ts
├── services/backend/          # mocked backend and seed data
├── shared/
│   ├── types/scene.ts         # SceneData, SceneChecklistItemData
│   └── theme/colors.ts
└── store/store.ts             # combines feature reducers
```

Dependency rules (they become `architecture.md` in iteration 11):
- `app` → `features` → `services` → `shared`. Never the other way.
- `store/store.ts` imports feature reducers. Features import only **types** from it (`import type { RootState }`).
- Between features: `scenes` may import only `BottomPlayer` from `audio`; `audio` may import only `scenes/store`, to build the playlist.
- Components and screens call services and dispatch only through hooks (true after iterations 7–9).
- Import with `@/…` (= `src/…`) across folders, and relative paths inside one feature.

## Documentation rules (iterations 1, 10–13)

- Each fact lives in one place; link to it, don't repeat it. Don't document what code shows (component lists, props, type fields).
- Write specific, checkable rules. Describe the real state and mark planned things as planned.
- Don't invent missing facts: ask the user, or write `TODO`.
- Limits: `CLAUDE.md` ~100 lines, every other file ~1 page.
- `CLAUDE.md` refers to docs by plain path, never `@path`, because imports load the file into every session.

---

## Iteration 1: entry docs

**Create `docs/refactor-plan.md`**: a copy of this file.

**Create `CLAUDE.md`**:
- One-paragraph summary. Stack without version numbers beyond the major ones; `package.json` is the source of truth.
- Commands: `npm install`, `npm start`, `npm run web`, `npm run android`, `npm run ios`, `npx tsc --noEmit` (note the known errors).
- Key facts: the backend is a mock in memory that resets on restart; route files live under the router folder.
- Maintenance rules: write a spec before a larger feature; update docs in the same commit as code; when docs and code disagree, point it out and ask; record non-obvious decisions; move rules to `.claude/rules/` only if `CLAUDE.md` gets too long.
- Doc map, listing **only files that exist**. For now: scope → `docs/product.md`; refactor → `docs/refactor-plan.md`. Later iterations add their own lines.

**Create `docs/product.md`**:
- User: a tabletop RPG game master. Problem: keeping scene notes, props and music at hand during a session.
- Features today: browse scenes (list/tiles), add/edit/delete, scene image from gallery or camera, checklist, one soundtrack per scene by URL with a player.
- Incomplete: map view is a placeholder; volume buttons, player title and the "IDK - move?" menu item do nothing; load and save errors are not shown to the user.
- Planned: open items from the README TODO. Already done there: tiles view, checkable item list, tile images, base64 images, edit from the scene view. Ask the user for priorities, otherwise mark them `TODO`.
- Deliberately not in the app (confirmed by the user): player-facing features; player statistics, equipment or state; game rules and dice; real-time collaboration.

**Rewrite `README.md`**: a few lines on what the app is, how to start it, and a link to `docs/product.md`. Remove the template text and the TODO list once it is in `product.md`.

**Done when:** all four files exist, every path they mention exists, and no README TODO item is lost.

## Iteration 2: remove dead code

Check each item for usage with `grep` before deleting it.
- Files: `app/AddSceneForm/SceneChecklistItem.tsx`, `app/audio-manager/ModalPlaylist/PlaylistItem.tsx` (imported but never rendered; `ModalPlaylist` has its own `PlaylistItem` interface, which stays), `app/config.ts` (empty) and its `.gitignore` line, `generate-react-cli.json`.
- Assets: `assets/fonts/SpaceMono-Regular.ttf`, and `partial-react-logo.png` and `react-logo*.png` in `assets/images/`. **Keep** `icon`, `adaptive-icon`, `favicon` and `splash-icon`; `app.json` uses them.
- `package.json`: the `reset-project` script, whose file does not exist.
- Code: unused imports, unused local handlers (`handleStop` in `BottomPlayer` and `ModalPlaylist`) and commented-out code. Keep `TODO` comments, `console.log` calls, and exports of slices and services. Where commented-out code contains a `TODO` (the error handling one in `AddSceneForm.tsx`), delete the code and keep the `TODO`.
- Don't remove hook calls, even if their result is unused.

**Done when:** the listed items are gone and verification passes.

## Iteration 3: move `app/` to `src/app/`

- `git mv app src/app`. No `app/` folder may remain in the root: the installed Expo CLI prefers `src/app`, so leftover files there would be silently ignored.
- `tsconfig.json`: change the `@/*` path from `./*` to `./src/*`. Existing `@/app/...` imports then resolve without edits. `app.json` asset paths stay as they are.
- Update paths in `CLAUDE.md`.

**Done when:** Expo logs that it uses `src/app` as the router root, and verification passes.

## Iteration 4: shared types, backend, store setup

- Create `src/shared/types/scene.ts` with `SceneData` and `SceneChecklistItemData`, cut from `scenesListSlice.ts`. Update all imports; don't re-export them from the slice.
- Move `src/app/backend/*` to `src/services/backend/`. It must import only from `shared`.
- Move `src/app/store/store.ts` to `src/store/store.ts`. The slices stay in `src/app/store/slices/` until iterations 5 and 6.
- Import `RootState` with `import type`.

`seed-images.ts` holds about 34 KB of base64. Move it without reading it.

**Done when:** nothing in `src/services` or `src/shared` imports from `src/app`, and verification passes.

## Iteration 5: audio feature

Move from `src/app/` to `src/features/audio/`:
- `audio-manager/BottomPlayer/BottomPlayer.tsx` and `audio-manager/ModalPlaylist/ModalPlaylist.tsx` → `components/`
- `audio-manager/audio-service.ts` → `services/`
- `store/slices/audioSlice.ts` → `store/`

`audio-service.ts` keeps the current sound in a module-level variable, so it must stay one shared module.

**Done when:** `src/app/audio-manager` is gone and verification passes.

## Iteration 6: scenes feature and thin routes

Move from `src/app/` to `src/features/scenes/`:

| From | To |
|---|---|
| `index.tsx` (`Index`) | `screens/ScenesScreen.tsx` |
| `app.tsx` (`App`) | `components/ScenesBrowser.tsx` |
| `ViewScene/ViewScene.tsx` | `screens/ViewSceneScreen.tsx` |
| `AddSceneForm/AddSceneForm.tsx` | `screens/SceneFormScreen.tsx` |
| `AddSceneForm/SceneChecklist.tsx`, `ScenesList/*`, `ScenesMap/*`, `LoaderIndicator.tsx` | `components/` |
| `store/slices/scenesListSlice.ts` | `store/scenesListSlice.ts` |
| `store/slices/apiSlice.ts` | `store/scenesApi.ts` |

Rename components to match their files. Then create the route files `index.tsx`, `view-scene.tsx` and `scene-form.tsx` in `src/app/`, each one line: `export { default } from '@/features/scenes/screens/…';`

Update route names in `_layout.tsx` and in every `navigation.navigate(...)` call: `ViewScene/ViewScene` → `view-scene`, `AddSceneForm/AddSceneForm` → `scene-form`. Keep the `sceneId` param, screen titles and `navigate("index")`.

The only visible effect is on web: the URLs get shorter, and the accidental routes such as `/LoaderIndicator` disappear.

**Done when:** `src/app` holds only the four files from the target structure, no old route name is left, and verification passes.

## Iteration 7: audio hook

Create `src/features/audio/hooks/useAudioPlayer.ts`, returning `{ isPlaying, soundUri, play(uri), pause }`. Use it in `BottomPlayer` and `ModalPlaylist` in place of their own handlers.

- `play(uri)`: work out `resumePlay = uri === soundUri` first, then dispatch `playAudio(uri)`, then await `playSound(uri, resumePlay)`. `BottomPlayer` always passes the current `soundUri`, so this equals its hardcoded `true`.
- Keep the order: dispatch first, service call second.

**Done when:** no audio component imports `audio-service` or `useDispatch`, and verification passes.

## Iteration 8: scene list and scene view hooks

Create in `src/features/scenes/hooks/`:
- `useLoadScenes`: query and effect from `ScenesScreen`.
- `useRefreshScenes`: lazy query and effect from `ScenesBrowser`.
- `useDeleteScene`: mutation, slice dispatch and error logging from `ScenesListItem`.
- `useSceneChecklist`: checklist state, toggle and save on leaving from `ViewSceneScreen`.

Navigation and menu state stay in the components.

**Fragile behavior; move it exactly as it is:**
- `ScenesBrowser` dispatches an **empty list** when it mounts. Scenes still appear only because the parent `ScenesScreen` effect runs after the child's. Call each hook from the same component as today, keep the effect dependencies, and don't merge the two hooks.
- The checklist toggle **mutates** the item object, and the save on leaving reads an array captured at the first toggle. It sees later toggles only through that mutation. Don't make it immutable, and don't change the `useFocusEffect` dependencies.
- In `ViewSceneScreen`, one effect handles both the missing-scene redirect/title and the checklist reset. If you split it, both parts keep the dependencies `[selectedSceneData, navigation]`.

**Done when:** these components no longer use RTK Query hooks or `useDispatch`, and verification passes, especially ticking two items.

## Iteration 9: scene form hook

Create `src/features/scenes/hooks/useSceneForm.ts` for `SceneFormScreen`: form values, dirty/valid state, text and checklist changes, picking an image from gallery or camera, camera permission request, and submit. The screen keeps layout, image menu state and navigation; the hook gets an `onSaved` callback for `navigation.goBack()`.

- Keep the image settings (`quality: 0.3`, base64, `data:image/jpeg` prefix).
- Keep the conditional `useSelector` and the update call without `.unwrap()`. Both are known flaws and out of scope.
- The menu still closes before the picker opens, and `onSaved` still runs last, after the form reset.
- `SceneChecklist` keeps its local editing state; don't change it.

**Done when:** the screen no longer imports `expo-image-picker` or RTK Query hooks, and verification passes, including adding an image from a file on web. Camera needs a device; if you have none, say it was not checked.

## Iteration 10: color tokens and `design.md`

**Code:** create `src/shared/theme/colors.ts` with tokens named by purpose (for example `overlay`, `onOverlay`, `controlBackground`) for the hardcoded `MD3Colors.*`, `rgba(0, 0, 0, .6)` and `'white'` values in components. Values stay identical.

**Don't pass a `theme` to `PaperProvider`.** Without one, Paper follows the system light/dark setting; a fixed theme would change that.

**Create `docs/design.md`**:
- Visual character in 1–2 sentences: ask the user or mark `TODO`.
- `colors.ts` as the source of truth for custom colors. A full Paper theme with typography and spacing is planned.
- When to use a Paper component and when a custom one.
- Required screen states (loading, empty, error, data), noting that empty and error are not implemented yet.
- Accessibility rules: touch target size, labels on icon buttons, dark mode, font scaling. State the current gaps, such as the always-white playlist modal.

Add to the `CLAUDE.md` map: changing the UI → `docs/design.md`.

**Done when:** no hardcoded colors remain in `src/features`, screens look the same in light and dark mode, and verification passes.

## Iteration 11: `architecture.md` and `decisions.md`

Docs only. Check every statement against the code.

**Create `docs/architecture.md`**: folder layers and their responsibility; the dependency rules above; data flow (screen → hook → RTK Query → backend mock, then copied into `scenesList`; and hook → `audioSlice` + `audio-service`); what goes in Redux (scenes, playback state) and what stays local (forms, menus, selected view); platform differences the code really has.

**Create `docs/decisions.md`**, newest first, 2–3 sentences each: what, why, what was rejected.
- Code grouped by feature in `src/`, not by type: one task loads one folder.
- Mocked in-memory backend instead of the earlier Neurelo REST API (commit `97bab5f`). Ask the user for the reason and the long-term plan, otherwise `TODO`.
- Images stored as base64 inside the scene. The reason is not recorded: ask or `TODO`.

Add to the `CLAUDE.md` map: adding a feature or changing dependencies → `docs/architecture.md`; before replacing a library or pattern → `docs/decisions.md`. Move the 3–5 most important dependency rules into `CLAUDE.md` in one line each and link to the rest.

**Done when:** both files exist and imports in `src/` follow the documented rules.

## Iteration 12: specs for existing features

Docs only.

**Create `docs/specs/scenes.md` and `docs/specs/audio.md`**, named like the feature folders. Each has: Status, Goal, Behavior step by step for the user, Edge cases, Out of scope, Done when (observable results).
- Describe what the app does **now**, read from code and checked in the running app.
- Status is `implemented`, with missing parts listed as planned: volume, player title. The map view gets its own spec in iteration 13.
- List known flaws under Edge cases, including those reported during earlier iterations. Don't fix them.

Add to the `CLAUDE.md` map: changing a feature → `docs/specs/<feature>.md`, then `src/features/<feature>/`.

**Done when:** both specs match the running app.

## Iteration 13: draft specs for planned features, close the refactor

Docs only; implement none of these features.

**Create one short draft per larger planned feature** in `docs/specs/`. The README gives only the line quoted here:

| File | README TODO line | Known today | Questions to leave open |
|---|---|---|---|
| `scenes-map.md` | "map view", "map position properties in DB documents for scenes" | `ScenesMap` is a placeholder behind the map button; scenes have no position field | What is the map background? How is a scene placed and moved? |
| `sound-effects.md` | "separate library for additional sounds", "new form to add sounds (not soundtrack)" | Only one sound can play at a time | Do effects play over the soundtrack? Are they global or per scene? |
| `session-pin.md` | "session PIN code so couple sessions can be saved here" | There is no session concept; all scenes are in one list | Is the PIN an identifier or protection? How are sessions created and switched? |
| `scene-activation.md` | "activate whole scene" | Nothing exists | What does activating do: start music, mark the scene as current, something else? |
| `local-music.md` | "adding music files from phone local storage" | A soundtrack is a URL typed as text | Is the file copied or referenced? What happens on web and other devices? |

- Use the spec format from iteration 12 with status `planned`. Fill in the Goal from the README and what is known today. Behavior, Edge cases and Done when hold open questions marked `TODO`. Out of scope takes the relevant non-goals by linking to `docs/product.md`.
- Don't answer the open questions yourself or propose a technical design. Start each draft with: "Draft. Resolve the TODOs with the user before implementing."
- Smaller items (volume, player title, playing badge, delete confirmation, placeholder image, copy and sort scenes, toasts, error handling, bottom player disabled if no music is playing) stay as single lines in `docs/product.md`. Link the drafts from its planned list.

**Finish `CLAUDE.md`**: add "a spec with status `planned` must have its TODOs resolved with the user before implementation", "don't read unrelated features unless the change affects them". Check that it is under ~100 lines, has no `@path` imports, and that every path exists.

**Delete `docs/refactor-plan.md`** and its line in `CLAUDE.md`. Git history keeps it.

**Done when:** a new agent can get from `CLAUDE.md` to the right spec and feature folder for any task, all five drafts exist with no invented behavior, and the full smoke check passes.

---

## Final verification

- `src/app` holds four route files, and there is no `app/` in the root.
- `npx tsc --noEmit` shows no errors beyond the 7 known ones.
- The smoke check passes on web, plus once on Android or iOS through `npm start`, including camera and audio.
- `package.json` differs from the start only by the removed `reset-project` script.
