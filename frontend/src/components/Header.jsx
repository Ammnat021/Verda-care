import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Leaf, Search, GitCompareArrows, Menu, X, User, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCompare } from "@/context/CompareContext";
import { AuthModal } from "@/components/AuthModal";
import { ProductModal } from "@/components/ProductModal";
import { searchProducts } from "@/lib/data";

const NAV = [
  { to: "/personal-care", label: "Personal Care", id: "personal-care" },
  { to: "/health-care", label: "Health Care", id: "health-care" },
  { to: "/compare", label: "Compare", id: "compare" },
  { to: "/news", label: "News & Events", id: "news" },
  { to: "/about", label: "About", id: "about" },
  { to: "/contact", label: "Contact", id: "contact" },
];

export function Header() {
  const { user, setAuthOpen, logout } = useAuth();
  const { ids } = useCompare();
  const location = useLocation();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const boxRef = useRef(null);

  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    const t = setTimeout(() => {
      searchProducts(query)
        .then((r) => setResults(r.slice(0, 6)))
        .catch(() => setResults([]));
    }, 250);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    const onClick = (e) => { if (boxRef.current && !boxRef.current.contains(e.target)) setSearchOpen(false); };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => { setMenuOpen(false); setSearchOpen(false); }, [location.pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-sage/60 bg-bone/70 backdrop-blur-xl" data-testid="site-header">
        <div className="mx-auto max-w-7xl px-4 md:px-12 min-h-16 py-2 flex flex-wrap items-center gap-3">
          <Link to="/" data-testid="site-logo" className="flex items-center gap-2 shrink-0">
            <Leaf className="h-5 w-5 text-terracotta" />
            <span className="font-serif text-2xl tracking-tight text-forest">Verdé</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 ml-6" data-testid="main-nav">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} data-testid={`nav-link-${n.id}`}
                       className={({ isActive }) =>
                         `text-sm font-medium transition-colors duration-300 ${isActive ? "text-terracotta" : "text-ink/70 hover:text-forest"}`}>
                {n.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <div ref={boxRef} className="relative order-last w-full sm:order-none sm:w-auto">
              <div className="flex items-center rounded-full border border-sage bg-white/80 pl-3 pr-1 py-1 focus-within:border-forest transition-colors">
                <Search className="h-4 w-4 text-moss shrink-0" />
                <input
                    id="site-search"
                    name="search"
                    autoComplete="off"
                    data-testid="search-input"
                    value={query}
                    onChange={(e) => { setQuery(e.target.value); setSearchOpen(true); }}
                    onFocus={() => setSearchOpen(true)}
                    placeholder="Search products…"
                    className="w-full sm:w-44 md:w-52 bg-transparent px-2 py-1 text-sm outline-none placeholder:text-moss/60"
                 />
              </div>
              {searchOpen && results.length > 0 && (
                <div className="absolute left-0 sm:right-0 sm:left-auto mt-2 w-full sm:w-80 rounded-2xl border border-sage bg-white shadow-xl overflow-hidden z-50">
                  {results.map((p) => (
                    <button key={p.id} data-testid={`search-result-${p.id}`}
                            onClick={() => { setSelected(p); setSearchOpen(false); }}
                            className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-bone transition-colors">
                      <img src={p.img} alt="" className="h-10 w-10 rounded-lg object-cover shrink-0" />
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-ink">{p.name}</span>
                        <span className="block text-xs text-terracotta">{p.sub} · ${p.price.toFixed(2)}</span>
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link to="/compare" data-testid="compare-link"
                  className="relative rounded-full p-2.5 text-forest hover:bg-sage/60 transition-colors" title="Compare products">
              <GitCompareArrows className="h-5 w-5" />
              {ids.length > 0 && (
                <span data-testid="compare-count" className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-terracotta text-[10px] font-bold text-white">
                  {ids.length}
                </span>
              )}
            </Link>

            {user ? (
              <div className="hidden sm:flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-bone text-sm font-semibold" data-testid="user-avatar">
                  {user.name?.[0]?.toUpperCase() || "U"}
                </span>
                <button onClick={logout} data-testid="logout-button" title="Log out"
                        className="rounded-full p-2.5 text-moss hover:text-terracotta hover:bg-sage/60 transition-colors">
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button onClick={() => setAuthOpen(true)} data-testid="login-open-button"
                      className="hidden sm:inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-bone hover:bg-forest-deep transition-colors duration-300">
                <User className="h-4 w-4" /> Login
              </button>
            )}

            <button onClick={() => setMenuOpen((v) => !v)} data-testid="mobile-menu-button"
                    className="lg:hidden rounded-full p-2.5 text-forest hover:bg-sage/60 transition-colors">
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-sage/60 bg-bone px-6 py-4 space-y-1" data-testid="mobile-menu">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} data-testid={`mobile-nav-link-${n.id}`}
                       className="block rounded-xl px-4 py-2.5 text-sm font-medium text-ink/80 hover:bg-sage/50">
                {n.label}
              </NavLink>
            ))}
            {user ? (
              <button onClick={logout} data-testid="mobile-logout-button"
                      className="block w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium text-terracotta">
                Log out ({user.name})
              </button>
            ) : (
              <button onClick={() => { setAuthOpen(true); setMenuOpen(false); }} data-testid="mobile-login-button"
                      className="block w-full rounded-xl px-4 py-2.5 text-left text-sm font-semibold text-forest">
                Login / Sign Up
              </button>
            )}
          </div>
        )}
      </header>
      <AuthModal />
      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </>
  );
}