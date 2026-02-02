import React from 'react';

const Hero = () => {
  const bgImage = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop";

  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center px-4 overflow-hidden">
      
      {/* Imagem de Fundo */}
      <div className="absolute inset-0 z-0">
        <img 
          src={bgImage} 
          alt="Background Abstracto" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/90 to-luxury-black/40"></div>
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 max-w-5xl mx-auto mt-10">
        <h2 className="text-luxury-gold font-light tracking-[0.4em] mb-6 uppercase text-xs md:text-sm animate-pulse">
          Web Designer & Developer
        </h2>
        
        <h1 className="text-5xl md:text-7xl font-bold text-luxury-white mb-8 tracking-tight leading-tight">
          Elevando tu Presencia <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-gold via-yellow-200 to-luxury-gold italic">
             Digital al Siguiente Nivel.
          </span>
        </h1>
        
        <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light mb-10 leading-relaxed">
          Especialista en crear sitios web modernos, estéticos y funcionales.
          Diseño exclusivo para marcas que buscan destacar.
        </p>
        
        <div className="flex flex-col md:flex-row gap-5 justify-center">
            {/* Botão que leva aos Projetos */}
            <a 
              href="#proyectos"
              className="px-10 py-4 bg-luxury-gold text-luxury-black hover:bg-white transition-all duration-300 uppercase tracking-widest text-xs font-bold shadow-xl shadow-luxury-gold/10 rounded-sm flex items-center justify-center"
            >
              Ver Proyectos
            </a>
            
            {/* Botão que leva ao Contato */}
            <a 
              href="#contacto"
              className="px-10 py-4 border border-white/10 text-white hover:border-luxury-gold hover:text-luxury-gold transition-all duration-300 uppercase tracking-widest text-xs font-bold backdrop-blur-md rounded-sm flex items-center justify-center"
            >
              Hablemos
            </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;