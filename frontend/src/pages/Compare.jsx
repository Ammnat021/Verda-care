import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "@/lib/data";
import { useCompare } from "@/context/CompareContext";
import { MaskedLine, Overline, Reveal } from "@/components/Reveal";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GitCompareArrows, Trash2, X } from "lucide-react";

const ROWS = [
  { key: "sub", label: "Collection" },
  { key: "price", label: "Price", render: (p) => `$${p.price.toFixed(2)}` },
  { key: "size", label: "Size" },
  { key: "tagline", label: "In one line" },
  { key: "tags", label: "Key attributes", render: (p) => p.tags.join(" · ") },
  { key: "description", label: "Description" },
  { key: "usage", label: "Usage guide" },
];

export default function Compare() {
  const { ids, toggle, clear } = useCompare();
  const [all, setAll] = useState([]);

  useEffect(() => {
    getProducts().then((r) => setAll(r)).catch(() => {});
  }, []);

  const selected = useMemo(() => ids.map((id) => all.find((p) => p.id === id)).filter(Boolean), [ids, all]);
  const available = all.filter((p) => !ids.includes(p.id));

  return (
    <div data-testid="compare-page">
      <section className="mx-auto max-w-7xl px-6 md:px-12 pt-16 md:pt-24 pb-10">
        <Reveal><Overline>Side by side</Overline></Reveal>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl md:text-7xl tracking-tighter leading-[0.95] font-light text-forest" data-testid="compare-heading">
          <MaskedLine delay={0.15}>Compare,</MaskedLine>
          <MaskedLine delay={0.3}><em className="not-italic text-terracotta">decide.</em></MaskedLine>
        </h1>
        <Reveal delay={0.5} className="mt-6 max-w-lg">
          <p className="text-base md:text-lg text-moss font-light leading-relaxed">
            Choose up to three products and study their descriptions, usage guides and key attributes side by side.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 md:px-12 pb-24">
        <div className="flex flex-wrap items-center gap-4">
          <div className="w-72 max-w-full">
            <Select onValueChange={(v) => toggle(v)} value="" disabled={ids.length >= 3}>
              <SelectTrigger data-testid="compare-add-select" className="rounded-full border-sage bg-white">
                <SelectValue placeholder={ids.length >= 3 ? "Maximum 3 products" : "+ Add a product to compare"} />
              </SelectTrigger>
              <SelectContent className="bg-white border-sage max-h-80">
                {available.map((p) => (
                  <SelectItem key={p.id} value={p.id} data-testid={`compare-option-${p.id}`}>
                    {p.name} — {p.sub}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {ids.length > 0 && (
            <button onClick={clear} data-testid="compare-clear-button"
                    className="inline-flex items-center gap-2 rounded-full border border-sage px-5 py-2.5 text-sm font-medium text-moss hover:text-terracotta hover:border-terracotta transition-colors">
              <Trash2 className="h-4 w-4" /> Clear all
            </button>
          )}
        </div>

        {selected.length === 0 ? (
          <div className="mt-16 rounded-3xl border border-dashed border-sage-deep bg-white/50 px-8 py-24 text-center" data-testid="compare-empty-state">
            <GitCompareArrows className="mx-auto h-10 w-10 text-sage-deep" />
            <p className="mt-6 font-serif text-2xl text-forest">Nothing to compare yet</p>
            <p className="mx-auto mt-2 max-w-sm text-sm text-moss font-light">
              Add products with the picker above, or tap the + on any product card in our collections.
            </p>
            <Link to="/personal-care" data-testid="compare-empty-browse"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest px-8 py-3.5 text-sm font-semibold text-bone hover:bg-forest-deep transition-colors">
              Browse Personal Care
            </Link>
          </div>
        ) : (
          <div className="mt-10 overflow-x-auto rounded-3xl border border-sage bg-white" data-testid="compare-table">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr>
                  <th className="w-40 align-top p-6 bg-bone/60 border-b border-sage" />
                  {selected.map((p) => (
                    <th key={p.id} className="align-top p-6 border-b border-l border-sage" data-testid={`compare-col-${p.id}`}>
                      <div className="relative">
                        <button onClick={() => toggle(p.id)} data-testid={`compare-remove-${p.id}`}
                                className="absolute -top-2 -right-2 rounded-full border border-sage bg-white p-1.5 text-moss hover:text-terracotta hover:border-terracotta transition-colors"
                                title="Remove">
                          <X className="h-3.5 w-3.5" />
                        </button>
                        <div className="overflow-hidden rounded-t-[4rem] rounded-b-xl border border-sage">
                          <img src={p.img} alt={p.name} className="aspect-[4/3] w-full object-cover" />
                        </div>
                        <p className="mt-4 font-serif text-xl leading-tight text-ink">{p.name}</p>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row, ri) => (
                  <tr key={row.key} className={ri % 2 ? "bg-bone/40" : ""}>
                    <td className="p-6 text-xs tracking-[0.2em] uppercase font-semibold text-terracotta align-top border-t border-sage bg-bone/60">
                      {row.label}
                    </td>
                    {selected.map((p) => (
                      <td key={p.id} className="p-6 text-sm leading-relaxed text-ink/80 font-light align-top border-t border-l border-sage"
                          data-testid={`compare-cell-${row.key}-${p.id}`}>
                        {row.render ? row.render(p) : p[row.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}