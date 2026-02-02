import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-luxury-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="text-2xl font-bold tracking-tighter text-luxury-white cursor-pointer hover:opacity-80 transition-opacity">
          PORTAFOLIO <span className="text-luxury-gold">.</span>
        </a>

        {/* Links de Navegação */}
        <ul className="hidden md:flex space-x-8 text-sm font-light tracking-wide text-gray-300">
          <li><a href="#" className="hover:text-luxury-gold transition-colors">INICIO</a></li>
          {/* Link que leva para os projetos */}
          <li><a href="#proyectos" className="hover:text-luxury-gold transition-colors">PROYECTOS</a></li>
          {/* Link que leva para o rodapé */}
          <li><a href="#contacto" className="hover:text-luxury-gold transition-colors">CONTACTO</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;