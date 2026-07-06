import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState, useEffect, useRef } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { loadAiBank, appendAiBank, clearAiBank, type AiQuestion } from "@/lib/ai-bank";
import { generateHardQuestions } from "@/lib/ai-bank.functions";
import { Math as MathView } from "@/components/math";
import { MathMarkdown } from "@/components/math-markdown";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";


import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useScreenshotGuard } from "@/hooks/use-screenshot-guard";
import { getOrCreateDevUser } from "@/lib/telegram";
import { Brain, Clock, Trophy, Play, Sparkles, Send, ImagePlus, X, Loader2, Trash2, Bot, Plus, Medal, Crown, Award, FileText, Keyboard as KeyboardIcon, Copy, Check, Square } from "lucide-react";
import { listTestHistory, listLeaderboard } from "@/lib/test-sessions.functions";
import { calcDaraja, DARAJA_COLOR } from "@/lib/grading";
import { VirtualKeyboard } from "@/components/virtual-keyboard";
import { SolverPanel } from "@/components/solver-panel";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Matematika Test Bot — AI yordamchi va testlar" },
      { name: "description", content: "AI yordamchi va 55 ta savolli test — 150 daqiqa" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  useScreenshotGuard();
  const navigate = useNavigate();
  const [history, setHistory] = useState<any[]>([]);
  const [aiBank, setAiBank] = useState<AiQuestion[]>([]);
  const [genLoading, setGenLoading] = useState(false);

  useEffect(() => {
    setAiBank(loadAiBank());
    const u = getOrCreateDevUser();
    listTestHistory({ data: { telegram_id: String(u.id) } })
      .then((data) => setHistory(data ?? []))
      .catch(() => setHistory([]));
  }, []);




  async function handleGenerate() {
    setGenLoading(true);
    try {
      const res = await generateHardQuestions({ data: { count: 10 } });
      const next = appendAiBank(
        res.items.map((q) => ({
          topic: q.topic,
          latex: q.latex,
          prompt: q.prompt,
          answer: q.answer,
          display: q.display,
        })),
      );
      setAiBank(next);
      toast.success(`${res.items.length} ta yangi qiyin masala qo'shildi!`);
    } catch (e: any) {
      toast.error("Generatsiya bo'lmadi: " + (e?.message ?? "xato"));
    } finally {
      setGenLoading(false);
    }
  }

  function handleClearAi() {
    if (!confirm("Barcha AI savollarini o'chirasizmi?")) return;
    clearAiBank();
    setAiBank([]);
  }

  function startAiTest() {
    if (aiBank.length < 5) {
      toast.error("Avval kamida 5 ta AI masala generatsiya qiling");
      return;
    }
    localStorage.setItem("ai_test_pool_v1", JSON.stringify(aiBank.slice(0, 15)));
    navigate({ to: "/test", search: { mode: "ai" } as any });
  }

  return (
    <div className="min-h-screen no-capture tg-safe">
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="size-9 rounded-xl bg-primary text-primary-foreground grid place-items-center font-bold">
            Σ
          </div>
          <div>
            <h1 className="text-base font-bold leading-tight">Matematika Bot</h1>
            <p className="text-xs text-muted-foreground">AI yordamchi · Yechuvchi · Test</p>
          </div>
        </div>
      </header>

      <main className="px-4 py-4 pb-24">
        <Tabs defaultValue="test" className="w-full">
          <TabsList className="grid grid-cols-4 w-full">
            <TabsTrigger value="ai" className="gap-1 text-[11px] px-1">
              <Bot className="size-3.5" /> AI
            </TabsTrigger>
            <TabsTrigger value="solver" className="gap-1 text-[10px] px-1">
              <FileText className="size-3.5" /> Misolni yechish
            </TabsTrigger>
            <TabsTrigger value="test" className="gap-1 text-[11px] px-1">
              <Brain className="size-3.5" /> Test
            </TabsTrigger>
            <TabsTrigger value="top" className="gap-1 text-[11px] px-1">
              <Crown className="size-3.5" /> Top
            </TabsTrigger>
          </TabsList>

          {/* ===== AI CHAT ===== */}
          <TabsContent value="ai" className="mt-4">
            <AiChatPanel />
          </TabsContent>

          {/* ===== SOLVER ===== */}
          <TabsContent value="solver" className="mt-4">
            <SolverPanel />
          </TabsContent>

          {/* ===== TEST ===== */}
          <TabsContent value="test" className="mt-4 space-y-4">
            <Card className="p-5 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <div className="flex items-start gap-3">
                <Trophy className="size-8 text-primary shrink-0" />
                <div>
                  <h2 className="text-lg font-bold">Asosiy test</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    55 ta savol · 40 ta test (A,B,C,D) + 15 ta ochiq javob
                  </p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                    <Clock className="size-3.5" /> 150 daqiqa
                  </div>
                </div>
              </div>
              <Button
                size="lg"
                className="w-full mt-4 gap-2"
                onClick={() => navigate({ to: "/test" })}
              >
                <Play className="size-4" /> Testni boshlash
              </Button>
            </Card>


            <div>
              <h3 className="text-sm font-semibold mb-2">Sizning natijalaringiz</h3>
              {history.length === 0 ? (
                <p className="text-xs text-muted-foreground">Hali natija yo'q.</p>
              ) : (
                <div className="space-y-2">
                  {history.map((h) => (
                    <Card key={h.id} className="p-3 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium">{h.correct_count} ta · {h.total_ball} ball</div>
                        <div className="text-xs text-muted-foreground">
                          {new Date(h.created_at).toLocaleString("uz-UZ")}
                        </div>
                      </div>
                      <Badge className={DARAJA_COLOR[((h.daraja as keyof typeof DARAJA_COLOR) || calcDaraja(h.total_ball))]}>
                        {h.daraja || calcDaraja(h.total_ball)}
                      </Badge>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          {/* ===== LEADERBOARD ===== */}
          <TabsContent value="top" className="mt-4">
            <LeaderboardPanel />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

// ============= LEADERBOARD =============
function LeaderboardPanel() {
  const [rows, setRows] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(true);
  const me = getOrCreateDevUser();
  const myId = String(me.id);

  useEffect(() => {
    listLeaderboard()
      .then((d) => setRows(d ?? []))
      .catch(() => setRows([]))
      .finally(() => setLoading(false));
  }, []);

  function refresh() {
    setLoading(true);
    listLeaderboard()
      .then((d) => setRows(d ?? []))
      .catch(() => setRows([]))
      .finally(() => setLoading(false));
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!rows || rows.length === 0) {
    return (
      <Card className="p-6 text-center text-sm text-muted-foreground">
        Hozircha hech kim test tugatmagan. Birinchi bo'ling!
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      <Card className="p-4 bg-gradient-to-br from-amber-500/10 via-yellow-500/5 to-orange-500/10 border-amber-500/30">
        <div className="flex items-center gap-2">
          <Crown className="size-5 text-amber-500" />
          <div>
            <h3 className="font-bold text-sm">Eng yaxshilar reytingi</h3>
            <p className="text-xs text-muted-foreground">Har bir foydalanuvchining eng yuqori bali</p>
          </div>
          <Button size="sm" variant="ghost" className="ml-auto" onClick={refresh}>
            Yangilash
          </Button>
        </div>
      </Card>

      <div className="space-y-2">
        {rows.map((r, idx) => {
          const isMe = String(r.telegram_id) === myId;
          const rank = idx + 1;
          const medal =
            rank === 1 ? <Crown className="size-5 text-amber-500" /> :
            rank === 2 ? <Medal className="size-5 text-slate-400" /> :
            rank === 3 ? <Award className="size-5 text-orange-500" /> : null;
          return (
            <Card
              key={r.telegram_id}
              className={`p-3 flex items-center gap-3 ${isMe ? "border-primary/60 bg-primary/5" : ""}`}
            >
              <div className="w-8 text-center font-bold text-sm flex justify-center">
                {medal ?? <span className="text-muted-foreground">{rank}</span>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">
                  {r.telegram_name || `User ${String(r.telegram_id).slice(-4)}`}
                  {isMe && <Badge className="ml-2 text-[10px]" variant="secondary">Siz</Badge>}
                </div>
                <div className="text-xs text-muted-foreground">{r.correct_count} ta to'g'ri</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold">{Number(r.total_ball).toFixed(1)}</div>
                <Badge className={`text-[10px] ${DARAJA_COLOR[(r.daraja as keyof typeof DARAJA_COLOR) || calcDaraja(Number(r.total_ball))]}`}>
                  {r.daraja || calcDaraja(Number(r.total_ball))}
                </Badge>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ============= AI CHAT PANEL =============
const CHAT_STORAGE_KEY = "mathbot_chat_v2";
const SUGGESTIONS = [
  "$\\int x^2 \\sin(x)\\,dx$ ni hisoblang",
  "$\\lim_{x\\to 0}\\frac{\\sin 3x}{x}$ ni toping",
  "$x^2 - 5x + 6 = 0$ tenglamani yeching",
  "$\\log_2(x+1) + \\log_2(x-1) = 3$ tenglamasini yeching",
];

function AiChatPanel() {
  const initialMessages = useMemo(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = localStorage.getItem(CHAT_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }, []);

  const { messages, sendMessage, status, error, setMessages, stop } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
    messages: initialMessages,
  });
  const [input, setInput] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const isLoading = status === "submitted" || status === "streaming";

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  // Auto-grow textarea
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 140) + "px";
  }, [input]);

  useEffect(() => {
    if (isLoading) return;
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
    } catch {
      /* ignore quota */
    }
  }, [messages, isLoading]);

  async function handleSend(textOverride?: string) {
    const text = (textOverride ?? input).trim();
    if (!text && files.length === 0) return;
    if (isLoading) return;
    let fileList: FileList | undefined;
    if (files.length > 0) {
      const dt = new DataTransfer();
      files.forEach((f) => dt.items.add(f));
      fileList = dt.files;
    }
    await sendMessage({ text: text || "Ushbu rasmdagi matematik masalani yeching.", files: fileList });
    setInput("");
    setFiles([]);
    if (fileRef.current) fileRef.current.value = "";
  }

  function onPickFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const fs = Array.from(e.target.files ?? []).slice(0, 3);
    setFiles(fs);
  }

  function handleNewChat() {
    if (messages.length > 0 && !confirm("Yangi suhbat boshlaysizmi? Joriy suhbat o'chiriladi.")) return;
    setMessages([]);
    try {
      localStorage.removeItem(CHAT_STORAGE_KEY);
    } catch {
      /* noop */
    }
  }

  async function copyMessage(m: any) {
    const text = m.parts
      .filter((p: any) => p.type === "text")
      .map((p: any) => p.text)
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(m.id);
      setTimeout(() => setCopiedId(null), 1500);
      toast.success("Nusxa olindi");
    } catch {
      toast.error("Nusxa olib bo'lmadi");
    }
  }

  function insertAtCursor(s: string) {
    const el = inputRef.current;
    if (!el) {
      setInput((v) => v + s);
      return;
    }
    const start = el.selectionStart ?? input.length;
    const end = el.selectionEnd ?? input.length;
    const next = input.slice(0, start) + s + input.slice(end);
    setInput(next);
    // Position cursor between {} when present
    requestAnimationFrame(() => {
      const idx = s.indexOf("{}");
      const caret = idx >= 0 ? start + idx + 1 : start + s.length;
      el.focus();
      el.setSelectionRange(caret, caret);
    });
  }

  return (
    <div className="flex flex-col h-[calc(100dvh-200px)] min-h-[440px]">
      <Card className="p-3 mb-2 bg-gradient-to-br from-blue-500/10 via-indigo-500/5 to-purple-500/10 border-blue-500/30 shrink-0">
        <div className="flex items-center gap-2">
          <div className="size-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 grid place-items-center">
            <Bot className="size-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm flex items-center gap-1.5">
              MathBot Pro <Badge variant="secondary" className="text-[9px] px-1.5">Gemini 2.5 Pro</Badge>
            </h3>
            <p className="text-xs text-muted-foreground truncate">Qadama-qadam yechim · Rasm/PDF · Suhbat eslab qoladi</p>
          </div>
          <Button size="sm" variant="ghost" onClick={handleNewChat} title="Yangi suhbat" className="shrink-0">
            <Plus className="size-4" />
          </Button>
        </div>
      </Card>

      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {messages.length === 0 && (
          <div className="space-y-3">
            <Card className="p-4 text-center text-sm text-muted-foreground">
              Salom! 👋 Matematik masala yozing yoki rasm yuboring. Men <b>qadamma-qadam</b> yechib beraman.
            </Card>
            <div>
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground mb-1.5">Tezkor misollar</p>
              <div className="flex flex-col gap-1.5">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSend(s)}
                    className="text-left text-xs rounded-lg border bg-card hover:bg-accent transition px-3 py-2 overflow-x-auto"
                  >
                    <MathMarkdown>{s}</MathMarkdown>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`group relative max-w-[88%] rounded-2xl px-3 py-2 text-sm ${
                m.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground"
              }`}
            >
              {m.parts.map((p, i) => {
                if (p.type === "text") {
                  return m.role === "user" ? (
                    <div key={i} className="whitespace-pre-wrap break-words">{p.text}</div>
                  ) : (
                    <MathMarkdown key={i}>{p.text}</MathMarkdown>
                  );
                }
                if (p.type === "file" && (p as any).mediaType?.startsWith("image/")) {
                  return (
                    <img
                      key={i}
                      src={(p as any).url}
                      alt="attachment"
                      className="rounded-md max-h-48 mt-1"
                    />
                  );
                }
                return null;
              })}
              {m.role === "assistant" && (
                <button
                  onClick={() => copyMessage(m)}
                  className="absolute -bottom-2 -right-2 size-6 rounded-full bg-background border shadow grid place-items-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition"
                  title="Nusxa olish"
                >
                  {copiedId === m.id ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
                </button>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-muted rounded-2xl px-3 py-2 text-sm flex items-center gap-2">
              <Loader2 className="size-3.5 animate-spin" /> O'ylayapman...
            </div>
          </div>
        )}
        {error && (
          <Card className="p-2 text-xs text-destructive border-destructive/40">
            Xatolik: {error.message}
          </Card>
        )}
        <div ref={endRef} />
      </div>

      {files.length > 0 && (
        <div className="flex gap-2 mt-2 flex-wrap shrink-0">
          {files.map((f, i) => (
            <div key={i} className="relative">
              {f.type.startsWith("image/") ? (
                <img src={URL.createObjectURL(f)} className="size-14 object-cover rounded-md" />
              ) : (
                <div className="size-14 bg-muted rounded-md grid place-items-center text-[10px] p-1 text-center break-all">
                  {f.name.slice(0, 16)}
                </div>
              )}
              <button
                onClick={() => setFiles(files.filter((_, j) => j !== i))}
                className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground rounded-full size-4 grid place-items-center"
              >
                <X className="size-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-1.5 mt-2 items-end shrink-0">
        <input
          ref={fileRef}
          type="file"
          accept="image/*,application/pdf"
          multiple
          className="hidden"
          onChange={onPickFiles}
        />
        <Button
          variant="outline"
          size="icon"
          onClick={() => fileRef.current?.click()}
          disabled={isLoading}
          className="shrink-0"
        >
          <ImagePlus className="size-4" />
        </Button>
        <Button
          variant={showKeyboard ? "default" : "outline"}
          size="icon"
          onClick={() => setShowKeyboard((s) => !s)}
          title="Klavyatura"
          className="shrink-0"
        >
          <KeyboardIcon className="size-4" />
        </Button>
        <Textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Matematik masala yozing... ($x^2$ kabi LaTeX qo'llab quvvatlanadi)"
          rows={1}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          disabled={isLoading}
          className="min-h-[40px] max-h-[140px] py-2 resize-none text-sm"
        />
        {isLoading ? (
          <Button onClick={() => stop()} size="icon" variant="destructive" className="shrink-0" title="To'xtatish">
            <Square className="size-4" />
          </Button>
        ) : (
          <Button
            onClick={() => handleSend()}
            disabled={!input.trim() && files.length === 0}
            size="icon"
            className="shrink-0"
          >
            <Send className="size-4" />
          </Button>
        )}
      </div>

      {showKeyboard && (
        <div className="shrink-0">
          <VirtualKeyboard
            onInsert={insertAtCursor}
            onBackspace={() => {
              const el = inputRef.current;
              if (!el) {
                setInput((v) => v.slice(0, -1));
                return;
              }
              const start = el.selectionStart ?? input.length;
              const end = el.selectionEnd ?? input.length;
              if (start === end && start > 0) {
                const next = input.slice(0, start - 1) + input.slice(end);
                setInput(next);
                requestAnimationFrame(() => {
                  el.focus();
                  el.setSelectionRange(start - 1, start - 1);
                });
              } else if (start !== end) {
                setInput(input.slice(0, start) + input.slice(end));
                requestAnimationFrame(() => {
                  el.focus();
                  el.setSelectionRange(start, start);
                });
              }
            }}
            onSubmit={() => handleSend()}
          />
        </div>
      )}
    </div>
  );
}

