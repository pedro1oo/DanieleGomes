export default function Contact() {
  return (
    <section id="contato" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.grid} className="contact-grid">
          <div style={styles.leftCol}>
            <p style={styles.label}>Contato</p>
            <h2 style={styles.title}>Agende seu Horário</h2>
            <div style={styles.divider} />
            <p style={styles.text}>
              Atendimento exclusivo e personalizado. Entre em contato
              pelo WhatsApp para agendar o melhor horário para você.
            </p>

            <div style={styles.infoList}>
              <div style={styles.infoItem}>
                <div style={styles.infoIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#b08968" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <p style={styles.infoTitle}>Endereço</p>
                  <p style={styles.infoText}>R. Barão de Cotegipe, 75</p>
                  <p style={styles.infoText}>Cacuia, Nova Iguaçu - RJ</p>
                  <p style={styles.infoTextLight}>CEP 26082-135</p>
                </div>
              </div>

              <div style={styles.infoItem}>
                <div style={styles.infoIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#b08968" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <div>
                  <p style={styles.infoTitle}>Horário</p>
                  <p style={styles.infoText}>Segunda a Sábado</p>
                  <p style={styles.infoTextLight}>Somente com hora marcada</p>
                </div>
              </div>

              <div style={styles.infoItem}>
                <div style={styles.infoIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#b08968" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <div>
                  <p style={styles.infoTitle}>WhatsApp</p>
                  <p style={styles.infoText}>(21) 98303-0364</p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/5521983030364?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20um%20hor%C3%A1rio."
              target="_blank"
              rel="noopener noreferrer"
              style={styles.ctaBtn}
              className="contact-cta"
            >
              Agendar pelo WhatsApp
            </a>
          </div>

          <div style={styles.rightCol}>
            <div style={styles.mapWrapper}>
              <iframe
                title="Localização do estúdio"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3678.5!2d-43.45!3d-22.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zUi4gQmFyw6NvIGRlIENvdGVnaXBlLCA3NSAtIENhY3VpYSwgTm92YSBJZ3Vhw6d1IC0gUko!5e0!3m2!1spt-BR!2sbr!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: 16 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=R.+Bar%C3%A3o+de+Cotegipe%2C+75+-+Cacuia%2C+Nova+Igua%C3%A7u+-+RJ%2C+26082-135"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.mapLink}
            >
              Abrir no Google Maps
            </a>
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
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 60,
    alignItems: 'start',
  },
  leftCol: {},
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
    fontSize: '2.2rem',
    color: '#3d2c1e',
    marginBottom: 16,
  },
  divider: {
    width: 50,
    height: 3,
    background: 'linear-gradient(90deg, #b08968, #c9a84c)',
    borderRadius: 2,
    marginBottom: 20,
  },
  text: {
    fontSize: '0.9rem',
    color: '#6b5744',
    lineHeight: 1.7,
    marginBottom: 32,
  },
  infoList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 24,
    marginBottom: 36,
  },
  infoItem: {
    display: 'flex',
    gap: 16,
    alignItems: 'flex-start',
  },
  infoIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    background: '#fdf8f4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  infoTitle: {
    fontSize: '0.85rem',
    fontWeight: 600,
    color: '#3d2c1e',
    marginBottom: 2,
  },
  infoText: {
    fontSize: '0.85rem',
    color: '#6b5744',
    lineHeight: 1.5,
  },
  infoTextLight: {
    fontSize: '0.78rem',
    color: '#b08968',
    marginTop: 2,
  },
  ctaBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #25d366, #128c7e)',
    color: '#fff',
    fontFamily: "'Raleway', sans-serif",
    fontSize: '0.9rem',
    fontWeight: 600,
    padding: '14px 32px',
    borderRadius: 30,
    textDecoration: 'none',
    boxShadow: '0 4px 20px rgba(37, 211, 102, 0.25)',
    transition: 'transform 0.3s',
  },
  rightCol: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 12,
  },
  mapWrapper: {
    width: '100%',
    height: 400,
    borderRadius: 16,
    overflow: 'hidden',
    boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
    background: '#f5ede6',
  },
  mapLink: {
    fontSize: '0.8rem',
    fontWeight: 500,
    color: '#b08968',
    textDecoration: 'none',
    textAlign: 'right' as const,
    transition: 'color 0.3s',
  },
}
