import { timingSafeEqual } from 'node:crypto'

export type NewsletterApprovalConfig = {
  secret: string
  actor: string
}

export function getNewsletterApprovalConfig(): NewsletterApprovalConfig | null {
  const secret = process.env.NEWSLETTER_APPROVAL_SECRET?.trim() ?? ''
  const actor = process.env.NEWSLETTER_APPROVER_IDENTITY?.trim() ?? ''
  return secret && actor ? { secret, actor } : null
}

export function approvalSecretMatches(provided: string, expected: string): boolean {
  const providedBytes = Buffer.from(provided)
  const expectedBytes = Buffer.from(expected)
  return providedBytes.length === expectedBytes.length && timingSafeEqual(providedBytes, expectedBytes)
}