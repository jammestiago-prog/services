import { buildWhatsAppLink, defaultWhatsAppMessage } from "../../lib/whatsapp";

const HERO_IMG = "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400&h=900&fit=crop";

export default function Hero() {
  const scrollTo = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="top" style={{ position: "relative", minHeight: "100vh", paddingTop: 128, paddingBottom: 96, overflow: "hidden", background: "#0a0a0a" }}>
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.3,
          backgroundImage: `linear-gradient(90deg, rgba(10,10,10,.95) 0%, rgba(10,10,10,.75) 45%, rgba(10,10,10,.4) 100%), url(${HERO_IMG})`,
          backgroundSize: "cover",
          backgroundPosition: "center right",
        }}
      />
      <div className="hero-noise" aria-hidden />
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: -160,
          right: -160,
          width: 520,
          height: 520,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(212,175,55,.18) 0%, rgba(212,175,55,0) 65%)",
        }}
      />

      <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ maxWidth: 720 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12, letterSpacing: ".35em", textTransform: "uppercase", color: "rgba(212,175,55,.9)", marginBottom: 32 }}>
            <span style={{ width: 32, height: 1, background: "rgba(212,175,55,.7)" }} />
            Direito Bancário • Consultoria Financeira
          </span>

          <h1 className="font-serif-lux" style={{ fontSize: "clamp(40px, 7vw, 88px)", lineHeight: 0.95, letterSpacing: "-0.01em", color: "#fff", margin: 0 }}>
            Serviços <span className="gold-text" style={{ fontStyle: "italic" }}>Jurídicos</span>
            <br />
            e <span className="gold-text" style={{ fontStyle: "italic" }}>Consultoria</span>
            <br />
            de Crédito
          </h1>

          <p style={{ marginTop: 32, maxWidth: 640, fontSize: 18, color: "#d4d4d4", lineHeight: 1.7 }}>
            Recupere seu poder de crédito, revise contratos abusivos, elimine restrições e reduza dívidas com um
            time especialista em direito bancário e reestruturação financeira para PF, PJ e Agro.
          </p>

          <div style={{ marginTop: 40, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16 }}>
            <a href={buildWhatsAppLink(defaultWhatsAppMessage())} target="_blank" rel="noopener noreferrer" className="gold-btn" style={{ borderRadius: 999, padding: "16px 28px", fontSize: 14 }}>
              Falar com um Especialista →
            </a>
            <a href="#servicos" onClick={scrollTo("servicos")} className="gold-outline-btn" style={{ borderRadius: 999, padding: "16px 28px", fontSize: 14 }}>
              Ver Todos os Serviços
            </a>
          </div>

          <div style={{ marginTop: 56, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24, maxWidth: 640 }}>
            {[
              { k: "+10", v: "Anos de atuação" },
              { k: "+2.400", v: "Casos concluídos" },
              { k: "95%", v: "Redução de dívida" },
            ].map((s) => (
              <div key={s.v} style={{ borderLeft: "1px solid rgba(212,175,55,.4)", paddingLeft: 16 }}>
                <div className="font-serif-lux gold-text" style={{ fontSize: 30 }}>{s.k}</div>
                <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".1em", color: "#a3a3a3", marginTop: 4 }}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a href="#servicos" onClick={scrollTo("servicos")} aria-label="Descer" style={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)", color: "#737373", textDecoration: "none" }}>
        <span className="bounce-y" style={{ display: "block", fontSize: 20 }}>⌄</span>
      </a>
    </section>
  );
}
