import { useState } from "react";
import { SERVICES, WHATSAPP_DISPLAY } from "../../data/services";
import { buildWhatsAppLink, defaultWhatsAppMessage } from "../../lib/whatsapp";

export default function Contact() {
  const [form, setForm] = useState({ nome: "", telefone: "", email: "", servico: "", mensagem: "" });

  const upd = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.nome || !form.telefone || !form.servico) {
      alert("Preencha nome, telefone e serviço de interesse.");
      return;
    }
    const msg = `Olá! Meu nome é ${form.nome}. Tenho interesse no serviço: ${form.servico}.${
      form.mensagem ? " " + form.mensagem : ""
    }`;
    window.open(buildWhatsAppLink(msg), "_blank");
    setForm({ nome: "", telefone: "", email: "", servico: "", mensagem: "" });
  };

  return (
    <section id="contato" style={{ position: "relative", padding: "96px 0", background: "#0a0a0a", borderTop: "1px solid #1a1a1a", overflow: "hidden" }}>
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: -160,
          left: -160,
          width: 520,
          height: 520,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(212,175,55,.12) 0%, rgba(212,175,55,0) 65%)",
        }}
      />
      <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "1fr", gap: 48 }} className="grid-lg-5">
        <div className="col-lg-2">
          <span className="divider-gold" style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: ".4em" }}>Contato</span>
          <h2 className="font-serif-lux" style={{ fontSize: "clamp(32px,5vw,56px)", color: "#fff", marginTop: 24, lineHeight: 1.15 }}>
            Fale com um <span className="gold-text" style={{ fontStyle: "italic" }}>especialista</span> agora
          </h2>
          <p style={{ color: "#a3a3a3", marginTop: 24, fontSize: 18, lineHeight: 1.7 }}>
            Envie seus dados que retornamos rapidamente pelo canal de sua preferência. Atendimento sigiloso, primeira
            consulta gratuita.
          </p>

          <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              { icon: "💬", label: "WhatsApp", value: WHATSAPP_DISPLAY, href: buildWhatsAppLink(defaultWhatsAppMessage()) },
              { icon: "📞", label: "Telefone", value: WHATSAPP_DISPLAY },
              { icon: "✉️", label: "E-mail", value: "contato@servicosjuridicos.com.br" },
              { icon: "📍", label: "Atendimento", value: "Todo o Brasil — remoto e presencial" },
            ].map((c) => {
              const Tag = c.href ? "a" : "div";
              return (
                <Tag
                  key={c.label}
                  href={c.href}
                  target={c.href ? "_blank" : undefined}
                  rel={c.href ? "noopener noreferrer" : undefined}
                  style={{ display: "flex", alignItems: "center", gap: 16, textDecoration: "none", color: "inherit" }}
                >
                  <span style={{ width: 48, height: 48, borderRadius: "50%", background: "#141414", border: "1px solid rgba(212,175,55,.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                    {c.icon}
                  </span>
                  <div>
                    <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".1em", color: "#737373" }}>{c.label}</div>
                    <div style={{ color: "#fff" }}>{c.value}</div>
                  </div>
                </Tag>
              );
            })}
          </div>
        </div>

        <form onSubmit={submit} className="col-lg-3" style={{ border: "1px solid #262626", background: "#0d0d0d", padding: 40, borderRadius: 2 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))", gap: 20 }}>
            <div>
              <label className="field-label" htmlFor="nome">Nome*</label>
              <input id="nome" className="input-field gold-ring" value={form.nome} onChange={upd("nome")} placeholder="Seu nome completo" required />
            </div>
            <div>
              <label className="field-label" htmlFor="telefone">Telefone / WhatsApp*</label>
              <input id="telefone" className="input-field gold-ring" value={form.telefone} onChange={upd("telefone")} placeholder="(00) 00000-0000" required />
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <label className="field-label" htmlFor="email">E-mail</label>
              <input id="email" type="email" className="input-field gold-ring" value={form.email} onChange={upd("email")} placeholder="seu@email.com" />
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <label className="field-label" htmlFor="servico">Serviço de interesse*</label>
              <select id="servico" className="input-field gold-ring" value={form.servico} onChange={upd("servico")} required>
                <option value="">Selecione um serviço</option>
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>{s.title}</option>
                ))}
              </select>
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <label className="field-label" htmlFor="mensagem">Mensagem</label>
              <textarea id="mensagem" className="input-field gold-ring" rows={4} value={form.mensagem} onChange={upd("mensagem")} placeholder="Conte brevemente sua situação..." />
            </div>
          </div>

          <button type="submit" className="gold-btn" style={{ borderRadius: 999, padding: "16px 28px", marginTop: 32, fontSize: 14 }}>
            Enviar e falar no WhatsApp →
          </button>

          <p style={{ fontSize: 11, color: "#737373", marginTop: 16 }}>Seus dados são tratados com sigilo profissional (LGPD).</p>
        </form>
      </div>
    </section>
  );
}
