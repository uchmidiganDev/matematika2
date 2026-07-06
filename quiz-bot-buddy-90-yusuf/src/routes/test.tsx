import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import { QUESTIONS, buildSession, norm, type SessionQuestion } from "@/lib/questions";
import { calcBall, calcDaraja, DARAJA_COLOR } from "@/lib/grading";
import { Math as MathView } from "@/components/math";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useScreenshotGuard } from "@/hooks/use-screenshot-guard";
import { getOrCreateDevUser } from "@/lib/telegram";
import { createTestSession, finishTestSession } from "@/lib/test-sessions.functions";
import type { AiQuestion } from "@/lib/ai-bank";
import { ChevronLeft, ChevronRight, Clock, Send, AlertTriangle, Sparkles } from "lucide-react";

export const Route = createFileRoute("/test")({
  validateSearch: z.object({ mode: z.enum(["ai"]).optional() }),
  head: () => ({ meta: [{ title: "Test — Matematika Bot" }] }),
  component: TestPage,
});

const STORAGE_KEY = "active_test_session_v1";
const AI_STORAGE_KEY = "active_test_session_ai_v1";
const AI_POOL_KEY = "ai_test_pool_v1";

interface ActiveSession {
  sessionId: string;
  sessionToken?: string;
  startedAt: number;
  endsAt: number;
  questions: SessionQuestion[];
  answers: Record<number, string>;
  mode?: "ai";
  aiPool?: AiQuestion[];
}


function fmtTime(ms: number) {
  if (ms < 0) ms = 0;
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
}

function TestPage() {
  useScreenshotGuard();
  const navigate = useNavigate();
  const { mode } = Route.useSearch();
  const isAi = mode === "ai";
  const storageKey = isAi ? AI_STORAGE_KEY : STORAGE_KEY;
  const durationMin = isAi ? 60 : 150;
  const [active, setActive] = useState<ActiveSession | null>(null);
  const [idx, setIdx] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [finishing, setFinishing] = useState(false);
  const [result, setResult] = useState<{ correct: number; total: number; ball: number; daraja: string; details: Array<{ q: any; user: string; ok: boolean }> } | null>(null);
  const startingRef = useRef(false);

  // qid -> question lookup (works for both modes)
  const getQ = (qid: number, session: ActiveSession): { id: number; topic: string; latex: string; prompt?: string; answer: string; display?: string } | null => {
    if (session.mode === "ai" && session.aiPool) {
      return session.aiPool[qid] ? { ...session.aiPool[qid], id: qid } as any : null;
    }
    return QUESTIONS.find((x) => x.id === qid) ?? null;
  };

  // Load or start
  useEffect(() => {
    const raw = typeof window !== "undefined" ? localStorage.getItem(storageKey) : null;
    if (raw) {
      try {
        const s: ActiveSession = JSON.parse(raw);
        if (s.endsAt > Date.now()) {
          setActive(s);
          return;
        }
      } catch {}
    }
    startNew();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAi]);

  async function startNew() {
    if (startingRef.current) return;
    startingRef.current = true;
    const user = getOrCreateDevUser();
    const startedAt = Date.now();
    const endsAt = startedAt + durationMin * 60_000;

    if (isAi) {
      const poolRaw = typeof window !== "undefined" ? localStorage.getItem(AI_POOL_KEY) : null;
      const pool: AiQuestion[] = poolRaw ? JSON.parse(poolRaw) : [];
      if (pool.length === 0) {
        alert("AI test uchun masala yo'q. Bank bo'limidan AI masala generatsiya qiling.");
        navigate({ to: "/" });
        startingRef.current = false;
        return;
      }
      const questions: SessionQuestion[] = pool.map((_, i) => ({ qid: i, type: "open" as const }));
      const s: ActiveSession = {
        sessionId: `ai-${Date.now()}`,
        startedAt,
        endsAt,
        questions,
        answers: {},
        mode: "ai",
        aiPool: pool,
      };
      localStorage.setItem(storageKey, JSON.stringify(s));
      setActive(s);
      startingRef.current = false;
      return;
    }

    const seed = Date.now() + user.id;
    const questions = buildSession(seed);
    try {
      const res = await createTestSession({
        data: {
          telegram_id: String(user.id),
          telegram_name: [user.first_name, user.last_name].filter(Boolean).join(" "),
          questions: questions as any,
        },
      });
      const s: ActiveSession = {
        sessionId: res.id,
        sessionToken: res.session_token,
        startedAt,
        endsAt,
        questions,
        answers: {},
      };
      localStorage.setItem(storageKey, JSON.stringify(s));
      setActive(s);
    } catch (e: any) {
      alert("Test boshlanmadi: " + (e?.message ?? "xato"));
    } finally {
      startingRef.current = false;
    }
  }


  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!active || result || finishing) return;
    if (now >= active.endsAt) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now, active, result, finishing]);

  function setAnswer(qid: number, val: string) {
    if (!active) return;
    const updated = { ...active, answers: { ...active.answers, [qid]: val } };
    setActive(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  }

  async function finish() {
    if (!active || finishing) return;
    setFinishing(true);
    let correct = 0;
    const details: Array<{ q: any; user: string; ok: boolean }> = [];
    for (const sq of active.questions) {
      const q = getQ(sq.qid, active);
      if (!q) continue;
      const userAns = (active.answers[sq.qid] || "").trim();
      const ok =
        userAns.length > 0 &&
        (norm(userAns) === norm(q.answer) ||
          norm(userAns) === norm(q.display || "") ||
          q.answer.split(",").some((p) => norm(p) === norm(userAns)));
      if (ok) correct++;
      details.push({ q: { ...q, type: sq.type }, user: userAns, ok });
    }
    const total = active.questions.length;
    const ball = active.mode === "ai" ? Math.round((correct / total) * 75 * 10) / 10 : calcBall(correct);
    const daraja = calcDaraja(ball);

    if (active.mode !== "ai" && active.sessionToken) {
      try {
        await finishTestSession({
          data: {
            id: active.sessionId,
            session_token: active.sessionToken,
            answers: active.answers as any,
            correct_count: correct,
            total_ball: ball,
            daraja,
          },
        });
      } catch (e) {
        console.error("finishTestSession failed", e);
      }
    }

    localStorage.removeItem(storageKey);
    setResult({ correct, total, ball, daraja, details });
  }

  if (!active) {
    return <div className="min-h-screen grid place-items-center text-muted-foreground">Yuklanmoqda…</div>;
  }

  if (result) {
    return (
      <div className="min-h-screen no-capture tg-safe px-4 py-6 max-w-xl mx-auto">
        <Card className="p-6 text-center bg-gradient-to-br from-primary/10 to-background">
          {isAi && <Badge className="mb-2 bg-amber-500"><Sparkles className="size-3 mr-1" /> AI Test</Badge>}
          <div className="text-sm text-muted-foreground">Sizning natijangiz</div>
          <div className="text-5xl font-bold mt-2">{result.ball}</div>
          <div className="text-xs text-muted-foreground">ball (75 dan)</div>
          <Badge className={`${DARAJA_COLOR[result.daraja as keyof typeof DARAJA_COLOR]} mt-3 text-base px-3 py-1`}>
            Daraja: {result.daraja}
          </Badge>
          <div className="mt-3 text-sm">
            To'g'ri javoblar: <b>{result.correct}</b> / {result.total}
          </div>
        </Card>

        <h3 className="text-sm font-semibold mt-6 mb-2">Tahlil</h3>
        <div className="space-y-2">
          {result.details.map((d, i) => (
            <Card key={i} className={`p-3 border-l-4 ${d.ok ? "border-green-500" : "border-red-500"}`}>
              <div className="text-xs text-muted-foreground">#{i + 1} · {d.q.topic} · {d.q.type === "mcq" ? "Test" : "Ochiq"}</div>
              <div className="text-sm overflow-x-auto"><MathView tex={d.q.latex} block={false} /></div>
              <div className="text-xs mt-1">
                Sizniki: <span className={d.ok ? "text-green-600" : "text-red-600"}>{d.user || "(bo'sh)"}</span>
              </div>
              <div className="text-xs">To'g'ri: <b>{d.q.display || d.q.answer}</b></div>
            </Card>
          ))}
        </div>
        <Button className="w-full mt-4" onClick={() => navigate({ to: "/" })}>Bosh sahifaga</Button>
      </div>
    );
  }

  const sq = active.questions[idx];
  const q = getQ(sq.qid, active)!;
  const total = active.questions.length;
  const timeLeft = active.endsAt - now;
  const answered = Object.values(active.answers).filter((v) => v && v.trim()).length;

  return (
    <div className="min-h-screen no-capture tg-safe flex flex-col">
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b px-4 py-2">
        <div className="flex items-center justify-between gap-2">
          <div className="text-xs text-muted-foreground flex items-center gap-2">
            {isAi && <Badge className="bg-amber-500 text-[10px]"><Sparkles className="size-2.5 mr-0.5" />AI</Badge>}
            Savol {idx + 1}/{total} · javob: {answered}
          </div>
          <div className={`flex items-center gap-1 text-sm font-mono font-semibold ${timeLeft < 5 * 60_000 ? "text-red-500" : ""}`}>
            <Clock className="size-4" /> {fmtTime(timeLeft)}
          </div>
        </div>
        <Progress value={(answered / total) * 100} className="mt-2 h-1" />
      </header>

      <main className="flex-1 px-4 py-4 max-w-xl mx-auto w-full">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Badge variant="secondary">#{idx + 1}</Badge>
            <Badge variant="outline">{q.topic}</Badge>
            <Badge variant={sq.type === "mcq" ? "default" : "destructive"}>
              {sq.type === "mcq" ? "A,B,C,D" : "Ochiq javob"}
            </Badge>
          </div>
          {q.prompt && <p className="text-sm text-muted-foreground mb-2">{q.prompt}</p>}
          <div className="overflow-x-auto">
            <MathView tex={q.latex} />
          </div>

          {sq.type === "mcq" && sq.options ? (
            <div className="mt-4 space-y-2">
              {sq.options.map((opt, i) => {
                const letter = ["A", "B", "C", "D"][i];
                const selected = active.answers[q.id] === opt;
                return (
                  <button
                    key={i}
                    onClick={() => setAnswer(q.id, opt)}
                    className={`w-full text-left p-3 rounded-lg border transition ${
                      selected ? "border-primary bg-primary/10" : "border-border hover:bg-accent"
                    }`}
                  >
                    <span className="font-bold mr-2">{letter}.</span>
                    <span className="text-sm">{opt}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-4">
              <label className="text-xs text-muted-foreground">Javobingizni yozing:</label>
              <Input
                value={active.answers[q.id] || ""}
                onChange={(e) => setAnswer(q.id, e.target.value)}
                placeholder="Masalan: 5 yoki x=√26 yoki 1/2"
                className="mt-1"
              />
            </div>
          )}
        </Card>

        <div className="flex gap-2 mt-4">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            disabled={idx === 0}
          >
            <ChevronLeft className="size-4" /> Oldingi
          </Button>
          {idx < total - 1 ? (
            <Button className="flex-1" onClick={() => setIdx((i) => Math.min(total - 1, i + 1))}>
              Keyingi <ChevronRight className="size-4" />
            </Button>
          ) : (
            <Button
              className="flex-1"
              onClick={() => {
                if (confirm("Testni yakunlaysizmi? Bu amalni qaytarib bo'lmaydi.")) finish();
              }}
              disabled={finishing}
            >
              <Send className="size-4" /> Yakunlash
            </Button>
          )}
        </div>

        <Card className="p-3 mt-4">
          <div className="text-xs text-muted-foreground mb-2">Savollar paneli</div>
          <div className="grid grid-cols-10 gap-1">
            {active.questions.map((s, i) => {
              const isAnswered = active.answers[s.qid] && active.answers[s.qid].trim();
              const isCurrent = i === idx;
              return (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={`aspect-square text-xs rounded ${
                    isCurrent
                      ? "bg-primary text-primary-foreground"
                      : isAnswered
                        ? "bg-green-500/20 text-green-700 dark:text-green-300"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </Card>

        <div className="mt-4 text-xs text-muted-foreground flex items-start gap-2">
          <AlertTriangle className="size-3.5 mt-0.5 shrink-0" />
          <p>Sahifani yangilasangiz ham test davom etadi. Vaqt tugagach test avtomatik yakunlanadi.</p>
        </div>
      </main>
    </div>
  );
}
