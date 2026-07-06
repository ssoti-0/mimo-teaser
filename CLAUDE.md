# mīmo — teaser landing page

## What this is
An Astro/Tailwind teaser landing page for mīmo. The current direction is a warm, premium, camera-free baby-room companion page with an immersive nursery hero, product intro, care/privacy sections, and an early access waitlist.

## Current product/copy rules
- mīmo is camera-free and contact-free.
- Do not imply diagnosis, prediction, medical monitoring, or safety guarantees.
- Keep copy plain and direct. Avoid poetic filler.
- Hardware is early design direction, not final hardware.
- Preserve the calm, warm, premium, parental tone.

## Implementation notes
- Main page: `src/pages/index.astro`
- Shared styles/tokens: `src/styles/global.css`
- Hero image: `public/photos/mimo-nursery-vertical.webp`
- Fonts: `public/fonts/`
- Privacy and cookies pages are placeholders and should remain simple until legal copy exists.

## Form
- Client-side validation, then a direct Firestore write (lazy-loaded firebase-firestore-lite from gstatic CDN, only on submit — keeps the page light). No server. See `WAITLIST_SETUP.md`.
- All enforcement lives in `firestore.rules`: create-only, no client reads, email == doc ID (duplicate-proof), format validation, server timestamp. Never loosen these rules without a security review.
- Config via `PUBLIC_FIREBASE_API_KEY` + `PUBLIC_FIREBASE_PROJECT_ID` (`.env.example`). If unset or the write fails, the form shows an error with a mailto fallback — it never fakes success. A resubmitted email gets permission-denied from the create-only rules; the client treats that as "already signed up" (success).
- Spam protection: hidden `company` honeypot field client-side, rules validation server-side.
- Stored data stays minimal by design: email, timestamp, source. Never add IP or user agent without updating the privacy page.
