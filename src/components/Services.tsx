import { useState } from 'react'

type ServiceCategory = 'facial' | 'corporal' | 'banho'

interface ServiceItem {
  name: string
  price: string
  tagline: string
  description: string
  includes: string[]
  benefits: string[]
  idealFor?: string[]
  variants?: { label: string; price: string }[]
  tier?: 'gold' | 'silver' | 'bronze'
  category: ServiceCategory
}

const services: ServiceItem[] = [
  {
    name: 'Limpeza de Pele Ouro',
    price: 'R$ 100',
    tagline: 'Tratamento Premium de Rejuvenescimento e Luxo',
    description: 'Experiência completa para quem busca resultado + relaxamento + tratamento profundo.',
    includes: [
      'Higienização profunda', 'Peeling de diamante', 'Emoliência', 'Extração',
      'Alta frequência', 'Máscara de Ouro ou tratamento intensivo',
      'Massagem lifting', 'Sérum concentrado', 'Finalização premium',
    ],
    benefits: ['Estímulo intenso de colágeno', 'Efeito lifting imediato', 'Pele radiante e rejuvenescida'],
    tier: 'gold',
    category: 'facial',
  },
  {
    name: 'Limpeza de Pele Prata',
    price: 'R$ 80',
    tagline: 'Tratamento Intermediário com Renovação Celular',
    description: 'Para quem deseja mais do que limpeza: quer revitalização.',
    includes: [
      'Higienização profunda', 'Peeling de diamante', 'Emoliência com vapor',
      'Extração', 'Alta frequência', 'Máscara nutritiva ou clareadora',
      'Massagem facial relaxante', 'Finalização com sérum e protetor',
    ],
    benefits: ['Pele mais iluminada', 'Textura uniforme', 'Estímulo de colágeno'],
    tier: 'silver',
    category: 'facial',
  },
  {
    name: 'Limpeza de Pele Bronze',
    price: 'R$ 60',
    tagline: 'Tratamento Essencial de Higienização Profunda',
    description: 'Ideal para quem deseja manter a pele limpa, saudável e equilibrada.',
    includes: [
      'Higienização profunda', 'Esfoliação', 'Emoliência',
      'Extração de comedões', 'Alta frequência', 'Máscara calmante',
      'Finalização com protetor solar',
    ],
    benefits: [],
    idealFor: ['Pele oleosa', 'Cravos', 'Manutenção mensal'],
    tier: 'bronze',
    category: 'facial',
  },
  {
    name: 'Drenagem Linfática',
    price: 'R$ 100',
    tagline: 'Desintoxicação e leveza corporal',
    description: 'Técnica suave que estimula o sistema linfático, reduzindo inchaço.',
    includes: [],
    benefits: [
      'Reduz retenção de líquidos', 'Diminui inchaço',
      'Auxilia no antes e pós-operatório', 'Melhora aspecto da celulite',
    ],
    idealFor: ['Inchaço corporal', 'Pós-operatório (após 30 dias)', 'TPM'],
    variants: [
      { label: 'Por Região — 40 min', price: 'R$ 75' },
      { label: 'Corpo Completo — 60 min', price: 'R$ 100' },
    ],
    category: 'corporal',
  },
  {
    name: 'Massagem Modeladora',
    price: 'R$ 120',
    tagline: 'Redução de medidas e definição corporal',
    description: 'Técnica com movimentos intensos e rápidos para estimular gordura localizada.',
    includes: [],
    benefits: [
      'Auxilia na redução de medidas', 'Melhora contorno corporal',
      'Estimula circulação', 'Combate retenção de líquidos',
    ],
    variants: [
      { label: 'Abdômen — 30/40 min', price: 'R$ 70' },
      { label: 'Coxa — 40 min', price: 'R$ 80' },
      { label: 'Glúteos — 30/40 min', price: 'R$ 70' },
      { label: 'Abdômen + Flancos', price: 'R$ 100' },
      { label: 'Corpo completo — 60/70 min', price: 'R$ 120' },
      { label: 'Pacote 6 sessões', price: 'R$ 660' },
    ],
    category: 'corporal',
  },
  {
    name: 'Massagem Relaxante',
    price: 'R$ 100',
    tagline: 'Alívio do estresse e renovação das energias',
    description: 'Uma experiência sensorial completa para corpo e mente.',
    includes: [],
    benefits: [
      'Reduz tensão muscular', 'Diminui estresse e ansiedade',
      'Melhora a qualidade do sono', 'Estimula circulação sanguínea',
    ],
    idealFor: ['Pessoas estressadas', 'Dores nas costas', 'Cansaço físico e mental'],
    variants: [
      { label: 'Localizada — 30 min', price: 'R$ 60' },
      { label: 'Corpo completo', price: 'R$ 100' },
    ],
    category: 'corporal',
  },
  {
    name: 'Banho de Lua',
    price: 'R$ 120',
    tagline: 'Iluminação e clareamento corporal',
    description: 'Tratamento estético que promove clareamento dos pelos, iluminação da pele e hidratação profunda.',
    includes: [
      'Clareamento dos pelos corporais', 'Iluminação da pele',
      'Remoção de células mortas', 'Hidratação profunda', 'Toque macio e aveludado',
    ],
    benefits: [],
    idealFor: ['Realçar o bronzeado', 'Pelos dourados', 'Pele uniforme e iluminada', 'Preparação para eventos'],
    variants: [
      { label: 'Meio corpo', price: 'R$ 60' },
      { label: 'Corpo completo', price: 'R$ 120' },
    ],
    category: 'banho',
  },
]

const categories: { key: ServiceCategory; label: string }[] = [
  { key: 'facial', label: 'Estética Facial' },
  { key: 'corporal', label: 'Estética Corporal' },
  { key: 'banho', label: 'Banho de Lua' },
]

const WHATSAPP = '5521983030364'

function whatsappLink(serviceName: string) {
  const msg = `Olá, gostaria de agendar o serviço: ${serviceName}. Poderia me informar os horários disponíveis?`
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`
}

function tierAccent(tier?: string) {
  if (tier === 'gold') return '#c9a84c'
  if (tier === 'silver') return '#a8a9ad'
  if (tier === 'bronze') return '#cd7f32'
  return '#b08968'
}

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('facial')
  const [expanded, setExpanded] = useState<string | null>(null)
  const filtered = services.filter(s => s.category === activeCategory)

  return (
    <section id="servicos" style={styles.section}>
      <div style={styles.container}>
        <p style={styles.label}>Nossos Serviços</p>
        <h2 style={styles.sectionTitle}>Tratamentos Especializados</h2>
        <div style={styles.divider} />
        <p style={styles.sectionSubtitle}>
          Escolha o tratamento ideal para você
        </p>

        <div style={styles.tabs}>
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => { setActiveCategory(cat.key); setExpanded(null) }}
              style={{
                ...styles.tab,
                ...(activeCategory === cat.key ? styles.tabActive : {}),
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div style={styles.grid} className="services-grid">
          {filtered.map(service => {
            const accent = tierAccent(service.tier)
            const isOpen = expanded === service.name
            return (
              <div key={service.name} style={styles.card}>
                <div style={{ ...styles.cardAccent, background: accent }} />
                <div style={styles.cardContent}>
                  <div style={styles.cardTop} className="service-card-top">
                    <div>
                      <h3 style={styles.cardName}>{service.name}</h3>
                      <p style={styles.cardTagline}>{service.tagline}</p>
                    </div>
                    <div style={{ ...styles.priceBadge, borderColor: accent }}>
                      <span style={{ ...styles.priceValue, color: accent }}>{service.price}</span>
                    </div>
                  </div>

                  <p style={styles.cardDesc}>{service.description}</p>

                  {service.variants && (
                    <div style={styles.variantsGrid} className="variants-grid">
                      {service.variants.map(v => (
                        <div key={v.label} style={styles.variantChip}>
                          <span style={styles.variantLabel}>{v.label}</span>
                          <span style={{ ...styles.variantPrice, color: accent }}>{v.price}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={() => setExpanded(isOpen ? null : service.name)}
                    style={styles.detailsToggle}
                  >
                    {isOpen ? 'Menos detalhes' : 'Ver detalhes'}
                    <span style={{
                      ...styles.arrow,
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}>▾</span>
                  </button>

                  {isOpen && (
                    <div style={styles.detailsPanel}>
                      {service.includes.length > 0 && (
                        <div style={styles.detailBlock}>
                          <p style={styles.detailTitle}>Inclui</p>
                          <div style={styles.detailTags}>
                            {service.includes.map(item => (
                              <span key={item} style={styles.detailTag}>{item}</span>
                            ))}
                          </div>
                        </div>
                      )}
                      {service.benefits.length > 0 && (
                        <div style={styles.detailBlock}>
                          <p style={styles.detailTitle}>Benefícios</p>
                          <div style={styles.detailTags}>
                            {service.benefits.map(item => (
                              <span key={item} style={styles.detailTag}>{item}</span>
                            ))}
                          </div>
                        </div>
                      )}
                      {service.idealFor && (
                        <div style={styles.detailBlock}>
                          <p style={styles.detailTitle}>Ideal para</p>
                          <div style={styles.detailTags}>
                            {service.idealFor.map(item => (
                              <span key={item} style={styles.detailTag}>{item}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <a
                    href={whatsappLink(service.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ ...styles.cardBtn, background: accent }}
                  >
                    Agendar este serviço
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const styles: Record<string, React.CSSProperties> = {
  section: {
    padding: '100px 0',
    background: '#fdf8f4',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 24px',
  },
  label: {
    textAlign: 'center',
    fontSize: '0.8rem',
    fontWeight: 600,
    color: '#b08968',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    marginBottom: 12,
  },
  sectionTitle: {
    textAlign: 'center',
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '2.2rem',
    color: '#3d2c1e',
    marginBottom: 16,
  },
  divider: {
    width: 50,
    height: 3,
    background: 'linear-gradient(90deg, #b08968, #c9a84c)',
    margin: '0 auto 12px',
    borderRadius: 2,
  },
  sectionSubtitle: {
    textAlign: 'center',
    color: '#6b5744',
    fontSize: '1rem',
    fontWeight: 300,
    marginBottom: 40,
  },
  tabs: {
    display: 'flex',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 48,
    flexWrap: 'wrap',
  },
  tab: {
    fontFamily: "'Raleway', sans-serif",
    fontSize: '0.85rem',
    fontWeight: 500,
    padding: '10px 24px',
    borderRadius: 8,
    border: '1px solid #e0d5c9',
    background: '#fff',
    color: '#6b5744',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  tabActive: {
    background: '#3d2c1e',
    color: '#fff',
    borderColor: '#3d2c1e',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: 24,
  },
  card: {
    background: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
    transition: 'box-shadow 0.3s',
    display: 'flex',
    flexDirection: 'column',
  },
  cardAccent: {
    height: 4,
  },
  cardContent: {
    padding: '24px 28px 28px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  cardTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 16,
    marginBottom: 12,
  },
  cardName: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '1.2rem',
    fontWeight: 700,
    color: '#3d2c1e',
    marginBottom: 4,
  },
  cardTagline: {
    fontSize: '0.78rem',
    color: '#b08968',
    fontWeight: 500,
  },
  priceBadge: {
    border: '2px solid',
    borderRadius: 10,
    padding: '8px 16px',
    textAlign: 'center',
    flexShrink: 0,
  },
  priceValue: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '1.2rem',
    fontWeight: 700,
  },
  cardDesc: {
    fontSize: '0.85rem',
    color: '#6b5744',
    lineHeight: 1.6,
    marginBottom: 16,
  },
  variantsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 8,
    marginBottom: 16,
  },
  variantChip: {
    display: 'flex',
    flexDirection: 'column',
    background: '#faf6f2',
    borderRadius: 8,
    padding: '10px 12px',
  },
  variantLabel: {
    fontSize: '0.75rem',
    color: '#6b5744',
    lineHeight: 1.3,
  },
  variantPrice: {
    fontSize: '0.85rem',
    fontWeight: 700,
    marginTop: 4,
  },
  detailsToggle: {
    fontFamily: "'Raleway', sans-serif",
    fontSize: '0.8rem',
    fontWeight: 500,
    color: '#b08968',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '8px 0',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  arrow: {
    fontSize: '0.9rem',
    transition: 'transform 0.3s',
    display: 'inline-block',
  },
  detailsPanel: {
    background: '#faf6f2',
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
  },
  detailBlock: {
    marginBottom: 12,
  },
  detailTitle: {
    fontSize: '0.75rem',
    fontWeight: 600,
    color: '#3d2c1e',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginBottom: 8,
  },
  detailTags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 6,
  },
  detailTag: {
    fontSize: '0.75rem',
    color: '#6b5744',
    background: '#fff',
    border: '1px solid #e8ddd2',
    padding: '4px 10px',
    borderRadius: 14,
  },
  cardBtn: {
    display: 'block',
    textAlign: 'center',
    color: '#fff',
    fontFamily: "'Raleway', sans-serif",
    fontSize: '0.85rem',
    fontWeight: 600,
    padding: '12px',
    borderRadius: 10,
    textDecoration: 'none',
    marginTop: 'auto',
    transition: 'opacity 0.3s',
  },
}
