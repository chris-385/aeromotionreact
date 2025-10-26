import { useState } from "react";

function ContactForm() {
  const [toastMsg, setToastMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      // TODO: replace with real API call
      await new Promise((res) => setTimeout(res, 600));
      setToastMsg("Danke! Wir melden uns schnellstmöglich.");
      setTimeout(() => setToastMsg(""), 2500);
      if (e.target && typeof e.target.reset === "function") {
        e.target.reset();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <form id="contact-form" className="form" noValidate onSubmit={onSubmit}>
        <div className="form__row">
          <div className="form__field">
            <input id="firstName" name="firstName" type="text" placeholder="Vorname" required autoComplete="given-name" aria-label="Vorname" />
          </div>
          <div className="form__field">
            <input id="lastName" name="lastName" type="text" placeholder="Nachname" required autoComplete="family-name" aria-label="Nachname" />
          </div>
        </div>
        <div className="form__row">
          <div className="form__field">
            <input id="email" name="email" type="email" placeholder="E-Mail" required autoComplete="email" aria-label="E-Mail" />
          </div>
          <div className="form__field">
            <input id="phone" name="phone" type="tel" placeholder="Telefonnummer" autoComplete="tel" aria-label="Telefonnummer" />
          </div>
        </div>
        <div className="form__row">
          <div className="form__field">
            <input id="city" name="city" type="text" placeholder="Stadt" autoComplete="address-level2" aria-label="Stadt" />
          </div>
          <div className="form__field">
            <select id="country" name="country" defaultValue="" aria-label="Land" required>
              <option value="" disabled>Land</option>
              <option value="de">Deutschland</option>
              <option value="at">Österreich</option>
              <option value="ch">Schweiz</option>
              <option value="lu">Luxemburg</option>
            </select>
          </div>
        </div>
        <div className="form__field">
          <select id="service" name="service" defaultValue="" aria-label="Service" required>
            <option value="" disabled>Service wählen</option>
            <option value="airgraphy">Luftaufnahmen (AirGraphy)</option>
            <option value="photo">Fotografie</option>
            <option value="both">Beides</option>
          </select>
        </div>
        <div className="form__field">
          <textarea id="message" name="message" rows={5} placeholder="Beschreibung" required aria-label="Beschreibung" />
        </div>
        <div className="form__actions">
          <button className="btn btn--outline btn--rect" type="submit" disabled={submitting}>
            {submitting ? "SENDEN…" : "ABSENDEN"}
          </button>
        </div>
      </form>
      <div id="form-toast" className={`toast ${toastMsg ? "toast--show" : ""}`} role="status" aria-live="polite" aria-atomic="true">
        {toastMsg}
      </div>
    </>
  );
}

export default function Home() {
    const referenceItems = [
      {
        id: "kick-site",
        type: "video",
        src: "/ressources/videos/kickWithCanWebsite.mp4",
        tag: "Website",
        title: "Campaign Hub Loop",
        meta: "Responsive hero asset",
        format: "portrait",
        aria: "Website loop highlight reel"
      },
      {
        id: "aero-clip1",
        type: "video",
        src: "/ressources/videos/AEROMOTION_Clip1.mp4",
        tag: "Showreel",
        title: "Night Stadium Run",
        meta: "FPV + CineLifter Tracking",
        format: "portrait",
        variant: "stacked",
        aria: "Night stadium FPV showreel",
        description: "Kick-Off Reel für Stadionevents inklusive On-Set Review, Shot-Mirroring und direktem Export für Social.",
        details: [
          { icon: "moon", text: "Low-Light Lens Swap in 4 Min" },
          { icon: "monitor", text: "Realtime Playback via DIT" },
          { icon: "rocket", text: "Master + 4 Cutdowns in 36h" },
          { icon: "shield", text: "Safety Briefings & Flightpath Approval" }
        ]
      },
      {
        id: "kick-img2",
        type: "image",
        src: "/ressources/images/kickWithCan2.png",
        tag: "Behind The Scenes",
        title: "Crew & Talent",
        meta: "Lighting + Audio rigs",
        format: "portrait"
      },
      {
        id: "aero-still1",
        type: "video",
        src: "/ressources/videos/AEROMOTION_Clip2.mp4",
        tag: "Campaign",
        title: "AEROMOTION Motion Pack",
        meta: "Hero stills & keyframes",
        format: "photo-wide",
        span: "wide"
      },
      {
        id: "aero-clip2",
        type: "image",
        src: "/ressources/images/AEROMOTION.png",
        tag: "Product Drop",
        title: "Speed Lane",
        meta: "Switching zwischen FPV + Bodycam",
        format: "portrait",
        variant: "stacked",
        aria: "FPV drone chasing athlete",
        description: "Produkt-Launch-Sequence mit dynamischem Pace-Mix zwischen FPV, Bodycam und CineLifter für Social & Broadcast.",
        details: [
          { icon: "team", text: "Dual Pilot Setup für Safe Mode" },
          { icon: "focus", text: "Focus Puller + RF Follow" },
          { icon: "color", text: "Color Pipeline via ACES" },
          { icon: "edit", text: "Versions in 1:1 · 9:16 · 16:9" }
        ],
        stretch: true,
        cta: { label: "Jetzt Anfragen", href: "#kontakt" }
      },
      {
        id: "kick-clip2",
        type: "video",
        src: "/ressources/videos/kickWithCanClip2.mp4",
        tag: "Matchday",
        title: "Tunnel Sync",
        meta: "Dual FPV + Steadicam",
        format: "portrait",
        variant: "stacked",
        aria: "Team walks durch den Tunnel",
        description: "Matchday-Storytelling direkt aus dem Spielertunnel – inklusive Live-Sync auf Broadcast und Social.",
        details: [
          { icon: "mic", text: "Parallel Tone & FX Capture" },
          { icon: "wave", text: "Sync-Marks für Broadcast Feed" },
          { icon: "truck", text: "On-Site Delivery direkt ins OB" },
          { icon: "spark", text: "Glow FX & Player Highlight Pass" }
        ]
      },
      {
        id: "aero-still2",
        type: "image",
        src: "/ressources/images/AEROMOTION2.png",
        tag: "OOH",
        title: "Motion Poster Series",
        meta: "Print + DOOH Adaptions",
        format: "portrait"
      },
      {
        id: "can-freekick",
        type: "image",
        src: "/ressources/images/canPicturefreekick.png",
        tag: "Bundesliga",
        title: "Free Kick Freeze",
        meta: "Broadcast + Social delivery",
        format: "portrait"
      },
      {
        id: "kick-clip3",
        type: "video",
        src: "/ressources/videos/kickWithCanClip3.mp4",
        tag: "Live",
        title: "Sideline Velocity",
        meta: "Live integration feed",
        format: "landscape",
        span: "full",
        aria: "Sideline FPV stream footage"
      }
    ];

    const renderDetailIcon = (icon) => {
      const svgProps = {
        width: 16,
        height: 16,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.7,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      };
      switch (icon) {
        case "moon":
          return (
            <svg {...svgProps}>
              <path d="M21 12.4A9 9 0 1 1 11.6 3 6.5 6.5 0 0 0 21 12.4Z" />
            </svg>
          );
        case "monitor":
          return (
            <svg {...svgProps}>
              <rect x="3" y="4" width="18" height="13" rx="2" />
              <path d="M8 21h8" />
              <path d="M12 17v4" />
            </svg>
          );
        case "rocket":
          return (
            <svg {...svgProps}>
              <path d="M5 15a9 9 0 0 1 14-9l-4 4-5 5-5 0z" />
              <path d="M9 19c-.5 1.5-2 3-4 4 0-1.5 1.5-3.5 3-4l1-1 2 2-1 1z" />
            </svg>
          );
        case "shield":
          return (
            <svg {...svgProps}>
              <path d="M12 3 4 6v5c0 5 3.5 9.5 8 10 4.5-.5 8-5 8-10V6l-8-3z" />
            </svg>
          );
        case "team":
          return (
            <svg {...svgProps}>
              <circle cx="8" cy="7" r="3" />
              <circle cx="16" cy="7" r="3" />
              <path d="M2 21v-1a5 5 0 0 1 5-5h2" />
              <path d="M22 21v-1a5 5 0 0 0-5-5h-2" />
            </svg>
          );
        case "focus":
          return (
            <svg {...svgProps}>
              <circle cx="12" cy="12" r="3" />
              <path d="M5 5v4H3" />
              <path d="M19 5v4h2" />
              <path d="M5 19v-4H3" />
              <path d="M19 19v-4h2" />
            </svg>
          );
        case "color":
          return (
            <svg {...svgProps}>
              <path d="M12 3a9 9 0 0 1 0 18h-1a2 2 0 0 1-1.4-3.4L12 14h-3a4 4 0 0 1 0-8h3z" />
            </svg>
          );
        case "edit":
          return (
            <svg {...svgProps}>
              <path d="m3 17 14-14 3 3-14 14H3v-3Z" />
              <path d="M14 3l7 7" />
            </svg>
          );
        case "mic":
          return (
            <svg {...svgProps}>
              <rect x="8" y="4" width="8" height="12" rx="3" />
              <path d="M12 20v2" />
              <path d="M9 22h6" />
              <path d="M5 12v2a7 7 0 0 0 14 0v-2" />
            </svg>
          );
        case "wave":
          return (
            <svg {...svgProps}>
              <path d="M4 12c1.5-2 2-6 3-6s1.5 8 3 8 1.5-10 3-10 1.5 12 3 12 1.5-6 3-6" />
            </svg>
          );
        case "truck":
          return (
            <svg {...svgProps}>
              <rect x="1" y="5" width="13" height="10" rx="2" />
              <path d="M14 8h4l3 3v4h-3" />
              <circle cx="5" cy="18" r="2" />
              <circle cx="17" cy="18" r="2" />
            </svg>
          );
        case "spark":
          return (
            <svg {...svgProps}>
              <path d="M12 2v5M12 17v5M4.9 4.9l3.6 3.6M15.5 15.5l3.6 3.6M2 12h5M17 12h5M4.9 19.1l3.6-3.6M15.5 8.5l3.6-3.6" />
            </svg>
          );
        default:
          return (
            <svg {...svgProps}>
              <circle cx="12" cy="12" r="5" />
            </svg>
          );
      }
    };

    return (
      <>
        {/* HERO */}
        <section className="hero" id="hero">
          <div className="hero__media">
            <video src="/ressources/videos/soccerVidAI.mp4" autoPlay loop muted playsInline className="hero__video"></video>
            <div className="hero__overlay"></div>
          </div>
          <div className="container">
            <div className="hero__content">
              <span className="hero__eyebrow">Premium Drone Cinematics</span>
              <h1 className="hero__title">AEROMOTION</h1>
              <p className="hero__tagline">AEROMOTION liefert lizenzierte Drohnen-Produktionen für Sport, Events und Marken – inklusive Konzept, Dreh und Postproduktion.</p>
              <div className="hero__cta">
                <a className="btn btn--primary btn--cta" href="#kontakt">Termin vereinbaren</a>
                <a className="btn btn--outline" href="#ueber-uns">Über uns</a>
              </div>
            </div>
          </div>
        </section>
  
        {/* ANGEBOT */}
        <section id="angebot" className="section section--offers">
          <div className="container">
            <header className="section__header">
              <span className="section__eyebrow">Leistungen</span>
              <h2>UNSER ANGEBOT</h2>
              <p>From scouting & flight-plans to final delivery: Wir kombinieren FPV, CineLifter und Bodenteams für starke Produktionen.</p>
            </header>

            <div className="offers-grid">
              <article className="offer-card">
                <div className="offer-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 64 64">
                    <path d="M8 28h48M10 44h44" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                    <circle cx="20" cy="48" r="4" fill="currentColor"/><circle cx="44" cy="48" r="4" fill="currentColor"/>
                    <rect x="24" y="12" width="16" height="10" rx="2" fill="currentColor"/>
                  </svg>
                </div>
                <div>
                  <h3>FPV & High-Speed</h3>
                  <p>Dynamic Verfolgung, Indoor-Durchflüge und CineWhoop-Setups inklusive Sicherheitskonzept.</p>
                </div>
              </article>

              <article className="offer-card">
                <div className="offer-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 64 64">
                    <rect x="8" y="16" width="48" height="32" rx="6" stroke="currentColor" strokeWidth="4" fill="none"/>
                    <circle cx="24" cy="32" r="6" fill="currentColor"/>
                    <rect x="36" y="26" width="12" height="12" rx="2" fill="currentColor"/>
                  </svg>
                </div>
                <div>
                  <h3>Content & Live</h3>
                  <p>Broadcast-Workflows, Live-Stream-Integration und Social Cutdowns aus einem Guss.</p>
                </div>
              </article>

              <article className="offer-card">
                <div className="offer-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 64 64">
                    <circle cx="32" cy="32" r="16" stroke="currentColor" strokeWidth="4" fill="none"/>
                    <circle cx="32" cy="32" r="6" fill="currentColor"/>
                    <rect x="14" y="18" width="36" height="8" rx="4" fill="currentColor"/>
                  </svg>
                </div>
                <div>
                  <h3>Foto & Delivery</h3>
                  <p>Stills, Motion Stills & Grading bis 6K – optimiert für Kampagnen, OOH und Social.</p>
                </div>
              </article>
            </div>

            <div className="offer-focus">
              <div className="offer-focus__media">
                <video src="/ressources/videos/kickWithCanClip1.mp4" autoPlay loop muted playsInline aria-label="Matchday Production Highlight"></video>
                <div className="offer-focus__badge">Crew of 6 · Night Ops ready</div>
              </div>
              <div className="offer-focus__content">
                <span className="offer-focus__eyebrow">Case: Kick Session x CAN</span>
                <h3>Compression Shots für Matchday-Content & Social Blow-ups.</h3>
                <p>Wir koppeln FPV, CineLifter und Bodenteams für einen nahtlosen Flow zwischen Players Tunnel, Pitch und Hospitality – inklusive Audio, Lighting und On-Set Data.</p>
                <ul className="offer-focus__list">
                  <li>Parallele Regie für Broadcast + Social</li>
                  <li>Realtime Review via On-Set DIT</li>
                  <li>Master Edit + 6 Social Exports innerhalb von 5 Tagen</li>
                </ul>
                <div className="offer-focus__stats" aria-label="Crew Highlights">
                  <div>
                    <strong>3</strong>
                    <span>FPV Units</span>
                  </div>
                  <div>
                    <strong>12</strong>
                    <span>Locations</span>
                  </div>
                  <div>
                    <strong>48h</strong>
                    <span>Turnaround</span>
                  </div>
                </div>
                <div className="offer-focus__crew">
                  <img src="/ressources/images/canTeam.png" alt="AEROMOTION Crew im Stadion" loading="lazy" />
                  <div>
                    <strong>Dedicated Crew Lead</strong>
                    <p>Fixer Kontakt von Pre-Production bis zur Abnahme.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
  
        {/* REFERENZEN */}
        <section id="referenzen" className="section section--alt section--refs">
          <div className="container">
            <header className="section__header">
              <span className="section__eyebrow">Cases</span>
              <h2>REFERENZEN</h2>
              <p>Produktionen, die wir in den letzten Monaten begleitet haben.</p>
            </header>

            <div className="reference-gallery">
              {referenceItems.map((item) => {
                const isStacked = item.variant === "stacked";
                return (
                  <article
                    key={item.id}
                  className={`reference-tile reference-tile--${item.format || "square"} ${item.span ? `reference-tile--span-${item.span}` : ""} ${
                      isStacked ? "reference-tile--stacked" : ""
                    } ${item.stretch ? "reference-tile--stretch" : ""}`}
                >
                    {isStacked ? (
                      <div className="reference-stack">
                        <div className="reference-stack__media">
                          {item.type === "video" ? (
                            <video
                              src={item.src}
                              autoPlay
                              loop
                              muted
                              playsInline
                              aria-label={item.aria || item.title}
                            ></video>
                          ) : (
                            <img src={item.src} alt={item.title} loading="lazy" />
                          )}
                        </div>
                        <div className="reference-stack__body">
                          <span className="reference-stack__eyebrow">{item.tag}</span>
                          <h3>{item.title}</h3>
                          <p>{item.meta}</p>
                          {item.description && <p className="reference-stack__text">{item.description}</p>}
                          {item.details && (
                            <ul className="reference-stack__list">
                              {item.details.map((detail) => (
                                <li key={detail.text}>
                                  <span className="reference-stack__icon" aria-hidden="true">{renderDetailIcon(detail.icon)}</span>
                                  <span>{detail.text}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          {item.cta && (
                            <a className="btn btn--primary btn--rect reference-stack__cta" href={item.cta.href}>
                              {item.cta.label}
                            </a>
                          )}
                        </div>
                      </div>
                    ) : (
                      <>
                        <figure className="reference-tile__media">
                          {item.type === "video" ? (
                            <video
                              src={item.src}
                              autoPlay
                              loop
                              muted
                              playsInline
                              aria-label={item.aria || item.title}
                            ></video>
                          ) : (
                            <img src={item.src} alt={item.title} loading="lazy" />
                          )}
                        </figure>
                        <div className="reference-tile__overlay">
                          <span>{item.tag}</span>
                          <h3>{item.title}</h3>
                          <p>{item.meta}</p>
                        </div>
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
  
        {/* ÜBER UNS */}
        <section id="ueber-uns" className="section section--alt section--about">
          <div className="container">
            <header className="section__header">
              <span className="section__eyebrow">CREW &amp; MISSION</span>
              <h2>ÜBER UNS</h2>
              <p>Wir sind Filmschaffende, Pilot:innen und Fotoprofis mit Liebe zum Detail – und zu sicheren Flügen.</p>
            </header>
  
            <div className="about">
              <div className="about__content">
                <h3 className="about__headline">Wir verbinden filmisches Storytelling mit lizenzierter Fliegerei.</h3>
                <div className="about__paragraphs">
                  <p><strong>AEROMOTION</strong> liefert Produktionen aus einer Hand: Konzeption, Regie, Drohnenflug, Bodenkamera und Postproduktion.</p>
                  <p>Unser Team koordiniert Location-Scouting, Sicherheitskonzepte sowie sämtliche Freigaben …</p>
                </div>
  
                <div className="about__stats" role="list">
                  <div className="about__stat" role="listitem">
                    <span className="about__stat-value">220+</span>
                    <span className="about__stat-label">Flugstunden pro Jahr</span>
                  </div>
                  <div className="about__stat" role="listitem">
                    <span className="about__stat-value">45</span>
                    <span className="about__stat-label">Locations europaweit</span>
                  </div>
                  <div className="about__stat" role="listitem">
                    <span className="about__stat-value">&lt;24h</span>
                    <span className="about__stat-label">Feedback auf Anfragen</span>
                  </div>
                </div>
  
                <ul className="about__list">
                  <li>FPV, CineWhoop & CineLifter inhouse</li>
                  <li>Location-Check & Behördenabstimmung inklusive</li>
                  <li>Grading, Sounddesign & Ausspielung in Wunschformaten</li>
                </ul>
  
                <div className="about__cta">
                  <a href="#kontakt" className="btn btn--primary btn--cta">JETZT ANFRAGEN</a>
                  <span className="about__cta-note">Projektstart möglich innerhalb von <strong>5 Werktagen</strong>.</span>
                </div>
              </div>
  
              <div className="about__media">
                <figure className="about__imgwrap">
                  <img src="/ressources/images/aboutUs.png" alt="AEROMOTION Team steuert Drohne während eines Sportdrehs" loading="lazy"/>
                </figure>
                <div className="about__badge">
                  <span className="about__badge-title">On-Set Services</span>
                  <p>Auf Wunsch stellen wir Regie, Kamera-Operator und Safety-Pilot für Live-Produktionen.</p>
                  <div className="about__badge-tags">
                    <span>Night Ops</span>
                    <span>Indoor FPV</span>
                    <span>Live-Streams</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
  
        {/* KONTAKT */}
        <section id="kontakt" className="section contact-section">
          <div className="container">
            <div className="contact-box">
              <div className="contact-form-wrapper">
                <header className="section__header">
                  <h2>KONTAKT</h2>
                  <p>Erzählen Sie uns von Ihrem Projekt – wir melden uns bei Ihnen!</p>
                </header>
  
                <ContactForm />
              </div>
              <div className="contact-info-wrapper">
                <h3>DIREKTER DRAHT</h3>
                <ul className="contact-details">
                  <li className="contact-details__item">
                    <svg className="contact-details__icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                    <a href="tel:+4915152467534">01515 2467534</a>
                  </li>
                  <li className="contact-details__item">
                    <svg className="contact-details__icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                    <a href="mailto:aeromotion@gmail.com">aeromotion@gmail.com</a>
                  </li>
                  <li className="contact-details__item">
                    <svg className="contact-details__icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                    <span>Frankfurt am Main</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }
