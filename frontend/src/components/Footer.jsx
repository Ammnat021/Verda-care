import { Link } from "react-router-dom";
import { Leaf, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-forest text-bone" data-testid="site-footer">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-12 grid gap-12 sm:grid-cols-2 md:grid-cols-4">
        <div className="md:col-span-2 max-w-sm">
          <div className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-terracotta" />
            <span className="font-serif text-2xl tracking-tight">Verdé Care</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-bone/70 font-light">
            Care, clinically crafted by nature. Forty personal and health care essentials,
            formulated in our Rotterdam laboratory and trusted by families and clinics alike.
          </p>
        </div>
        <div>
          <p className="text-xs tracking-[0.25em] uppercase font-semibold text-terracotta">Explore</p>
          <ul className="mt-4 space-y-2 text-sm text-bone/80">
            <li><Link data-testid="footer-link-personal-care" className="hover:text-bone transition-colors" to="/personal-care">Personal Care</Link></li>
            <li><Link data-testid="footer-link-health-care" className="hover:text-bone transition-colors" to="/health-care">Health Care</Link></li>
            <li><Link data-testid="footer-link-compare" className="hover:text-bone transition-colors" to="/compare">Compare Products</Link></li>
            <li><Link data-testid="footer-link-news" className="hover:text-bone transition-colors" to="/news">News & Exhibitions</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-[0.25em] uppercase font-semibold text-terracotta">Company</p>
          <ul className="mt-4 space-y-2 text-sm text-bone/80">
            <li><Link data-testid="footer-link-about" className="hover:text-bone transition-colors" to="/about">About Us</Link></li>
            <li><Link data-testid="footer-link-contact" className="hover:text-bone transition-colors" to="/contact">Contact Us</Link></li>
          </ul>
          <ul className="mt-6 space-y-2 text-sm text-bone/70">
            <li className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 shrink-0" /> Wilhelminakade 88, Rotterdam</li>
            <li className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 shrink-0" /> +31 20 240 4400</li>
            <li className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 shrink-0" /> hello@verde.care</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-bone/10">
        <div className="mx-auto max-w-7xl px-6 md:px-12 py-6 text-xs text-bone/50 flex flex-wrap gap-2 justify-between">
          <span>© 2026 Verdé Care B.V. All rights reserved.</span>
          <span>Made with science & botanicals in Rotterdam.</span>
        </div>
      </div>
    </footer>
  );
}