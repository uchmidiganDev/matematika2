import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

export function MathMarkdown({ children }: { children: string }) {
  return (
    <div className="text-sm leading-relaxed break-words [&_p]:my-1 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_code]:bg-background/40 [&_code]:px-1 [&_code]:rounded [&_strong]:font-semibold [&_.katex-display]:my-2 [&_.katex-display]:overflow-x-auto">
      <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
