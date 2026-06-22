import { motion } from 'framer-motion';

const servicios = [
  {
    icon: '⚖️',
    titulo: 'Derecho Civil',
    descripcion: 'Contratos, herencias, divorcios y disputas de propiedad. Te representamos con experiencia y dedicación.'
  },
  {
    icon: '🏢',
    titulo: 'Derecho Corporativo',
    descripcion: 'Constitución de empresas, contratos mercantiles y asesoría legal para negocios en crecimiento.'
  },
  {
    icon: '🛡️',
    titulo: 'Derecho Penal',
    descripcion: 'Defensa penal especializada. Protegemos tus derechos en cualquier etapa del proceso.'
  },
  {
    icon: '🏠',
    titulo: 'Derecho Inmobiliario',
    descripcion: 'Compraventa de propiedades, arrendamientos y regularización de inmuebles en Monterrey.'
  },
  {
    icon: '👨‍👩‍👧',
    titulo: 'Derecho Familiar',
    descripcion: 'Custodia, pensión alimenticia y adopciones. Tu familia merece la mejor protección legal.'
  },
  {
    icon: '📋',
    titulo: 'Amparo y Litigio',
    descripcion: 'Interposición de amparos y representación en juicios federales y locales.'
  }
];

export default function Services() {
  return (
    <section id="servicios" style={{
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
            Nuestras Especialidades
          </span>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: '800',
            marginTop: '16px',
            letterSpacing: '-1px'
          }}>
            Servicios Legales{' '}
            <span style={{
              background: 'linear-gradient(135deg, #c9a96e, #f0d090)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Especializados
            </span>
          </h2>
          <p style={{ color: '#666', marginTop: '16px', fontSize: '16px' }}>
            Cubrimos todas las áreas del derecho para proteger tus intereses
          </p>
        </motion.div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px'
        }}>
          {servicios.map((servicio, i) => (
            <motion.div
              key={servicio.titulo}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '16px',
                padding: '32px',
                cursor: 'default',
                transition: 'border-color 0.3s, transform 0.3s'
              }}
              whileHover={{
                borderColor: 'rgba(201,169,110,0.4)',
                y: -4
              }}
            >
              <div style={{
                fontSize: '36px',
                marginBottom: '16px'
              }}>
                {servicio.icon}
              </div>
              <h3 style={{
                fontSize: '18px',
                fontWeight: '700',
                marginBottom: '12px',
                color: '#fff'
              }}>
                {servicio.titulo}
              </h3>
              <p style={{
                fontSize: '14px',
                color: '#666',
                lineHeight: '1.7'
              }}>
                {servicio.descripcion}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}