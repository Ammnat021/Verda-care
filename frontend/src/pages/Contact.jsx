import { useState } from "react";
import { sendContactMessage, formatApiError } from "@/lib/data";
import { MaskedLine, Overline, Reveal } from "@/components/Reveal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";

const DETAILS = [
  { icon: MapPin, label: "Visit us", value: "Wilhelminakade 88, 3072 AR Rotterdam, The Netherlands", id: "address" },
  { icon: Phone, label: "Call us", value: "+31 20 240 4400", id: "phone" },
  { icon: Mail, label: "Write to us", value: "hello@verde.care", id: "email" },
  { icon: Clock, label: "Opening hours", value: "Monday – Friday, 9:00 – 18:00 CET", id: "hours" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await sendContactMessage(form);
      toast.success(data.message);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-testid="contact-page">
      <section className="mx-auto max-w-7xl px-6 md:px-12 pt-16 md:pt-24 pb-16">
        <Reveal><Overline>Contact us</Overline></Reveal>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl md:text-7xl tracking-tighter leading-[0.95] font-light text-forest" data-testid="contact-heading">
          <MaskedLine delay={0.15}>Let's talk</MaskedLine>
          <MaskedLine delay={0.3}><em className="not-italic text-terracotta">care.</em></MaskedLine>
        </h1>
      </section>

      <section className="mx-auto max-w-7xl px-6 md:px-12 pb-24 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-4" data-testid="contact-details">
          {DETAILS.map((d, i) => (
            <Reveal key={d.id} delay={i * 0.08}>
              <div className="flex items-start gap-4 rounded-2xl border border-sage bg-white p-6" data-testid={`contact-detail-${d.id}`}>
                <span className="rounded-full bg-sage/60 p-3 shrink-0"><d.icon className="h-5 w-5 text-forest" /></span>
                <div>
                  <p className="text-xs tracking-[0.25em] uppercase font-semibold text-terracotta">{d.label}</p>
                  <p className="mt-1.5 text-sm md:text-base text-ink font-light">{d.value}</p>
                </div>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.35}>
            <div className="overflow-hidden rounded-2xl border border-sage">
              <img src="/images/site/boutique.jpg" alt="Verdé Care boutique" loading="lazy" className="aspect-video w-full object-cover" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-7">
          <form onSubmit={submit} className="rounded-3xl border border-sage bg-white p-8 md:p-12 space-y-6" data-testid="contact-form">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <Label htmlFor="contact-name">Your name</Label>
                <Input id="contact-name" data-testid="contact-name-input" required value={form.name} onChange={set("name")}
                       placeholder="Ada Vermeer" className="bg-bone border-sage focus-visible:ring-forest" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="contact-email">Email</Label>
                <Input id="contact-email" type="email" data-testid="contact-email-input" required value={form.email} onChange={set("email")}
                       placeholder="you@example.com" className="bg-bone border-sage focus-visible:ring-forest" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="contact-subject">Subject</Label>
              <Input id="contact-subject" data-testid="contact-subject-input" required value={form.subject} onChange={set("subject")}
                     placeholder="Wholesale enquiry, product question, press…" className="bg-bone border-sage focus-visible:ring-forest" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="contact-message">Message</Label>
              <Textarea id="contact-message" data-testid="contact-message-input" required rows={6} value={form.message} onChange={set("message")}
                        placeholder="Tell us how we can help…" className="bg-bone border-sage focus-visible:ring-forest resize-none" />
            </div>
            <button type="submit" disabled={loading} data-testid="contact-submit-button"
                    className="inline-flex items-center gap-2 rounded-full bg-forest px-8 py-4 text-sm font-semibold text-bone hover:bg-forest-deep disabled:opacity-60 transition-colors duration-300">
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              Send message
            </button>
            <p className="text-xs text-moss">We reply within one business day.</p>
          </form>
        </Reveal>
      </section>
    </div>
  );
}