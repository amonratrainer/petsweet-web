# Copilot instructions for PetSweetWeb

## Project and commands

- This is an Angular 22 standalone application using TypeScript 6, npm, Tailwind CSS 4 through PostCSS, and Angular SSR.
- Install dependencies with `npm ci` (use `npm install` only when intentionally changing dependencies).
- Start the development server: `npm start` (`ng serve`). It is available at `http://localhost:4200/`.
- Create a production SSR build: `npm run build` (`ng build`).
- Build for development with source maps: `npm run watch` (`ng build --watch --configuration development`).
- Run the generated SSR server after building: `npm run serve:ssr:PetSweetWeb` (listens on `PORT`, otherwise `http://localhost:4000`).
- Run the full unit-test suite: `npm test` (`ng test`, Vitest-based).
- This workspace does not currently expose an `angular.json` test target or a single-file test script; adding or configuring test targets is required before documenting a reliable single-test command.
- There is no configured lint script or lint target yet. Use `npx prettier --write <files>` for formatting when editing supported source files.
- Angular schematics are available through `npx ng generate`.

## Architecture

- `src/main.ts` bootstraps the standalone `App` component with `appConfig`.
- `src/app/app.ts` is the root standalone component. `src/app/app.html` is its external template and `src/app/app.routes.ts` owns browser routes.
- Browser providers live in `src/app/app.config.ts`: router and client hydration. `provideRouter` is the integration point for application routes.
- Server bootstrap is split from the browser bootstrap:
  - `src/main.server.ts` bootstraps the app with the server configuration.
  - `src/app/app.config.server.ts` merges browser providers with `provideServerRendering` and server routes.
  - `src/app/app.routes.server.ts` currently maps every route to `RenderMode.Prerender`.
- `src/server.ts` creates the Express SSR server. It serves `dist/PetSweetWeb/browser` and delegates unmatched requests to `AngularNodeAppEngine`. Express API endpoints can be added before the catch-all Angular request handler.
- `angular.json` defines the `PetSweetWeb` application, SSR output mode, the production/development build configurations, assets from `public/`, and global styles from `src/styles.css`.
- `dist/PetSweetWeb/` is generated output and should not be edited directly.

## Repository conventions

- Prefer standalone Angular components and providers; do not introduce NgModules unless SSR or an external dependency specifically requires them.
- Register components, directives, and pipes in the standalone component's `imports` array.
- Put application route definitions in `src/app/app.routes.ts` and SSR render-mode overrides in `src/app/app.routes.server.ts`.
- Keep browser/server provider differences in `app.config.ts` and `app.config.server.ts` respectively; merge server-only providers rather than duplicating browser providers.
- The Angular schematics default to standalone components and skip tests. Unit specs belong in `src/**/*.spec.ts` or `src/**/*.test.ts` and use the Vitest globals declared in `tsconfig.spec.json`.
- Application TypeScript excludes `*.spec.ts` and is compiled from `src/**/*.ts`; test compilation is configured separately by `tsconfig.spec.json`.
- Use two-space indentation and single quotes in TypeScript. Prettier treats HTML as Angular templates and is configured with a 100-column print width.
- Global styles are in `src/styles.css`; Tailwind is loaded with `@import 'tailwindcss'` and processed by `.postcssrc.json`.
