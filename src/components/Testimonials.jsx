import { motion } from 'framer-motion';

const testimonios = [
  {
    nombre: 'Roberto Garza',
    cargo: 'Empresario',
    texto: 'El despacho Martínez & Asociados resolvió mi caso corporativo en tiempo récord. Su profesionalismo y dedicación son incomparables. Los recomiendo ampliamente.',
    estrellas: 5,
    inicial: 'R'
  },
  {
    nombre: 'María Fernández',
    cargo: 'Doctora',
    texto: 'Gracias a su equipo gané la custodia de mis hijos. Estuvieron conmigo en cada paso del proceso, siempre claros y honestos. No tengo palabras para agradecerles.',
    estrellas: 5,
    inicial: 'M'
  },
  {
    nombre: 'Jorge Treviño',
    cargo: 'Constructor',
    texto: 'Me ayudaron a regularizar 3 propiedades que tenía en conflicto legal desde hace años. Proceso rápido, precio justo y resultados excelentes.',
    estrellas: 5,
    inicial: 'J'
  },
  {
    nombre: 'Laura Montoya',
    cargo: 'Contadora',
    texto: 'Su asesoría en derecho laboral salvó mi empresa. Muy profesionales, siempre disponibles y con una comunicación muy clara. 100% recomendados.',
    estrellas: 5,
    inicial: 'L'
  },
  {
    nombre: 'Carlos Ibarra',
    cargo: 'Arquitecto',
    texto: 'Me defendieron en un caso penal complicado y lograron sobreseerlo. Son los mejores abogados penalistas de Monterrey sin duda alguna.',
    estrellas: 5,
    inicial: 'C'
  },
  {
    nombre: 'Patricia Solis',
    cargo: 'Maestra',
    texto: 'El proceso de divorcio fue muy difícil emocionalmente, pero ellos lo hicieron lo más simple posible. Gracias por su paciencia y profesionalismo.',
    estrellas: 5,
    inicial: 'P'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonios" style={{
      padding: '100px 40px',
      background: '#0d0d0d'
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <span style={{
            background: 'rgba(201,169,110,0.1)',
            border: '1px solid rgba(201,169,110,0.3)',
            borderRadius: '100px',
            padding: '6px 16px',
            fontSize: '12px',
            color: '#c9a96e',
            letterSpacing: '1px',
            textTransform: 'uppercase'
          }}>
            Testimonios
          </span>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: '800',
            marginTop: '16px',
            letterSpacing: '-1px'
          }}>
            Lo que dicen{' '}
            <span style={{
              background: 'linear-gradient(135deg, #c9a96e, #f0d090)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              nuestros clientes
            </span>
          </h2>
          <p style={{ color: '#666', marginTop: '16px', fontSize: '16px' }}>
            Más de 500 casos resueltos. Estas son algunas de sus historias.
          </p>
        </motion.div>

        {/* Wall of Love */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px'
        }}>
          {testimonios.map((t, i) => (
            <motion.div
              key={t.nombre}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '16px',
                padding: '28px',
                transition: 'border-color 0.3s'
              }}
              whileHover={{ borderColor: 'rgba(201,169,110,0.3)' }}
            >
              {/* Estrellas */}
              <div style={{ marginBottom: '16px' }}>
                {'⭐'.repeat(t.estrellas)}
              </div>

              {/* Texto */}
              <p style={{
                color: '#aaa',
                fontSize: '14px',
                lineHeight: '1.8',
                marginBottom: '24px',
                fontStyle: 'italic'
              }}>
                "{t.texto}"
              </p>

              {/* Autor */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #c9a96e, #a07840)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '700',
                  fontSize: '16px',
                  flexShrink: 0
                }}>
                  {t.inicial}
                </div>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '14px', color: '#fff' }}>
                    {t.nombre}
                  </div>
                  <div style={{ fontSize: '12px', color: '#555' }}>
                    {t.cargo}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}