import profileImg from '../assets/daniele-profile.png'
import workImg from '../assets/daniele-work-1.jpeg'

export default function Hero() {
  return (
    <section id="inicio" style={styles.hero}>
      <div style={styles.container} className="hero-grid">
        <div style={styles.left}>
          <div style={styles.tagline}>
            <span style={styles.taglineDot} />
            Estética Facial · Corporal · Depilação
          </div>
          <h1 style={styles.title}>
            Cuidando da sua
            <span style={styles.titleAccent}> pele</span>,
            <br />
            <span style={styles.titleAccent}>corpo </span>
            e <span style={styles.titleAccent}>autoestima</span>.
          </h1>
          <p style={styles.subtitle}>
            Tratamentos estéticos personalizados com técnicas atualizadas
            e produtos de alta qualidade. Atendimento exclusivo em Nova Iguaçu.
          </p>
          <div style={styles.buttons} className="hero-buttons">
            <a
              href="https://wa.me/5521983030364?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20um%20hor%C3%A1rio."
              target="_blank"
              rel="noopener noreferrer"
              style={styles.btnPrimary}
            >
              Agendar pelo WhatsApp
            </a>
            <a href="#servicos" style={styles.btnSecondary}>
              Conhecer Serviços
            </a>
          </div>
          <div style={styles.infoRow} className="hero-info">
            <div style={styles.infoItem}>
              <span style={styles.infoDot} />
              Cacuia, Nova Iguaçu - RJ
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoDot} />
              Seg a Sáb
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoDot} />
              Hora marcada
            </div>
          </div>
        </div>
        <div style={styles.right}>
          <div style={styles.imageGrid}>
            <img
              src={profileImg}
              alt="Daniele Gomes - Esteticista"
              style={styles.mainImage}
            />
            <img
              src={workImg}
              alt="Tratamento estético"
              style={styles.secondImage}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

const styles: Record<string, React.CSSProperties> = {
  hero: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    background: 'linear-gradient(160deg, #fdf8f4 0%, #f5ede6 40%, #efe4d8 100%)',
    paddingTop: 80,
    overflow: 'hidden',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '60px 24px',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 60,
    alignItems: 'center',
    width: '100%',
  },
  left: {},
  tagline: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
    fontSize: '0.75rem',
    fontWeight: 600,
    color: '#b08968',
    textTransform: 'uppercase' as const,
    letterSpacing: '1px',
    marginBottom: 24,
    flexWrap: 'wrap' as const,
  },
  taglineDot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #b08968, #c9a84c)',
    display: 'inline-block',
  },
  title: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
    fontWeight: 700,
    color: '#3d2c1e',
    lineHeight: 1.15,
    marginBottom: 20,
  },
  titleAccent: {
    color: '#b08968',
  },
  subtitle: {
    fontSize: '1rem',
    color: '#6b5744',
    lineHeight: 1.7,
    fontWeight: 300,
    marginBottom: 32,
    maxWidth: 480,
  },
  buttons: {
    display: 'flex',
    gap: 14,
    flexWrap: 'wrap' as const,
    marginBottom: 36,
  },
  btnPrimary: {
    display: 'inline-flex',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #25d366, #128c7e)',
    color: '#fff',
    fontFamily: "'Raleway', sans-serif",
    fontSize: '0.9rem',
    fontWeight: 600,
    padding: '14px 28px',
    borderRadius: 30,
    textDecoration: 'none',
    boxShadow: '0 4px 20px rgba(37, 211, 102, 0.25)',
    transition: 'transform 0.3s',
  },
  btnSecondary: {
    display: 'inline-flex',
    alignItems: 'center',
    background: 'transparent',
    color: '#3d2c1e',
    fontFamily: "'Raleway', sans-serif",
    fontSize: '0.9rem',
    fontWeight: 500,
    padding: '14px 28px',
    borderRadius: 30,
    border: '2px solid #ddb892',
    textDecoration: 'none',
    transition: 'all 0.3s',
  },
  infoRow: {
    display: 'flex',
    gap: 24,
    flexWrap: 'wrap' as const,
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: '0.8rem',
    color: '#8c6a4f',
    fontWeight: 400,
  },
  infoDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: '#c9a84c',
    display: 'inline-block',
  },
  right: {
    position: 'relative' as const,
  },
  imageGrid: {
    position: 'relative' as const,
    display: 'flex',
    justifyContent: 'center',
  },
  mainImage: {
    width: '65%',
    maxWidth: 320,
    aspectRatio: '3/4',
    objectFit: 'cover' as const,
    borderRadius: 20,
    boxShadow: '0 20px 60px rgba(61, 44, 30, 0.2)',
    zIndex: 2,
  },
  secondImage: {
    position: 'absolute' as const,
    bottom: -10,
    right: '5%',
    width: '40%',
    maxWidth: 160,
    aspectRatio: '1/1',
    objectFit: 'cover' as const,
    borderRadius: 16,
    border: '4px solid #fdf8f4',
    boxShadow: '0 10px 30px rgba(61, 44, 30, 0.15)',
    zIndex: 3,
  },
}
