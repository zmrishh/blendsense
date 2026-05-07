# BlendSense AI

AI-powered makeup analysis and beauty feedback platform. Upload a selfie and receive professional, technique-focused feedback on your makeup application — powered by GPT-4o Vision.

## Stack

- **Framework**: Next.js 15 App Router (TypeScript)
- **UI**: TailwindCSS + shadcn/ui + Framer Motion
- **AI**: OpenAI GPT-4o Vision
- **Auth**: Clerk
- **Database**: Supabase (PostgreSQL)
- **Image Storage**: Cloudinary
- **Deployment**: Vercel

## Features

- Selfie upload (drag & drop or camera capture)
- AI makeup analysis: blending, symmetry, precision, contour, lighting compatibility
- Detailed per-region scores with heatmap overlay
- Lighting simulation (daylight, iPhone flash, warm indoor, nightclub)
- Creator Mode: ring-light optimization, camera-readiness score
- Analysis history dashboard
- Retro catalog design system (Y2K / Apple Store 1997 aesthetic)

## Getting Started

```bash
npm install
cp .env.example .env.local
# Fill in your API keys in .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

See `.env.example` for all required variables:

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key |
| `CLERK_SECRET_KEY` | Clerk secret key (server-side only) |
| `OPENAI_API_KEY` | OpenAI API key |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret (server-side only) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-side only) |

## Database

Run `supabase/schema.sql` against your Supabase project to create the required tables, RLS policies, and indexes.

## Ethical Principles

BlendSense AI **never** rates attractiveness, compares users, or produces harmful commentary. All feedback is technique-focused, inclusive, and professionally toned.

## License

MIT
