
CREATE TABLE public.test_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  telegram_id TEXT NOT NULL,
  telegram_name TEXT,
  questions JSONB NOT NULL,
  answers JSONB NOT NULL DEFAULT '{}'::jsonb,
  correct_count INTEGER NOT NULL DEFAULT 0,
  total_ball NUMERIC(5,2) NOT NULL DEFAULT 0,
  daraja TEXT,
  started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  finished_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.test_sessions TO anon, authenticated;
GRANT ALL ON public.test_sessions TO service_role;
ALTER TABLE public.test_sessions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can insert their own session" ON public.test_sessions FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Anyone can read own by telegram_id" ON public.test_sessions FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can update own by telegram_id" ON public.test_sessions FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
CREATE INDEX idx_test_sessions_telegram_id ON public.test_sessions (telegram_id, created_at DESC);
