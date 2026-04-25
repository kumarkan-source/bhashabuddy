# Bhasha Buddies - Next.js Website

A full Next.js website codebase for an Indian language learning product for kids aged 6-10.

## Included

- Marketing homepage
- Interactive demo page
- Pricing page
- About/contact page
- Browser-based speech recognition demo
- Pronunciation scoring helper
- API route stubs for contact and subscription flows
- Tailwind styling

## Languages supported in the demo

- Telugu
- Kannada
- Tamil
- Hindi

## Tech stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React icons

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Production next steps

### 1. Authentication
Add parent login and child profiles using Clerk, Auth0, Supabase Auth, or NextAuth.

### 2. Subscriptions
Replace the `/api/subscribe` stub with Stripe for web billing, or RevenueCat if you want shared entitlements with future mobile apps.

### 3. Pronunciation engine
The current demo uses browser speech recognition and text similarity scoring. Replace it with a dedicated speech/pronunciation service for reliable feedback across browsers and devices.

### 4. CMS and lesson management
Move lesson content into a CMS or database so non-developers can manage language tracks, stories, and activities.

### 5. Analytics
Add product analytics, conversion tracking, and event logging.

## Deployment

This project is ready to deploy on Vercel.

```bash
npm run build
npm run start
```

## Suggested production improvements

- Add proper metadata and SEO assets
- Add a real logo and illustrations
- Add email capture and CRM integration
- Add child-safe privacy and consent flows
- Add a real billing flow
- Add a real pronunciation scoring backend
