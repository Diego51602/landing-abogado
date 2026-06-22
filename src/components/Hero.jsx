import { motion } from 'framer-motion';

const stats = [
  { valor: '+500', label: 'Casos Resueltos' },
  { valor: '15+', label: 'Años de Experiencia' },
  { valor: '98%', label: 'Clientes Satisfechos' },
];

export default function Hero() {
  return (
    <section
      id="inicio"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 40px 80px',
        background: '#0a0a0a',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Glow de fondo */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(201,169,110,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '860px', width: '100%', textAlign: 'center', position: 'relative' }}>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(201,169,110,0.1)',
            border: '1px solid rgba(201,169,110,0.3)',
            borderRadius: '100px',
            padding: '6px 18px',
            fontSize: '12px',
            color: '#c9a96e',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            fontWeight: '600',
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#c9a96e', display: 'inline-block' }} />
            Despacho Jurídico en Monterrey
          </span>
        </motion.div>

        {/* Título */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{
            fontSize: 'clamp(38px, 6vw, 76px)',
            fontWeight: '900',
            marginTop: '28px',
            marginBottom: '24px',
            letterSpacing: '-2px',
            lineHeight: '1.05',
            color: '#fff',
          }}
        >
          Tu defensa legal,{' '}
          <span style={{
            background: 'linear-gradient(135deg, #c9a96e 30%, #f0d090 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            nuestra prioridad
          </span>
        </motion.h1>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          style={{
            fontSize: 'clamp(16px, 2vw, 20px)',
            color: '#777',
            lineHeight: '1.7',
            maxWidth: '620px',
            margin: '0 auto 40px',
          }}
        >
          Más de 15 años protegiendo los derechos de nuestros clientes en Monterrey.
          Asesoría legal especializada, transparente y comprometida con tus resultados.
        </motion.p>

        {/* Botones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: '72px',
          }}
        >
          <motion.a
            href="#contacto"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #c9a96e, #a07840)',
              color: '#fff',
              textDecoration: 'none',
              padding: '16px 36px',
              borderRadius: '10px',
              fontSize: '16px',
              fontWeight: '700',
              boxShadow: '0 8px 32px rgba(201,169,110,0.25)',
              letterSpacing: '0.2px',
            }}
          >
            Consulta Gratuita →
          </motion.a>

          <motion.a
            href="#servicios"
            whileHover={{ scale: 1.04, borderColor: 'rgba(201,169,110,0.6)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-block',
              background: 'transparent',
              color: '#ccc',
              textDecoration: 'none',
              padding: '16px 36px',
              borderRadius: '10px',
              fontSize: '16px',
              fontWeight: '600',
              border: '1px solid rgba(255,255,255,0.12)',
              letterSpacing: '0.2px',
            }}
          >
            Ver Servicios
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: '40px',
            flexWrap: 'wrap',
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              style={{
                flex: '1',
                minWidth: '140px',
                textAlign: 'center',
                padding: '0 32px',
                borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
              }}
            >
              <div style={{
                fontSize: 'clamp(28px, 4vw, 42px)',
                fontWeight: '900',
                background: 'linear-gradient(135deg, #c9a96e, #f0d090)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-1px',
              }}>
                {stat.valor}
              </div>
              <div style={{ fontSize: '13px', color: '#555', marginTop: '6px', fontWeight: '500' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}