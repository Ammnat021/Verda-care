import { MaskedLine, Overline, Reveal } from "@/components/Reveal";
import { FlaskConical, HeartHandshake, Leaf } from "lucide-react";

const CHAPTERS = [
  {
    no: "01", title: "Who We Are",
    icon: Leaf,
    img: "/images/site/boutique.jpg",
    body: "Verdé Care began in a small Rotterdam laboratory in 2016 with a single conviction: the rigour of clinical science and the gentleness of botanicals belong in the same bottle. Today our team of pharmacists, dermatologists and formulation chemists develops forty products across eight collections — every one of them conceived, tested and filled under our own roof. We remain independent, family-held, and stubbornly unwilling to release a formula until it earns its place in someone's daily ritual.",
  },
  {
    no: "02", title: "What We Offer",
    icon: FlaskConical,
    img: "/images/site/lab.jpg",
    body: "Two houses of care. Personal Care covers the everyday — skin, hair, body and baby — with dermatologist-tested formulas free from sulphates, parabens and unnecessary fragrance. Health Care serves clinics and home carers alike: certified medical disinfection, patient care devices, medical skin care and targeted pain relief. Every product ships with a clear usage guide, full ingredient traceability and direct access to our formulation team for questions.",
  },
  {
    no: "03", title: "How We Work",
    icon: HeartHandshake,
    img: "/images/site/medical.jpg",
    body: "Slow formulation, honest labels. A Verdé product spends an average of eighteen months in development and survives four rounds of independent dermatological review before launch. We publish exactly what is inside and why, manufacture to ISO 22716 GMP standards, and have pledged fully recyclable packaging by 2027. Care, after all, should extend beyond the skin it touches.",
  },
];

export default function About() {
  return (
    <div data-testid="about-page">
      <section className="mx-auto max-w-7xl px-6 md:px-12 pt-16 md:pt-24 pb-8">
        <Reveal><Overline>About Verdé Care</Overline></Reveal>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl md:text-7xl tracking-tighter leading-[0.95] font-light text-forest" data-testid="about-heading">
          <MaskedLine delay={0.15}>Science with</MaskedLine>
          <MaskedLine delay={0.3}>a <em className="not-italic text-terracotta">softer</em> hand.</MaskedLine>
        </h1>
      </section>

      <section className="mx-auto max-w-7xl px-6 md:px-12 pb-24 space-y-28 md:space-y-36 mt-12">
        {CHAPTERS.map((c, i) => (
          <div key={c.no} className="grid lg:grid-cols-12 gap-10 items-center" data-testid={`about-chapter-${c.no}`}>
            <div className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
              <Reveal>
                <span className="font-serif text-7xl md:text-[10rem] leading-none text-sage-deep/50 select-none" data-testid={`about-chapter-number-${c.no}`}>
                  {c.no}
                </span>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="flex items-center gap-3 -mt-8 md:-mt-12">
                  <c.icon className="h-6 w-6 text-terracotta" />
                  <h2 className="font-serif text-3xl md:text-5xl tracking-tight text-forest">{c.title}</h2>
                </div>
              </Reveal>
              <Reveal delay={0.25}>
                <p className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-moss font-light">{c.body}</p>
              </Reveal>
            </div>
            <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}>
              <Reveal delay={0.2}>
                <div className="overflow-hidden rounded-t-[8rem] rounded-b-3xl border border-sage">
                  <img src={c.img} alt={c.title} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                </div>
              </Reveal>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-forest text-bone">
        <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 grid md:grid-cols-3 gap-10 text-center" data-testid="about-stats">
          {[["40", "Products in eight collections"], ["18 mo", "Average formula development"], ["100%", "Recyclable packaging by 2027"]].map(([n, l], i) => (
            <Reveal key={l} delay={i * 0.1}>
              <p className="font-serif text-5xl md:text-6xl text-terracotta">{n}</p>
              <p className="mt-3 text-sm text-bone/70 font-light">{l}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}