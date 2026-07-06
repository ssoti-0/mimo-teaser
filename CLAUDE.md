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
- Client-side validation only.
- The data destination is not wired yet.
- Do not invent an endpoint. Keep the success state local until a backend or form provider is chosen.
