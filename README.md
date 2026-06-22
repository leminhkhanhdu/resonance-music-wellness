# Resonance

Resonance is a high-fidelity frontend prototype for a fictional music wellness platform. The product helps users improve focus, relaxation, sleep, emotional balance, and daily mindfulness through guided sound sessions, mood-based recommendations, wellness routines, and progress tracking.

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- lucide-react
- Framer Motion
- Local mock data

## Feature Overview

- Premium dark-first wellness interface with soft gradients, glass surfaces, and responsive layouts
- Visual-only sign-in and sign-up flows
- Four-step onboarding for mood, wellness goals, and music preferences
- Dashboard with daily recommendations, routine milestones, and wellness insights
- Recommended session library with category filters and an empty saved-state view
- Session detail pages with benefits, mood tags, sound palette, session info, and related sessions
- Visual audio player UI with controls, progress slider, waveform, mood tags, and related sessions
- Dedicated routine, focus mode, sleep mode, mood check-in, progress, profile, and pricing experiences
- Interactive selected states for onboarding choices, mood check-ins, profile preferences, and pricing plans

## Routes

- `/` — Landing page
- `/sign-in` — Sign in screen
- `/sign-up` — Sign up screen
- `/onboarding/welcome` — Onboarding welcome
- `/onboarding/mood` — Onboarding mood selection
- `/onboarding/goals` — Onboarding wellness goals
- `/onboarding/preferences` — Onboarding music preferences
- `/dashboard` — Main dashboard
- `/sessions` — Recommended sessions
- `/sessions/[id]` — Session detail page
- `/player/[id]` — Visual audio player UI
- `/routine` — Daily routine page
- `/focus` — Focus mode page
- `/sleep` — Sleep mode page
- `/mood` — Mood check-in page
- `/progress` — Progress insights page
- `/profile` — Profile and settings page
- `/pricing` — Subscription and pricing page

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in a browser.

## Verification

```bash
npm run build
```

## Deployment

Resonance is ready for Vercel deployment.

1. Import the repository into Vercel.
2. Keep the default Next.js settings.
3. Deploy the project.

No environment variables, backend services, databases, payment services, or external APIs are required.
