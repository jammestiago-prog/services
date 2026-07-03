import { buildWhatsAppLink, defaultWhatsAppMessage } from "../../lib/whatsapp";
import { useInView } from "../../hooks/useInView";

const IMG = "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200";

const PILLARS = [
  { icon: "⚖️", title: "Direito Bancário", text: "Especialização em revisões de contratos, cédulas e teses contra instituições financeiras." },
  { icon: "🏆", title: "Resultado Comprovado", text: "Mais de R$ 50 milhões recuperados ou economizados para nossos clientes." },
  { icon: "🤝", title: "Atendimento Humano", text: "Cada caso é acompanhado individualmente, com transparência do início ao fim." },
];

const BULLETS = [
  "Advogados registrados na OAB",
  "Atendimento em todo Brasil",
  "Consulta inicial gratuita e sigilosa",
  "Honorários flexíveis e transparentes",
];

export default function About() {
  const [ref, inView] = useInView();
  return (
    <section id="sobre" style={{ position: "relative", padding: "96px 0", background: "#0d0d0d" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "grid", gap: 56, gridTemplateColumns: "1fr", alignItems: "center" }} className="grid-lg-2">
        <div ref={ref} className={`fade-up ${inView ? "in-view" : ""}`} style={{ position: "relative" }}>
          <div
            style={{
              width: "100%",
              aspectRatio: "4/5",
              borderRadius: 2,
              border: "1px solid rgba(212,175,55,.3)",
              backgroundImage: `linear-gradient(180deg, rgba(10,10,10,.15), rgba(10,10,10,.6)), url(${IMG})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              maxWidth: 480,
            }}
          />
          <div style={{ position: "absolute", bottom: -32, left: 16, background: "#0a0a0a", border: "1px solid rgba(212,175,55,.4)", padding: "24px 32px" }}>
            <div className="font-serif-lux gold-text" style={{ fontSize: 44 }}>+10</div>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".1em", color: "#a3a3a3", marginTop: 4 }}>
              Anos de Experiência
            </div>
          </div>
        </div>

        <div>
          <span className="divider-gold" style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: ".4em" }}>Sobre Nós</span>
          <h2 className="font-serif-lux" style={{ fontSize: "clamp(32px,5vw,56px)", color: "#fff", marginTop: 24, lineHeight: 1.15 }}>
            Autoridade em <span className="gold-text" style={{ fontStyle: "italic" }}>direito bancário</span> e reestruturação financeira
          </h2>
          <p style={{ color: "#a3a3a3", marginTop: 24, fontSize: 18, lineHeight: 1.7 }}>
            Somos um escritório especializado em direito bancário e consultoria de crédito. Atuamos ao lado de
            pessoas, empresas e produtores rurais que enfrentam contratos abusivos, restrições financeiras e
            disputas com bancos — sempre com estratégia, discrição e resultado.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px,1fr))", gap: 16, marginTop: 32 }}>
            {BULLETS.map((b) => (
              <div key={b} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <span style={{ color: "#d4af37", marginTop: 2 }}>✓</span>
                <span style={{ color: "#d4d4d4", fontSize: 14 }}>{b}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 40, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px,1fr))", gap: 24 }}>
            {PILLARS.map((p) => (
              <div key={p.title} style={{ padding: 20, border: "1px solid #262626", background: "#0a0a0a" }}>
                <div style={{ fontSize: 22, marginBottom: 12 }}>{p.icon}</div>
                <div style={{ color: "#fff", fontWeight: 500, marginBottom: 4 }}>{p.title}</div>
                <p style={{ fontSize: 12, color: "#737373", lineHeight: 1.6 }}>{p.text}</p>
              </div>
            ))}
          </div>

          <a href={buildWhatsAppLink(defaultWhatsAppMessage())} target="_blank" rel="noopener noreferrer" className="gold-btn" style={{ borderRadius: 999, padding: "14px 28px", fontSize: 14, marginTop: 40 }}>
            Agendar Consulta Gratuita
          </a>
        </div>
      </div>
    </section>
  );
}
