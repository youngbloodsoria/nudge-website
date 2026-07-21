# Nudge Advisors Website

A Vercel-ready Next.js homepage for Nudge Advisors.

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Check

```bash
npm run lint
npm run build
```

## Deployment

Connect this folder to GitHub, then import the repository into Vercel. The default Vercel settings for a Next.js project are sufficient:

- Build command: `npm run build`
- Install command: `npm install`
- Output: managed by Next.js

## Notes

- Existing logo assets in `assets/` are imported directly and left untouched.
- The contact form currently uses a local mock submission state.
- `hello@nudge.team` is a temporary contact email placeholder until the production company email is supplied.
