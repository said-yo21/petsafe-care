import { useState, useEffect } from 'react'
import { BUSINESS } from '../config'
import './Header.css'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  const whatsappUrl = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    BUSINESS.whatsappMessage,
  )}`

  const navLinks = [
    ['#nosotros', 'Nosotros'],
    ['#servicios', 'Servicios'],
    ['#beneficios', 'Beneficios'],
    ['#contacto', 'Contacto'],
  ]

  return (
    <header className={`header${isScrolled ? ' header--scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#inicio" className="header__logo" aria-label="PetSafe Care — Inicio">
          <img
            src="/images/logo-petsafe-care.png"
            alt="PetSafe Care"
            className="header__logo-img"
            width="44"
            height="44"
          />
          <span className="header__logo-text">{BUSINESS.name}</span>
        </a>

        <nav className="header__nav" aria-label="Navegación principal">
          <ul className="header__nav-list">
            {navLinks.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="header__nav-link" onClick={closeMenu}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={whatsappUrl}
          className="btn btn--whatsapp header__cta"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Reservar por WhatsApp"
        >
          <span aria-hidden="true">💬</span> Reservar
        </a>

        <button
          className={`header__hamburger${isMenuOpen ? ' header__hamburger--open' : ''}`}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`header__mobile-menu${isMenuOpen ? ' header__mobile-menu--open' : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <ul className="header__mobile-list">
          {navLinks.map(([href, label]) => (
            <li key={href}>
              <a href={href} className="header__mobile-link" onClick={closeMenu}>
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={whatsappUrl}
              className="btn btn--whatsapp header__mobile-cta"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              <span aria-hidden="true">💬</span> Reservar por WhatsApp
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Header
