import React from 'react';

const About = () => {
  return (
    <section className="bg-[#0f0f0f] py-20 px-6 md:px-20 overflow-hidden relative">
      {/* Detalhe decorativo de fundo */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-luxury-gold/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* Lado Esquerdo: Imagem */}
        <div className="relative group">
            {/* Moldura Dourada Atrás */}
            <div className="absolute -inset-4 border border-luxury-gold/30 rounded-sm translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500"></div>
            
            {/* Sua Foto (puxando da pasta public) */}
            <img 
              src="/perfil.jpeg" 
              alt="Minha Foto" 
              className="relative w-full h-[500px] object-cover grayscale transition-all duration-500 rounded-sm shadow-2xl"
            />
        </div>

        {/* Lado Direito: Texto */}
        <div>
          <h4 className="text-luxury-gold tracking-[0.2em] text-xs font-bold uppercase mb-4">
            Quién Soy
          </h4>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Estrategia ágil, <br />
            <span className="italic text-luxury-gold">resultados reales.</span>
          </h2>
          
          {/* Seu texto novo, sincero e direto */}
          <p className="text-gray-400 text-lg leading-relaxed mb-8 font-light">
            Creo sitios web que funcionan: rápidos, claros y pensados para generar resultados.
            <br /><br />
            Mi diferencial es unir estrategia y ejecución ágil, entregando proyectos de alta calidad en menos tiempo. No complico lo simple; hago que tu negocio destaque digitalmente sin rodeos.
          </p>

          {/* Estatísticas Reais (Honestas mas impressionantes) */}
          <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <div>
              {/* Focamos na entrega rápida, que é seu diferencial */}
              <span className="block text-3xl font-bold text-white">Ágil</span>
              <span className="text-xs text-gray-500 uppercase tracking-wider">Entrega</span>
            </div>
            <div>
              {/* 4 reais + 3 portifólio = 7. O "+" dá uma margem boa */}
              <span className="block text-3xl font-bold text-white">7+</span>
              <span className="text-xs text-gray-500 uppercase tracking-wider">Proyectos</span>
            </div>
            <div>
              {/* Dedicação total ao projeto atual */}
              <span className="block text-3xl font-bold text-white">100%</span>
              <span className="text-xs text-gray-500 uppercase tracking-wider">Compromiso</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;