const WHATSAPP_NUMBER = "94771234567"; // digits only, no + or spaces
const CONTACT_EMAIL = "sales@velocitymoto.lk";
const HOTLINE = "0117 609 609";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <a href="tel:+94117609609" className="topbar-item">
          <span className="topbar-icon" aria-hidden="true">☎</span>
          {HOTLINE}
        </a>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="topbar-item"
        >
          <span className="topbar-icon" aria-hidden="true">💬</span>
          WhatsApp Us
        </a>
        <a href={`mailto:${CONTACT_EMAIL}`} className="topbar-item">
          <span className="topbar-icon" aria-hidden="true">✉</span>
          {CONTACT_EMAIL}
        </a>
      </div>
    </div>
  );
}
