import { createServerFn } from "@tanstack/react-start";
import { generateText, Output } from "ai";
import { z } from "zod";

const QSchema = z.object({
  items: z
    .array(
      z.object({
        topic: z.string().describe("Mavzu: Logarifmlar, Trigonometriya, Hosila, Integrallar, Limitlar, Parametr, Funksiya, Aralash"),
        latex: z.string().describe("Masala matni yoki tenglamasi LaTeX formatida"),
        prompt: z.string().optional().describe("Qo'shimcha matnli tushuntirish, agar kerak bo'lsa"),
        answer: z.string().describe("To'g'ri yakuniy javob (faqat son yoki ifoda, oddiy matn)"),
        display: z.string().describe("Chiroyli ko'rsatish uchun javob, masalan: x=5 yoki π/3"),
      }),
    )
    .min(5)
    .max(20),
});

export const generateHardQuestions = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({ count: z.number().int().min(5).max(20).default(10), topic: z.string().optional() })
      .parse(d ?? {}),
  )
  .handler(async ({ data }) => {
    const { createGateway } = await import("@/lib/ai-gateway.server");
    const gateway = createGateway();
    const topicLine = data.topic
      ? `Faqat shu mavzu bo'yicha: ${data.topic}.`
      : "Mavzularni xilma-xil tanlang: logarifmlar, trigonometriya, hosila, integrallar, limitlar, parametr, funksiya.";

    const { experimental_output } = await generateText({
      model: gateway("gemini-2.5-flash"),
      experimental_output: Output.object({ schema: QSchema }),
      prompt: `Siz tajribali matematika o'qituvchisiz. ${data.count} ta JUDA QIYIN, OLIMPIADA DARAJASIDAGI matematika masalalarini yarating.

${topicLine}

Talablar:
- Har bir masala noyob va murakkab bo'lsin (universitet kirish imtihoni / olimpiada darajasida)
- LaTeX formatida yozing (\\\\frac, \\\\sqrt, \\\\log, \\\\sin va h.k.)
- Javob aniq son, kasr yoki ixcham ifoda bo'lsin (masalan: "5", "11/4", "sqrt26", "π/6")
- "answer" maydoniga taqqoslash uchun probelsiz, kichik harfli, oddiy shakl yozing
- "display" maydoniga chiroyli ko'rinishini yozing
- Masalalarni takrorlamang`,
    });
    return experimental_output;
  });
