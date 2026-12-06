# Guided Bio Learning Implementation Plan

> **For agentic workers:** Implement in this session. Keep the existing PWA, progress keys, and GitHub Pages deployment.

**Goal:** Replace quiz-first missions with short guided teaching that makes an unknown concept understandable before practice.

**Architecture:** Keep the existing 43 mission data and progress store. Add a separate teaching-content module keyed by unit and mission index. A three-stage mission shows a tiny concept, a worked example, and then the original task. Wrong answers reveal a specific hint first; the full explanation stays available on request. Add three manipulable visual examples for doubling, DNA pairing, and insulin routing.

**Tech Stack:** Buildless HTML/CSS/JavaScript PWA, existing Supabase sync module, GitHub Pages.

**Constraints:** Short German text, one idea per screen, mobile-first, preserve `bioquest-progress-v1` and Supabase `done` keys, keep offline assets current.

## Tasks

- [x] Create `dist/teach.js` with one worked example and one hint per mission; validate every mission is covered and answers are not used as first hints.
- [x] Replace the mission renderer in `dist/app.js` with concept → worked example → practice stages, accessible navigation, and reason-first feedback. Keep old progress and cloud sync hooks.
- [x] Add interactive visual examples and responsive styles in `dist/teach.css`; update `dist/index.html` and `dist/sw.js`.
- [x] Run content/syntax checks, inspect the app when browser control is available, commit, push, and verify GitHub Pages deployment.
