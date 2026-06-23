import { BUSINESS } from '../config'
import './Contact.css'

function Contact() {
  const whatsappUrl = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    BUSINESS.whatsappMessage,
  )}`

  const items = [
    { icon: '📞', label: 'WhatsApp / Teléfono', value: BUSINESS.phone,       href: `https://wa.me/${BUSINESS.whatsappNumber}` },
    { icon: '✉️', label: 'Correo electrónico',  value: BUSINESS.email,       href: `mailto:${BUSINESS.email}` },
    { icon: '🕐', label: 'Horario de atención', value: BUSINESS.hoursDetail, href: null },
    { icon: '📍', label: 'Ubicación',           value: BUSINESS.location,    href: null },
  ]

  return (
    <section className="contact section section--alt" id="contacto">
      <div className="container">
        <div className="section__header">
          <span className="section__tag">Contáctanos</span>
          <h2 className="section__title">¿Listo para reservar?</h2>
          <p className="section__subtitle">
            Comunícate con nosotros y agenda el servicio que tu mascota necesita.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__info">
            <h3 className="contact__info-title">Información de contacto</h3>
            <div className="contact__items">
              {items.map(({ icon, label, value, href }) => (
                <div key={label} className="contact__item">
                  <div className="contact__item-icon" aria-hidden="true">{icon}</div>
                  <div className="contact__item-body">
                    <span className="contact__item-label">{label}</span>
                    {href ? (
                      <a
                        href={href}
                        className="contact__item-value contact__item-link"
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="contact__item-value">{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="contact__cta">
            <div className="contact__cta-emoji" aria-hidden="true">🐾</div>
            <h3 className="contact__cta-title">¿Tienes preguntas?</h3>
            <p className="contact__cta-text">
              Escríbenos por WhatsApp y te respondemos en minutos.
              ¡Tu mascota merece el mejor cuidado!
            </p>
            <a
              href={whatsappUrl}
              className="btn btn--whatsapp contact__cta-btn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar por WhatsApp"
            >
              <span aria-hidden="true">💬</span> Escribir por WhatsApp
            </a>
            <div className="contact__cta-hours">
              <span aria-hidden="true">⏰</span>
              <span>Atención: {BUSINESS.hours}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
