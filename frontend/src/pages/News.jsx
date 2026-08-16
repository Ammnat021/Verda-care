import { useEffect, useMemo, useState } from "react";
import { getNews } from "@/lib/data";
import { MaskedLine, Overline, Reveal } from "@/components/Reveal";
import { CalendarDays, MapPin, Newspaper, Rocket } from "lucide-react";

const SECTIONS = [
  { type: "news", title: "Company News", icon: Newspaper },
  { type: "launch", title: "Product Launches", icon: Rocket },
  { type: "event", title: "Exhibitions & Events", icon: CalendarDays },
];

function fmt(date) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export default function News() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getNews().then((r) => setItems(r)).catch(() => {});
  }, []);

  const grouped = useMemo(
    () => SECTIONS.map((s) => ({ ...s, items: items.filter((n) => n.type === s.type) })),
    [items]
  );

  return (
    <div data-testid="news-page">
      <section className="mx-auto max-w-7xl px-6 md:px-12 pt-16 md:pt-24 pb-12">
        <Reveal><Overline>The journal</Overline></Reveal>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl md:text-7xl tracking-tighter leading-[0.95] font-light text-forest" data-testid="news-heading">
          <MaskedLine delay={0.15}>News &</MaskedLine>
          <MaskedLine delay={0.3}><em className="not-italic text-terracotta">exhibitions.</em></MaskedLine>
        </h1>
      </section>

      <section className="mx-auto max-w-7xl px-6 md:px-12 pb-24 space-y-20">
        {grouped.map((section) => (
          <div key={section.type} data-testid={`news-section-${section.type}`}>
            <Reveal className="flex items-center gap-3 border-b border-sage pb-4">
              <section.icon className="h-5 w-5 text-terracotta" />
              <h2 className="font-serif text-3xl md:text-4xl tracking-tight text-forest">{section.title}</h2>
            </Reveal>
            <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.items.map((n, i) => (
                <Reveal key={n.id} delay={i * 0.08}>
                  <article data-testid={`news-card-${n.id}`}
                           className="group h-full rounded-2xl border border-sage bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest/5">
                    <div className="flex items-center gap-3 text-xs text-moss">
                      <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5 text-terracotta" />{fmt(n.date)}</span>
                      {n.location && (
                        <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-terracotta" />{n.location}</span>
                      )}
                    </div>
                    <h3 className="mt-4 font-serif text-2xl leading-snug text-ink group-hover:text-forest transition-colors">{n.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-moss font-light">{n.excerpt}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}