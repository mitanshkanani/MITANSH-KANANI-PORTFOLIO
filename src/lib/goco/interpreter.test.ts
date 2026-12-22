import { test } from "node:test";
import assert from "node:assert/strict";
import { run } from "./interpreter.ts";
import { tokenize } from "./tokenizer.ts";
import { heroProgram } from "../../content/site.ts";

const out = (source: string) => {
  const result = run(source);
  assert.ok(result.ok, result.ok ? "" : `line ${result.error.line}: ${result.error.message}`);
  return result.lines;
};
const fail = (source: string) => {
  const result = run(source);
  assert.ok(!result.ok, "expected an error");
  return result.error;
};

test("the headline program prints the name first", () => {
  assert.deepEqual(out(heroProgram), ["Mitansh Kanani", "Founder, software engineer, AI/ML engineer, quant"]);
});

test("examples from the GOCO docs", () => {
  assert.deepEqual(out('// a comment\nNumber myNumber = 10.\nDisplaynl("Hello, World!").'), ["Hello, World!"]);
  assert.deepEqual(out('Display("Hello, ").\nDisplaynl("my friend.").'), ["Hello, my friend."]);
  assert.deepEqual(out("Number piValue = 3.14.\nDisplaynl(piValue)."), ["3.14"]);
  assert.deepEqual(out("Number apples = 5.\napples++.\nDisplaynl(apples).\napples += 4.\nDisplaynl(apples)."), ["6", "10"]);
  assert.deepEqual(out("Number x = 5. Number y = 10. Displaynl(x == y). Displaynl(x < y). Displaynl(True And False)."), ["False", "True", "False"]);
  assert.deepEqual(out('Displaynl("My age is: " + 12).'), ["My age is: 12"]);
  assert.deepEqual(out("Number count = 0.\nLoop (count < 3) {\n Displaynl(count).\n count = count + 1.\n}"), ["0", "1", "2"]);
  assert.deepEqual(out('Loop (Number step = 0 Till step < 3, step++) {\n Displaynl("Walking step: " + step).\n}\nDisplaynl("done").'), [
    "Walking step: 0", "Walking step: 1", "Walking step: 2", "done",
  ]);
  assert.deepEqual(
    out("Loop (Number i = 1 Till i < 5, i++) {\n If (i == 2) {\n Continue.\n }\n If (i == 4) {\n Break.\n }\n Displaynl(i).\n}\nDisplaynl(9)."),
    ["1", "3", "9"],
  );
});

test("arithmetic binds the usual way", () => {
  assert.deepEqual(out("Displaynl(10 - 3 - 2). Displaynl(2 + 3 * 4). Displaynl((2 + 3) * 4). Displaynl(-3 + 5). Displaynl(10 % 3)."), ["5", "14", "20", "2", "1"]);
});

test("the dot rule: no full stop, no output", () => {
  const source = 'Sentence me = "Mitansh"\nDisplaynl(me).';
  const error = fail(source);
  assert.equal(error.line, 1);
  assert.equal(error.missingDotAt, source.indexOf("\n"));
  assert.equal(fail("Displaynl(1)").missingDotAt, 12);
});

test("mistakes are explained, never thrown", () => {
  assert.match(fail("Displaynl(nobody).").message, /no box called nobody/);
  assert.match(fail('Number x = "hi".').message, /is a Number/);
  assert.match(fail("Loop (True) {\n}").message, /never ends/);
  assert.match(fail("Displaynl(1 / 0).").message, /divide by zero/);
  assert.match(fail("Break.").message, /inside a Loop/);
  for (const odd of ["Displaynl(", '"', "Loop (", "If (1) {", "}", "Number.", "x", "Displaynl(\"a).", "{", "Loop (Number i = 0 Till i < 3) {}"]) fail(odd);
});

test("tokens give back the exact source", () => {
  const source = 'Number a = 1.5. // hi\n\tDisplaynl("x . y"). ≈';
  assert.equal(tokenize(source).map((t) => t.text).join(""), source);
});
