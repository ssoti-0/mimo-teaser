# mimo — early-access teaser (design skeleton)

## What this is
A single-screen pre-launch teaser page. A visitor reads a short mood line and joins an early-access list. That is the entire scope.

## Hard rules
- VIBE ONLY. No product specifics anywhere. Do not describe, name, or hint at what the product does — no features, no category claims, no pricing, no comparisons.
- This skeleton is intentionally unstyled. The design team owns ALL visuals (color, type, layout, motion, imagery). Do not add a finished look.
- Keep structure semantic and accessible. Make visual decisions only via the design-tokens file.

## The one screen (fixed structure)
1. Wordmark (placeholder text: "mimo")
2. Mood line — short, evocative, no product specifics (clearly-marked placeholder copy)
3. Form with exactly three inputs:
   - Email (required)
   - "What stage are you in?" — select: Expecting / New parent / Just curious
   - "How did you hear about us?" — select: Instagram / TikTok / A friend / Other
4. Submit button → quiet success state ("You're on the list")
5. Minimal footer: placeholder contact email + placeholder social handles

## Form
- Client-side validation only.
- The data destination is NOT wired. Leave a clearly-commented `// TODO: connect email/data destination here` in the submit handler and just reveal the success state for now. Do not invent an endpoint.

## Design tokens
- All brand-able values (colors, fonts, spacing, radius) live as placeholder slots in the global stylesheet via Tailwind's `@theme`, each with a comment telling the design team to set it. Never hardcode brand colors/fonts elsewhere — reference tokens only.

## Where things live
- Design tokens (global stylesheet with the `@theme` block): `src/styles/global.css`
- Main page: `src/pages/index.astro`
- Privacy stub page: `src/pages/privacy.astro`
- Cookies stub page: `src/pages/cookies.astro`

## Out of scope (do not add)
- Any product description, pricing, strategy, analytics, extra pages, or copy beyond placeholders.
