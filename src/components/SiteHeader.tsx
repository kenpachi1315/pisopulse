import { useState } from "react";
import { Activity, Menu, X } from "lucide-react";

const links = [
  ["Home", "#home"],
  ["Features", "#features"],
  ["How It Works", "#how-it-works"],
  ["Pricing", "#pricing"],
  ["Downloads", "#downloads"],
  ["Documentation", "#documentation"],
  ["Support", "#support"],
] as const;

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a className={`brand inline-flex items-center gap-2${footer ? " brand-footer" : ""}`} href="#home" aria-label="PisoPulse home">
      <span className="brand-icon"><Activity size={19} strokeWidth={2.4} aria-hidden="true" /></span>
      <span>Piso<span className="brand-accent">Pulse</span></span>
    </a>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <button
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          className="mobile-menu-button inline-grid place-items-center"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav aria-label="Primary navigation" className={`primary-nav${menuOpen ? " is-open" : ""}`} id="primary-navigation">
          {links.map(([label, href]) => (
            <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-download" href="#downloads" onClick={() => setMenuOpen(false)}>Download PisoPulse</a>
        </nav>
      </div>
    </header>
  );
}
