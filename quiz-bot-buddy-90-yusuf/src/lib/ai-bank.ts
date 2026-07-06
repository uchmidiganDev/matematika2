// Local cache for AI-generated questions
export interface AiQuestion {
  id: string;
  topic: string;
  latex: string;
  prompt?: string;
  answer: string;
  display: string;
  createdAt: number;
}

const KEY = "ai_bank_v1";

export function loadAiBank(): AiQuestion[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveAiBank(items: AiQuestion[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function appendAiBank(newItems: Omit<AiQuestion, "id" | "createdAt">[]) {
  const existing = loadAiBank();
  const stamped = newItems.map((q, i) => ({
    ...q,
    id: `ai-${Date.now()}-${i}`,
    createdAt: Date.now(),
  }));
  const merged = [...stamped, ...existing].slice(0, 200);
  saveAiBank(merged);
  return merged;
}

export function clearAiBank() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY);
}
