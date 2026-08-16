import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getProducts, getNews } from "@/lib/data";
import { MaskedLine, Overline, Reveal } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { ProductCard } from "@/components/ProductCard";
import { ProductModal } from "@/components/ProductModal";

const HERO_IMG = "/images/site/hero.jpg";

const COLLECTIONS = [
  { name: "Skin Care", to: "/personal-care?sub=Skin%20Care", img: "/images/site/col-skin.jpg" },
  { name: "Hair Care", to: "/personal-care?sub=Hair%20Care", img: "/images/site/col-hair.jpg" },
  { name: "Body Care", to: "/personal-care?sub=Body%20Care", img: "/images/site/col-body.jpg" },
  { name: "Baby Care", to: "/personal-care?sub=Baby%20Care", img: "/images/site/col-baby.jpg" },
  { name: "Medical Disinfection", to: "/health-care?sub=Medical%20Disinfection", img: "/images/site/col-disinfection.jpg" },
  { name: "Patient Care", to: "/health-care?sub=Patient%20Care", img: "/images/site/medical.jpg" },
  { name: "Medical Skin Care", to: "/health-care?sub=Medical%20Skin%20Care", img: "/images/site/col-medskin.jpg" },
  { name: "Pain Relief", to: "/health-care?sub=Pain%20Relief", img: "/images/site/col-pain.jpg" },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [news, setNews] = useState([]);
  const [selected, setSelected] = useState(null);
  const { scrollY } = useScroll();
  const yHero = useTransform(scrollY, [0, 700], [0, 110]);

  useEffect(() => {
    getProducts().then((r) => setFeatured(r.filter((_, i) => i % 5 === 0).slice(0, 8))).catch(() => {});
    getNews().then((r) => setNews(r.slice(0, 3))).catch(() => {});
  }, []);

  return (
    <div data-testid="home-page">
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 md:px-12 pt-16 pb-24 md:pt-24 md:pb-32 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <Reveal delay={0.1}><Overline>Verdé Care — Rotterdam, NL</Overline></Reveal>
            <h1 className="mt-6 font-serif text-4xl sm:text-5xl md:text-7xl xl:text-8xl leading-[0.95] tracking-tighter font-light text-forest" data-testid="hero-heading">
              <MaskedLine delay={0.2}>Care, clinically</MaskedLine>
              <MaskedLine delay={0.35}><em className="not-italic text-terracotta">crafted</em> by</MaskedLine>
              <MaskedLine delay={0.5}>nature.</MaskedLine>
            </h1>
            <Reveal delay={0.7} className="mt-8 max-w-md">
              <p className="text-base md:text-lg leading-relaxed text-moss font-light">
                Forty personal and health care essentials across eight collections — every formula
                dermatologist-tested, every ingredient traceable to our own laboratory.
              </p>
            </Reveal>
            <Reveal delay={0.85} className="mt-10 flex flex-wrap gap-4">
              <Link to="/personal-care" data-testid="hero-cta-personal-care"
                    className="group inline-flex items-center gap-2 rounded-full bg-forest px-8 py-4 text-sm font-semibold text-bone hover:bg-forest-deep transition-colors duration-300">
                Explore Personal Care
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link to="/health-care" data-testid="hero-cta-health-care"
                    className="inline-flex items-center gap-2 rounded-full border border-forest px-8 py-4 text-sm font-semibold text-forest hover:bg-forest hover:text-bone transition-colors duration-300">
                Explore Health Care
              </Link>
            </Reveal>
          </div>
          <div className="lg:col-span-5 relative">
            <motion.div style={{ y: yHero }} className="relative">
              <div className="overflow-hidden rounded-t-[10rem] rounded-b-[2rem] border border-sage shadow-2xl shadow-forest/10">
                <img src={HERO_IMG} alt="Verdé Care boutique" className="aspect-[4/5] w-full object-cover" data-testid="hero-image" />
              </div>
              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white/85 backdrop-blur-xl border border-sage px-6 py-4 shadow-lg">
                <p className="font-serif text-3xl text-forest">40</p>
                <p className="text-xs tracking-[0.2em] uppercase text-moss">Products · 8 collections</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Marquee />

      <section className="mx-auto max-w-7xl px-6 md:px-12 py-24">
        <Reveal>
          <Overline>Two houses of care</Overline>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl tracking-tight text-forest max-w-xl" data-testid="collections-heading">
            Every ritual, from first bath to full recovery.
          </h2>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6" data-testid="collections-grid">
          {COLLECTIONS.map((c, i) => (
            <Reveal key={c.name} delay={(i % 4) * 0.08} className={i % 4 === 1 || i % 4 === 2 ? "lg:mt-10" : ""}>
              <Link to={c.to} data-testid={`collection-${c.name.toLowerCase().replace(/\s+/g, "-")}`} className="group block">
                <div className="overflow-hidden rounded-2xl border border-sage">
                  <img src={c.img} alt={c.name} loading="lazy"
                       className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <p className="font-serif text-lg md:text-xl text-ink">{c.name}</p>
                  <ArrowUpRight className="h-4 w-4 text-terracotta transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-sage/30 border-y border-sage">
        <div className="mx-auto max-w-7xl px-6 md:px-12 py-24">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Overline>Selected by our formulators</Overline>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl tracking-tight text-forest" data-testid="featured-heading">Featured essentials</h2>
            </div>
            <Link to="/compare" data-testid="featured-compare-link"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition-colors">
                  Compare any three <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12" data-testid="featured-grid">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} onView={setSelected} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 md:px-12 py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Overline>From the journal</Overline>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl tracking-tight text-forest" data-testid="news-teaser-heading">News & exhibitions</h2>
          </div>
          <Link to="/news" data-testid="news-teaser-link"
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition-colors">
            All stories <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {news.map((n, i) => (
            <Reveal key={n.id} delay={i * 0.1}>
              <Link to="/news" data-testid={`news-teaser-${n.id}`}
                    className="group block h-full rounded-2xl border border-sage bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest/5">
                <p className="text-xs tracking-[0.25em] uppercase font-semibold text-terracotta">
                  {n.type === "event" ? "Exhibition" : n.type === "launch" ? "Launch" : "Company news"}
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-snug text-ink group-hover:text-forest transition-colors">{n.title}</h3>
                <p className="mt-3 text-sm text-moss font-light line-clamp-3">{n.excerpt}</p>
                <p className="mt-5 text-xs text-moss">{n.date}{n.location ? ` · ${n.location}` : ""}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}