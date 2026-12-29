-- Sign-up is open, so "authenticated" means anyone: they must not read customer leads.
-- The site only inserts (anon); the orchestrator and notify-lead use the service role.
drop policy if exists "allow_auth_select" on public.contact_submissions;
