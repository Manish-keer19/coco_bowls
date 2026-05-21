export function Marquee() {
  const items = [
    "Hand-polished in Tamil Nadu",
    "Plastic-free packaging",
    "Worldwide express shipping",
    "Up-cycled coconut shell",
    "Fair-trade artisan partners",
    "Food-safe natural finish",
  ];
  const row = [...items, ...items];
  return (
    <div className="border-y border-border/70 bg-sand/60 py-5 overflow-hidden">
      <div className="marquee-track flex w-max gap-12 whitespace-nowrap text-[12px] uppercase tracking-[0.3em] text-coco-dark/80">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12">
            {t}
            <span className="text-coco/60">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
