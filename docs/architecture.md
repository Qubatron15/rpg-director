# Architecture

## Layers

All code is in `src/`:

| Folder | Responsibility |
|---|---|
| `app/` | Expo Router. Route files only re-export a screen; `_layout.tsx` sets up the providers and the navigation stack. |
| `features/<feature>/` | Everything one feature needs: `screens/`, `components/`, `hooks/`, `store/` and, for device APIs, `services/`. Create only the folders the feature uses. |
| `services/` | Access to data outside the app, used by features. Today only the mocked backend. |
| `shared/` | Types, theme and small pure helpers used by more than one layer or feature. No app logic. |
| `store/store.ts` | Combines the feature reducers into one Redux store. |

## Dependency rules

1. Imports go one way: `app` → `features` → `services` → `shared`. Never the other way.
2. `store/store.ts` imports the feature reducers, and only `app/_layout.tsx` imports the store itself. Features import only types from it: `import type { RootState }`.
3. Between features, only two imports are allowed. `scenes` may import `BottomPlayer` from `audio`. `audio` may import from `scenes/store`, to build the playlist.
4. Components and screens call services, send requests and dispatch actions only through hooks. They may read the store directly with `useSelector`.
5. Import with `@/…` (= `src/…`) across folders, and with relative paths inside one feature.

Agree on any new import between features with the user, and add it to rule 3.

## Data flow

**Scenes:** screen or component → hook → RTK Query (`scenesApi.ts`) → `backend-service.ts`.

- Loaded scenes are then copied into the `scenesList` slice by `useLoadScenes` and `useRefreshScenes`. The UI reads scenes from the slice, not from the RTK Query cache. Only the check for an empty list (`useHasNoScenes`) reads the cache, because the slice is also empty after a failed load.
- Every add, update or delete invalidates the `Scenes` tag. RTK Query then loads the whole list again, and the hooks copy it again.
- The API slice is still called `mongoDbApi`, a name from before the mock.

**Audio:** component → `useAudioPlayer` → `audioSlice` and `audio-service.ts`.

- The slice holds what the UI shows: the current URL and whether it is playing. The hook updates it first, then calls the service.
- The service holds the `expo-audio` player in a module-level variable and releases it before creating the next one, so only one track can be loaded at a time.

## State

| Kept in | What |
|---|---|
| Redux | Scenes, playback state, request state (RTK Query) |
| Local component or hook state | Form values, open menus and modals, the selected list/tiles/map view, checklist ticks until the user leaves the scene view |

Put state in Redux only when more than one screen or feature needs it.

## Platform differences

There are no platform-specific files, and the only `Platform` checks are the audio settings in `audio-service.ts`. The same code behaves differently on web because of the libraries:

- `Alert.alert` does nothing. Don't rely on it for messages the user must see.
- Camera permission always counts as granted.
- Picking an image opens the browser's file input, also for "From camera". The `quality` setting is ignored, so images keep their full size.
