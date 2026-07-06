const { onRequest } = require('firebase-functions/v2/https');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');
const crypto = require('node:crypto');

initializeApp();
const db = getFirestore();

const ALLOWED_ORIGINS = ['https://mimo.baby', 'https://www.mimo.baby', 'http://localhost:4321'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * POST /waitlist  { email: string, company?: string }
 *
 * - Runs in europe-west3 (Frankfurt) for EU data residency, matching the
 *   product backend (Tech Spec §25).
 * - `company` is a honeypot: humans never see it, bots fill it. If present,
 *   we pretend success and store nothing.
 * - Doc ID is the SHA-256 of the lowercased email, so resubmits are
 *   idempotent — no duplicates, and `create()` fails silently on repeats.
 * - Stored fields are deliberately minimal (privacy notice promises email
 *   only): email, server timestamp, source. No IP, no user agent.
 */
exports.waitlist = onRequest(
  { region: 'europe-west3', cors: ALLOWED_ORIGINS, maxInstances: 2 },
  async (req, res) => {
    if (req.method !== 'POST') {
      return res.status(405).json({ ok: false, error: 'method_not_allowed' });
    }

    const { email, company } = req.body ?? {};

    // Honeypot tripped — act successful, store nothing.
    if (company) {
      return res.status(200).json({ ok: true });
    }

    const clean = String(email ?? '').trim().toLowerCase();
    if (!EMAIL_RE.test(clean) || clean.length > 254) {
      return res.status(400).json({ ok: false, error: 'invalid_email' });
    }

    const id = crypto.createHash('sha256').update(clean).digest('hex');
    try {
      await db.collection('waitlist').doc(id).create({
        email: clean,
        createdAt: FieldValue.serverTimestamp(),
        source: 'teaser',
      });
    } catch (err) {
      // ALREADY_EXISTS — they signed up before; that's still a success.
      if (err.code !== 6) {
        console.error('waitlist write failed', err);
        return res.status(500).json({ ok: false, error: 'server_error' });
      }
    }

    return res.status(200).json({ ok: true });
  },
);
