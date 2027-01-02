# Design

**Visual character:** `TODO`: not decided yet. Ask the user before making larger visual changes.

## Colors and theme

- Custom colors live in `src/shared/theme/colors.ts`, named by purpose. Don't hardcode colors in components, and don't use `MD3Colors` outside that file.
- Reuse a token only for the same purpose. If the purpose is new, add a token, even if the value repeats.
- Everything else uses the default Paper theme, which follows the system light/dark setting. Don't pass a fixed `theme` to `PaperProvider`: it would switch that off.
- The navigation header and screen background use the same Paper colors: `src/app/_layout.tsx` builds the navigation themes from the Paper ones and picks the one matching Paper's current mode. On web it renders the screens only in the browser, because the prerendered HTML is always light and would keep those colors in dark mode.
- Planned: a full Paper theme with colors, typography and spacing. Until then, use the Paper `variant` for text instead of setting font sizes.

## Components

- Use a React Native Paper component when one fits: buttons, inputs, chips, menus, dialogs, text, surfaces.
- Build a custom component when Paper has none, or when the same combination of Paper components is needed in more than one place. Build it from Paper components, so that it follows the theme.
- Use plain React Native for layout, scrolling and images.

## Screen states

Every screen or list that shows loaded data needs all four:

| State | Expected | Today |
|---|---|---|
| Loading | Spinner on first load, progress bar at the top for later requests | Implemented |
| Empty | Short text saying what is missing and how to add it | Implemented for the scene list |
| Error | Message for the user and a way to retry | Not implemented: errors reach the console at most |
| Data | The content | Implemented |

## Accessibility

Rules for new and changed UI:

- Touch targets are at least 48 × 48, counting `hitSlop`.
- Every button with only an icon has an `accessibilityLabel`.
- Text is readable in both light and dark mode. Check both.
- Text can grow with the system font size: no fixed heights around text, and no `allowFontScaling={false}`.

Current gaps:

- These icon buttons have no `accessibilityLabel`: all buttons of the bottom player, and in the scene form the add image button and the checklist's plus and check buttons.
- Checklist chips are 32 high.
- Larger system font sizes have not been checked.
