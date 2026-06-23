import { BENEFITS } from '../config'
import './Benefits.css'

function Benefits() {
  return (
    <section className="benefits section" id="beneficios">
      <div className="container">
        <div className="section__header">
          <span className="section__tag">¿Por qué elegirnos?</span>
          <h2 className="section__title">Tu confianza, nuestra prioridad</h2>
          <p className="section__subtitle">
            Más que un servicio, somos el equipo de cuidado que tu mascota merece.
          </p>
        </div>

        <div className="benefits__grid" role="list">
          {BENEFITS.map((b, i) => (
            <article key={i} className="ben-card" role="listitem">
              <div className="ben-card__icon" aria-hidden="true">{b.icon}</div>
              <h3 className="ben-card__title">{b.title}</h3>
              <p className="ben-card__desc">{b.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Benefits
