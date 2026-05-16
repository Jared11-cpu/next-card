# Next Card

Next Card is a demo-ready Web MVP for turning messy goals, assignment notices, and timetable inputs into timed task-card decks.

The app uses a calm card workflow:

```text
input -> AI-style plan options -> task flow -> deck cover -> swipe task cards -> proof records
```

## Features

- `input / deck / proof` top modes
- Floema-like editorial input page and animated submenu
- Mock AI planning with three execution options
- Card-pack deck library and single-card execution surface
- Task-card time UI with calm, warm, hot, burning, and expired states
- Freeze/reschedule and reward-card proof records
- Local Zustand state with localStorage persistence

## Tech

- Next.js App Router
- TypeScript
- Tailwind CSS
- Zustand
- Framer Motion
- Lucide React

## Run Locally

```bash
pnpm install
pnpm dev
```

Open:

```text
http://localhost:3000
```

On this Windows/Codex desktop environment, if `pnpm` or `node` is not available from PATH, run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/start-dev.ps1
```

The script downloads a standalone pnpm if needed, repairs the local node shim, clears stale `.next` dev cache, and starts the app on port `3000`.

## Verify

```bash
pnpm lint
pnpm build
```

## Notes

This MVP intentionally uses mock AI, mock OCR, and local state. It does not connect real OCR, OpenAI API, auth, backend, calendar sync, or notifications yet.
