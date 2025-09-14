# Minimal repro: node:test + @tiptap/html generateJSON + jsdom

This project shows a minimal reproduction where `generateJSON` from `@tiptap/html` is used inside a function. `jsdom` is initialized in `setup.mjs`. Tests use `node:test` and are run with `tsx` so TypeScript files can be executed directly.

How to run

1. Install deps:

```powershell
npm install
```

2. Run tests:

```powershell
npm test
```
