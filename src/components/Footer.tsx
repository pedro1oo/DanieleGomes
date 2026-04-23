export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.top} className="footer-top">
          <div>
            <p style={styles.logo}>
              <span style={styles.logoAccent}>Daniele</span> Gomes
            </p>
            <p style={styles.slogan}>Cuidando da sua pele, corpo e autoestima.</p>
          </div>
          <div style={styles.links}>
            <a href="#inicio" style={styles.link}>Início</a>
            <a href="#sobre" style={styles.link}>Sobre</a>
            <a href="#servicos" style={styles.link}>Serviços</a>
            <a href="#contato" style={styles.link}>Contato</a>
          </div>
        </div>
        <div style={styles.bottom}>
          <p style={styles.copy}>
            © {new Date().getFullYear()} Daniele Gomes — Esteticista. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

const styles: Record<string, React.CSSProperties> = {
  footer: {
    background: '#3d2c1e',
    padding: '48px 0 24px',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 24px',
  },
  top: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: 32,
    paddingBottom: 32,
    borderBottom: '1px solid rgba(255,255,255,0.1)',
  },
  logo: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '1.4rem',
    fontWeight: 700,
    color: '#fff',
    marginBottom: 8,
  },
  logoAccent: {
    color: '#ddb892',
  },
  slogan: {
    fontSize: '0.85rem',
    color: 'rgba(255,255,255,0.6)',
    fontStyle: 'italic',
  },
  links: {
    display: 'flex',
    gap: 24,
  },
  link: {
    fontSize: '0.85rem',
    color: 'rgba(255,255,255,0.7)',
    textDecoration: 'none',
    transition: 'color 0.3s',
  },
  bottom: {
    paddingTop: 24,
    textAlign: 'center',
  },
  copy: {
    fontSize: '0.8rem',
    color: 'rgba(255,255,255,0.4)',
  },
}
