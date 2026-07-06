import { useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MathMarkdown } from "@/components/math-markdown";
import { FileText, Loader2, Upload, X, Sparkles, ImagePlus, Trash2 } from "lucide-react";

const DEFAULT_PROMPT =
  "Quyidagi fayl(lar)dagi BARCHA matematik masalalarni toping va har birini ALOHIDA raqamlab qadamma-qadam yeching. Har bir masala uchun aniq yakuniy javob bering. Agar fayl matematikaga oid bo'lmasa, faqat shuni ayting.";

export function SolverPanel() {
  const { messages, sendMessage, status, error, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });
  const [files, setFiles] = useState<File[]>([]);
  const [note, setNote] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const isLoading = status === "submitted" || status === "streaming";

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const fs = Array.from(e.target.files ?? []).slice(0, 5);
    setFiles((prev) => [...prev, ...fs].slice(0, 5));
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    const fs = Array.from(e.dataTransfer.files).slice(0, 5);
    setFiles((prev) => [...prev, ...fs].slice(0, 5));
  }

  async function handleSolve() {
    if (files.length === 0) return;
    if (isLoading) return;
    const dt = new DataTransfer();
    files.forEach((f) => dt.items.add(f));
    const text = (note.trim() ? note.trim() + "\n\n" : "") + DEFAULT_PROMPT;
    await sendMessage({ text, files: dt.files });
    setFiles([]);
    setNote("");
    if (fileRef.current) fileRef.current.value = "";
  }

  function clearAll() {
    setMessages([]);
    setFiles([]);
    setNote("");
  }

  return (
    <div className="space-y-3">
      <Card className="p-4 bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-cyan-500/10 border-emerald-500/30">
        <div className="flex items-center gap-2 mb-1">
          <div className="size-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 grid place-items-center">
            <FileText className="size-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-sm flex items-center gap-1.5">
              PDF/Rasm Yechuvchi <Badge variant="secondary" className="text-[9px] px-1.5">AI</Badge>
            </h3>
            <p className="text-xs text-muted-foreground">PDF yoki rasm yuklang — AI har bir masalani aniq yechib beradi</p>
          </div>
        </div>
      </Card>

      <div
        onDrop={onDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => fileRef.current?.click()}
        className="border-2 border-dashed border-emerald-500/40 rounded-xl p-6 text-center cursor-pointer hover:bg-emerald-500/5 transition"
      >
        <Upload className="size-7 mx-auto text-emerald-500 mb-2" />
        <p className="text-sm font-medium">Faylni shu yerga tashlang yoki bosing</p>
        <p className="text-xs text-muted-foreground mt-1">PDF, JPG, PNG · max 5 fayl</p>
        <input
          ref={fileRef}
          type="file"
          accept="image/*,application/pdf"
          multiple
          className="hidden"
          onChange={onPick}
        />
      </div>

      {files.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {files.map((f, i) => (
            <div key={i} className="relative">
              {f.type.startsWith("image/") ? (
                <img src={URL.createObjectURL(f)} className="size-16 object-cover rounded-md border" />
              ) : (
                <div className="size-16 bg-muted rounded-md border grid place-items-center text-[10px] p-1 text-center break-all">
                  <FileText className="size-4 mb-0.5" />
                  {f.name.slice(0, 12)}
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

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Qo'shimcha izoh (ixtiyoriy): masalan, 'faqat 3 va 5-masalalarni yech'"
        className="w-full text-sm rounded-md border bg-transparent px-3 py-2 min-h-[60px] resize-none"
      />

      <div className="flex gap-2">
        <Button onClick={handleSolve} disabled={isLoading || files.length === 0} className="flex-1 gap-2">
          {isLoading ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
          {isLoading ? "Yechilmoqda..." : "Yechib berish"}
        </Button>
        {messages.length > 0 && (
          <Button variant="outline" onClick={clearAll} disabled={isLoading}>
            <Trash2 className="size-4" />
          </Button>
        )}
      </div>

      {error && (
        <Card className="p-2 text-xs text-destructive border-destructive/40">Xatolik: {error.message}</Card>
      )}

      <div className="space-y-3">
        {messages.map((m) => (
          <Card
            key={m.id}
            className={`p-3 ${m.role === "user" ? "bg-muted/50" : "bg-card"}`}
          >
            <Badge variant={m.role === "user" ? "secondary" : "default"} className="text-[10px] mb-2">
              {m.role === "user" ? (
                <><ImagePlus className="size-3 mr-1" /> Yuklangan</>
              ) : (
                <><Sparkles className="size-3 mr-1" /> AI Yechim</>
              )}
            </Badge>
            <div className="space-y-2">
              {m.parts.map((p, i) => {
                if (p.type === "text") {
                  return m.role === "user" ? (
                    <div key={i} className="text-xs text-muted-foreground line-clamp-2 italic">
                      {p.text.slice(0, 120)}...
                    </div>
                  ) : (
                    <MathMarkdown key={i}>{p.text}</MathMarkdown>
                  );
                }
                if (p.type === "file") {
                  const mt = (p as any).mediaType as string | undefined;
                  if (mt?.startsWith("image/")) {
                    return (
                      <img key={i} src={(p as any).url} className="rounded-md max-h-56 border" />
                    );
                  }
                  return (
                    <div key={i} className="flex items-center gap-2 text-xs p-2 bg-background rounded border">
                      <FileText className="size-4" />
                      <span className="truncate">{(p as any).filename || "fayl"}</span>
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </Card>
        ))}
        {isLoading && (
          <Card className="p-3 flex items-center gap-2 text-sm">
            <Loader2 className="size-4 animate-spin" /> Fayl o'qilmoqda va masalalar yechilmoqda...
          </Card>
        )}
        <div ref={endRef} />
      </div>
    </div>
  );
}
