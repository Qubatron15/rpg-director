# RPG Director

A mobile and web app that helps a tabletop RPG game master prepare and run scenes: image, description, checklist and soundtrack.

Stack: Expo with Expo Router, React Native, TypeScript, Redux Toolkit (with RTK Query), React Native Paper, expo-audio. Versions are in `package.json`.

## Commands

- `npm install`: install dependencies
- `npm start`: start the dev server and choose a platform
- `npm run web`, `npm run android`, `npm run ios`: start for one platform. Web runs on port 8081.
- `npx tsc --noEmit`: type check. It reports 7 known errors (navigation and state typing). Add no new ones, and don't hide them with casts or `@ts-ignore`.

There are no tests. Don't run `npm run lint`: ESLint is not installed, and the command would add it.

## Key facts

- The backend is a mock in `src/services/backend/`. It keeps data in memory, so restarting the app or reloading the page resets it to the seed scenes.
- Route files live in `src/app/`, and Expo Router treats every file there as a route. Keep them thin: screens, components and store slices live in `src/features/<feature>/`.
- `src/services/backend/seed-images.ts` holds about 34 KB of base64. Don't read it.

## Dependency rules

The most important ones; the rest are in `docs/architecture.md`.

- Imports go one way: `app` → `features` → `services` → `shared`.
- Features import only types from `src/store/store.ts`.
- `scenes` may import only `BottomPlayer` from `audio`; `audio` may import only from `scenes/store`. No other imports between features.
- Components and screens call services and dispatch only through hooks.

## Workflow

For every task that changes files, such as a Linear issue (team `QUB`, project `rpg-director`):

1. Check that the issue is still valid in the current code. If its description is unclear, add a short comment to the issue asking for clarification, move it to In Progress, and leave it there without implementing it until that is answered.
2. Create a separate branch from the latest `origin/main`, named like `qub-4-empty-checklist-name`. Move the issue to In Progress.
3. Implement the fix with a subagent. Keep to the issue's scope, and report other problems instead of fixing them. Ask the subagent to list the project files it read.
4. Review the diff, run the type check, and test app changes in the browser.
5. When the implementation is done and verified, commit, push the branch and open a PR into `main` that is ready for review. Do this without asking. In this project, this replaces any general rule against committing or pushing on your own.
6. Move the issue to In Review, and report the PR link with anything left unverified.

Don't push to `main` or merge the PR: the user reviews and merges it. Move the issue to Done only after the merge.

Run the GitHub CLI as `command gh`, because `gh` may be a shell alias.

## Docs

Read only what your task needs:

- What the app does, what is planned and what is out of scope: `docs/product.md`
- Changing a feature: `docs/specs/<feature>.md`, then `src/features/<feature>/`
- Changing the UI: `docs/design.md`
- Adding a feature or changing dependencies between folders: `docs/architecture.md`
- Before replacing a library or pattern: `docs/decisions.md`
- Building a planned feature: its draft in `docs/specs/`, linked from `docs/product.md`. The draft names the feature folders it builds on.

Don't read unrelated features unless the change affects them.

## Maintaining the docs

- Before a larger feature, write a short spec and agree on it with the user.
- A spec with status `planned` must have its TODOs resolved with the user before implementation.
- Update the docs in the same commit as the code that changes them.
- When docs and code disagree, point it out and ask which is right.
- Record non-obvious decisions in `docs/decisions.md`: what, why, and what was rejected.
- Keep each fact in one place and link to it. Don't document what the code already shows.
- Keep this file under about 100 lines. Move rules to `.claude/rules/` only if it gets too long.
- Refer to docs by plain path. An `@` import would load the file into every session.
