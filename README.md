# Consistency.AI — Landing Page

A responsive, animated landing page for **Consistency.AI**, a structured coding program designed to take learners through 12 weeks (84 days) of Python fundamentals before transitioning into Data Structures & Algorithms (DSA) in Week 13.

## Highlights

- **Interactive 12-Week Roadmap:** Phase-by-phase Python curriculum synced with a live 12×7 (84-day) progress grid, plus a Phase 02 DSA transition overview.
- **Custom Motion & Micro-interactions:** Scroll-linked progress bar, 3D-tilting spotlight cards, typed terminal preview (`day_84.py`), and a topic marquee—all respecting `prefers-reduced-motion`.
- **Weekly Schedule & FAQ:** Clear 7-day breakdown (Mon–Fri coding, Saturday interview prep, Sunday aptitude) and an accessible FAQ accordion.
- **Validated Registration Form:** Client-side validation for name, email, and phone number with inline error feedback, focus management, and a confirmation state.
- **Accessibility & Security:** Includes a skip-to-content link, semantic landmarks, ARIA states, and security headers configured in `next.config.mjs`.

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4, `tw-animate-css`, `shadcn/tailwind.css`
- **Animations & Icons:** `motion` (`motion/react`), `lucide-react`
- **Analytics:** `@vercel/analytics` (production)
- **Package Manager:** `pnpm`

## Project Structure

```text
app/          # App Router layout, global styles/tokens, and main landing page
components/   # Modular page sections (Hero, Roadmap, Schedule, Registration, FAQ, etc.) & motion helpers
lib/          # Navigation config and class-merging utility
public/       # App icons and static assets
```

## Getting Started

```bash
# Install dependencies
pnpm install

# Run the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Production Build

```bash
pnpm build
pnpm start
```

> **Note:** The registration form currently validates and handles submissions in client state without a backend API endpoint.
