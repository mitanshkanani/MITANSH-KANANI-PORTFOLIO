"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { heroProgram, intro, site } from "@/content/site";
import { run, type GocoError } from "@/lib/goco/interpreter";
import { Editor } from "@/components/hero/editor";

const first = run(heroProgram);
const firstOutput = first.ok ? first.lines : [site.name];

export function Hero() {
  const [source, setSource] = useState(heroProgram);
  const [ran, setRan] = useState(heroProgram);
  const [output, setOutput] = useState(firstOutput);
  const [error, setError] = useState<GocoError | null>(null);
  const [prints, setPrints] = useState(0);
  const top = useRef<HTMLElement>(null);

  const edited = source !== ran;

  function execute(program: string) {
    const result = run(program);
    setRan(program);
    if (!result.ok) return setError(result.error);
    setError(null);
    setOutput(result.lines);
    setPrints((n) => n + 1);
  }

  // On a phone the headline can be out of sight above the editor. Bring the output into view.
  useEffect(() => {
    if (prints && top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView();
  }, [prints]);

  const [headline = "", ...rest] = output;
  const text = headline.trim().slice(0, 140);
  const words = text.split(" ");
  const starts = words.map((_, w) => words.slice(0, w).join(" ").length + (w ? 1 : 0));
  const letters = Math.max(text.length + 1, 6);
  const style = {
    "--letters": letters,
    "--longest": Math.min(14, Math.max(5, ...words.map((w) => w.length))),
    "--cap": text.length > 60 ? "3.25rem" : text.length > 28 ? "4.5rem" : "6.5rem",
  } as CSSProperties;

  return (
    <section ref={top} id="top" className="shell scroll-mt-20 pt-10 pb-24 md:pt-16 md:pb-36">
      <div key={prints} className={`headline ${prints ? "printed" : ""}`} style={style}>
        <h1 className="display" aria-label={text || "Nothing printed"}>
          {words.map((word, w) => (
            <span key={w}>
              <span className={w === words.length - 1 ? "inline-block max-w-full" : undefined}>
                {[...word].map((letter, i) => (
                  <span key={i} className="letter" style={{ "--i": starts[w] + i } as CSSProperties}>
                    {letter}
                  </span>
                ))}
                {w === words.length - 1 && (
                  <button
                    type="button"
                    className="run-stop"
                    data-state={error ? "missing" : edited ? "edited" : undefined}
                    aria-label="Run the program that prints this headline"
                    onClick={() => execute(source)}
                  />
                )}
              </span>{" "}
            </span>
          ))}
        </h1>
        {rest.length > 0 && <p className="lede mt-5 max-h-60 overflow-auto whitespace-pre-wrap md:mt-7">{rest.join("\n")}</p>}
      </div>
      <p className="sr-only" role="status">
        {prints > 0 && !error ? `Printed: ${output.join(", ")}` : ""}
      </p>

      <div className="mt-10 grid gap-14 md:mt-20 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div className="max-w-[60ch] space-y-5 max-lg:order-last">
          {intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="min-w-0">
          <Editor value={source} missingDotAt={edited ? undefined : error?.missingDotAt} onChange={setSource} onRun={() => execute(source)} />
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
            <button type="button" className="button" onClick={() => execute(source)}>
              Run
            </button>
            {source !== heroProgram && (
              <button
                type="button"
                className="link min-h-11"
                onClick={() => {
                  setSource(heroProgram);
                  execute(heroProgram);
                }}
              >
                Put it back
              </button>
            )}
            <p role="alert" className="font-semibold text-wrong">
              {error && !edited ? `Line ${error.line}: ${error.message}` : ""}
            </p>
          </div>
          <p className="mt-4 max-w-[52ch] text-soft">
            That&apos;s GOCO, and it printed the headline above. Change it, then press Run or the big full stop. Every GOCO
            statement ends with a full stop. Leave one out and{" "}
            <a className="link" href={site.gocoDocs}>
              the program won&apos;t run
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
