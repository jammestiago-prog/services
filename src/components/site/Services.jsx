import { SERVICES } from "../../data/services";
import { buildWhatsAppLink, defaultWhatsAppMessage } from "../../lib/whatsapp";
import { useInView } from "../../hooks/useInView";

function ServiceCard({ svc, idx }) {
  const [ref, inView] = useInView();
  return (
    <a
      ref={ref}
      href={buildWhatsAppLink(defaultWhatsAppMessage(svc.title))}
      target="_blank"
      rel="noopener noreferrer"
      className={`service-card fade-up ${inView ? "in-view" : ""}`}
      style={{ padding: 32, borderRadius: 2, transitionDelay: `${(idx % 6) * 80}ms` }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 32 }}>
        <span style={{ width: 56, height: 56, borderRadius: "50%", border: "1px solid rgba(212,175,55,.4)", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", fontSize: 22 }}>
          {svc.icon}
        </span>
        <span style={{ color: "#525252", fontSize: 18 }}>↗</span>
      </div>
      <h3 className="font-serif-lux" style={{ fontSize: 24, color: "#fff", lineHeight: 1.25, marginBottom: 12 }}>{svc.title}</h3>
      <p style={{ fontSize: 14, color: "#a3a3a3", lineHeight: 1.6 }}>{svc.short}</p>
      <div style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid #262626", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".1em", color: "rgba(212,175,55,.9)" }}>Consultar</span>
        <span style={{ fontSize: 11, color: "#737373" }}>Nº {String(idx + 1).padStart(2, "0")}</span>
      </div>
    </a>
  );
}

export default function Services() {
  return (
    <section id="servicos" style={{ position: "relative", padding: "96px 0", background: "#0a0a0a", borderTop: "1px solid #1a1a1a" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ maxWidth: 720, marginBottom: 64 }}>
          <span className="divider-gold" style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: ".4em" }}>Nossos Serviços</span>
          <h2 className="font-serif-lux" style={{ fontSize: "clamp(32px,5vw,56px)", color: "#fff", marginTop: 24, lineHeight: 1.15 }}>
            Soluções <span className="gold-text" style={{ fontStyle: "italic" }}>jurídicas</span> e financeiras completas
          </h2>
          <p style={{ color: "#a3a3a3", marginTop: 24, fontSize: 18, lineHeight: 1.7 }}>
            Do cancelamento de busca e apreensão à redução tributária empresarial — um portfólio pensado para
            devolver liberdade financeira a Pessoas Físicas, Jurídicas e Produtores Rurais.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} svc={s} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
