# AI Reps

AI Reps is a mobile-first MVP for a Duolingo-meets-training-club AI learning app for busy millennial parents.

The core promise:

> Learn AI in 10 minutes a day by fixing one real thing in your actual life.

## What is in this MVP

- Next.js app structure
- Searchable prompt library
- Interactive prompt exercises
- AI coach chatbot with light dad humor
- Backend-ready API routes for OpenAI and Supabase
- Mobile-first design

## Run locally

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env.example .env.local
```

Add your keys to `.env.local`, then run:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Deploy

Deploy on Vercel and add the same environment variables:

```text
OPENAI_API_KEY
OPENAI_MODEL
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
```

The static `index.html` prototype is still present as an older fallback, but the main app now runs through Next.js.
