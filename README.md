# Revolte website

A static product landing page built with Vite and vanilla JavaScript. Workflow Studio shows illustrative examples only. No backend, accounts, or environment variables are needed for local development.

## Local development

Use Node.js 22.13+ within Node 22, or Node.js 24+, with npm.

```sh
npm ci
npm run dev
```

Vite serves the development site on port 3000. To serve a production build locally, run `npm run build` followed by `npm start`. For a hosted Revolte preview, use the Preview tab.

## Checks

```sh
npm run format:check
npm run lint
npm test
npm run build
```

`npm test` uses Node's built-in test runner. The production build for static hosting is written to `dist/`.
