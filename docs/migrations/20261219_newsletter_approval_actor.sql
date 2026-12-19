-- Apply before deploying the authenticated newsletter approval route.
-- Existing historical approvals remain nullable because their actor is unknown.
alter table public.bda_newsletter_issues
  add column if not exists approved_by text;

comment on column public.bda_newsletter_issues.approved_by is
  'Stable identity of the authenticated human who approved this issue.';