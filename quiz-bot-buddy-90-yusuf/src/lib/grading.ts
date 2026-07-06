// Baholash mezoni (rasmga ko'ra)
// Total = 75 ball (100% = 75)
// 55 ta savol: har biri 75/55 ≈ 1.3636 ball
// Daraja:
//  A+: 70-75
//  A : 65-69.9
//  B+: 60-64.9
//  B : 55-59.9
//  C+: 50-54.9
//  C : 45-49.9
//  D : <45

export type Daraja = "A+" | "A" | "B+" | "B" | "C+" | "C" | "D";

export function calcBall(correctCount: number, total = 55): number {
  return +((correctCount / total) * 75).toFixed(2);
}

export function calcDaraja(ball: number): Daraja {
  if (ball >= 70) return "A+";
  if (ball >= 65) return "A";
  if (ball >= 60) return "B+";
  if (ball >= 55) return "B";
  if (ball >= 50) return "C+";
  if (ball >= 45) return "C";
  return "D";
}

export const DARAJA_COLOR: Record<Daraja, string> = {
  "A+": "bg-green-500",
  A: "bg-blue-500",
  "B+": "bg-fuchsia-500",
  B: "bg-pink-400",
  "C+": "bg-orange-500",
  C: "bg-yellow-400 text-black",
  D: "bg-gray-500",
};
