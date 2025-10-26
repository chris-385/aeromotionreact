import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#hero", label: "Start" },
  { href: "#angebot", label: "Angebot" },
  { href: "#referenzen", label: "Referenzen" },
  { href: "#ueber-uns", label: "Über uns" },
  { href: "#kontakt", label: "Kontakt" }
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("site-header");
      if (!el) return;
      if (window.scrollY > 8) el.classList.add("header--scrolled");
      else el.classList.remove("header--scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header id="site-header" className="header" role="banner">
      <div className="container nav">
        <a className="brand" href="#hero" aria-label="AEROMOTION Start">
          <img
            className="brand__logo"
            src="/ressources/images/LogoAEROMOTION_removeBg.png"
            alt="AEROMOTION Logo"
            loading="eager"
          />
          <span className="brand__text">AEROMOTION</span>
        </a>

        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          onClick={() => setOpen(v => !v)}
        >
          <span className="nav-toggle__bar" />
          <span className="nav-toggle__bar" />
          <span className="nav-toggle__bar" />
        </button>

        <nav
          id="primary-nav"
          className={`nav-menu ${open ? "open" : ""}`}
          role="navigation"
          aria-label="Hauptnavigation"
        >
          <ul onClick={() => setOpen(false)}>
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <a className="nav-link" href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
          <a className="btn btn--primary btn--cta nav-menu__cta" href="#kontakt" onClick={() => setOpen(false)}>
            Jetzt anfragen
          </a>
        </nav>

        <div className="nav__cta">
          <a className="btn btn--primary btn--cta nav__cta-btn" href="#kontakt">
            Jetzt anfragen
          </a>
        </div>
      </div>
    </header>
  );
}
