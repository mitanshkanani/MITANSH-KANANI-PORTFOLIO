"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { classify, drawPath, EXAMPLES, FILTERS, POOLED, SIZE, stroke } from "@/lib/shape-net/network";

const STOP = "#ffb000";
const EMPTY = "rgb(255 255 255 / 0.16)";

/** Paint a square grid of values as dots whose area follows the value. */
function paint(canvas: HTMLCanvasElement | null, cells: number, value: (i: number) => number, colour: string, empty?: string) {
  const context = canvas?.getContext("2d");
  if (!canvas || !context) return;
  const pixels = Math.round(canvas.clientWidth * window.devicePixelRatio);
  if (canvas.width !== pixels) canvas.width = canvas.height = pixels;
  context.clearRect(0, 0, pixels, pixels);
  const cell = pixels / cells;
  for (let i = 0; i < cells * cells; i++) {
    const v = Math.min(1, value(i));
    const lit = v > 0.04;
    if (!lit && !empty) continue;
    context.fillStyle = lit ? colour : empty!;
    context.beginPath();
    context.arc(((i % cells) + 0.5) * cell, (Math.floor(i / cells) + 0.5) * cell, cell * (lit ? 0.14 + 0.34 * Math.sqrt(v) : 0.12), 0, Math.PI * 2);
    context.fill();
  }
}

export function ShapeNet() {
  const [grid, setGrid] = useState(() => drawPath(EXAMPLES.triangle));
  const [untouched, setUntouched] = useState(true);
  const pad = useRef<HTMLCanvasElement>(null);
  const maps = useRef<(HTMLCanvasElement | null)[]>([]);
  const last = useRef<[number, number] | null>(null);

  const reading = useMemo(() => classify(grid), [grid]);
  const blank = useMemo(() => grid.every((v) => v === 0), [grid]);

  const draw = useCallback(() => {
    paint(pad.current, SIZE, (i) => grid[i], STOP, EMPTY);
    const peak = Math.max(1e-6, ...reading.maps.map((map) => Math.max(...map)));
    reading.maps.forEach((map, f) => paint(maps.current[f], POOLED, (i) => (blank ? 0 : map[i] / peak), "#fff", EMPTY));
  }, [grid, reading, blank]);

  useEffect(() => {
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, [draw]);

  function point(event: PointerEvent<HTMLCanvasElement>): [number, number] {
    const box = event.currentTarget.getBoundingClientRect();
    return [((event.clientX - box.left) / box.width) * SIZE, ((event.clientY - box.top) / box.height) * SIZE];
  }

  function ink(to: [number, number], fresh = false) {
    const from = last.current ?? to;
    last.current = to;
    setGrid((old) => {
      const next = fresh ? new Float32Array(SIZE * SIZE) : old.slice();
      stroke(next, ...from, ...to);
      return next;
    });
  }

  function show(example?: keyof typeof EXAMPLES) {
    setUntouched(Boolean(example));
    setGrid(example ? drawPath(EXAMPLES[example]) : new Float32Array(SIZE * SIZE));
  }

  const isTriangle = reading.triangle > 0.5;
  const sure = Math.min(99.9, Math.max(reading.triangle, reading.square) * 100).toFixed(1);

  return (
    <figure className="mt-14">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div>
          <canvas
            ref={pad}
            role="img"
            aria-label="Drawing pad. Draw a triangle or a square with a mouse or finger, or use the buttons below."
            className="aspect-square w-full cursor-crosshair touch-none rounded-lg shadow-[0_0_0_1.5px_rgb(255_255_255/0.45)]"
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              last.current = null;
              ink(point(event), untouched);
              setUntouched(false);
            }}
            onPointerMove={(event) => last.current && ink(point(event))}
            onPointerUp={() => (last.current = null)}
            onPointerCancel={() => (last.current = null)}
          />
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" className="button" onClick={() => show()}>
              Clear
            </button>
            <button type="button" className="button button-quiet" onClick={() => show("triangle")}>
              Triangle
            </button>
            <button type="button" className="button button-quiet" onClick={() => show("square")}>
              Square
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-10">
          <p className="lede" role="status">
            <span className="display block text-[clamp(2.5rem,6vw,4.5rem)]">
              {blank ? "Draw something" : isTriangle ? "Triangle" : "Square"}
              {!blank && <span className="full-stop" aria-hidden />}
            </span>
            <span className="mt-2 block">
              {blank ? "A triangle or a square, any size, anywhere in the box." : `The network is ${sure}% sure.`}
            </span>
          </p>
          <div>
            <div className="grid grid-cols-4 gap-4 sm:gap-6" aria-hidden>
              {Array.from({ length: FILTERS }, (_, f) => (
                <canvas
                  key={f}
                  ref={(canvas) => {
                    maps.current[f] = canvas;
                  }}
                  className="aspect-square w-full"
                />
              ))}
            </div>
            <figcaption className="mt-6 max-w-[62ch] text-[#b9bdf0]">
              Draw over the triangle. These are the eight filters reading it, after convolution, ReLU and pooling. It&apos;s the
              same network as the Java version, running in your browser on weights trained with that Java code for this page. It
              only knows two shapes, so whatever you draw is one or the other.
            </figcaption>
          </div>
        </div>
      </div>
    </figure>
  );
}
