import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const createSchema = z.object({
  telegram_id: z.string().min(1).max(64),
  telegram_name: z.string().max(200).optional().nullable(),
  questions: z.array(z.any()),
});

export const createTestSession = createServerFn({ method: "POST" })
  .inputValidator((d) => createSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const token = crypto.randomUUID() + crypto.randomUUID().replace(/-/g, "");
    const { data: row, error } = await supabaseAdmin
      .from("test_sessions")
      .insert({
        telegram_id: data.telegram_id,
        telegram_name: data.telegram_name ?? null,
        questions: data.questions as any,
        answers: {},
        session_token: token,
      })
      .select("id")
      .single();
    if (error || !row) throw new Error(error?.message ?? "insert failed");
    return { id: row.id, session_token: token };
  });

const updateSchema = z.object({
  id: z.string().uuid(),
  session_token: z.string().min(10),
  answers: z.record(z.string(), z.string()),
  correct_count: z.number().int().min(0),
  total_ball: z.number(),
  daraja: z.string().max(8),
});

export const finishTestSession = createServerFn({ method: "POST" })
  .inputValidator((d) => updateSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: existing, error: selErr } = await supabaseAdmin
      .from("test_sessions")
      .select("session_token, finished_at")
      .eq("id", data.id)
      .maybeSingle();
    if (selErr) throw new Error(selErr.message);
    if (!existing) throw new Error("not found");
    if (!existing.session_token || existing.session_token !== data.session_token) {
      throw new Error("unauthorized");
    }
    if (existing.finished_at) return { ok: true };
    const { error } = await supabaseAdmin
      .from("test_sessions")
      .update({
        answers: data.answers as any,
        correct_count: data.correct_count,
        total_ball: data.total_ball,
        daraja: data.daraja,
        finished_at: new Date().toISOString(),
      })
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

const historySchema = z.object({
  telegram_id: z.string().min(1).max(64),
});

export const listTestHistory = createServerFn({ method: "GET" })
  .inputValidator((d) => historySchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rows, error } = await supabaseAdmin
      .from("test_sessions")
      .select("id, total_ball, daraja, correct_count, finished_at, created_at")
      .eq("telegram_id", data.telegram_id)
      .not("finished_at", "is", null)
      .order("created_at", { ascending: false })
      .limit(5);
    if (error) throw new Error(error.message);
    return rows ?? [];
  });

export const listLeaderboard = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: rows, error } = await supabaseAdmin
    .from("test_sessions")
    .select("telegram_id, telegram_name, total_ball, correct_count, daraja, finished_at")
    .not("finished_at", "is", null)
    .order("total_ball", { ascending: false })
    .limit(100);
  if (error) throw new Error(error.message);
  // Keep best per user
  const seen = new Map<string, any>();
  for (const r of rows ?? []) {
    const existing = seen.get(r.telegram_id);
    if (!existing || Number(r.total_ball) > Number(existing.total_ball)) {
      seen.set(r.telegram_id, r);
    }
  }
  return Array.from(seen.values())
    .sort((a, b) => Number(b.total_ball) - Number(a.total_ball))
    .slice(0, 50);
});
