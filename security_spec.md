# Security Specification — VastraSense Concept Validation Platform

## 1. Data Invariants
1. `feedback_submissions/{feedbackId}`:
   - Only valid document IDs (`^[a-zA-Z0-9_-]+$`, `<= 128` chars) may be created.
   - All 6 required fields (`name`, `email`, `wouldVisit`, `interestedFeature`, `suggestions`, `createdAt`) must be present and no extra shadow fields may exist.
   - `createdAt` must equal `request.time` (server timestamp).
   - PII (`email`, `name`, `suggestions`) is strictly write-only for public visitors and readable/deletable exclusively by verified admins (`isAdmin()`).
   - Records are immutable (`allow update: if false;`).
2. `contact_messages/{messageId}`:
   - Only valid document IDs may be created.
   - All 4 required fields (`name`, `email`, `message`, `createdAt`) must be present with no shadow fields.
   - `createdAt` must equal `request.time`.
   - Readable/deletable exclusively by verified admins (`isAdmin()`).
3. `admins/{adminId}`:
   - Never writable or listable from the client.

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. Shadow field injection (`isAdmin: true`) on `feedback_submissions` create.
2. Client-spoofed `createdAt` timestamp (`new Date('2020-01-01')`) instead of `request.time`.
3. Invalid `wouldVisit` enum value (`"Always"`).
4. Invalid `interestedFeature` enum value (`"Free Clothes"`).
5. Oversized `suggestions` string (`> 1500` chars) to exhaust storage.
6. Oversized document ID (`> 128` chars or containing spaces/slashes).
7. Malformed email (`"not-an-email"`) on `contact_messages`.
8. Missing required field (`message`) on `contact_messages`.
9. Unauthenticated `list` attempt on `feedback_submissions` to scrape customer emails.
10. Signed-in non-admin `get` attempt on `contact_messages`.
11. Unverified email admin spoof (`email: kadarlahasini03@gmail.com`, `email_verified: false`).
12. Attempt to `update` an existing `feedback_submissions` document or write to `admins/{uid}`.
