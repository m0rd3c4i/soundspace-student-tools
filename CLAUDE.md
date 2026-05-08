# Soundspace Student Tools

## What this is
A collection of single-file browser-based music practice tools for students. Each tool is one self-contained HTML file — open it directly in a browser, no server or build step required.

## Core philosophy (read before making changes)
- **No frameworks, no bundlers, no build pipeline inside the tools.** Each `index.html` contains all CSS and JavaScript inline. This is intentional: a student or collaborator should be able to open the file, read it, and understand roughly what's happening without knowing any toolchain.
- **Don't convert tools to multi-file projects** or introduce npm dependencies into the HTML files themselves.
- The code style is intentionally approachable over architecturally "correct". Prefer clarity.

## Repository structure
```
soundspace-student-tools/
├── CLAUDE.md                          ← you are here
├── package.json                       ← npm workspace root (test infrastructure only)
├── .gitignore
├── README.md
├── practice/
│   ├── rhythm-calculator/
│   │   ├── index.html                 ← the tool (self-contained, edit this)
│   │   ├── package.json               ← Playwright test deps (don't add runtime deps here)
│   │   ├── playwright.config.js
│   │   └── tests/
│   │       └── rhythm.spec.js
│   ├── chord-identifier/
│   │   └── index.html
│   └── fretboard-map/
│       └── index.html
└── reference/                         ← static reference charts, no interactivity
```

## Running tests
```bash
# First-time setup
npm install
npx playwright install chromium --only-shell   # downloads test browser

# Run all tests (from repo root)
npm test

# Run just the rhythm calculator tests
cd practice/rhythm-calculator
npx playwright test

# Interactive test UI (great for debugging)
npx playwright test --ui
```

## Adding tests for a new tool
1. Copy `practice/rhythm-calculator/package.json` and `playwright.config.js` into `practice/<tool-name>/`
2. Update the `name` field in the new `package.json`
3. Add `"practice/<tool-name>"` to the `workspaces` array in the root `package.json`
4. Create `practice/<tool-name>/tests/<tool>.spec.js`
5. Run `npm install` from the root to link the new workspace

## Adding a new tool
Create `practice/<tool-name>/index.html`. That's it — no other files are required unless you're adding tests.

## Notes for AI models editing this repo
- When you change behavior in a tool's JavaScript, check `tests/` for tests that cover that behavior and update them if needed.
- When you add a new user-facing feature, consider adding a test that describes it in plain terms (click X, expect Y).
- The `node_modules/` at root and inside workspaces is test infrastructure — it has no effect on how the tools run in a browser.
- If you're unsure whether a change is in scope, err toward keeping tools as single HTML files and ask the maintainer.
- GitHub Actions CI is not yet configured — tests are run locally for now. See open issues/PRs for status.
