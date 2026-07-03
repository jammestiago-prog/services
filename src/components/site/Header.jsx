import { useEffect, useState } from "react";
import { buildWhatsAppLink, defaultWhatsAppMessage } from "../../lib/whatsapp";

const NAV = [
  { id: "servicos", label: "Serviços" },
  { id: "sobre", label: "Sobre" },
  { id: "depoimentos", label: "Depoimentos" },
  { id: "faq", label: "Dúvidas" },
  { id: "contato", label: "Contato" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        transition: "all .3s ease",
        background: scrolled ? "rgba(10,10,10,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid #262626" : "1px solid transparent",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", height: 80, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href="#top" onClick={go("top")} style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
          <span style={{ width: 40, height: 40, borderRadius: "50%", border: "1px solid rgba(212,175,55,.5)", display: "flex", alignItems: "center", justifyContent: "center", background: "#141414", fontSize: 18 }}>
            ⚖️
          </span>
          <span className="hide-lg-flex" style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span className="font-serif-lux gold-text" style={{ fontSize: 20 }}>Serviços Jurídicos</span>
            <span style={{ fontSize: 10, letterSpacing: ".3em", textTransform: "uppercase", color: "#a3a3a3", marginTop: 4 }}>
              & Consultoria de Crédito
            </span>
          </span>
        </a>

        <nav className="show-lg" style={{ display: "none", alignItems: "center", gap: 36 }}>
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} style={{ fontSize: 14, color: "#d4d4d4", textDecoration: "none" }}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="show-lg" style={{ display: "none" }}>
          <a href={buildWhatsAppLink(defaultWhatsAppMessage())} target="_blank" rel="noopener noreferrer" className="gold-btn" style={{ borderRadius: 999, padding: "10px 20px", fontSize: 14 }}>
            Falar no WhatsApp
          </a>
        </div>

        <button onClick={() => setOpen((v) => !v)} aria-label="Abrir menu" className="hide-lg" style={{ background: "none", border: "none", color: "#d4af37", cursor: "pointer", fontSize: 24 }}>
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="hide-lg" style={{ background: "rgba(10,10,10,.97)", backdropFilter: "blur(20px)", borderTop: "1px solid #262626" }}>
          <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} style={{ color: "#e5e5e5", textDecoration: "none", padding: "8px 0", borderBottom: "1px solid #1f1f1f" }}>
                {n.label}
              </a>
            ))}
            <a href={buildWhatsAppLink(defaultWhatsAppMessage())} target="_blank" rel="noopener noreferrer" className="gold-btn" style={{ borderRadius: 999, padding: "12px 20px", fontSize: 14, textAlign: "center", marginTop: 8 }}>
              Falar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
