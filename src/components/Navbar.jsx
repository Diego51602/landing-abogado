import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const links = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '0 40px',
        height: '72px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(10,10,10,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        transition: 'background 0.4s, border-color 0.4s, backdrop-filter 0.4s',
      }}
    >
      {/* Logo */}
      <a href="#inicio" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: '8px',
          background: 'linear-gradient(135deg, #c9a96e, #a07840)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px',
        }}>
          ⚖️
        </div>
        <span style={{ fontWeight: '800', fontSize: '17px', color: '#fff', letterSpacing: '-0.5px' }}>
          Martínez <span style={{ color: '#c9a96e' }}>&</span> Asociados
        </span>
      </a>

      {/* Links desktop */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }} className="nav-links-desktop">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            style={{
              color: '#aaa',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.target.style.color = '#fff')}
            onMouseLeave={e => (e.target.style.color = '#aaa')}
          >
            {link.label}
          </a>
        ))}

        <a
          href="#contacto"
          style={{
            background: 'linear-gradient(135deg, #c9a96e, #a07840)',
            color: '#fff',
            textDecoration: 'none',
            padding: '10px 22px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '700',
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => (e.target.style.opacity = '0.85')}
          onMouseLeave={e => (e.target.style.opacity = '1')}
        >
          Consulta Gratuita
        </a>
      </div>

      {/* Hamburger mobile */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '8px',
          color: '#fff',
          fontSize: '24px',
        }}
        className="nav-hamburger"
        aria-label="Menú"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            position: 'absolute',
            top: '72px',
            left: 0,
            right: 0,
            background: 'rgba(10,10,10,0.98)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            padding: '20px 40px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{ color: '#ccc', textDecoration: 'none', fontSize: '16px', fontWeight: '500' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setMenuOpen(false)}
            style={{
              background: 'linear-gradient(135deg, #c9a96e, #a07840)',
              color: '#fff',
              textDecoration: 'none',
              padding: '12px 22px',
              borderRadius: '8px',
              fontSize: '15px',
              fontWeight: '700',
              textAlign: 'center',
            }}
          >
            Consulta Gratuita
          </a>
        </motion.div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .nav-hamburger { display: block !important; }
        }
      `}</style>
    </motion.nav>
  );
}