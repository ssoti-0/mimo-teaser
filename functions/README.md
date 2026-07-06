# Waitlist backend — deploy guide

One HTTPS Cloud Function (`waitlist`) that writes signups to a Firestore
`waitlist` collection. Region `europe-west3` (Frankfurt), matching the
product backend in the Tech Spec.

## One-time setup (~5 min)

1. **Firebase project.** Reuse the mīmo GCP project or create one at
   https://console.firebase.google.com. In the console, create a
   **Firestore database** and pick location **europe-west3**. Choose
   *production mode* (locked rules — the repo's `firestore.rules` keeps it
   that way; the function uses the Admin SDK and is unaffected).
2. **CLI.**
   ```sh
   npm install -g firebase-tools
   firebase login
   firebase use --add   # pick the project, alias "default"
   ```
3. **Deploy.**
   ```sh
   cd functions && npm install && cd ..
   firebase deploy --only functions,firestore:rules
   ```
   The CLI prints the function URL, e.g.
   `https://waitlist-xxxxxxxx-ey.a.run.app` or
   `https://europe-west3-<project>.cloudfunctions.net/waitlist`.
4. **Wire the site.** Put that URL in `.env` (see `.env.example`) as
   `PUBLIC_WAITLIST_ENDPOINT`, add the same variable in your hosting
   provider's environment settings, and rebuild. Until it's set, the form
   fails visibly with a mailto fallback — it never fakes success.

## Reading the signups

Firebase console → Firestore → `waitlist` collection. Each doc:
`email`, `createdAt`, `source`. Doc IDs are email hashes, so duplicates
are impossible by construction.

## Costs

Free tier covers this comfortably: 2M function invocations and 20K
Firestore writes per day. A teaser waitlist won't get near either.

## Deleting someone (GDPR request)

Search the collection for the email (or compute `sha256(lowercased email)`
for the doc ID) and delete the document. Done.
