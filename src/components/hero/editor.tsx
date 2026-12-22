import { isKeyword } from "@/lib/goco/interpreter";
import { tokenize, type Token } from "@/lib/goco/tokenizer";

function tokenClass({ kind, text }: Token) {
  if (kind === "dot") return "code-dot";
  if (kind === "word" && isKeyword(text)) return "font-bold";
  if (kind === "string" || kind === "letter") return "text-(--string)";
  if (kind === "comment") return "text-soft italic";
}

export function Editor({
  value,
  missingDotAt,
  onChange,
  onRun,
}: {
  value: string;
  missingDotAt?: number;
  onChange: (value: string) => void;
  onRun: () => void;
}) {
  return (
    <div className="editor">
      <pre aria-hidden>
        {tokenize(value).map((token) => (
          <span key={token.start}>
            <span className={tokenClass(token)}>{token.text}</span>
            {token.start + token.text.length === missingDotAt && <span className="code-gap" />}
          </span>
        ))}
        {"\n"}
      </pre>
      <textarea
        aria-label="GOCO program that prints the headline"
        value={value}
        maxLength={1500}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        autoComplete="off"
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
            event.preventDefault();
            onRun();
          }
        }}
      />
    </div>
  );
}
