# OOP SEE MCQ — 25CSE202

Self-paced Object Oriented Programming (Java) MCQ practice platform built for **25CSE202**, featuring all 150 official questions across five units with instant answer validation, explanations, stratified mixed practice, and persistent progress tracking.

## Features

- **Unit-Wise Practice**: Practice all 30 questions per unit across Units I–V.
- **Mixed Practice (20 Questions)**: Stratified random draw selecting **4 questions from each of the 5 units** (20 total) with shuffled question and option order.
- **Instant Answer Feedback**: Immediate green/red validation, concept explanations, answer locking, and explicit per-question reset.
- **Study Modes**: Practice All (150), Quick Revision, Incorrect Questions Retry, Bookmarks, and Question-Bank Audit Report.
- **Persistence**: Progress, accuracy, bookmarks, and incorrect queue are saved automatically in `localStorage`.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Framer Motion + Lucide React
- Zustand (with `persist` middleware)

## Local Development

```bash
npm install
npm run dev
```

## Typecheck & Production Build

```bash
npm run typecheck
npm run build
```

Output directory: `dist/`
