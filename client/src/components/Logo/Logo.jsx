import React from 'react';

// Logo horizontal con las letras en trazos: berenjena en modo claro y blanco en modo oscuro (lo resuelve el propio SVG)
const Logo = ({ compact = false }) => (
  <img
    src="/logo-wowbao.svg"
    alt="Wow Bao"
    width="793"
    height="122"
    className={`w-auto shrink-0 ${compact ? 'h-7' : 'h-8 sm:h-9'}`}
  />
);

export default Logo;
