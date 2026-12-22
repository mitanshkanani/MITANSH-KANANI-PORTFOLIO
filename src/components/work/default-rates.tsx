/** One hundred loans, with the defaults filled in. The last dot covers the decimal by area. */
function Hundred({ rate }: { rate: number }) {
  return (
    <svg viewBox="0 0 200 200" className="w-full max-w-[22rem]" aria-hidden>
      {Array.from({ length: 100 }, (_, i) => {
        const share = Math.max(0, Math.min(1, rate - i));
        const cx = (i % 10) * 20 + 10;
        const cy = Math.floor(i / 10) * 20 + 10;
        return (
          <g key={i}>
            {share < 1 && <circle cx={cx} cy={cy} r="7.5" fill="var(--line)" />}
            {share > 0 && <circle cx={cx} cy={cy} r={7.5 * Math.sqrt(share)} fill="var(--stop)" />}
          </g>
        );
      })}
    </svg>
  );
}

const GROUPS = [
  { rate: 20.1, label: "of all the funded loans defaulted" },
  { rate: 11.6, label: "of the loans the engine approved defaulted" },
];

export function DefaultRates() {
  return (
    <figure className="mt-14">
      <div className="grid grid-cols-2 gap-6 sm:gap-14 lg:gap-20">
        {GROUPS.map(({ rate, label }) => (
          <div key={rate} className="flex flex-col gap-5 xl:flex-row xl:items-end">
            <Hundred rate={rate} />
            <p className="max-w-[14ch] text-lg leading-snug font-medium sm:text-xl">
              <span className="display block text-3xl sm:text-5xl">{rate}%</span>
              {label}
            </p>
          </div>
        ))}
      </div>
      <figcaption className="mt-7 max-w-[62ch] text-soft">
        Each dot is one loan in a hundred, from 212,801 loans the model had never seen.
      </figcaption>
    </figure>
  );
}
