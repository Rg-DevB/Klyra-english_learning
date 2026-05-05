# Klyra

A personal English learning journal built with Next.js. Store vocabulary, phrases, and grammar rules — then review them with a spaced repetition algorithm that schedules the right words at the right time.

![Next.js](https://img.shields.io/badge/Next.js_15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

---

## Features

- **Vocabulary** — Add words with meaning, example, translation, pronunciation, and tags
- **Phrases** — Store idioms, phrasal verbs, and expressions with real-life context
- **Grammar** — Save rules with structured explanations and examples
- **Review** — Flashcard sessions powered by the SM-2 spaced repetition algorithm
- **Dashboard** — Daily stats, streak tracking, and activity overview
- **Auth** — Google OAuth, all data scoped to your account

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | PostgreSQL via [Neon](https://neon.tech) |
| ORM | Prisma |
| Auth | Auth.js v5 (Google OAuth) |
| Validation | Zod |

## Getting Started

**Prerequisites:** Node.js 18+, a [Neon](https://neon.tech) database, and a [Google OAuth](https://console.cloud.google.com) app.

```bash
# 1. Clone and install
git clone https://github.com/Rg-DevB/Klyra.git
cd Klyra
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Fill in DATABASE_URL, AUTH_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET

# 3. Set up the database
npx prisma generate
npx prisma db push

# 4. (Optional) Seed with sample data
npx prisma db seed

# 5. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

```env
DATABASE_URL=           # Neon PostgreSQL connection string (pooled)
DIRECT_DATABASE_URL=    # Neon PostgreSQL connection string (direct, for migrations)
AUTH_SECRET=            # Run: npx auth secret
GOOGLE_CLIENT_ID=       # From Google Cloud Console
GOOGLE_CLIENT_SECRET=   # From Google Cloud Console
NEXTAUTH_URL=           # http://localhost:3000 in development
```

See `.env.example` for the full template.

## Project Structure

```
├── app/
│   ├── api/                  # REST API routes (words, phrases, grammar, review, stats)
│   ├── auth/                 # Sign-in and error pages
│   ├── vocabulary/           # List and detail pages
│   ├── phrases/
│   ├── grammar/
│   └── review/
├── components/
│   ├── ui/                   # Button, Modal, Badge, FormFields, Skeleton, CardMenu...
│   ├── layout/               # Sidebar, PageWrapper
│   ├── dashboard/            # StatCard, ActivityChart, StreakCalendar
│   ├── vocabulary/           # WordCard, AddWordModal, EditWordModal
│   ├── phrases/              # PhraseCard, AddPhraseModal, EditPhraseModal
│   ├── grammar/              # GrammarCard
│   └── review/               # Flashcard, SessionComplete
├── lib/
│   ├── sm2.ts                # SM-2 spaced repetition algorithm
│   ├── api-client.ts         # Typed client for all API routes
│   ├── auth.ts               # Auth.js configuration
│   ├── db.ts                 # Prisma singleton
│   ├── validations.ts        # Zod schemas
│   └── actions.ts            # Server Actions
└── prisma/
    └── schema.prisma         # Database schema
```

## API Reference

All endpoints require authentication.

```
GET    /api/words               List words (search, filter, sort, paginate)
POST   /api/words               Create word
GET    /api/words/:id           Get word
PUT    /api/words/:id           Update word
DELETE /api/words/:id           Delete word

GET    /api/phrases             List phrases
POST   /api/phrases             Create phrase
PUT    /api/phrases/:id         Update phrase
DELETE /api/phrases/:id         Delete phrase

GET    /api/grammar             List grammar rules
POST   /api/grammar             Create rule
PUT    /api/grammar/:id         Update rule
DELETE /api/grammar/:id         Delete rule

GET    /api/review?filter=all   SM-2 review queue (items due today)
POST   /api/review              Submit answer → update SM-2 state

GET    /api/stats               Dashboard statistics
```

## Spaced Repetition (SM-2)

Reviews are scheduled using the [SuperMemo SM-2 algorithm](https://www.supermemo.com/en/blog/application-of-a-computer-to-improve-the-results-obtained-in-working-with-the-supermemo-method). After each flashcard, you rate your recall:

| Rating | Next review | Effect on interval |
|---|---|---|
| Hard | Tomorrow | Resets to day 1 |
| Medium | ~3 days | Grows slowly |
| Easy | 7+ days | Grows by Easiness Factor |

Items only appear when `nextReviewAt ≤ today`, keeping sessions short and focused.

## Deployment

```bash
# Deploy to Vercel
vercel --prod

# Add your environment variables in Vercel → Settings → Environment Variables
# Then push the schema to your production database
npx prisma db push
```

Add your production URL to the Google OAuth authorized redirect URIs:
`https://yourdomain.com/api/auth/callback/google`
