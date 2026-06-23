import './About.css'

function About() {
  return (
    <section className="about section" id="nosotros">
      <div className="container about__inner">
        <div className="about__content">
          <div className="section__header about__hdr">
            <span className="section__tag">¿Quiénes somos?</span>
            <h2 className="section__title">
              Cuidamos a tu mascota<br />como si fuera nuestra
            </h2>
          </div>

          <p className="about__text">
            En <strong>PetSafe Care</strong> entendemos que tu mascota es parte de tu familia.
            Por eso, hemos creado un espacio seguro, cómodo y lleno de amor donde cada peludo
            recibe atención personalizada y profesional en Los Olivos, Lima.
          </p>
          <p className="about__text">
            Contamos con un equipo apasionado por los animales, capacitado para atender las
            necesidades de cada mascota. Desde un paseo hasta un hospedaje de varios días,
            nos comprometemos con su bienestar y felicidad.
          </p>

          <ul className="about__list" aria-label="Nuestros compromisos">
            {[
              'Personal capacitado y apasionado por los animales',
              'Ambiente 100% seguro y controlado',
              'Atención personalizada para cada mascota',
              'Reportes con fotos en tiempo real por WhatsApp',
            ].map((item) => (
              <li key={item} className="about__list-item">
                <span aria-hidden="true">✅</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="about__visual" aria-hidden="true">
          <div className="about__img-placeholder">
            <span className="about__img-emoji">🐕</span>
            <p className="about__img-caption">Tu mascota, nuestra prioridad</p>
            <p className="about__img-note">
              Añade tu foto aquí:<br />
              <code>public/images/guarderia-mascotas-lima.webp</code>
            </p>
          </div>
          <div className="about__badge about__badge--bl">
            <span>🏠</span>
            <div>
              <strong>Los Olivos, Lima</strong>
              <small>Cobertura local</small>
            </div>
          </div>
          <div className="about__badge about__badge--tr">
            <span>⭐</span>
            <div>
              <strong>Cuidado premium</strong>
              <small>Servicio de calidad</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
