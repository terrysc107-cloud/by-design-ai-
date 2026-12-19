/**
 * Regression checks for the newsletter approval boundary.
 *
 *   npx tsx --test tests/newsletter-approval.test.ts
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { approvalSecretMatches, getNewsletterApprovalConfig } from '../lib/newsletter-approval'

const route = readFileSync(new URL('../app/api/newsletter/approve/route.ts', import.meta.url), 'utf8')
const getBody = route.slice(route.indexOf('export async function GET'), route.indexOf('export async function POST'))
const postBody = route.slice(route.indexOf('export async function POST'), route.indexOf('function confirmationResponse'))

test('GET remains read-only and only renders the confirmation form', () => {
  assert.doesNotMatch(getBody, /\.update\s*\(/)
  assert.doesNotMatch(getBody, /status:\s*['"]approved['"]/)
  assert.match(getBody, /confirmationResponse/)
})

test('POST requires the separate approval secret and records actor plus time', () => {
  assert.match(postBody, /approvalSecretMatches/)
  assert.match(postBody, /approvalConfig\.secret/)
  assert.match(postBody, /approved_by:\s*approvalConfig\.actor/)
  assert.match(postBody, /approved_at:\s*now/)
  assert.match(postBody, /\.eq\(['"]status['"],\s*['"]draft['"]\)/)
})

test('secret comparison rejects missing, wrong-length, and wrong values', () => {
  assert.equal(approvalSecretMatches('', 'correct-horse'), false)
  assert.equal(approvalSecretMatches('short', 'correct-horse'), false)
  assert.equal(approvalSecretMatches('correct-mouse', 'correct-horse'), false)
  assert.equal(approvalSecretMatches('correct-horse', 'correct-horse'), true)
})

test('approval configuration fails closed unless both secret and actor exist', () => {
  const beforeSecret = process.env.NEWSLETTER_APPROVAL_SECRET
  const beforeActor = process.env.NEWSLETTER_APPROVER_IDENTITY
  try {
    delete process.env.NEWSLETTER_APPROVAL_SECRET
    delete process.env.NEWSLETTER_APPROVER_IDENTITY
    assert.equal(getNewsletterApprovalConfig(), null)
    process.env.NEWSLETTER_APPROVAL_SECRET = 'one-secret'
    assert.equal(getNewsletterApprovalConfig(), null)
    process.env.NEWSLETTER_APPROVER_IDENTITY = 'Terry Scott'
    assert.deepEqual(getNewsletterApprovalConfig(), { secret: 'one-secret', actor: 'Terry Scott' })
  } finally {
    if (beforeSecret === undefined) delete process.env.NEWSLETTER_APPROVAL_SECRET
    else process.env.NEWSLETTER_APPROVAL_SECRET = beforeSecret
    if (beforeActor === undefined) delete process.env.NEWSLETTER_APPROVER_IDENTITY
    else process.env.NEWSLETTER_APPROVER_IDENTITY = beforeActor
  }
})

test('migration adds the approval actor audit field', () => {
  const migration = readFileSync(new URL('../docs/migrations/20261219_newsletter_approval_actor.sql', import.meta.url), 'utf8')
  assert.match(migration, /add column if not exists approved_by text/i)
})