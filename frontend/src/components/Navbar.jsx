import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { buildWaLink, DEFAULT_WA_MESSAGE, SCHOOL } from "../lib/constants";

const links = [
  { label: "Beranda", href: "#hero" },
  { label: "Jenjang", href: "#jenjang" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Alur PPDB", href: "#alur" },
  { label: "School Visit", href: "#visit" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#hero" className="flex items-center gap-3" data-testid="navbar-logo">
            <div className="w-10 h-10 rounded-2xl aicj-emerald-gradient flex items-center justify-center text-white font-bold font-heading">
              A
            </div>
            <div className="leading-tight">
              <div className="font-heading font-bold text-slate-900 text-base">
                {SCHOOL.shortName}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500">
                Al Azhar Insan Cendekia
              </div>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={`nav-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
                className="text-sm font-medium text-slate-700 hover:text-emerald-700 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={buildWaLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              data-testid="navbar-wa-cta"
              className="btn-primary text-sm"
            >
              <MessageCircle className="w-4 h-4" /> Konsultasi WhatsApp
            </a>
          </div>

          <button
            className="lg:hidden p-2"
            onClick={() => setOpen(!open)}
            data-testid="navbar-toggle"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-lg">
          <div className="px-4 py-4 flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base py-2 text-slate-700 hover:text-emerald-700"
                data-testid={`mobile-nav-${l.label.toLowerCase()}`}
              >
                {l.label}
              </a>
            ))}
            <a
              href={buildWaLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-sm mt-2 justify-center"
              data-testid="mobile-wa-cta"
            >
              <MessageCircle className="w-4 h-4" /> Konsultasi WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
