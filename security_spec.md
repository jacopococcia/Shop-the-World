# Security Specification: Shop the World Firestore Rules

## 1. Data Invariants
1. **Default Deny**: Any unmatched path is unconditionally denied for read and write.
2. **Verified Admin Boundary**: Only signed-in users with `email_verified == true` matching the bootstrap admin (`coccia.jacopo@gmail.com`) or listed in `/admins/{uid}` may create, update, or delete catalog documents (`products`, `countries`, `categories`) or read `analytics_events`.
3. **Draft Isolation**: Non-admin visitors can only `get` or `list` products whose `status == 'published'`, active countries (`isActive == true`), and visible categories (`isVisible == true`).
4. **No Self-Assigned Admin Roles**: Client SDK writes to `/admins/{uid}` are unconditionally blocked (`allow create, update, delete: if false`).
5. **Immutable Audit Fields & Server Timestamps**: `createdAt` must equal `request.time` on creation and cannot be changed on update; `updatedAt` must equal `request.time`.
6. **Strict Schema & Size Bounds**: Every string has explicit `.size()` caps, every list has explicit `.size() <= MAX` bounds, and extra/shadow keys are rejected via `.hasOnly(...)`.
7. **Privacy-Safe Analytics**: `analytics_events` permits create-only writes with strictly allowlisted non-PII fields (`event`, `productId`, `productSlug`, `country`, `category`, `retailer`, `destinationDomain`, `createdAt`) and forbids updates or deletes.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unverified Admin Email Spoof**: Request with `email: "coccia.jacopo@gmail.com"` and `email_verified: false` attempting to create `/products/p1`.
2. **Self-Assigned Admin Escalation**: Authenticated non-admin attempting `create` on `/admins/{uid}` with `{ role: "admin" }`.
3. **Draft Product Leak (Get)**: Anonymous user attempting `get` on `/products/draft-item` where `status == "draft"`.
4. **Blanket Product List Scrape**: Anonymous user querying `/products` without `where('status', '==', 'published')`.
5. **Shadow Ghost Field Injection**: Admin attempting to create a product with an undeclared field `isPartnerVerified: true`.
6. **ID Poisoning**: Creating `/products/..$bad!id` or an ID > 128 chars.
7. **Timestamp Forgery**: Creating a product with a client-forged `createdAt` not equal to `request.time`.
8. **Immutable Field Mutation**: Updating `createdAt` or `id` on an existing product.
9. **Oversized String DoS**: Submitting a `title` > 240 chars or `affiliateUrl` > 2000 chars.
10. **Unsafe Affiliate URL Scheme**: Submitting `affiliateUrl: "javascript:alert(1)"`.
11. **PII Injection into Analytics**: Creating `/analytics_events/e1` with an extra `userEmail` or `ipAddress` field.
12. **Analytics Tampering**: Updating or deleting an existing `/analytics_events/e1` document.
