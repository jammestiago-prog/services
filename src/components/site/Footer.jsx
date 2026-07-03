import { WHATSAPP_DISPLAY } from "../../data/services";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: "#050505", borderTop: "1px solid #1a1a1a", padding: "56px 0" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px,1fr))", gap: 40 }}>
        <div style={{ gridColumn: "span 2 / span 2", minWidth: 260 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <span style={{ width: 40, height: 40, borderRadius: "50%", border: "1px solid rgba(212,175,55,.5)", display: "flex", alignItems: "center", justifyContent: "center", background: "#141414", fontSize: 18 }}>
              ⚖️
            </span>
            <span className="font-serif-lux gold-text" style={{ fontSize: 18 }}>Serviços Jurídicos & Consultoria de Crédito</span>
          </div>
          <p style={{ color: "#737373", fontSize: 14, lineHeight: 1.7, maxWidth: 400 }}>
            Escritório especializado em direito bancário, revisional de contratos, limpeza de nome, redução de
            dívidas e planejamento tributário para PF, PJ e Agro.
          </p>
        </div>

        <div>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".1em", color: "#d4af37", marginBottom: 16 }}>Institucional</div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8, fontSize: 14, color: "#a3a3a3" }}>
            <li><a href="#sobre" style={{ color: "inherit", textDecoration: "none" }}>Sobre nós</a></li>
            <li><a href="#servicos" style={{ color: "inherit", textDecoration: "none" }}>Serviços</a></li>
            <li><a href="#faq" style={{ color: "inherit", textDecoration: "none" }}>Dúvidas</a></li>
            <li><a href="#contato" style={{ color: "inherit", textDecoration: "none" }}>Contato</a></li>
          </ul>
        </div>

        <div>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".1em", color: "#d4af37", marginBottom: 16 }}>Contato</div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8, fontSize: 14, color: "#a3a3a3" }}>
            <li>{WHATSAPP_DISPLAY}</li>
            <li>contato@servicosjuridicos.com.br</li>
            <li>Atendimento em todo o Brasil</li>
          </ul>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: "48px auto 0", padding: "32px 24px 0", borderTop: "1px solid #1a1a1a", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16 }}>
        <p style={{ fontSize: 11, color: "#525252", margin: 0 }}>
          © {year} Serviços Jurídicos & Consultoria de Crédito. Todos os direitos reservados.
        </p>
        <p style={{ fontSize: 11, color: "#525252", margin: 0 }}>
          Advogados devidamente registrados na OAB. Este site não configura oferta de serviços conforme Provimento CFOAB 205/2021.
        </p>
      </div>
    </footer>
  );
}
