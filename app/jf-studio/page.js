"use client";

import { useState, useEffect } from "react";

const COLORS = {
  bg: "#0C0F0E",
  card: "#1A1F1D",
  border: "#2A3330",
  gold: "#C8A96E",
  sage: "#7A9E8E",
  text: "#E8E2D9",
  muted: "#8A9490",
};

const METHODS = [
  {
    icon: "🤲",
    title: "Sportovní a rekondiční masáž",
    short: "Uvolnění napětí, podpora regenerace a celkové pohody po fyzické zátěži.",
    full: "Regenerační a preventivní procedura zaměřená na uvolnění svalového napětí, podpoření krevního a lymfatického oběhu. Masážní techniky jsou přizpůsobeny potřebám klienta.",
  },
  {
    icon: "💪",
    title: "Hloubková masáž",
    short: "Intenzivní ošetření hlubokých vrstev svalů a fascií.",
    full: "Intenzivní masážní technika zaměřená na hluboké vrstvy svalů, fascií a pojivových tkání. Masér používá pomalé, cílené tahy a hluboký tlak.",
  },
  {
    icon: "🔬",
    title: "Anatomická masáž dle MUDr. Smíška",
    short: "Cílené ošetření svalových řetězců v souladu se spirální stabilizací.",
    full: "Speciální masážní technika zaměřená na detailní ošetření svalových řetězců a fascií v souladu s principy spirální stabilizace.",
  },
  {
    icon: "🎯",
    title: "Ošetření triggerpointů",
    short: "Uvolnění spoušťových bodů ve svalech.",
    full: "Terapeutická procedura zaměřená na uvolnění tzv. spoušťových bodů ve svalech, které jsou zdrojem bolesti a omezení pohybu.",
  },
  {
    icon: "🌀",
    title: "Spirální stabilizace (SPS)",
    short: "Cvičební metoda aktivující spirální svalové řetězce.",
    full: "Cvičební metoda zaměřená na aktivaci spirálních svalových řetězců. Cvičení probíhá za použití speciálního elastického lana.",
  },
  {
    icon: "🦴",
    title: "Dornova metoda",
    short: "Jemná korekce vychýlených obratlů a kloubů.",
    full: "Jemná manuální terapie zaměřená na korekci vychýlených obratlů a kloubů do jejich správné polohy.",
  },
  {
    icon: "🪶",
    title: "Měkké techniky",
    short: "Šetrné uvolnění kůže, podkoží, fascií a svalů.",
    full: "Manuální terapeutická metoda pomocí jemných tahů, posunů a protažení. Šetrné a nebolestivé.",
  },
];

const PRICING = [
  { duration: "30 min", price: "600 Kč", desc: "Cílené ošetření jedné partie", popular: false },
  { duration: "45 min", price: "800 Kč", desc: "Rozšířené ošetření", popular: false },
  { duration: "60 min", price: "1 000 Kč", desc: "Kompletní procedura", popular: true },
  { duration: "90 min", price: "1 500 Kč", desc: "Hloubkové celotělové ošetření", popular: false },
];

const STEPS = [
  { num: "01", title: "Anamnéza", desc: "Zjištění proběhlých zranění a aktuálních potíží" },
  { num: "02", title: "Nastavení intervence", desc: "Individuální plán ošetření" },
  { num: "03", title: "Procedura", desc: "Kombinace metod přizpůsobených vašemu stavu" },
  { num: "04", title: "Doporučení", desc: "Rady pro domácí péči a prevenci" },
];

const CORPORATE_BENEFITS = [
  "Úleva od bolesti zad a velkých kloubů",
  "Nastavení správného držení těla a biomechaniky",
  "Eliminace potíží ze sedavého zaměstnání",
  "Účinná prevence obtíží pohybového aparátu",
  "Snížení stresu a navození pohody",
  "Poradenství a ergonomie pracoviště",
];

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function JFStudio() {
  const [openMethod, setOpenMethod] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Domů", id: "hero" },
    { label: "Metody", id: "metody" },
    { label: "Ceník", id: "cenik" },
    { label: "Kontakt", id: "kontakt" },
  ];

  return (
    <div style={{ background: COLORS.bg, color: COLORS.text, minHeight: "100vh" }}>
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500;600&display=swap"
        rel="stylesheet"
      />

      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? "rgba(12,15,14,0.96)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? `1px solid ${COLORS.border}` : "1px solid transparent",
          transition: "all 0.3s",
          padding: "0 24px",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img
              src="/images/jf-studio/jarda_ikona.jpg"
              alt="JF Studio logo"
              style={{ width: 32, height: 32, borderRadius: "50%", objectFit: "cover", border: `1px solid ${COLORS.gold}` }}
            />
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 22,
                fontWeight: 600,
                color: COLORS.gold,
                letterSpacing: "0.05em",
              }}
            >
              JF Studio
            </span>
          </div>

          {/* Desktop nav */}
          <div style={{ display: "flex", gap: 32 }} className="jf-desktop-nav">
            {navLinks.map((l) => (
              <button
                key={l.id}
                onClick={() => scrollTo(l.id)}
                style={{
                  background: "none",
                  border: "none",
                  color: COLORS.muted,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14,
                  cursor: "pointer",
                  padding: 0,
                  letterSpacing: "0.03em",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = COLORS.gold)}
                onMouseLeave={(e) => (e.currentTarget.style.color = COLORS.muted)}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", color: COLORS.gold, cursor: "pointer", fontSize: 24, display: "none" }}
            className="jf-mobile-menu-btn"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            style={{
              background: COLORS.card,
              borderTop: `1px solid ${COLORS.border}`,
              padding: "16px 24px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            {navLinks.map((l) => (
              <button
                key={l.id}
                onClick={() => { scrollTo(l.id); setMenuOpen(false); }}
                style={{
                  background: "none",
                  border: "none",
                  color: COLORS.text,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 16,
                  cursor: "pointer",
                  textAlign: "left",
                  padding: "4px 0",
                }}
              >
                {l.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          .jf-desktop-nav { display: none !important; }
          .jf-mobile-menu-btn { display: block !important; }
          .jf-hero-grid { flex-direction: column-reverse !important; }
          .jf-hero-img { width: 200px !important; height: 200px !important; margin: 0 auto 24px !important; }
          .jf-about-grid { flex-direction: column !important; }
          .jf-pricing-grid { grid-template-columns: 1fr 1fr !important; }
          .jf-steps-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .jf-pricing-grid { grid-template-columns: 1fr !important; }
          .jf-steps-grid { grid-template-columns: 1fr !important; }
          .jf-creds-grid { grid-template-columns: 1fr !important; }
        }
        .jf-method-card:hover { border-color: ${COLORS.sage} !important; }
        .jf-pill { display: inline-flex; align-items: center; background: rgba(200,169,110,0.1); border: 1px solid rgba(200,169,110,0.3); color: ${COLORS.gold}; border-radius: 20px; padding: 6px 14px; font-size: 13px; font-family: 'DM Sans', sans-serif; white-space: nowrap; }
      `}</style>

      {/* HERO */}
      <section
        id="hero"
        style={{
          paddingTop: 100,
          paddingBottom: 80,
          paddingLeft: 24,
          paddingRight: 24,
          background: `linear-gradient(135deg, #0C0F0E 0%, #0f1a16 100%)`,
        }}
      >
        <div
          style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", gap: 60 }}
          className="jf-hero-grid"
        >
          {/* Text */}
          <div style={{ flex: 1 }}>
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(32px, 5vw, 58px)",
                fontWeight: 600,
                lineHeight: 1.15,
                color: "#ffffff",
                margin: "0 0 20px",
              }}
            >
              Péče o tělo na úrovni{" "}
              <span style={{ color: COLORS.gold, fontStyle: "italic" }}>
                vrcholového sportu
              </span>
            </h1>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 17,
                lineHeight: 1.7,
                color: COLORS.muted,
                margin: "0 0 32px",
                maxWidth: 520,
              }}
            >
              Masérské a regenerační služby podložené vzděláním, letitou praxí s olympioniky a individuálním přístupem ke každému klientovi.
            </p>

            {/* CTA buttons */}
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 36 }}>
              <button
                onClick={() => scrollTo("kontakt")}
                style={{
                  background: COLORS.gold,
                  color: "#0C0F0E",
                  border: "none",
                  borderRadius: 6,
                  padding: "14px 28px",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: "pointer",
                  letterSpacing: "0.02em",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                Objednat se
              </button>
              <button
                onClick={() => scrollTo("metody")}
                style={{
                  background: "transparent",
                  color: COLORS.gold,
                  border: `1px solid ${COLORS.gold}`,
                  borderRadius: 6,
                  padding: "14px 28px",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 500,
                  fontSize: 15,
                  cursor: "pointer",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(200,169,110,0.08)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                Nabídka služeb
              </button>
            </div>

            {/* Credential pills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {["10+ let praxe", "Péče o olympioniky ČR", "Lektor SPS", "Mgr. PALESTRA"].map((p) => (
                <span key={p} className="jf-pill">{p}</span>
              ))}
            </div>
          </div>

          {/* Profile image */}
          <div
            style={{
              flexShrink: 0,
              width: 340,
              height: 340,
              borderRadius: "50%",
              overflow: "hidden",
              border: `3px solid ${COLORS.gold}`,
              boxShadow: `0 0 60px rgba(200,169,110,0.15)`,
            }}
            className="jf-hero-img"
          >
            <img
              src="/images/jf-studio/jarda_profil.jpg"
              alt="Jaroslav Fiala — masér"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      {/* O MNĚ */}
      <section
        id="o-mne"
        style={{ padding: "80px 24px", background: COLORS.card, borderTop: `1px solid ${COLORS.border}` }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.18em", color: COLORS.gold, textTransform: "uppercase", marginBottom: 12 }}>
            O mně
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 600,
              color: "#fff",
              marginBottom: 48,
            }}
          >
            Profesionální přístup s hlubokým vzděláním
          </h2>

          <div style={{ display: "flex", gap: 60, alignItems: "flex-start" }} className="jf-about-grid">
            {/* Left: photo + bio */}
            <div style={{ flex: 1 }}>
              <img
                src="/images/jf-studio/jarda_working.webp"
                alt="Jaroslav Fiala při práci"
                style={{
                  width: "100%",
                  maxWidth: 420,
                  borderRadius: 12,
                  objectFit: "cover",
                  border: `1px solid ${COLORS.border}`,
                  marginBottom: 28,
                  display: "block",
                }}
              />
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 16,
                  lineHeight: 1.8,
                  color: COLORS.muted,
                  margin: 0,
                }}
              >
                Již od roku 2013 působím jako profesionální masér a pohybový terapeut. Vystudoval jsem VŠTVS PALESTRA, obor sportovní a kondiční specialista, s navazujícím magisterským oborem Wellness specialista.
              </p>
            </div>

            {/* Right: credentials grid */}
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 16,
                }}
                className="jf-creds-grid"
              >
                {[
                  { icon: "🎓", title: "Mgr. — VŠTVS PALESTRA", sub: "Wellness specialista" },
                  { icon: "🏅", title: "6 let péče o olympioniky", sub: "a reprezentanty ČR" },
                  { icon: "🏛️", title: "Externista metodiky MV ČR", sub: "Policie, HZS" },
                  { icon: "📚", title: "Lektor spirální stabilizace", sub: "Eduspa College" },
                  { icon: "🏢", title: "Firemní wellness programy", sub: "pro korporáty" },
                  { icon: "📅", title: "Aktivní praxe od roku 2013", sub: "12+ let zkušeností" },
                ].map((c) => (
                  <div
                    key={c.title}
                    style={{
                      background: COLORS.bg,
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: 10,
                      padding: "18px 16px",
                    }}
                  >
                    <div style={{ fontSize: 24, marginBottom: 8 }}>{c.icon}</div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: COLORS.text, marginBottom: 4 }}>
                      {c.title}
                    </div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: COLORS.muted }}>
                      {c.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METODY */}
      <section
        id="metody"
        style={{ padding: "80px 24px", background: COLORS.bg, borderTop: `1px solid ${COLORS.border}` }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.18em", color: COLORS.gold, textTransform: "uppercase", marginBottom: 12 }}>
            Metody
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 600,
              color: "#fff",
              marginBottom: 40,
            }}
          >
            Nabídka procedur a technik
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: 16,
              marginBottom: 32,
            }}
          >
            {METHODS.map((m, i) => (
              <div
                key={i}
                className="jf-method-card"
                style={{
                  background: COLORS.card,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 12,
                  padding: 24,
                  cursor: "pointer",
                  transition: "border-color 0.2s",
                }}
                onClick={() => setOpenMethod(openMethod === i ? null : i)}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{m.icon}</div>
                  <span
                    style={{
                      color: COLORS.sage,
                      fontSize: 18,
                      transform: openMethod === i ? "rotate(180deg)" : "rotate(0)",
                      transition: "transform 0.2s",
                      display: "inline-block",
                    }}
                  >
                    ↓
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 20,
                    fontWeight: 600,
                    color: "#fff",
                    marginBottom: 8,
                  }}
                >
                  {m.title}
                </h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: COLORS.muted, lineHeight: 1.6, margin: 0 }}>
                  {m.short}
                </p>
                {openMethod === i && (
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 14,
                      color: COLORS.text,
                      lineHeight: 1.7,
                      marginTop: 16,
                      paddingTop: 16,
                      borderTop: `1px solid ${COLORS.border}`,
                    }}
                  >
                    {m.full}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Info box */}
          <div
            style={{
              background: "rgba(122,158,142,0.08)",
              border: `1px solid rgba(122,158,142,0.3)`,
              borderRadius: 10,
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 14,
              color: COLORS.sage,
            }}
          >
            <span style={{ fontSize: 20 }}>🌿</span>
            Při masážích využívám rostlinný olej Yamuna a emulzi Emspoma.
          </div>
        </div>
      </section>

      {/* CENÍK */}
      <section
        id="cenik"
        style={{ padding: "80px 24px", background: COLORS.card, borderTop: `1px solid ${COLORS.border}` }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.18em", color: COLORS.gold, textTransform: "uppercase", marginBottom: 12 }}>
            Ceník
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 600,
              color: "#fff",
              marginBottom: 40,
            }}
          >
            Transparentní ceny
          </h2>

          <div
            style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 48 }}
            className="jf-pricing-grid"
          >
            {PRICING.map((p) => (
              <div
                key={p.duration}
                style={{
                  background: p.popular ? "rgba(200,169,110,0.08)" : COLORS.bg,
                  border: `${p.popular ? 2 : 1}px solid ${p.popular ? COLORS.gold : COLORS.border}`,
                  borderRadius: 12,
                  padding: 24,
                  position: "relative",
                  textAlign: "center",
                }}
              >
                {p.popular && (
                  <div
                    style={{
                      position: "absolute",
                      top: -12,
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: COLORS.gold,
                      color: "#0C0F0E",
                      fontSize: 11,
                      fontWeight: 600,
                      fontFamily: "'DM Sans', sans-serif",
                      borderRadius: 20,
                      padding: "3px 12px",
                      letterSpacing: "0.05em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Nejčastější
                  </div>
                )}
                <div
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 13,
                    color: COLORS.muted,
                    marginBottom: 8,
                  }}
                >
                  {p.duration}
                </div>
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 34,
                    fontWeight: 600,
                    color: p.popular ? COLORS.gold : "#fff",
                    marginBottom: 8,
                  }}
                >
                  {p.price}
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.muted, lineHeight: 1.5 }}>
                  {p.desc}
                </div>
              </div>
            ))}
          </div>

          {/* Corporate section */}
          <div
            style={{
              background: COLORS.bg,
              border: `1px solid ${COLORS.border}`,
              borderRadius: 14,
              padding: "32px 36px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <span style={{ fontSize: 28 }}>🏢</span>
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 24,
                  fontWeight: 600,
                  color: "#fff",
                  margin: 0,
                }}
              >
                Firemní programy
              </h3>
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: COLORS.muted, marginBottom: 24, lineHeight: 1.7 }}>
              Nabídka masáží a zdravotně orientovaného cvičení pro zaměstnance firem
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                gap: 10,
              }}
            >
              {CORPORATE_BENEFITS.map((b) => (
                <div key={b} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <span style={{ color: COLORS.sage, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>✓</span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: COLORS.text, lineHeight: 1.5 }}>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRŮBĚH */}
      <section
        id="prubeh"
        style={{ padding: "80px 24px", background: COLORS.bg, borderTop: `1px solid ${COLORS.border}` }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.18em", color: COLORS.gold, textTransform: "uppercase", marginBottom: 12 }}>
            Průběh
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 600,
              color: "#fff",
              marginBottom: 40,
            }}
          >
            Jak procedura probíhá
          </h2>

          <div
            style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}
            className="jf-steps-grid"
          >
            {STEPS.map((s) => (
              <div key={s.num} style={{ position: "relative" }}>
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 52,
                    fontWeight: 700,
                    color: "rgba(200,169,110,0.15)",
                    lineHeight: 1,
                    marginBottom: 12,
                  }}
                >
                  {s.num}
                </div>
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 22,
                    fontWeight: 600,
                    color: "#fff",
                    marginBottom: 8,
                  }}
                >
                  {s.title}
                </h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: COLORS.muted, lineHeight: 1.6, margin: 0 }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KONTAKT */}
      <section
        id="kontakt"
        style={{ padding: "80px 24px 100px", background: COLORS.card, borderTop: `1px solid ${COLORS.border}` }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.18em", color: COLORS.gold, textTransform: "uppercase", marginBottom: 12, textAlign: "center" }}>
            Kontakt
          </p>

          <div
            style={{
              maxWidth: 560,
              margin: "0 auto",
              background: COLORS.bg,
              border: `2px solid ${COLORS.gold}`,
              borderRadius: 16,
              padding: "48px 40px",
              textAlign: "center",
              boxShadow: `0 0 80px rgba(200,169,110,0.07)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 12, marginBottom: 24 }}>
              <img
                src="/images/jf-studio/jarda_ikona.jpg"
                alt="JF Studio"
                style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover", border: `1px solid ${COLORS.gold}` }}
              />
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 36,
                  fontWeight: 600,
                  color: "#fff",
                  margin: 0,
                }}
              >
                Objednejte se
              </h2>
            </div>

            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: COLORS.muted, marginBottom: 32, lineHeight: 1.7 }}>
              Kontaktujte mě a domluvíme termín, který vám vyhovuje.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <a
                href="tel:+420123456789"
                style={{
                  background: COLORS.gold,
                  color: "#0C0F0E",
                  padding: "14px 28px",
                  borderRadius: 8,
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: 15,
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                📞 Zavolat
              </a>
              <a
                href="mailto:info@jf-studio.cz"
                style={{
                  background: "transparent",
                  color: COLORS.gold,
                  padding: "14px 28px",
                  borderRadius: 8,
                  border: `1px solid ${COLORS.gold}`,
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 500,
                  fontSize: 15,
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(200,169,110,0.08)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                ✉️ info@jf-studio.cz
              </a>
            </div>

            <div
              style={{
                marginTop: 28,
                paddingTop: 24,
                borderTop: `1px solid ${COLORS.border}`,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 8,
                color: COLORS.muted,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14,
              }}
            >
              <span>📍</span> Praha
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: "#080B0A",
          borderTop: `1px solid ${COLORS.border}`,
          padding: "24px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 20,
            color: COLORS.gold,
            marginBottom: 8,
          }}
        >
          JF Studio
        </div>
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 12,
            color: COLORS.muted,
          }}
        >
          © {new Date().getFullYear()} JF Studio. Všechna práva vyhrazena.
        </div>
      </footer>
    </div>
  );
}
