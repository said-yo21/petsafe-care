import { SERVICES, BUSINESS } from '../config'
import './Services.css'

function Services() {
  const whatsappUrl = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    BUSINESS.whatsappMessage,
  )}`

  return (
    <section className="services section section--alt" id="servicios">
      <div className="container">
        <div className="section__header">
          <span className="section__tag">Lo que ofrecemos</span>
          <h2 className="section__title">Nuestros servicios</h2>
          <p className="section__subtitle">
            Servicios diseñados para el bienestar y felicidad de tu mascota,
            con los mejores precios en Lima.
          </p>
        </div>

        <div className="services__grid" role="list">
          {SERVICES.map((service) => (
            <article key={service.id} className="svc-card" role="listitem">
              <div className="svc-card__icon" aria-hidden="true">{service.icon}</div>
              <h3 className="svc-card__title">{service.title}</h3>
              <p className="svc-card__desc">{service.description}</p>
              <div className="svc-card__footer">
                <div className="svc-card__price">
                  <span className="svc-card__price-amount">{service.price}</span>
                  {service.priceDetail && (
                    <span className="svc-card__price-detail">{service.priceDetail}</span>
                  )}
                </div>
                <a
                  href={whatsappUrl}
                  className="svc-card__btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Reservar ${service.title} por WhatsApp`}
                >
                  Reservar
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
