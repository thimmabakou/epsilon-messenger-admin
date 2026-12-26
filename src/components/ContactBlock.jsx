// Contacts et adresse, sur la page d'accueil publique et dans le centre d'aide
import { COMPANY, CONTACTS } from "../lib/company";

export default function ContactBlock({ title = "Nous contacter" }) {
  return (
    <section className="public-contact">
      <h2>{title}</h2>
      <div className="contact-grid">
        {CONTACTS.map((c) => (
          <a key={c.label} className="contact-card" href={c.href} {...(/^https/.test(c.href) ? { target: "_blank", rel: "noreferrer" } : {})}>
            <span className="contact-icon" aria-hidden="true">{c.icon}</span><span><small>{c.label}</small><strong>{c.value}</strong></span>
          </a>
        ))}
        <div className="contact-card wide">
          <span className="contact-icon" aria-hidden="true">📍</span><span><small>Adresse</small><strong>{COMPANY.address}, République du Congo</strong></span>
        </div>
      </div>
    </section>
  );
}
