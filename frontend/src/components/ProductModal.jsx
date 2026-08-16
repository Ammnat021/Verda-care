import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useCompare } from "@/context/CompareContext";
import { Badge } from "@/components/ui/badge";
import { Check, GitCompareArrows } from "lucide-react";
import { Link } from "react-router-dom";

export function ProductModal({ product, onClose }) {
  const { ids, toggle } = useCompare();
  const inCompare = product && ids.includes(product.id);

  return (
    <Dialog open={!!product} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-3xl bg-bone border-sage p-0 overflow-hidden" data-testid="product-modal">
        {product && (
          <div className="grid md:grid-cols-2">
            <div className="relative h-64 md:h-auto">
              <img src={product.img} alt={product.name} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
            </div>
            <div className="p-8 md:p-10 max-h-[80vh] overflow-y-auto">
              <p className="text-xs tracking-[0.25em] uppercase font-semibold text-terracotta" data-testid="product-modal-subcategory">
                {product.sub}
              </p>
              <h2 className="mt-2 font-serif text-3xl md:text-4xl text-forest leading-tight" data-testid="product-modal-name">
                {product.name}
              </h2>
              <p className="mt-3 text-lg font-semibold text-ink" data-testid="product-modal-price">
                ${product.price.toFixed(2)} <span className="text-sm font-normal text-moss">· {product.size}</span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-moss font-light" data-testid="product-modal-description">
                {product.description}
              </p>
              <div className="mt-6 rounded-2xl bg-sage/50 p-5">
                <p className="text-xs tracking-[0.25em] uppercase font-semibold text-forest">How to use</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/80 font-light" data-testid="product-modal-usage">
                  {product.usage}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {product.tags.map((t) => (
                  <Badge key={t} variant="secondary" className="bg-sage text-forest font-normal">{t}</Badge>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  data-testid="product-modal-compare-button"
                  onClick={() => toggle(product.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300 ${
                    inCompare ? "bg-terracotta text-white hover:bg-terracotta/90" : "bg-forest text-bone hover:bg-forest-deep"
                  }`}
                >
                  {inCompare ? <Check className="h-4 w-4" /> : <GitCompareArrows className="h-4 w-4" />}
                  {inCompare ? "In Comparison" : "Add to Compare"}
                </button>
                <Link to="/compare" onClick={onClose} data-testid="product-modal-view-comparison"
                      className="inline-flex items-center gap-2 rounded-full border border-forest px-6 py-3 text-sm font-semibold text-forest hover:bg-forest hover:text-bone transition-colors duration-300">
                  View Comparison
                </Link>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}