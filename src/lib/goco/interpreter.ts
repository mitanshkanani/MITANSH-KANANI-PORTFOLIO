import { tokenize, type Token } from "./tokenizer.ts";

/**
 * A small part of GOCO, interpreted in the browser: the four box types,
 * Display and Displaynl, arithmetic, comparisons, If, and both kinds of Loop.
 * Syntax follows https://www.gocoide.com/docx. The real compiler does far more.
 */

type Value = number | string | boolean;

export class GocoError extends Error {
  readonly line: number;
  /** Where the missing full stop belongs, when that is what went wrong. */
  readonly missingDotAt?: number;

  constructor(message: string, line: number, missingDotAt?: number) {
    super(message);
    this.line = line;
    this.missingDotAt = missingDotAt;
  }
}

export type RunResult = { ok: true; lines: string[] } | { ok: false; error: GocoError };

const TYPES = { Number: 0, Sentence: "", Letter: "", Logic: false } as const;
type TypeName = keyof typeof TYPES;
const isType = (text: string): text is TypeName => Object.hasOwn(TYPES, text);

const KEYWORDS = new Set([...Object.keys(TYPES), "Display", "Displaynl", "Input", "If", "Loop", "Till", "Break", "Continue", "True", "False", "And", "Or"]);
export const isKeyword = (text: string) => KEYWORDS.has(text);

const PRECEDENCE: Record<string, number> = {
  Or: 1, And: 2, "==": 3, "!=": 3, "<": 4, ">": 4, "<=": 4, ">=": 4, "+": 5, "-": 5, "*": 6, "/": 6, "%": 6,
};

const MAX_STEPS = 20_000;
const MAX_OUTPUT = 2_000;

type Signal = "next" | "break" | "continue";

class Program {
  private tokens: Token[];
  private at = 0;
  private boxes = new Map<string, { type: TypeName; value: Value }>();
  private output = "";
  private steps = 0;
  private lastLine: number;

  constructor(source: string) {
    this.lastLine = source.split("\n").length;
    this.tokens = tokenize(source).filter((t) => t.kind !== "space" && t.kind !== "comment");
  }

  run(): string[] {
    while (this.at < this.tokens.length) {
      const token = this.tokens[this.at];
      if (this.statement(true) !== "next") throw new GocoError(`${token.text} only works inside a Loop.`, token.line);
    }
    const lines = this.output.split("\n");
    if (lines.at(-1) === "") lines.pop();
    return lines;
  }

  // Statements. `live` is false while skipping a branch: still parsed, never executed.

  private statement(live: boolean): Signal {
    if (live && ++this.steps > MAX_STEPS) throw new GocoError("This loop never ends, so I stopped it.", this.line());
    const token = this.peek();
    if (!token) throw new GocoError("The program ends in the middle of something.", this.lastLine);

    if (isType(token.text)) {
      const type = token.text;
      this.next();
      const name = this.name();
      const value = this.accept("=") ? this.expression(live) : TYPES[type];
      if (live) this.store(name, value, type);
      this.fullStop();
      return "next";
    }
    if (token.text === "Display" || token.text === "Displaynl") {
      this.next();
      this.expect("(");
      const value = this.expression(live);
      this.expect(")");
      if (live) this.print(show(value) + (token.text === "Displaynl" ? "\n" : ""), token.line);
      this.fullStop();
      return "next";
    }
    if (token.text === "Break" || token.text === "Continue") {
      this.next();
      this.fullStop();
      return live ? (token.text === "Break" ? "break" : "continue") : "next";
    }
    if (token.text === "If") {
      this.next();
      this.expect("(");
      const test = this.expression(live);
      this.expect(")");
      return this.block(live && truth(test, token.line));
    }
    if (token.text === "Loop") return this.loop(live);
    if (token.kind === "word" && !isKeyword(token.text)) {
      this.change(live);
      this.fullStop();
      return "next";
    }
    if (token.kind === "word") throw new GocoError(`${token.text} isn't part of the small GOCO that runs on this page.`, token.line);
    throw new GocoError(`I didn't expect ${token.text} here.`, token.line);
  }

  private loop(live: boolean): Signal {
    const { line } = this.next()!;
    this.expect("(");
    const counted = isType(this.peek()?.text ?? "");
    if (counted) {
      const type = this.next()!.text as TypeName;
      const name = this.name();
      this.expect("=");
      const start = this.expression(live);
      if (live) this.store(name, start, type);
      this.expect("Till");
    }
    const testAt = this.at;
    let going = truth(this.expression(live), line, !live);
    let stepAt = -1;
    if (counted) {
      this.expect(",");
      stepAt = this.at;
      this.change(false);
    }
    this.expect(")");
    const bodyAt = this.at;

    let end = -1;
    while (live && going) {
      if (++this.steps > MAX_STEPS) throw new GocoError("This loop never ends, so I stopped it.", line);
      this.at = bodyAt;
      const signal = this.block(true);
      if (signal === "next") end = this.at;
      if (signal === "break") break;
      if (stepAt >= 0) {
        this.at = stepAt;
        this.change(true);
      }
      this.at = testAt;
      going = truth(this.expression(true), line);
    }
    if (end >= 0) this.at = end;
    else {
      this.at = bodyAt;
      this.block(false);
    }
    return "next";
  }

  private block(live: boolean): Signal {
    this.expect("{");
    while (!this.accept("}")) {
      if (!this.peek()) throw new GocoError("A { is missing its }.", this.lastLine);
      const signal = this.statement(live);
      if (signal !== "next") return signal;
    }
    return "next";
  }

  /** `x = 1`, `x += 1`, `x++` */
  private change(live: boolean) {
    const { line } = this.peek() ?? { line: this.lastLine };
    const name = this.name();
    const op = this.next();
    const box = live ? this.box(name, line) : undefined;
    let value: Value;
    if (op?.text === "++" || op?.text === "--") {
      value = box ? operate(op.text[0], box.value, 1, line) : 0;
    } else if (op?.text === "=") {
      value = this.expression(live);
    } else if (op && /^[-+*/%]=$/.test(op.text)) {
      const right = this.expression(live);
      value = box ? operate(op.text[0], box.value, right, line) : 0;
    } else {
      throw new GocoError(`I don't know what to do with ${name}.`, line);
    }
    if (box) this.store(name, value, box.type);
  }

  // Expressions

  private expression(live: boolean, floor = 0): Value {
    let left = this.unary(live);
    for (;;) {
      const op = this.peek();
      const rank = op ? PRECEDENCE[op.text] : undefined;
      if (!op || !rank || op.kind === "string" || rank <= floor) return left;
      this.next();
      const right = this.expression(live, rank);
      left = live ? operate(op.text, left, right, op.line) : left;
    }
  }

  private unary(live: boolean): Value {
    const token = this.next();
    if (!token) throw new GocoError("Something is missing at the end.", this.lastLine);
    if (token.kind === "number") return Number(token.text);
    if (token.kind === "string" || token.kind === "letter") return token.text.slice(1, -1);
    if (token.text === "True") return true;
    if (token.text === "False") return false;
    if (token.text === "-") {
      const value = this.unary(live);
      return live ? operate("-", 0, value, token.line) : 0;
    }
    if (token.text === "(") {
      const value = this.expression(live);
      this.expect(")");
      return value;
    }
    if (token.kind === "word" && !isKeyword(token.text)) return live ? this.box(token.text, token.line).value : 0;
    if (token.text === '"') throw new GocoError('A sentence needs a " at both ends.', token.line);
    throw new GocoError(`I expected a value but found ${token.text}`, token.line);
  }

  // Helpers

  private peek(): Token | undefined {
    return this.tokens[this.at];
  }
  private next(): Token | undefined {
    return this.tokens[this.at++];
  }
  private line() {
    return this.peek()?.line ?? this.lastLine;
  }
  private accept(text: string) {
    const token = this.peek();
    if (token?.text !== text || token.kind === "string") return false;
    this.at++;
    return true;
  }
  private expect(text: string) {
    if (!this.accept(text)) throw new GocoError(`I expected ${text} on this line.`, this.tokens[this.at - 1]?.line ?? this.line());
  }
  private name() {
    const token = this.next();
    if (token?.kind !== "word" || isKeyword(token.text)) throw new GocoError("A box needs a name.", token?.line ?? this.lastLine);
    return token.text;
  }
  /** The dot rule. */
  private fullStop() {
    if (this.peek()?.kind === "dot") {
      this.at++;
      return;
    }
    const before = this.tokens[this.at - 1];
    throw new GocoError("There's no full stop at the end.", before.line, before.start + before.text.length);
  }
  private box(name: string, line: number) {
    const box = this.boxes.get(name);
    if (!box) throw new GocoError(`There's no box called ${name}.`, line);
    return box;
  }
  private store(name: string, value: Value, type: TypeName) {
    if (typeof value !== typeof TYPES[type]) throw new GocoError(`${name} is a ${type}, so it can't hold ${show(value)}.`, this.tokens[this.at - 1].line);
    this.boxes.set(name, { type, value });
  }
  private print(text: string, line: number) {
    this.output += text;
    if (this.output.length > MAX_OUTPUT) throw new GocoError("That prints more than this page can hold.", line);
  }
}

function show(value: Value): string {
  if (typeof value === "boolean") return value ? "True" : "False";
  return typeof value === "number" ? String(Number(value.toFixed(6))) : value;
}

function truth(value: Value, line: number, skipping = false): boolean {
  if (skipping) return false;
  if (typeof value !== "boolean") throw new GocoError("The rule has to be True or False.", line);
  return value;
}

function operate(op: string, a: Value, b: Value, line: number): Value {
  if (op === "==") return a === b;
  if (op === "!=") return a !== b;
  if (op === "+" && (typeof a === "string" || typeof b === "string")) return show(a) + show(b);
  if (op === "And" || op === "Or") {
    if (typeof a !== "boolean" || typeof b !== "boolean") throw new GocoError(`${op} joins True and False values.`, line);
    return op === "And" ? a && b : a || b;
  }
  if (typeof a !== "number" || typeof b !== "number") throw new GocoError(`${op} only works with numbers.`, line);
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "<": return a < b;
    case ">": return a > b;
    case "<=": return a <= b;
    case ">=": return a >= b;
  }
  if (b === 0) throw new GocoError("You can't divide by zero.", line);
  return op === "/" ? a / b : a % b;
}

export function run(source: string): RunResult {
  try {
    return { ok: true, lines: new Program(source).run() };
  } catch (error) {
    if (error instanceof GocoError) return { ok: false, error };
    throw error;
  }
}
