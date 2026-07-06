import pkg from "react-katex";
const { BlockMath, InlineMath } = pkg as any;

export function Math({ tex, block = true }: { tex: string; block?: boolean }) {
  try {
    return block ? <BlockMath math={tex} /> : <InlineMath math={tex} />;
  } catch {
    return <code className="text-xs">{tex}</code>;
  }
}
