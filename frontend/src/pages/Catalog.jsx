import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getProducts } from "@/lib/data";
import { MaskedLine, Overline, Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { ProductModal } from "@/components/ProductModal";

const CONFIG = {
  "personal-care": {
    title: ["Personal", "Care"],
    blurb: "Daily rituals for skin, hair, body and the smallest members of the family — gentle by design, rigorous by testing.",
    subs: ["Skin Care", "Hair Care", "Body Care", "Baby Care"],
    img: "/images/site/boutique.jpg",
  },
  "health-care": {
    title: ["Health", "Care"],
    blurb: "Clinical-grade essentials for disinfection, patient support, medical skin care and relief — trusted in clinics, gentle at home.",
    subs: ["Medical Disinfection", "Patient Care", "Medical Skin Care", "Pain Relief"],
    img: "/images/site/medical.jpg",
  },
};

export default function Catalog({ category }) {
  const cfg = CONFIG[category];
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const sub = searchParams.get("sub") || "All";

  useEffect(() => {
    setLoading(true);
    getProducts(category)
      .then((r) => setProducts(r))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [category]);

  const filtered = useMemo(
    () => (sub === "All" ? products : products.filter((p) => p.sub === sub)),
    [products, sub]
  );

  return (
    <div data-testid={`${category}-page`}>
      <section className="mx-auto max-w-7xl px-6 md:px-12 pt-16 pb-12 md:pt-24 grid lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-7">
          <Reveal><Overline>{category === "personal-care" ? "Collection 01" : "Collection 02"}</Overline></Reveal>
          <h1 className="mt-4 font-serif text-4xl sm:text-5xl md:text-7xl tracking-tighter leading-[0.95] font-light text-forest" data-testid="catalog-heading">
            <MaskedLine delay={0.15}>{cfg.title[0]}</MaskedLine>
            <MaskedLine delay={0.3}><em className="not-italic text-terracotta">{cfg.title[1]}</em></MaskedLine>
          </h1>
          <Reveal delay={0.5} className="mt-6 max-w-lg">
            <p className="text-base md:text-lg text-moss font-light leading-relaxed">{cfg.blurb}</p>
          </Reveal>
        </div>
        <Reveal delay={0.3} className="lg:col-span-5 hidden lg:block">
          <div className="overflow-hidden rounded-t-[8rem] rounded-b-3xl border border-sage ml-auto max-w-sm">
            <img src={cfg.img} alt={cfg.title.join(" ")} className="aspect-[5/4] w-full object-cover" />
          </div>
        </Reveal>
      </section>

      <section className="sticky top-16 z-30 border-y border-sage/60 bg-bone/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 md:px-12 py-4 flex gap-2 overflow-x-auto" data-testid="subcategory-tabs">
          {["All", ...cfg.subs].map((s) => (
            <button
              key={s}
              data-testid={`tab-${s.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setSearchParams(s === "All" ? {} : { sub: s })}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                sub === s ? "bg-forest text-bone" : "text-moss hover:text-forest hover:bg-sage/60"
              }`}
            >
              {s}
              <span className="ml-2 text-xs opacity-60">
                {s === "All" ? products.length : products.filter((p) => p.sub === s).length}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 md:px-12 py-16 md:py-20">
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[4/5] rounded-t-[7rem] rounded-b-2xl bg-sage/60" />
                <div className="mt-4 h-4 w-2/3 rounded bg-sage/60" />
                <div className="mt-2 h-3 w-1/2 rounded bg-sage/40" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12" data-testid="catalog-grid">
            {filtered.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} onView={setSelected} />
            ))}
          </div>
        )}
      </section>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}