import { useInView } from "../../hooks/useInView";

const ITEMS = [
  { name: "Marcelo A.", role: "Produtor rural — MT", text: "Renegociaram minha dívida com o banco e prolongaram o vencimento. Consegui manter a fazenda operando na safra.", tag: "Prolongamento Agro" },
  { name: "Juliana R.", role: "Empresária — SP", text: "Retiraram o meu nome do Serasa em menos de 30 dias. Recuperei crédito para comprar estoque e girar o negócio.", tag: "Limpa Nome" },
  { name: "Rodrigo T.", role: "Motorista de aplicativo — RJ", text: "Meu carro estava em busca e apreensão. Eles conseguiram cancelar e ainda revisaram o contrato. Voltei a trabalhar.", tag: "Busca e Apreensão" },
  { name: "Camila S.", role: "Servidora pública — MG", text: "Reduziram minha dívida em 89% no acordo. Atendimento respeitoso e sem enrolação, do começo ao fim.", tag: "Redução de Dívidas" },
  { name: "Diretor Financeiro — Indústria", role: "Empresa de médio porte", text: "O planejamento tributário aplicado à nossa operação reduziu impostos em 34% no primeiro ano. Recomendo.", tag: "Redução de Impostos" },
  { name: "Fernanda L.", role: "Consumidora — PR", text: "Retiraram meu nome do Jusbrasil e do Escavador. Voltei a ser encontrada por bons motivos no Google.", tag: "Jusbrasil / Escavador" },
];

function Card({ t, idx }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={`service-card fade-up ${inView ? "in-view" : ""}`} style={{ padding: 32, transitionDelay: `${(idx % 3) * 120}ms` }}>
      <div style={{ fontSize: 28, color: "rgba(212,175,55,.7)", marginBottom: 16 }}>&ldquo;</div>
      <p style={{ color: "#e5e5e5", lineHeight: 1.7, marginBottom: 24 }}>{t.text}</p>
      <div style={{ display: "flex", gap: 4, marginBottom: 16 }} aria-label="5 estrelas">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} style={{ color: "#d4af37" }}>★</span>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 16, borderTop: "1px solid #262626" }}>
        <div>
          <div style={{ color: "#fff", fontWeight: 500 }}>{t.name}</div>
          <div style={{ fontSize: 11, color: "#737373", marginTop: 2 }}>{t.role}</div>
        </div>
        <span style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: ".1em", color: "rgba(212,175,55,.9)", border: "1px solid rgba(212,175,55,.3)", borderRadius: 999, padding: "4px 12px" }}>
          {t.tag}
        </span>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="depoimentos" style={{ padding: "96px 0", background: "#0a0a0a", borderTop: "1px solid #1a1a1a" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto 64px", textAlign: "center" }}>
          <span className="divider-gold" style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: ".4em" }}>Depoimentos</span>
          <h2 className="font-serif-lux" style={{ fontSize: "clamp(32px,5vw,56px)", color: "#fff", marginTop: 24 }}>
            Histórias de quem <span className="gold-text" style={{ fontStyle: "italic" }}>recuperou</span> o crédito
          </h2>
          <p style={{ color: "#a3a3a3", marginTop: 24, fontSize: 18 }}>
            Casos reais atendidos pelo nosso time. Nomes preservados por sigilo profissional.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          {ITEMS.map((t, i) => (
            <Card t={t} idx={i} key={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
