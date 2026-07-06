import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Languages, Delete, CornerDownLeft } from "lucide-react";

export type KbMode = "math" | "en" | "ru";

const MATH_ROWS: Array<Array<string | { label: string; insert: string }>> = [
  ["7", "8", "9", "+", "-", "×", "÷"],
  ["4", "5", "6", "(", ")", "^", { label: "√", insert: "$\\sqrt{}$" }],
  ["1", "2", "3", "=", "≠", "≤", "≥"],
  ["0", ".", ",", "π", "∞", "°", "%"],
  ["x", "y", "n", "α", "β", "θ", "Δ"],
  [
    { label: "sin", insert: "\\sin " },
    { label: "cos", insert: "\\cos " },
    { label: "tan", insert: "\\tan " },
    { label: "log", insert: "\\log " },
    { label: "ln", insert: "\\ln " },
    { label: "lim", insert: "\\lim_{x\\to } " },
    { label: "∫", insert: "$\\int  \\,dx$" },
  ],
  [
    { label: "a/b", insert: "$\\frac{}{}$" },
    { label: "√x", insert: "$\\sqrt{}$" },
    { label: "x²", insert: "^{2}" },
    { label: "xⁿ", insert: "^{}" },
    { label: "∫ab", insert: "$\\int_{}^{}  \\,dx$" },
    { label: "Σ", insert: "$\\sum_{}^{}$" },
    { label: "→", insert: "\\to " },
  ],
];


const EN_ROWS: string[][] = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["z", "x", "c", "v", "b", "n", "m", ",", "."],
];

const RU_ROWS: string[][] = [
  ["й", "ц", "у", "к", "е", "н", "г", "ш", "щ", "з", "х"],
  ["ф", "ы", "в", "а", "п", "р", "о", "л", "д", "ж", "э"],
  ["я", "ч", "с", "м", "и", "т", "ь", "б", "ю", ".", ","],
];

const MODE_LABEL: Record<KbMode, string> = {
  math: "Matematik",
  en: "English",
  ru: "Русский",
};

const NEXT_MODE: Record<KbMode, KbMode> = {
  math: "en",
  en: "ru",
  ru: "math",
};

export function VirtualKeyboard({
  onInsert,
  onBackspace,
  onSubmit,
}: {
  onInsert: (s: string) => void;
  onBackspace: () => void;
  onSubmit: () => void;
}) {
  const [mode, setMode] = useState<KbMode>("math");
  const [shift, setShift] = useState(false);

  const rows = mode === "math" ? MATH_ROWS : mode === "en" ? EN_ROWS : RU_ROWS;

  function press(k: string | { label: string; insert: string }) {
    if (typeof k !== "string") {
      onInsert(k.insert);
      return;
    }
    let out = k;
    if (mode !== "math" && shift) out = k.toUpperCase();
    if (mode === "math") {
      if (k === "×") out = "*";
      else if (k === "÷") out = "/";
    }
    onInsert(out);
    if (shift) setShift(false);
  }

  return (
    <div className="rounded-lg border bg-card/80 backdrop-blur p-2 mt-2">
      <div className="flex items-center justify-between mb-1.5">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setMode(NEXT_MODE[mode])}
          className="gap-1 h-7 text-[11px] px-2"
        >
          <Languages className="size-3" /> {MODE_LABEL[mode]}
        </Button>
        <div className="flex gap-1">
          {mode !== "math" && (
            <Button
              type="button"
              size="sm"
              variant={shift ? "default" : "outline"}
              onClick={() => setShift((s) => !s)}
              className="h-7 text-[11px] px-2"
            >
              {shift ? "ABC" : "abc"}
            </Button>
          )}
          <Button type="button" size="sm" variant="outline" onClick={onBackspace} className="h-7 px-2">
            <Delete className="size-3.5" />
          </Button>
        </div>
      </div>

      <div className="space-y-1">
        {rows.map((row, i) => (
          <div key={i} className="flex gap-1 justify-center">
            {row.map((k, j) => {
              const label = typeof k === "string"
                ? (mode !== "math" && shift ? k.toUpperCase() : k)
                : k.label;
              return (
                <button
                  key={j}
                  type="button"
                  onClick={() => press(k)}
                  className="flex-1 min-w-0 h-8 text-xs font-medium rounded-md bg-background hover:bg-accent active:scale-95 transition border px-1 overflow-hidden whitespace-nowrap"
                >
                  {label}
                </button>
              );
            })}
          </div>
        ))}
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => onInsert(" ")}
            className="flex-1 h-8 text-xs rounded-md bg-background hover:bg-accent border"
          >
            ␣ probel
          </button>
          <Button type="button" size="sm" onClick={onSubmit} className="h-8 px-3 gap-1">
            <CornerDownLeft className="size-3.5" /> Yubor
          </Button>
        </div>
      </div>
    </div>
  );
}

