import { useState } from 'react'

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Contato', href: '#contato' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <a href="#inicio" style={styles.logo}>
          <span style={styles.logoAccent}>Daniele</span> Gomes
        </a>
        <button
          className="mobile-menu-btn"
          style={styles.menuBtn}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
        >
          <span style={{
            ...styles.menuLine,
            transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
          }} />
          <span style={{
            ...styles.menuLine,
            opacity: menuOpen ? 0 : 1,
          }} />
          <span style={{
            ...styles.menuLine,
            transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
          }} />
        </button>
        <nav
          className={`nav-menu${menuOpen ? ' open' : ''}`}
          style={styles.nav}
        >
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              style={styles.navLink}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/5521983030364?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20um%20hor%C3%A1rio."
            target="_blank"
            rel="noopener noreferrer"
            style={styles.ctaBtn}
            onClick={() => setMenuOpen(false)}
          >
            Agendar Horário
          </a>
        </nav>
      </div>
    </header>
  )
}

const styles: Record<string, React.CSSProperties> = {
  header: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    background: 'rgba(253, 248, 244, 0.95)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(176, 137, 104, 0.1)',
    padding: '16px 0',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '1.5rem',
    fontWeight: 700,
    color: '#3d2c1e',
    textDecoration: 'none',
  },
  logoAccent: {
    color: '#b08968',
  },
  menuBtn: {
    display: 'none',
    flexDirection: 'column' as const,
    gap: 5,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 4,
    zIndex: 1001,
  },
  menuLine: {
    display: 'block',
    width: 24,
    height: 2,
    background: '#3d2c1e',
    borderRadius: 2,
    transition: 'all 0.3s ease',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: 32,
  },
  navLink: {
    fontFamily: "'Raleway', sans-serif",
    fontSize: '0.9rem',
    fontWeight: 500,
    color: '#6b5744',
    textDecoration: 'none',
    transition: 'color 0.3s',
  },
  ctaBtn: {
    fontFamily: "'Raleway', sans-serif",
    fontSize: '0.85rem',
    fontWeight: 600,
    color: '#fff',
    background: 'linear-gradient(135deg, #b08968, #c9a84c)',
    padding: '10px 24px',
    borderRadius: 25,
    textDecoration: 'none',
    transition: 'transform 0.3s, box-shadow 0.3s',
    boxShadow: '0 4px 15px rgba(176, 137, 104, 0.3)',
  },
}
