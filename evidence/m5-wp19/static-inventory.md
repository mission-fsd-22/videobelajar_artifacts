# WP-19 static-check inventory

- Reviewed code commit: `c150ac8b0e681d00ec62c5b502fe4cf5d2fb11da`.
- Tool versions: Node `v24.19.0`, Prettier `3.10.3`, ESLint `v10.17.0`.
- Formatting configuration: `.prettierrc.json` blob `554f2a3baa531082ce39a2c0710c6643d68749ef`; `.prettierignore` blob `c2b4ee31dfa849d7212078009c2ce0dfaee8b471` at reviewed commit. `npm run format:check` checks `**/*.{js,mjs,cjs,css,html}` and [exits 0](format-check.txt), including every affected file of those types. The pre-existing ignored legacy files remain untouched.
- Lint configuration: `eslint.config.mjs` blob `53ca1eef0c5aa7064bb58f53a73089a10ea8c2ea` at reviewed commit. `npm run lint` runs `eslint .` and [exits 0](lint.txt). This ticket added `tests/m5-wp19.spec.cjs` to the existing Playwright browser-global file list; no severity rule or `--max-warnings 0` was added.
- Affected code/test files: `server/app.mjs`, `server/document-view.mjs`, `server/shared-header.mjs`, `header.js`, `error.css`, `beranda/beranda.js`, `beranda/index.html`, `login/index.html`, `register/index.html`, `tests/m5-wp19.test.mjs`, `tests/m5-wp19.spec.cjs`, `playwright.m5-wp19.config.cjs`, `tests/m5-wp19-map.json`, and `eslint.config.mjs`. JSON is the exact response-map test fixture, outside the formatter's configured extensions.
