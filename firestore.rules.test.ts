import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const rules = fs.readFileSync('firestore.rules', 'utf8');

test('firestore.rules enforces global default deny catch-all first', () => {
  assert.match(rules, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;/);
});

test('firestore.rules verifies email_verified for admin checks to block spoofing', () => {
  assert.match(rules, /request\.auth\.token\.email_verified == true/);
  assert.match(rules, /coccia\.jacopo@gmail\.com/);
});

test('firestore.rules prevents self-assigned admin escalation', () => {
  assert.match(rules, /match \/admins\/\{adminUid\}[\s\S]*allow create, update, delete: if false;/);
});

test('firestore.rules enforces resource.data checks on public list queries', () => {
  assert.match(rules, /allow list: if resource\.data\.status == 'published' \|\| isAdmin\(\);/);
  assert.match(rules, /allow list: if resource\.data\.isActive == true \|\| isAdmin\(\);/);
  assert.match(rules, /allow list: if resource\.data\.isVisible == true \|\| isAdmin\(\);/);
});

test('firestore.rules enforces schema validation, affectedKeys allowlist, and server timestamps', () => {
  assert.match(rules, /isValidProduct\(incoming\(\)\)/);
  assert.match(rules, /incoming\(\)\.createdAt == request\.time/);
  assert.match(rules, /incoming\(\)\.createdAt == existing\(\)\.createdAt/);
  assert.match(rules, /incoming\(\)\.updatedAt == request\.time/);
  assert.match(rules, /affectedKeys\(\)\.hasOnly\(/);
  assert.match(rules, /isSafeHttpUrl\(data\.affiliateUrl\)/);
});

test('firestore.rules restricts analytics_events to strict non-PII create-only', () => {
  assert.match(rules, /match \/analytics_events\/\{eventId\}[\s\S]*allow update, delete: if false;/);
  assert.match(rules, /data\.event == 'affiliate_click'/);
});
