
-- Add session token for ownership verification
ALTER TABLE public.test_sessions ADD COLUMN IF NOT EXISTS session_token text;

-- Drop overly permissive policies
DROP POLICY IF EXISTS "Anyone can insert their own session" ON public.test_sessions;
DROP POLICY IF EXISTS "Anyone can read own by telegram_id" ON public.test_sessions;
DROP POLICY IF EXISTS "Anyone can update own by telegram_id" ON public.test_sessions;

-- Lock down direct access from anon/authenticated. All access flows through
-- server functions using the service role, which verifies session_token.
REVOKE ALL ON public.test_sessions FROM anon, authenticated;
GRANT ALL ON public.test_sessions TO service_role;

-- Default-deny RLS (no policies = deny). Keep RLS enabled.
ALTER TABLE public.test_sessions ENABLE ROW LEVEL SECURITY;
