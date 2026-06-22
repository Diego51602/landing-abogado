import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="nosotros" style={{
      padding: '100px 40px',
      background: '#0a0a0a'
    }}>
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '80px',
        alignItems: 'center'
      }}>

        {/* Lado izquierdo */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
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
            Sobre Nosotros
          </span>

          <h2 style={{
            fontSize: 'clamp(28px, 3.5vw, 44px)',
            fontWeight: '800',
            marginTop: '16px',
            marginBottom: '24px',
            letterSpacing: '-1px',
            lineHeight: '1.2'
          }}>
            Experiencia y{' '}
            <span style={{
              background: 'linear-gradient(135deg, #c9a96e, #f0d090)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              confianza
            </span>{' '}
            en cada caso
          </h2>

          <p style={{ color: '#777', lineHeight: '1.8', marginBottom: '24px', fontSize: '15px' }}>
            Somos un despacho jurídico con más de 15 años de experiencia en Monterrey. 
            Nuestro equipo de abogados especializados se compromete a brindar soluciones 
            legales efectivas y personalizadas para cada cliente.
          </p>

          <p style={{ color: '#777', lineHeight: '1.8', marginBottom: '40px', fontSize: '15px' }}>
            Creemos que cada persona merece acceso a una defensa legal de calidad. 
            Por eso ofrecemos una primera consulta gratuita para entender tu situación 
            y diseñar la mejor estrategia legal para ti.
          </p>

          {/* Valores */}
          {[
            { icon: '✅', texto: 'Atención personalizada en cada caso' },
            { icon: '✅', texto: 'Comunicación transparente y constante' },
            { icon: '✅', texto: 'Honorarios justos y sin sorpresas' },
            { icon: '✅', texto: 'Resultados comprobados en Monterrey' }
          ].map((item) => (
            <div key={item.texto} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '12px'
            }}>
              <span style={{ color: '#c9a96e', fontSize: '16px' }}>{item.icon}</span>
              <span style={{ color: '#ccc', fontSize: '14px' }}>{item.texto}</span>
            </div>
          ))}
        </motion.div>

        {/* Lado derecho - Tarjetas */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
        >
          {[
            {
              nombre: 'Lic. Carlos Martínez',
              cargo: 'Socio Fundador',
              especialidad: 'Derecho Penal y Civil',
              exp: '20 años de experiencia'
            },
            {
              nombre: 'Lic. Ana González',
              cargo: 'Socia',
              especialidad: 'Derecho Corporativo',
              exp: '15 años de experiencia'
            },
            {
              nombre: 'Lic. Roberto Sánchez',
              cargo: 'Abogado Senior',
              especialidad: 'Derecho Familiar e Inmobiliario',
              exp: '10 años de experiencia'
            }
          ].map((abogado, i) => (
            <motion.div
              key={abogado.nombre}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px'
              }}
            >
              <div style={{
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #c9a96e, #a07840)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                flexShrink: 0
              }}>
                👨‍⚖️
              </div>
              <div>
                <div style={{ fontWeight: '700', fontSize: '15px', color: '#fff' }}>
                  {abogado.nombre}
                </div>
                <div style={{ fontSize: '12px', color: '#c9a96e', marginTop: '2px' }}>
                  {abogado.cargo} — {abogado.especialidad}
                </div>
                <div style={{ fontSize: '12px', color: '#555', marginTop: '4px' }}>
                  {abogado.exp}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}