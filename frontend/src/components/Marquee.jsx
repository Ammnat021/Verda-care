const ITEMS = [
  "Clinically crafted by nature",
  "ISO 22716 certified facility",
  "40 products · 8 collections",
  "Dermatologist & paediatrician tested",
  "100% recyclable packaging by 2027",
  "Free formulation guidance from our lab",
];

export function Marquee() {
  const row = ITEMS.map((t) => `${t}  ✦`).join("  ");
  return (
    <div className="overflow-hidden border-y border-forest-deep bg-forest py-4" data-testid="editorial-marquee">
      <div className="animate-marquee flex w-max whitespace-nowrap">
        {[0, 1].map((i) => (
          <span key={i} className="px-2 text-xs tracking-[0.3em] uppercase font-medium text-bone/90">
            {row}&nbsp;&nbsp;
          </span>
        ))}
      </div>
    </div>
  );
}