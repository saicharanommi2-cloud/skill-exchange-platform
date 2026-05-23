import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center">

      {/* Logo */}
      <Link to="/" style={{
        fontFamily: "'Orbitron', sans-serif",
        fontSize: '22px',
        fontWeight: '900',
        textDecoration: 'none',
        background: 'linear-gradient(135deg, #88eeff 0%, #0099ff 40%, #cc44ff 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        letterSpacing: '3px',
        filter: 'drop-shadow(0 0 8px rgba(0,150,255,.6))',
      }}>
        SKILL<span style={{
          background: 'linear-gradient(135deg, #cc44ff, #8800ff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>X</span>
      </Link>

      {/* Login button only */}
      <Link to="/login" style={{
        background: 'linear-gradient(135deg, #0044cc, #0099ff)',
        borderRadius: '999px',
        padding: '10px 24px',
        color: 'white',
        fontSize: '13px',
        fontWeight: '700',
        textDecoration: 'none',
        letterSpacing: '1.5px',
        textTransform: 'uppercase',
        boxShadow: '0 0 16px rgba(0,150,255,.5)',
        fontFamily: "'Orbitron', sans-serif",
      }}>
        Login
      </Link>

    </nav>
  );
}

export default Navbar;