import { BUSINESS, SERVICES } from '../config'
import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()
  const whatsappUrl = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    BUSINESS.whatsappMessage,
  )}`

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#inicio" className="footer__logo" aria-label="PetSafe Care — Volver al inicio">
            <span aria-hidden="true">🐾</span>
            <span>{BUSINESS.name}</span>
          </a>
          <p className="footer__tagline">{BUSINESS.tagline}</p>
          <p className="footer__about">{BUSINESS.aboutDescription}</p>
          <a
            href={whatsappUrl}
            className="btn btn--whatsapp footer__cta"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Reservar por WhatsApp"
          >
            <span aria-hidden="true">💬</span> Reservar ahora
          </a>
        </div>

        <nav aria-label="Navegación pie de página">
          <h4 className="footer__col-title">Navegación</h4>
          <ul className="footer__col-list">
            {[
              ['#nosotros',   'Nosotros'],
              ['#servicios',  'Servicios'],
              ['#beneficios', 'Beneficios'],
              ['#contacto',   'Contacto'],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} className="footer__link">{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h4 className="footer__col-title">Servicios</h4>
          <ul className="footer__col-list">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <span className="footer__text">
                  {s.title} — {s.price}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <address style={{ fontStyle: 'normal' }}>
          <h4 className="footer__col-title">Contacto</h4>
          <ul className="footer__col-list">
            <li>
              <a
                href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                className="footer__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                📞 {BUSINESS.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${BUSINESS.email}`} className="footer__link">
                ✉️ {BUSINESS.email}
              </a>
            </li>
            <li><span className="footer__text">🕐 {BUSINESS.hours}</span></li>
            <li><span className="footer__text">📍 {BUSINESS.location}</span></li>
          </ul>
        </address>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            © {year} <strong>{BUSINESS.name}</strong>. Todos los derechos reservados.
          </p>
          <p className="footer__sub">Guardería y centro de cuidado para mascotas en Lima, Perú.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
