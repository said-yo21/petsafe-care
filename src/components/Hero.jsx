import { BUSINESS } from '../config'
import './Hero.css'

function Hero() {
  const whatsappUrl = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    BUSINESS.whatsappMessage,
  )}`

  return (
    <section className="hero" id="inicio" aria-label="Sección principal">
      <div className="hero__shapes" aria-hidden="true">
        <div className="hero__shape hero__shape--a" />
        <div className="hero__shape hero__shape--b" />
        <div className="hero__shape hero__shape--c" />
      </div>

      <div className="container hero__content">
        <p className="hero__badge">🏆 Centro de cuidado profesional en Lima</p>

        <h1 className="hero__title">
          Tu mascota merece<br />
          <span className="hero__title-highlight">el mejor cuidado</span>
        </h1>

        <p className="hero__desc">
          En <strong>PetSafe Care</strong> brindamos hospedaje, paseos, baños y movilidad
          segura para tu mascota en Los Olivos, Lima. Con personal capacitado y mucho amor,
          garantizamos su bienestar en todo momento.
        </p>

        <div className="hero__actions">
          <a
            href={whatsappUrl}
            className="btn btn--primary"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Reservar servicio por WhatsApp"
          >
            <span aria-hidden="true">💬</span> Reservar por WhatsApp
          </a>
          <a href="#servicios" className="btn btn--secondary" aria-label="Ver todos los servicios">
            <span aria-hidden="true">🐾</span> Ver servicios
          </a>
        </div>

        <div className="hero__stats" aria-label="Estadísticas del negocio">
          <div className="hero__stat">
            <span className="hero__stat-num">100+</span>
            <span className="hero__stat-lbl">Mascotas atendidas</span>
          </div>
          <div className="hero__stat-sep" aria-hidden="true" />
          <div className="hero__stat">
            <span className="hero__stat-num">5</span>
            <span className="hero__stat-lbl">Servicios especializados</span>
          </div>
          <div className="hero__stat-sep" aria-hidden="true" />
          <div className="hero__stat">
            <span className="hero__stat-num">7–8pm</span>
            <span className="hero__stat-lbl">Atención todos los días</span>
          </div>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <div className="hero__scroll-dot" />
      </div>
    </section>
  )
}

export default Hero
