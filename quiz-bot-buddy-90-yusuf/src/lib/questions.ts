// Matematika savollari bazasi — 165 ta
// type: "mcq" yoki "open". Open uchun foydalanuvchi javobni o'zi yozadi.
export type QType = "mcq" | "open";
export type Topic =
  | "Logarifmlar"
  | "Ko'rsatkichli"
  | "Trigonometriya"
  | "Hosila"
  | "Limitlar"
  | "Funksiya"
  | "Integrallar"
  | "Parametr"
  | "Aralash";

export interface Question {
  id: number;
  topic: Topic;
  latex: string; // KaTeX (block) ifoda
  prompt?: string; // qo'shimcha matn
  answer: string; // to'g'ri javob (normallashtirilgan, lowercase, probelsiz)
  display?: string; // ko'rsatish uchun chiroyli javob
}

// Helper: javobni normallashtirish (taqqoslash uchun)
export const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[≈~]/g, "")
    .replace(/[{}]/g, "")
    .replace(/\\/g, "")
    .replace(/[()]/g, "")
    .trim();

export const QUESTIONS: Question[] = [
  // ===== Logarifmlar 1-20 =====
  { id: 1, topic: "Logarifmlar", latex: "\\log_2(x-1)+\\log_2(x-3)=4", answer: "5", display: "x=5" },
  { id: 2, topic: "Logarifmlar", latex: "\\log_3(x+4)-\\log_3(x-2)=2", answer: "11/4", display: "x=11/4" },
  { id: 3, topic: "Logarifmlar", latex: "\\log_x 64=3", answer: "4", display: "x=4" },
  { id: 4, topic: "Logarifmlar", latex: "\\log_2(\\log_3 x)=2", answer: "81", display: "x=81" },
  { id: 5, topic: "Logarifmlar", latex: "\\log_4(x^2-5x+4)=2", answer: "8,-3", display: "x=8; -3" },
  { id: 6, topic: "Logarifmlar", latex: "\\log_5(x+1)+\\log_5(x-1)=2", answer: "sqrt26", display: "x=√26" },
  { id: 7, topic: "Logarifmlar", latex: "\\log_2 x+\\log_4 x+\\log_8 x=11", answer: "64", display: "x=64" },
  { id: 8, topic: "Logarifmlar", latex: "\\log_3(x^2-1)=2", answer: "sqrt10,-sqrt10", display: "x=±√10" },
  { id: 9, topic: "Logarifmlar", latex: "\\log_2(x+3)=\\log_4(4x+4)", answer: "0,4", display: "x=0; 4" },
  { id: 10, topic: "Logarifmlar", latex: "\\log_2(x^2-3x)=3", answer: "(3+sqrt41)/2", display: "x=(3+√41)/2" },
  { id: 11, topic: "Logarifmlar", latex: "\\log_7(x+6)-\\log_7 x=1", answer: "1", display: "x=1" },
  { id: 12, topic: "Logarifmlar", latex: "\\log_2(x-2)+\\log_2(x+2)=5", answer: "6", display: "x=6" },
  { id: 13, topic: "Logarifmlar", latex: "\\log_9(x^2-7x+12)=1", answer: "3,4", display: "x=3; 4" },
  { id: 14, topic: "Logarifmlar", latex: "\\log_3(2x-1)+\\log_3(x-2)=3", answer: "(5+sqrt163)/4", display: "x=(5+√163)/4" },
  { id: 15, topic: "Logarifmlar", latex: "\\log_x 125=3", answer: "5", display: "x=5" },
  { id: 16, topic: "Logarifmlar", latex: "\\log_2(x+1)+\\log_2(x-1)=\\log_2 4", answer: "sqrt5", display: "x=√5" },
  { id: 17, topic: "Logarifmlar", latex: "\\log_4 x+\\log_2 x=6", answer: "16", display: "x=16" },
  { id: 18, topic: "Logarifmlar", latex: "\\log_5(x^2-4x)=1", answer: "5", display: "x=5" },
  { id: 19, topic: "Logarifmlar", latex: "\\log_2(\\log_2 x)=3", answer: "256", display: "x=256" },
  { id: 20, topic: "Logarifmlar", latex: "\\log_2(x+1)=3", answer: "7", display: "x=7" },

  // ===== Ko'rsatkichli 21-35 =====
  { id: 21, topic: "Ko'rsatkichli", latex: "2^{2x}-5\\cdot 2^x+6=0", answer: "1,log2(3)", display: "x=1; log₂3" },
  { id: 22, topic: "Ko'rsatkichli", latex: "3^{2x}-10\\cdot 3^x+9=0", answer: "0,2", display: "x=0; 2" },
  { id: 23, topic: "Ko'rsatkichli", latex: "5^{2x}-26\\cdot 5^x+25=0", answer: "0,2", display: "x=0; 2" },
  { id: 24, topic: "Ko'rsatkichli", latex: "4^x-5\\cdot 2^x+4=0", answer: "0,2", display: "x=0; 2" },
  { id: 25, topic: "Ko'rsatkichli", latex: "9^x-28\\cdot 3^x+27=0", answer: "1,3", display: "x=1; 3" },
  { id: 26, topic: "Ko'rsatkichli", latex: "8^x+2^{x+3}=96", answer: "2", display: "x=2" },
  { id: 27, topic: "Ko'rsatkichli", latex: "27^x=9^{x+2}", answer: "4", display: "x=4" },
  { id: 28, topic: "Ko'rsatkichli", latex: "2^{x+1}+2^x=96", answer: "5", display: "x=5" },
  { id: 29, topic: "Ko'rsatkichli", latex: "3^{x+1}-4\\cdot 3^x=81", answer: "4", display: "x=4" },
  { id: 30, topic: "Ko'rsatkichli", latex: "16^x-17\\cdot 4^x+16=0", answer: "0,2", display: "x=0; 2" },
  { id: 31, topic: "Ko'rsatkichli", latex: "25^x-30\\cdot 5^x+25=0", answer: "0,2", display: "x=0; 2" },
  { id: 32, topic: "Ko'rsatkichli", latex: "7^{x+1}=49^{x-1}", answer: "3", display: "x=3" },
  { id: 33, topic: "Ko'rsatkichli", latex: "2^x+2^{-x}=5/2", answer: "1,-1", display: "x=±1" },
  { id: 34, topic: "Ko'rsatkichli", latex: "3^x+3^{-x}=10/3", answer: "1,-1", display: "x=±1" },
  { id: 35, topic: "Ko'rsatkichli", latex: "5^x+5^{-x}=26/5", answer: "1,-1", display: "x=±1" },

  // ===== Trigonometriya 36-55 =====
  { id: 36, topic: "Trigonometriya", latex: "\\sin x=\\frac{\\sqrt3}{2}", answer: "pi/3", display: "π/3+2kπ; 2π/3+2kπ" },
  { id: 37, topic: "Trigonometriya", latex: "\\cos x=-\\frac12", answer: "2pi/3", display: "2π/3+2kπ" },
  { id: 38, topic: "Trigonometriya", latex: "\\tan x=\\sqrt3", answer: "pi/3", display: "π/3+kπ" },
  { id: 39, topic: "Trigonometriya", latex: "2\\sin^2 x-3\\sin x+1=0", answer: "1,1/2", display: "sinx=1; 1/2" },
  { id: 40, topic: "Trigonometriya", latex: "2\\cos^2 x-3\\cos x+1=0", answer: "1,1/2", display: "cosx=1; 1/2" },
  { id: 41, topic: "Trigonometriya", latex: "\\sin 2x=\\frac12", answer: "pi/12", display: "π/12+kπ; 5π/12+kπ" },
  { id: 42, topic: "Trigonometriya", latex: "\\cos 2x=-\\frac12", answer: "pi/3", display: "π/3+kπ; 2π/3+kπ" },
  { id: 43, topic: "Trigonometriya", latex: "\\tan 2x=1", answer: "pi/8", display: "π/8+kπ/2" },
  { id: 44, topic: "Trigonometriya", latex: "\\sin x+\\cos x=\\sqrt2", answer: "pi/4", display: "π/4+2kπ" },
  { id: 45, topic: "Trigonometriya", latex: "\\sin x-\\cos x=0", answer: "pi/4", display: "π/4+kπ" },
  { id: 46, topic: "Trigonometriya", latex: "4\\sin x\\cos x=\\sqrt3", answer: "pi/6", display: "π/6+kπ; π/3+kπ" },
  { id: 47, topic: "Trigonometriya", latex: "2\\sin^2 x=1", answer: "pi/4", display: "π/4+kπ/2" },
  { id: 48, topic: "Trigonometriya", latex: "2\\cos^2 x=1", answer: "pi/4", display: "π/4+kπ/2" },
  { id: 49, topic: "Trigonometriya", latex: "\\sin x\\cos x=\\frac14", answer: "pi/12", display: "π/12+kπ; 5π/12+kπ" },
  { id: 50, topic: "Trigonometriya", latex: "\\sin^2 x+\\sin x-2=0", answer: "1", display: "sinx=1" },
  { id: 51, topic: "Trigonometriya", latex: "\\cos^2 x-\\cos x=0", answer: "0,1", display: "cosx=0; 1" },
  { id: 52, topic: "Trigonometriya", latex: "\\sin x=\\cos x", answer: "pi/4", display: "π/4+kπ" },
  { id: 53, topic: "Trigonometriya", latex: "\\tan x+\\sqrt3=0", answer: "-pi/3", display: "-π/3+kπ" },
  { id: 54, topic: "Trigonometriya", latex: "2\\sin x-\\sqrt2=0", answer: "pi/4", display: "π/4+2kπ; 3π/4+2kπ" },
  { id: 55, topic: "Trigonometriya", latex: "2\\cos x+\\sqrt3=0", answer: "5pi/6", display: "5π/6+2kπ; 7π/6+2kπ" },

  // ===== Hosila 56-75 =====
  { id: 56, topic: "Hosila", prompt: "Ekstremumlarini toping", latex: "y=x^3-6x^2+9x+1", answer: "max(1,5)min(3,1)", display: "max(1;5), min(3;1)" },
  { id: 57, topic: "Hosila", prompt: "Minimumini toping", latex: "y=x^4-4x^2+1", answer: "-3", display: "-3" },
  { id: 58, topic: "Hosila", prompt: "Minimumini toping (x>0)", latex: "y=x+\\frac1x", answer: "2", display: "2" },
  { id: 59, topic: "Hosila", prompt: "Kritik nuqtalarini toping", latex: "y=x^5-5x", answer: "1,-1", display: "x=±1" },
  { id: 60, topic: "Hosila", prompt: "O'sish/kamayish oraliqlarini toping", latex: "y=x^3-3x+2", answer: "osib(-inf,-1)(1,inf)kamayadi(-1,1)", display: "O'sadi: (-∞;-1)∪(1;∞), kamayadi: (-1;1)" },
  { id: 61, topic: "Hosila", prompt: "Hosilasini toping", latex: "y=x^2 e^x", answer: "e^x(x^2+2x)", display: "y'=eˣ(x²+2x)" },
  { id: 62, topic: "Hosila", prompt: "Hosilasini toping", latex: "y=(x^2+1)^6", answer: "12x(x^2+1)^5", display: "y'=12x(x²+1)⁵" },
  { id: 63, topic: "Hosila", prompt: "Hosilasini toping", latex: "y=\\sqrt{x^2+9}", answer: "x/sqrt(x^2+9)", display: "y'=x/√(x²+9)" },
  { id: 64, topic: "Hosila", prompt: "Hosilasini toping", latex: "y=\\frac{x+2}{x-3}", answer: "-5/(x-3)^2", display: "y'=-5/(x-3)²" },
  { id: 65, topic: "Hosila", prompt: "Hosilasini toping", latex: "y=\\ln(x^2+4)", answer: "2x/(x^2+4)", display: "y'=2x/(x²+4)" },
  { id: 66, topic: "Hosila", prompt: "Hosilasini toping", latex: "y=e^{2x}\\sin x", answer: "e^(2x)(2sinx+cosx)", display: "y'=e²ˣ(2sinx+cosx)" },
  { id: 67, topic: "Hosila", prompt: "Hosilasini toping", latex: "y=x^2\\ln x", answer: "2xlnx+x", display: "y'=2x·lnx+x" },
  { id: 68, topic: "Hosila", prompt: "Hosilasini toping", latex: "y=\\tan(3x)", answer: "3sec^2(3x)", display: "y'=3sec²(3x)" },
  { id: 69, topic: "Hosila", prompt: "Hosilasini toping", latex: "y=\\sin(x^2)", answer: "2xcos(x^2)", display: "y'=2x·cos(x²)" },
  { id: 70, topic: "Hosila", prompt: "Hosilasini toping", latex: "y=\\cos(2x+1)", answer: "-2sin(2x+1)", display: "y'=-2sin(2x+1)" },
  { id: 71, topic: "Hosila", prompt: "Hosilasini toping", latex: "y=(3x-1)^8", answer: "24(3x-1)^7", display: "y'=24(3x-1)⁷" },
  { id: 72, topic: "Hosila", prompt: "Hosilasini toping", latex: "y=\\frac1{x^2+1}", answer: "-2x/(x^2+1)^2", display: "y'=-2x/(x²+1)²" },
  { id: 73, topic: "Hosila", prompt: "Hosilasini toping", latex: "y=\\sqrt{5x+1}", answer: "5/(2sqrt(5x+1))", display: "y'=5/(2√(5x+1))" },
  { id: 74, topic: "Hosila", prompt: "Hosilasini toping", latex: "y=\\ln(\\sin x)", answer: "cotx", display: "y'=ctgx" },
  { id: 75, topic: "Hosila", prompt: "Hosilasini toping", latex: "y=e^x(x^2+1)", answer: "e^x(x^2+2x+1)", display: "y'=eˣ(x²+2x+1)" },

  // ===== Limitlar 76-95 =====
  { id: 76, topic: "Limitlar", latex: "\\lim_{x\\to0}\\frac{\\sin 5x}{x}", answer: "5" },
  { id: 77, topic: "Limitlar", latex: "\\lim_{x\\to0}\\frac{\\tan x}{x}", answer: "1" },
  { id: 78, topic: "Limitlar", latex: "\\lim_{x\\to0}\\frac{1-\\cos x}{x^2}", answer: "1/2" },
  { id: 79, topic: "Limitlar", latex: "\\lim_{x\\to2}\\frac{x^2-4}{x-2}", answer: "4" },
  { id: 80, topic: "Limitlar", latex: "\\lim_{x\\to3}\\frac{x^2-9}{x-3}", answer: "6" },
  { id: 81, topic: "Limitlar", latex: "\\lim_{x\\to1}\\frac{x^3-1}{x-1}", answer: "3" },
  { id: 82, topic: "Limitlar", latex: "\\lim_{x\\to0}\\frac{\\sqrt{1+x}-1}{x}", answer: "1/2" },
  { id: 83, topic: "Limitlar", latex: "\\lim_{x\\to0}\\frac{e^x-1}{x}", answer: "1" },
  { id: 84, topic: "Limitlar", latex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-5}", answer: "2" },
  { id: 85, topic: "Limitlar", latex: "\\lim_{x\\to\\infty}\\frac{5x^3+4}{x^3+1}", answer: "5" },
  { id: 86, topic: "Limitlar", latex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)", answer: "1/2" },
  { id: 87, topic: "Limitlar", latex: "\\lim_{x\\to\\infty}\\frac{x+1}{x-1}", answer: "1" },
  { id: 88, topic: "Limitlar", latex: "\\lim_{x\\to0}\\frac{\\ln(1+x)}{x}", answer: "1" },
  { id: 89, topic: "Limitlar", latex: "\\lim_{x\\to0}\\frac{\\sin 2x}{3x}", answer: "2/3" },
  { id: 90, topic: "Limitlar", latex: "\\lim_{x\\to0}\\frac{1-\\cos 2x}{x^2}", answer: "2" },
  { id: 91, topic: "Limitlar", latex: "\\lim_{x\\to\\infty}\\frac{7x^2-1}{2x^2+3}", answer: "7/2" },
  { id: 92, topic: "Limitlar", latex: "\\lim_{x\\to0}\\frac{\\sqrt{4+x}-2}{x}", answer: "1/4" },
  { id: 93, topic: "Limitlar", latex: "\\lim_{x\\to1}\\frac{x^4-1}{x-1}", answer: "4" },
  { id: 94, topic: "Limitlar", latex: "\\lim_{x\\to0}\\frac{e^{2x}-1}{x}", answer: "2" },
  { id: 95, topic: "Limitlar", latex: "\\lim_{x\\to\\infty}\\frac{3x-1}{x+5}", answer: "3" },

  // ===== Funksiya 96-110 =====
  { id: 96, topic: "Funksiya", prompt: "Minimum qiymat", latex: "f(x)=x^2-4x+7", answer: "3" },
  { id: 97, topic: "Funksiya", prompt: "Minimum qiymat", latex: "f(x)=x^2+6x+5", answer: "-4" },
  { id: 98, topic: "Funksiya", prompt: "Aniqlanish sohasi", latex: "f(x)=\\frac1{x-2}", answer: "x!=2", display: "x≠2" },
  { id: 99, topic: "Funksiya", prompt: "Aniqlanish sohasi", latex: "f(x)=\\sqrt{x-5}", answer: "x>=5", display: "x≥5" },
  { id: 100, topic: "Funksiya", prompt: "Aniqlanish sohasi", latex: "f(x)=\\sqrt{9-x^2}", answer: "-3<=x<=3", display: "-3≤x≤3" },
  { id: 101, topic: "Funksiya", prompt: "Uchta nuqtasini ko'rsating", latex: "f(x)=|x-3|", answer: "(3,0)(4,1)(2,1)" },
  { id: 102, topic: "Funksiya", prompt: "Nol nuqtasini toping", latex: "f(x)=x^2-2x+1", answer: "1", display: "x=1" },
  { id: 103, topic: "Funksiya", prompt: "Ildizini toping", latex: "f(x)=x^3-8", answer: "2", display: "x=2" },
  { id: 104, topic: "Parametr", prompt: "Tenglama bitta ildizga ega bo'lsin", latex: "x^2-ax+4=0", answer: "4,-4", display: "a=±4" },
  { id: 105, topic: "Parametr", prompt: "Haqiqiy ildizlar bo'lsin", latex: "x^2+ax+9=0", answer: "a<=-6yokia>=6", display: "a≤-6 yoki a≥6" },
  { id: 106, topic: "Aralash", prompt: "x+1/x=6, x²+1/x²=?", latex: "x+\\frac1x=6", answer: "34" },
  { id: 107, topic: "Aralash", prompt: "x+1/x=5, x³+1/x³=?", latex: "x+\\frac1x=5", answer: "110" },
  { id: 108, topic: "Aralash", prompt: "a+b=8, ab=12, a²+b²=?", latex: "a+b=8,\\ ab=12", answer: "40" },
  { id: 109, topic: "Aralash", prompt: "a+b=10, ab=21, a³+b³=?", latex: "a+b=10,\\ ab=21", answer: "370" },
  { id: 110, topic: "Aralash", prompt: "x-1/x=4, x²+1/x²=?", latex: "x-\\frac1x=4", answer: "18" },

  // ===== Integrallar 111-130 =====
  { id: 111, topic: "Integrallar", latex: "\\int(4x^3+2x-1)dx", answer: "x^4+x^2-x+c" },
  { id: 112, topic: "Integrallar", latex: "\\int(x^4-3x^2+5)dx", answer: "x^5/5-x^3+5x+c" },
  { id: 113, topic: "Integrallar", latex: "\\int\\sqrt{x}\\,dx", answer: "2/3x^(3/2)+c" },
  { id: 114, topic: "Integrallar", latex: "\\int x^{5/2}\\,dx", answer: "2/7x^(7/2)+c" },
  { id: 115, topic: "Integrallar", latex: "\\int\\frac1x\\,dx", answer: "ln|x|+c" },
  { id: 116, topic: "Integrallar", latex: "\\int e^x\\,dx", answer: "e^x+c" },
  { id: 117, topic: "Integrallar", latex: "\\int e^{3x}\\,dx", answer: "1/3e^(3x)+c" },
  { id: 118, topic: "Integrallar", latex: "\\int\\sin x\\,dx", answer: "-cosx+c" },
  { id: 119, topic: "Integrallar", latex: "\\int\\cos x\\,dx", answer: "sinx+c" },
  { id: 120, topic: "Integrallar", latex: "\\int\\sin(2x)\\,dx", answer: "-1/2cos(2x)+c" },
  { id: 121, topic: "Integrallar", latex: "\\int\\cos(5x)\\,dx", answer: "1/5sin(5x)+c" },
  { id: 122, topic: "Integrallar", latex: "\\int(x+\\frac1x)dx", answer: "x^2/2+ln|x|+c" },
  { id: 123, topic: "Integrallar", latex: "\\int(3x-1)^4\\,dx", answer: "(3x-1)^5/15+c" },
  { id: 124, topic: "Integrallar", latex: "\\int(2x+5)^6\\,dx", answer: "(2x+5)^7/14+c" },
  { id: 125, topic: "Integrallar", latex: "\\int\\frac1{x^2}\\,dx", answer: "-1/x+c" },
  { id: 126, topic: "Integrallar", latex: "\\int\\frac1{x^3}\\,dx", answer: "-1/(2x^2)+c" },
  { id: 127, topic: "Integrallar", latex: "\\int(x^2+1)^2\\,dx", answer: "x^5/5+2/3x^3+x+c" },
  { id: 128, topic: "Integrallar", latex: "\\int(x^3-2x+4)dx", answer: "x^4/4-x^2+4x+c" },
  { id: 129, topic: "Integrallar", latex: "\\int(5x^2+7x-9)dx", answer: "5/3x^3+7/2x^2-9x+c" },
  { id: 130, topic: "Integrallar", latex: "\\int(x^5+x^2+1)dx", answer: "x^6/6+x^3/3+x+c" },

  // ===== Parametr 131-145 =====
  { id: 131, topic: "Parametr", prompt: "Bitta ildizga ega bo'lsin", latex: "x^2-ax+9=0", answer: "6,-6", display: "a=±6" },
  { id: 132, topic: "Parametr", prompt: "Haqiqiy ildizlar bo'lsin", latex: "x^2+(a-1)x+4=0", answer: "a<=-3yokia>=5", display: "a≤-3 yoki a≥5" },
  { id: 133, topic: "Parametr", prompt: "2 ta musbat ildiz", latex: "x^2-2ax+a=0", answer: "a>1", display: "a>1" },
  { id: 134, topic: "Parametr", prompt: "Ildizlari manfiy", latex: "x^2+ax+a=0", answer: "a>0", display: "a>0" },
  { id: 135, topic: "Parametr", prompt: "Bir ildiz 2 ga teng", latex: "x^2-(a+2)x+a=0", answer: "4" },
  { id: 136, topic: "Parametr", prompt: "Ildizsiz bo'lsin", latex: "x^2+ax+16=0", answer: "-8<a<8" },
  { id: 137, topic: "Parametr", prompt: "Ildizlari teng", latex: "x^2-ax+1=0", answer: "2,-2", display: "a=±2" },
  { id: 138, topic: "Parametr", prompt: "Yechimlari butun", latex: "x^2+2ax+a^2-9=0", answer: "-3,-2,-1,0,1,2,3" },
  { id: 139, topic: "Parametr", prompt: "Ildizlar yig'indisi 7", latex: "x^2-(a+1)x+a=0", answer: "6" },
  { id: 140, topic: "Parametr", prompt: "Ildizlar ko'paytmasi 6", latex: "x^2-5x+a=0", answer: "6" },
  { id: 141, topic: "Parametr", prompt: "Ildizlar qarama-qarshi", latex: "x^2+ax+4=0", answer: "0" },
  { id: 142, topic: "Parametr", prompt: "Ildizlari musbat", latex: "x^2-(a-3)x+2=0", answer: "a>3" },
  { id: 143, topic: "Parametr", prompt: "Bitta ildizga ega", latex: "x^2+3x+a=0", answer: "9/4" },
  { id: 144, topic: "Parametr", prompt: "Haqiqiy ildizlar", latex: "x^2+ax+25=0", answer: "a<=-10yokia>=10", display: "a≤-10 yoki a≥10" },
  { id: 145, topic: "Parametr", prompt: "Bir ildiz 1 ga teng", latex: "x^2-(2a+1)x+a=0", answer: "0" },

  // ===== Aralash 146-165 =====
  { id: 146, topic: "Aralash", prompt: "x+1/x=7, x²+1/x²=?", latex: "x+\\frac1x=7", answer: "47" },
  { id: 147, topic: "Aralash", prompt: "x+1/x=8, x³+1/x³=?", latex: "x+\\frac1x=8", answer: "496" },
  { id: 148, topic: "Aralash", prompt: "x+1/x=5, x⁴+1/x⁴=?", latex: "x+\\frac1x=5", answer: "527" },
  { id: 149, topic: "Aralash", prompt: "x-1/x=3, x²+1/x²=?", latex: "x-\\frac1x=3", answer: "11" },
  { id: 150, topic: "Aralash", prompt: "x-1/x=4, x³-1/x³=?", latex: "x-\\frac1x=4", answer: "52" },
  { id: 151, topic: "Aralash", prompt: "a+b=12, ab=20, a²+b²=?", latex: "a+b=12, ab=20", answer: "104" },
  { id: 152, topic: "Aralash", prompt: "a+b=10, ab=24, a³+b³=?", latex: "a+b=10, ab=24", answer: "280" },
  { id: 153, topic: "Aralash", prompt: "a+b=9, ab=14, a²+b²=?", latex: "a+b=9, ab=14", answer: "53" },
  { id: 154, topic: "Aralash", prompt: "a+b=15, ab=56, a³+b³=?", latex: "a+b=15, ab=56", answer: "855", display: "855 (3·15·56 hisobiga 15³-3·15·56=855)" },
  { id: 155, topic: "Aralash", prompt: "a+b=11, ab=18, a²+b²=?", latex: "a+b=11, ab=18", answer: "85" },
  { id: 156, topic: "Logarifmlar", latex: "\\log_2 x+\\log_2(x-2)=4", answer: "1+sqrt17", display: "x=1+√17" },
  { id: 157, topic: "Logarifmlar", latex: "\\log_3(x+1)-\\log_3(x-2)=2", answer: "19/8", display: "x=19/8" },
  { id: 158, topic: "Ko'rsatkichli", latex: "2^x+2^{-x}=10/?", prompt: "2^x+2^(-x)=10/3 ni yeching, x=?", answer: "log2(3),-log2(3)", display: "x=±log₂3" },
  { id: 159, topic: "Ko'rsatkichli", latex: "3^x+3^{-x}=\\frac{28}{3}", answer: "2,-2", display: "x=±2" },
  { id: 160, topic: "Ko'rsatkichli", latex: "5^x+5^{-x}=\\frac{626}{25}", answer: "2,-2", display: "x=±2" },
  { id: 161, topic: "Trigonometriya", prompt: "sinx=4/5, x∈I-chorak. cosx=?", latex: "\\sin x=\\frac45", answer: "3/5" },
  { id: 162, topic: "Trigonometriya", prompt: "cosx=3/5, x∈IV-chorak. sinx=?", latex: "\\cos x=\\frac35", answer: "-4/5" },
  { id: 163, topic: "Trigonometriya", prompt: "tanx=3/4. sinx=?", latex: "\\tan x=\\frac34", answer: "3/5", display: "±3/5" },
  { id: 164, topic: "Trigonometriya", prompt: "sinx=12/13. tanx=?", latex: "\\sin x=\\frac{12}{13}", answer: "12/5" },
  { id: 165, topic: "Trigonometriya", prompt: "cosx=8/17. sinx=?", latex: "\\cos x=\\frac8{17}", answer: "15/17" },
];

// ===== Variantlarni avtomatik generatsiya qilish (MCQ uchun) =====
function shuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Distraktorlar generatsiya qilish: to'g'ri javobni ozgina o'zgartirib
export function generateOptions(q: Question, seed: number): string[] {
  const correct = q.display || q.answer;
  const distractors = makeDistractors(q, seed);
  const all = shuffle([correct, ...distractors.slice(0, 3)], seed + q.id);
  return all;
}

function makeDistractors(q: Question, seed: number): string[] {
  const correct = q.display || q.answer;
  const variants: string[] = [];
  // Sonli javoblar uchun ±1, ±2, multiplied
  const numMatch = correct.match(/-?\d+(\.\d+)?/);
  if (numMatch) {
    const n = parseFloat(numMatch[0]);
    const wrap = (v: number) => correct.replace(numMatch[0], String(v));
    variants.push(wrap(n + 1));
    variants.push(wrap(n - 1));
    variants.push(wrap(n * 2));
    variants.push(wrap(n + 2));
    variants.push(wrap(-n));
  }
  // Fraktsiya: 1/2 -> 1/3, 2/2, 1/4
  const fracMatch = correct.match(/(-?\d+)\/(\d+)/);
  if (fracMatch) {
    const [, a, b] = fracMatch;
    variants.push(correct.replace(fracMatch[0], `${a}/${+b + 1}`));
    variants.push(correct.replace(fracMatch[0], `${+a + 1}/${b}`));
    variants.push(correct.replace(fracMatch[0], `${b}/${a}`));
  }
  // Default fillers
  variants.push("0", "1", "2", "Yechim yo'q", "∞", "Aniqlanmagan");
  const unique = [...new Set(variants)].filter((v) => v !== correct);
  // Deterministic shuffle by seed
  return shuffle(unique, seed + q.id);
}

// Test sessiya yaratish: 40 MCQ + 15 ochiq, har safar har xil
export interface SessionQuestion {
  qid: number;
  type: QType;
  options?: string[]; // MCQ uchun
}
export function buildSession(seed: number): SessionQuestion[] {
  const all = shuffle(QUESTIONS, seed);
  const mcqPool = all.slice(0, 40);
  const openPool = all.slice(40, 55);
  const mcq: SessionQuestion[] = mcqPool.map((q) => ({
    qid: q.id,
    type: "mcq" as const,
    options: generateOptions(q, seed),
  }));
  const open: SessionQuestion[] = openPool.map((q) => ({ qid: q.id, type: "open" as const }));
  return [...mcq, ...open];
}
