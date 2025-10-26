import { useEffect } from "react";

export default function Footer() {
  useEffect(() => {
    const el = document.getElementById("year");
    if (el) el.textContent = new Date().getFullYear().toString();
  }, []);

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <span className="brand brand--footer">
            <svg className="logo" width="22" height="22" viewBox="0 0 64 64" aria-hidden="true">
              <path d="M8 24h48M12 40h40" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
              <circle cx="16" cy="48" r="6" fill="currentColor"/>
              <circle cx="48" cy="48" r="6" fill="currentColor"/>
              <path d="M20 18c6-10 18-10 24 0" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none"/>
            </svg>
            <span>AEROMOTION</span>
          </span>
          <p>© <span id="year"></span> AEROMOTION. Alle Rechte vorbehalten.</p>
        </div>

        <nav className="footer__nav" aria-label="Fußnavigation">
          <a href="#start">Start</a>
          <a href="#angebot">Angebot</a>
          <a href="#referenzen">Referenzen</a>
          <a href="#preise">Preise</a>
          <a href="#ueber-uns">Über uns</a>
          <a href="#kontakt">Kontakt</a>
        </nav>

        <div className="footer__legal">
          <a href="#" aria-disabled="true">Impressum</a>
          <a href="#" aria-disabled="true">Datenschutz</a>
        </div>
      </div>
    </footer>
  );
}