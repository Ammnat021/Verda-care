import { motion } from "framer-motion";
import { useCompare } from "@/context/CompareContext";
import { Check, Plus } from "lucide-react";

export function ProductCard({ product, onView, index = 0 }) {
  const { ids, toggle } = useCompare();
  const inCompare = ids.includes(product.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group"
      data-testid={`product-card-${product.id}`}
    >
      <button onClick={() => onView(product)} data-testid={`product-view-${product.id}`}
              className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-t-[7rem] rounded-b-2xl">
        <div className="relative overflow-hidden rounded-t-[7rem] rounded-b-2xl border border-sage bg-white">
          <img src={product.img} alt={product.name} loading="lazy"
               className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
          <div className="absolute inset-0 bg-forest/0 transition-colors duration-500 group-hover:bg-forest/10" />
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-bone/90 backdrop-blur px-4 py-1.5 text-xs font-semibold text-forest opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
            View details
          </span>
        </div>
      </button>
      <div className="flex items-start justify-between gap-3 pt-4 px-1">
        <div>
          <p className="text-[10px] tracking-[0.25em] uppercase font-semibold text-terracotta">{product.sub}</p>
          <h3 className="mt-1 font-serif text-lg sm:text-xl leading-tight text-ink">{product.name}</h3>
          <p className="mt-1 text-xs text-moss font-light line-clamp-2">{product.tagline}</p>
          <p className="mt-2 text-sm font-semibold text-forest" data-testid={`product-price-${product.id}`}>
            ${product.price.toFixed(2)}
          </p>
        </div>
        <button
          onClick={() => toggle(product.id)}
          data-testid={`compare-toggle-${product.id}`}
          title={inCompare ? "Remove from comparison" : "Add to comparison"}
          className={`mt-1 shrink-0 rounded-full p-2.5 border transition-colors duration-300 ${
            inCompare
              ? "bg-terracotta border-terracotta text-white"
              : "border-sage-deep text-forest hover:bg-forest hover:border-forest hover:text-bone"
          }`}
        >
          {inCompare ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </button>
      </div>
    </motion.article>
  );
}