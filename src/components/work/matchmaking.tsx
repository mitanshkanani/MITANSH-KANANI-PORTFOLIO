"use client";

import { useState } from "react";

const LIMIT = 90;
const ME = { x: 250, y: 215 };
/** Ring radii. The search passes one ring every third of the wait. */
const RINGS = [
  { label: "City", radius: 72, status: "Searching your city" },
  { label: "Region", radius: 150, status: "Searching your region" },
  { label: "Global", radius: 415, status: "Searching everywhere" },
];

/** Thirty players: the number of students it was tested with at once. */
const PLAYERS = [
  [212, 178], [289, 244], [196, 236],
  [150, 205], [178, 300], [262, 98], [345, 160], [368, 252], [330, 322], [196, 118],
  [60, 90], [98, 330], [38, 232], [130, 48], [214, 396], [330, 60], [420, 100], [452, 208], [430, 320], [366, 392],
  [500, 62], [530, 150], [548, 268], [506, 372], [84, 160], [300, 380], [486, 408], [580, 88], [478, 262], [26, 372],
] as const;

export function Matchmaking() {
  const [seconds, setSeconds] = useState(38);
  const stage = Math.min(2, Math.floor((seconds / LIMIT) * 3));
  const from = stage ? RINGS[stage - 1].radius : 14;
  const reach = from + (RINGS[stage].radius - from) * ((seconds / LIMIT) * 3 - stage);
  const status = seconds >= LIMIT ? "No match, so a bot takes the seat" : RINGS[stage].status;

  return (
    <figure className="min-w-0">
      <svg viewBox="0 0 600 430" className="w-full" aria-hidden>
        <clipPath id="field">
          <rect width="600" height="430" rx="8" />
        </clipPath>
        <g clipPath="url(#field)">
          <rect width="600" height="430" fill="var(--wash)" />
          <circle cx={ME.x} cy={ME.y} r={reach} fill="var(--line)" />
          {RINGS.slice(0, 2).map(({ label, radius }) => (
            <g key={label}>
              <circle cx={ME.x} cy={ME.y} r={radius} fill="none" stroke="var(--ink)" strokeOpacity="0.45" strokeWidth="1.5" />
              <text x={ME.x} y={ME.y + radius + 6} textAnchor="middle" fill="var(--ink)" fontSize="19" fontWeight="600" stroke="var(--line)" strokeWidth="6" strokeLinejoin="round" paintOrder="stroke">
                {label}
              </text>
            </g>
          ))}
          <text x="582" y="410" textAnchor="end" fill="var(--ink)" fontSize="19" fontWeight="600">
            Global
          </text>
          {PLAYERS.map(([x, y]) => {
            const found = Math.hypot(x - ME.x, y - ME.y) <= reach;
            return <circle key={`${x}-${y}`} cx={x} cy={y} r={found ? 7 : 5} fill="var(--ink)" opacity={found ? 1 : 0.35} />;
          })}
          <circle cx={ME.x} cy={ME.y} r="13" fill="var(--stop)" stroke="var(--ink)" strokeWidth="3" />
        </g>
      </svg>
      <label className="mt-4 flex items-baseline justify-between gap-4 font-semibold" htmlFor="waited">
        <span>{status}</span>
        <span className="shrink-0 tabular-nums">{seconds} seconds</span>
      </label>
      <input
        id="waited"
        type="range"
        min={0}
        max={LIMIT}
        value={seconds}
        aria-valuetext={`${seconds} seconds waited. ${status}.`}
        onChange={(event) => setSeconds(Number(event.target.value))}
        className="slider"
      />
      <figcaption className="mt-1 max-w-[62ch] text-soft">
        How a 1-vs-1 match finds an opponent. The search widens from city to region to global over about 90 seconds before
        falling back to a bot. Tested with around 30 concurrent students without a failed match, which is why there are 30
        players here. Drag to wait longer.
      </figcaption>
    </figure>
  );
}
