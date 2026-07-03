import { useState } from "react";

const FAQ_ITEMS = [
  { q: "Vocês atendem em todo o Brasil?", a: "Sim. Nosso atendimento é feito de forma remota (WhatsApp, e-mail, vídeo) e presencial quando necessário, com atuação em todos os estados via processos eletrônicos." },
  { q: "Quanto tempo leva um processo de revisional de contrato?", a: "Depende da complexidade e da instituição envolvida. Muitos casos são resolvidos em acordo em 30 a 90 dias. Ações judiciais podem levar mais tempo — te informamos o prazo estimado no primeiro atendimento." },
  { q: "É possível reduzir dívidas mesmo estando negativado?", a: "Sim. A negativação, na verdade, aumenta o poder de negociação com o credor. Já reduzimos dívidas em até 95% em acordos e ações judiciais." },
  { q: "Como funciona o Limpa Nome?", a: "Analisamos suas restrições em Serasa, SPC, SCR/Bacen, Jusbrasil e Escavador e aplicamos a medida jurídica correta para cada apontamento (notificação, negociação ou ação)." },
  { q: "Quanto custa uma consulta?", a: "A primeira consulta é gratuita e sigilosa. Só após o diagnóstico do seu caso definimos honorários — sempre transparentes, e com opções flexíveis." },
  { q: "Vocês atendem produtores rurais e cooperativados?", a: "Sim. Temos atuação forte em Direito do Agronegócio, com prolongamento de dívidas, revisão de cédulas rurais e negociações com bancos e cooperativas." },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);
  return (
    <section id="faq" style={{ padding: "96px 0", background: "#0d0d0d", borderTop: "1px solid #1a1a1a" }}>
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span className="divider-gold" style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: ".4em" }}>Dúvidas Frequentes</span>
          <h2 className="font-serif-lux" style={{ fontSize: "clamp(32px,5vw,56px)", color: "#fff", marginTop: 24 }}>
            Respostas <span className="gold-text" style={{ fontStyle: "italic" }}>diretas</span> às principais dúvidas
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={i}
                style={{
                  border: `1px solid ${isOpen ? "rgba(212,175,55,.4)" : "#262626"}`,
                  background: "#0a0a0a",
                  borderRadius: 2,
                  padding: "0 24px",
                  transition: "border-color .2s ease",
                }}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  style={{
                    width: "100%",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    color: isOpen ? "#d4af37" : "#fff",
                    fontWeight: 500,
                    fontSize: 16,
                    padding: "20px 0",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  {item.q}
                  <span style={{ marginLeft: 12, transform: isOpen ? "rotate(45deg)" : "none", transition: "transform .2s ease" }}>+</span>
                </button>
                {isOpen && (
                  <p style={{ color: "#a3a3a3", lineHeight: 1.7, fontSize: 14, paddingBottom: 24, margin: 0 }}>{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
