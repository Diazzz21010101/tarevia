# AGENTS.md

## Scope and repository shape

This directory contains the active Next.js application at its root. The root `package.json`, `app/`, `components/`, `lib/`, `supabase/`, and `next.config.ts` are the files used by the root build. There is also a nested `tarevia/` directory containing a second, older-looking copy of much of the application. Do not edit the nested copy unless the task explicitly targets it; first verify which directory is being deployed.

The root app has two distinct areas:

- The public/product and authentication site: `app/page.tsx`, `app/como-funciona/`, `app/funciones/`, `app/privacidad/`, `app/terminos/`, `app/login/`, `app/registro/`, and `app/recuperar-contrasena/`.
- The authenticated academic workspace: `app/app/` and `components/app/`, backed by Supabase tables and RLS.
- A private, route-scoped romantic letter experience at `app/luisa/100-dias/`, implemented by `components/luisa/` and styled only by `app/luisa/100-dias/luisa.css`.

The root `app/layout.tsx` loads global styles and metadata. The Luisa route has its own layout and metadata, and imports its own CSS file.

## Commands

Run commands from the repository root, where the active `package.json` is located:

```text
npm install
npm run dev       # Next development server
npm run lint      # TypeScript check: tsc --noEmit
npm run build     # Production Next.js build
npm start         # Serve the production build
```

The README specifies Node.js 20.9 or later. The documented local URL is `http://localhost:3000`. Supabase setup requires `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_SITE_URL` in local configuration. Never put a `service_role` key in browser code or source control.

There are no test files or dedicated test scripts visible in the root configuration. The available verification commands are the TypeScript check and production build. The README notes that a previous dependency installation timed out, so a failed build caused by missing dependencies may require completing `npm install` before diagnosing application code.

## Architecture and data flow

- Next.js App Router is used throughout. Route folders contain `page.tsx`; shared UI is under `components/`.
- Supabase browser access is centralized in `lib/supabase-browser.ts`. Authenticated components obtain the current user and query or mutate the existing academic tables.
- The database migration is `supabase/migrations/001_initial_schema.sql`. The academic feature set uses `tasks`, `evaluations`, `study_sessions`, and `subjects`; the calendar reads those source tables rather than maintaining a separate event copy.
- `components/app/AppShell.tsx` checks the browser session, redirects unauthenticated users to `/login`, and provides the responsive workspace shell. Feature pages under `app/app/` delegate most behavior to `components/app/` managers/views.
- The public site uses shared `SiteHeader`, `SiteFooter`, and auth components. Global styling is in `app/globals.css`; it contains both the public product styles and the authenticated workspace styles.

### Luisa experience control flow

`app/luisa/100-dias/page.tsx` renders `LuisaExperience`. The experience is a seven-scene state machine:

1. `EnvelopeScene`: user opens the envelope.
2. `LetterScene`: progressive admission letter.
3. `RevealScene`: interactive seal-breaking and selection result.
4. `ReasonsScene`: seven individually discoverable reasons, with an open-all action.
5. `BookScene`: interactive book opening and relationship commitments.
6. `AnniversaryScene`: animated count to 100 and the historical date/time.
7. `FinalLetterScene`: progressive final letter signed by Duván, with a show-all and restart action.

`LuisaExperience` owns the current scene, visited/locked scenes, transition veil, focus management, reduced-motion behavior, and scene navigation. `components/luisa/content.ts` is the canonical source for scene labels, relationship copy, date/time, reasons, commitments, and final-letter prose. Preserve `SPECIAL_DATE`, `SPECIAL_TIME`, and `SPECIAL_DATE_TIME` unless the requested change explicitly changes historical data.

Scene transitions are intentionally gated: future scenes remain disabled until reached, and navigation uses delayed transitions plus `window.scrollTo`. Each scene uses `data-autofocus` or an explicit ref so changing scenes announces a new heading to assistive technology.

## Audio behavior and important gotcha

`components/luisa/useSoundscape.ts` currently synthesizes ambient tones, bells, paper/wax/page effects, and noise with the Web Audio API. It does **not** load or play an external music file. The sound button initializes/resumes `AudioContext` only after a user action, then fades the synthesized music/effects in or out. `LuisaExperience` passes `toggleSound` and `playSfx` through all scenes.

The repository root contains a local file named `Harry Potter - Hedwig's Theme (Piano Version).mp3` (approximately 4.5 MB), but there is no root `public/` directory and no observed code path that serves this file. Do not assume the file is authorized or production-ready. If integrating audio, use an explicitly authorized recording and place it at `public/audio/hedwigs-theme.mp3`, then implement playback from a persistent `HTMLAudioElement` or equivalent. Start playback only in the envelope/open interaction handler, do not recreate or restart it when scenes change, and keep pause/mute state persistent for the lifetime of the experience. Keep synthesized effects separate from the music volume. Do not download copyrighted recordings or substitute another track.

## Styling and implementation conventions

- The private experience is namespaced with `.lv-` or `.lv-experience`; keep new selectors route-scoped to avoid affecting the public application.
- `luisa.css` uses CSS custom properties for the experience palette and typography. It already defines a dark candlelit backdrop, parchment colors, gold accents, wine/red accents, serif display typography, ambient particles, responsive breakpoints, and reduced-motion styles. Extend these variables and selectors rather than introducing a separate styling system.
- The experience uses `Cormorant Garamond` and `Caveat` loaded in the route CSS, while the global app uses DM Sans and Manrope. Keep typography changes scoped to the route.
- Existing scene components are client components and use local React state/effects for animations. Follow the existing timer cleanup pattern and honor the `reduced` prop from `useReducedMotion`.
- Interactive visual elements are buttons, not click-only non-semantic containers. Preserve `aria-label`, `aria-expanded`, `aria-current`, live regions, keyboard focus, and reduced-motion behavior when changing them.
- Content is Spanish and uses the existing romantic tone. Keep Luisa and Duván spelling/accents intact, and avoid adding official logos or implying an official Warner Bros. site.
- The global stylesheet is intentionally dense and includes responsive media queries. Read the relevant selector block before changing it; do not reformat the entire file for a local change.

## Non-obvious maintenance rules

- Treat the root app and nested `tarevia/` copy as separate trees. A search result under `tarevia/tarevia/` does not necessarily describe the active root implementation.
- The private letter route has its own metadata and does not use the public product branding. Changes to public `Tarevia` components should not leak into the Luisa experience.
- `visited` and `maxVisited` are separate: `visited` controls which scenes are mounted, while `maxVisited` controls which rail buttons are unlocked. Preserve both when changing navigation.
- Scene components schedule audio effects during animation phases. Clear timers on cleanup and avoid adding effects that fire on every render or every scene navigation.
- The historical relationship timestamp is displayed in `AnniversaryScene`; preserve both the date and `8:26 a. m.` exactly.
- `next.config.ts` currently only disables the powered-by header. Do not alter deployment, environment, Supabase, or domain configuration as part of a visual or scene change.
- No Git metadata was found in the inspected working directory, so repository history, branch state, and commit conventions cannot be inferred locally.

## Recommended change workflow

1. Confirm the working directory and inspect whether the requested file belongs to the root app or nested copy.
2. Search the relevant route/components for existing text, selectors, and audio behavior before editing.
3. Read the target file context and nearby CSS before making a surgical change.
4. Run `npm run lint` immediately after TypeScript/TSX changes, then `npm run build` for production confidence.
5. For visual or interaction work, manually exercise `/luisa/100-dias/` from the envelope through all seven scenes, including keyboard navigation, reduced motion, mobile layout, audio controls, and restart behavior.
6. Avoid unrelated changes to the academic workspace, Supabase migration, environment variables, or deployment configuration.
