# Waitlist setup — Firestore, free Spark plan, no card

The form writes signups directly to a Firestore `waitlist` collection.
There is no server: `firestore.rules` does all the enforcement (create-only,
email-format-checked, duplicate-proof, no client reads). Region
`europe-west3` (Frankfurt) for EU data residency, matching the Tech Spec.

## One-time setup (~5 min)

1. **Firestore database.** Firebase console → your project →
   Build → **Firestore Database** → Create database → location
   **europe-west3** (cannot be changed later) → production mode.
2. **Web app config.** Project Overview → **Add app** → Web (`</>`) →
   nickname "teaser", skip hosting. From the config snippet copy
   `apiKey` and `projectId`. These are public identifiers, not secrets —
   the rules guard the data.
3. **Deploy the rules** (this is what actually secures the database):
   ```sh
   firebase login          # once
   firebase use --add      # pick the project
   firebase deploy --only firestore:rules
   ```
4. **Wire the site.** Copy `.env.example` to `.env` and fill in the two
   values; add the same two variables in your hosting provider's
   environment settings. Until they're set, the form fails visibly with a
   mailto fallback — it never fakes success.

## Reading the signups

Firebase console → Firestore → `waitlist`. One doc per email (the doc ID
*is* the email). Fields: `email`, `createdAt`, `source`.

## Deleting someone (GDPR request)

Find the doc by its ID (the email address), delete it. Done.

## Spam

A honeypot field catches naive bots client-side; the rules reject
malformed writes server-side. A determined bot could still insert
valid-looking emails — at waitlist stakes that's a filtering nuisance,
not a risk. The Spark free tier (20K writes/day) is a natural ceiling.
If it ever becomes a problem, add Firebase App Check or move to the
Cloud Function approach (in git history, commit e66cd31).

## Costs

€0. Spark plan free tier: 20K writes/day, 1 GiB storage. A waitlist
won't get near either.
