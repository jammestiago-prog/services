import { buildWhatsAppLink, defaultWhatsAppMessage } from "../../lib/whatsapp";

export default function WhatsAppFab() {
  return (
    <a
      href={buildWhatsAppLink(defaultWhatsAppMessage())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 50,
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: "#25D366",
        boxShadow: "0 10px 30px -5px rgba(37,211,102,.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textDecoration: "none",
        fontSize: 26,
        transition: "transform .2s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      💬
    </a>
  );
}
