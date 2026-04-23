import profileImg from '../assets/daniele-profile.png'
import workImg from '../assets/daniele-work-2.jpeg'

export default function About() {
  return (
    <section id="sobre" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.topRow}>
          <p style={styles.label}>Sobre mim</p>
          <h2 style={styles.title}>
            Daniele Gomes
          </h2>
          <div style={styles.divider} />
          <p style={styles.subtitle}>Esteticista em Nova Iguaçu</p>
        </div>

        <div style={styles.grid} className="about-grid">
          <div style={styles.imageCol}>
            <div style={styles.imageWrapper}>
              <img
                src={profileImg}
                alt="Daniele Gomes - Esteticista"
                style={styles.mainImg}
              />
              <img
                src={workImg}
                alt="Daniele Gomes em atendimento"
                style={styles.smallImg}
              />
              <div style={styles.decorBlock} />
            </div>
          </div>

          <div style={styles.textCol}>
            <p style={styles.text}>
              Apaixonada pelo universo da estética, meu propósito é fazer cada
              cliente se sentir bem consigo mesma. Trabalho com técnicas atualizadas
              e produtos de alta qualidade para entregar resultados reais.
            </p>
            <p style={styles.text}>
              Cada atendimento é único e personalizado. Acredito que cuidar da pele
              vai além da aparência — é sobre autoestima, bem-estar e amor próprio.
            </p>

            <div style={styles.statsRow} className="about-stats">
              <div style={styles.statItem}>
                <span style={styles.statValue}>3</span>
                <span style={styles.statLabel}>Especialidades</span>
              </div>
              <div style={styles.statDivider} />
              <div style={styles.statItem}>
                <span style={styles.statValue}>6 dias</span>
                <span style={styles.statLabel}>por semana</span>
              </div>
              <div style={styles.statDivider} />
              <div style={styles.statItem}>
                <span style={styles.statValue}>100%</span>
                <span style={styles.statLabel}>Dedicação</span>
              </div>
            </div>

            <div style={styles.tags}>
              {['Estética Facial', 'Estética Corporal', 'Depilação', 'Produtos Premium', 'Atendimento Personalizado'].map(tag => (
                <span key={tag} style={styles.tag}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const styles: Record<string, React.CSSProperties> = {
  section: {
    padding: '100px 0',
    background: '#fff',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 24px',
  },
  topRow: {
    textAlign: 'center',
    marginBottom: 60,
  },
  label: {
    fontSize: '0.8rem',
    fontWeight: 600,
    color: '#b08968',
    textTransform: 'uppercase' as const,
    letterSpacing: '2px',
    marginBottom: 12,
  },
  title: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '2.4rem',
    color: '#3d2c1e',
    marginBottom: 16,
  },
  divider: {
    width: 50,
    height: 3,
    background: 'linear-gradient(90deg, #b08968, #c9a84c)',
    borderRadius: 2,
    margin: '0 auto 12px',
  },
  subtitle: {
    fontSize: '1rem',
    color: '#6b5744',
    fontWeight: 300,
    fontStyle: 'italic' as const,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 60,
    alignItems: 'center',
  },
  imageCol: {},
  imageWrapper: {
    position: 'relative' as const,
    maxWidth: 440,
  },
  mainImg: {
    width: '80%',
    aspectRatio: '3/4',
    objectFit: 'cover' as const,
    borderRadius: 16,
    boxShadow: '0 16px 50px rgba(61, 44, 30, 0.15)',
  },
  smallImg: {
    position: 'absolute' as const,
    bottom: 20,
    right: 0,
    width: '50%',
    aspectRatio: '4/3',
    objectFit: 'cover' as const,
    borderRadius: 12,
    border: '4px solid #fff',
    boxShadow: '0 8px 30px rgba(61, 44, 30, 0.12)',
  },
  decorBlock: {
    position: 'absolute' as const,
    top: -16,
    left: -16,
    width: 80,
    height: 80,
    border: '3px solid #ddb892',
    borderRadius: 12,
    zIndex: -1,
  },
  textCol: {},
  text: {
    fontSize: '0.95rem',
    color: '#6b5744',
    lineHeight: 1.8,
    marginBottom: 16,
  },
  statsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 24,
    margin: '32px 0',
    padding: '24px 0',
    borderTop: '1px solid #f0e6dc',
    borderBottom: '1px solid #f0e6dc',
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '1.4rem',
    fontWeight: 700,
    color: '#b08968',
  },
  statLabel: {
    fontSize: '0.75rem',
    color: '#8c6a4f',
    fontWeight: 400,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 36,
    background: '#e8ddd2',
  },
  tags: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: 8,
  },
  tag: {
    fontSize: '0.78rem',
    fontWeight: 500,
    color: '#8c6a4f',
    background: '#fdf8f4',
    border: '1px solid #e8ddd2',
    padding: '6px 14px',
    borderRadius: 20,
  },
}
