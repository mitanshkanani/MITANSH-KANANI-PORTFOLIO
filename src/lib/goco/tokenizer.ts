export type TokenKind = "word" | "number" | "string" | "letter" | "symbol" | "dot" | "comment" | "space" | "unknown";

export interface Token {
  kind: TokenKind;
  text: string;
  /** Offset of the first character. */
  start: number;
  /** 1-based source line. */
  line: number;
}

const RULES: [TokenKind, RegExp][] = [
  ["space", /\s+/y],
  ["comment", /\/\/[^\n]*/y],
  ["string", /"[^"\n]*"/y],
  ["letter", /'[^'\n]'/y],
  // A dot only belongs to a number when a digit follows it, so "10." is 10 and a full stop.
  ["number", /\d+(?:\.\d+)?/y],
  ["word", /[A-Za-z_]\w*/y],
  ["symbol", /\+\+|--|[-+*/%]=|==|!=|<=|>=|[-+*/%=<>(){},]/y],
  ["dot", /\./y],
  ["unknown", /[\s\S]/y],
];

/** Lossless: joining every token's text gives the source back, so the editor can use it to highlight. */
export function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  let at = 0;
  let line = 1;
  while (at < source.length) {
    for (const [kind, rule] of RULES) {
      rule.lastIndex = at;
      const match = rule.exec(source);
      if (!match) continue;
      const text = match[0];
      tokens.push({ kind, text, start: at, line });
      at += text.length;
      line += text.split("\n").length - 1;
      break;
    }
  }
  return tokens;
}
