import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', mensaje: '' });
  const [enviado, setEnviado] = useState(false);
  const [errores, setErrores] = useState({});

  const validar = () => {
    const nuevosErrores = {};
    if (!form.nombre || form.nombre.length < 2) nuevosErrores.nombre = 'Ingresa tu nombre completo';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nuevosErrores.email = 'Ingresa un email válido';
    if (!form.telefono || form.telefono.length < 10) nuevosErrores.telefono = 'Ingresa un teléfono válido';
    if (!form.mensaje || form.mensaje.length < 10) nuevosErrores.mensaje = 'Describe brevemente tu caso';
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validar()) return;
    setEnviado(true);
  };

  const inputStyle = (campo) => ({
    width: '100%',
    background: 'rgba(255,255,255,0.05)',
    border: `1px solid ${errores[campo] ? '#e53935' : 'rgba(255,255,255,0.1)'}`,
    borderRadius: '10px',
    padding: '14px 16px',
    color: 'white',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box'
  });

  return (
    <section id="contacto" style={{
      padding: '100px 40px',
      background: '#0a0a0a'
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
            Contacto
          </span>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: '800',
            marginTop: '16px',
            letterSpacing: '-1px'
          }}>
            Tu primera consulta{' '}
            <span style={{
              background: 'linear-gradient(135deg, #c9a96e, #f0d090)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              es gratuita
            </span>
          </h2>
          <p style={{ color: '#666', marginTop: '16px', fontSize: '16px' }}>
            Cuéntanos tu caso y te contactamos en menos de 24 horas
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'start'
        }}>

          {/* Info de contacto */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '32px' }}>
              Información de Contacto
            </h3>

            {[
              { icon: '📍', titulo: 'Dirección', valor: 'Av. Constitución 1234, Centro, Monterrey, N.L.' },
              { icon: '📞', titulo: 'Teléfono', valor: '+52 (81) 1234-5678' },
              { icon: '📧', titulo: 'Email', valor: 'contacto@martinezasociados.mx' },
              { icon: '🕐', titulo: 'Horario', valor: 'Lunes a Viernes: 9:00 AM - 7:00 PM' }
            ].map((item) => (
              <div key={item.titulo} style={{
                display: 'flex',
                gap: '16px',
                marginBottom: '28px',
                alignItems: 'flex-start'
              }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  background: 'rgba(201,169,110,0.1)',
                  border: '1px solid rgba(201,169,110,0.2)',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px',
                  flexShrink: 0
                }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#c9a96e', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {item.titulo}
                  </div>
                  <div style={{ fontSize: '14px', color: '#ccc', lineHeight: '1.5' }}>
                    {item.valor}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Formulario */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {enviado ? (
              <div style={{
                background: 'rgba(201,169,110,0.1)',
                border: '1px solid rgba(201,169,110,0.3)',
                borderRadius: '16px',
                padding: '48px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
                <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '12px' }}>
                  ¡Mensaje enviado!
                </h3>
                <p style={{ color: '#888', fontSize: '14px' }}>
                  Te contactaremos en menos de 24 horas para agendar tu consulta gratuita.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <input
                    type="text"
                    placeholder="Tu nombre completo"
                    value={form.nombre}
                    onChange={e => setForm({ ...form, nombre: e.target.value })}
                    style={inputStyle('nombre')}
                    onFocus={e => e.target.style.borderColor = '#c9a96e'}
                    onBlur={e => e.target.style.borderColor = errores.nombre ? '#e53935' : 'rgba(255,255,255,0.1)'}
                  />
                  {errores.nombre && <p style={{ color: '#e53935', fontSize: '12px', marginTop: '4px' }}>{errores.nombre}</p>}
                </div>

                <div>
                  <input
                    type="email"
                    placeholder="Tu email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    style={inputStyle('email')}
                    onFocus={e => e.target.style.borderColor = '#c9a96e'}
                    onBlur={e => e.target.style.borderColor = errores.email ? '#e53935' : 'rgba(255,255,255,0.1)'}
                  />
                  {errores.email && <p style={{ color: '#e53935', fontSize: '12px', marginTop: '4px' }}>{errores.email}</p>}
                </div>

                <div>
                  <input
                    type="tel"
                    placeholder="Tu teléfono"
                    value={form.telefono}
                    onChange={e => setForm({ ...form, telefono: e.target.value })}
                    style={inputStyle('telefono')}
                    onFocus={e => e.target.style.borderColor = '#c9a96e'}
                    onBlur={e => e.target.style.borderColor = errores.telefono ? '#e53935' : 'rgba(255,255,255,0.1)'}
                  />
                  {errores.telefono && <p style={{ color: '#e53935', fontSize: '12px', marginTop: '4px' }}>{errores.telefono}</p>}
                </div>

                <div>
                  <textarea
                    placeholder="Describe brevemente tu caso legal..."
                    value={form.mensaje}
                    onChange={e => setForm({ ...form, mensaje: e.target.value })}
                    rows={5}
                    style={{ ...inputStyle('mensaje'), resize: 'vertical' }}
                    onFocus={e => e.target.style.borderColor = '#c9a96e'}
                    onBlur={e => e.target.style.borderColor = errores.mensaje ? '#e53935' : 'rgba(255,255,255,0.1)'}
                  />
                  {errores.mensaje && <p style={{ color: '#e53935', fontSize: '12px', marginTop: '4px' }}>{errores.mensaje}</p>}
                </div>

                <button
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, #c9a96e, #a07840)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '16px',
                    fontSize: '16px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'opacity 0.2s'
                  }}
                  onMouseEnter={e => e.target.style.opacity = '0.85'}
                  onMouseLeave={e => e.target.style.opacity = '1'}
                >
                  Solicitar Consulta Gratuita →
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}