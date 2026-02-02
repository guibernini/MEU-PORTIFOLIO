import React from 'react';

const Services = () => {
  const services = [
    {
      title: "Diseño Web Premium",
      description: "Interfaces visuales impactantes que combinan estética de lujo con una experiencia de usuario (UI/UX) fluida e intuitiva.",
      icon: (
        <svg className="w-8 h-8 text-luxury-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
      )
    },
    {
      title: "Desarrollo Full-Code",
      description: "Sitios web rápidos y escalables construidos con las últimas tecnologías (React, Vite, Tailwind). Código limpio, nada de plantillas genéricas.",
      icon: (
        <svg className="w-8 h-8 text-luxury-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
      )
    },
    {
      title: "Marketing & Estrategia",
      description: "No solo entrego un sitio web; entrego una herramienta de ventas. Optimización SEO y estructura pensada para convertir visitantes en clientes.",
      icon: (
        <svg className="w-8 h-8 text-luxury-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
      )
    }
  ];

  return (
    <section className="bg-luxury-black py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Título da Seção */}
        <div className="text-center mb-16">
          <h3 className="text-luxury-gold tracking-widest text-sm font-bold uppercase mb-2">Mis Servicios</h3>
          <h2 className="text-4xl text-white font-bold">Soluciones <span className="italic font-serif text-gray-400">Digitales</span></h2>
        </div>

        {/* Grid de Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group p-8 bg-[#111] border border-white/5 hover:border-luxury-gold/50 transition-all duration-500 rounded-sm hover:-translate-y-2">
              <div className="mb-6 p-4 bg-black w-fit border border-white/10 group-hover:border-luxury-gold/30 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-luxury-gold transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 font-light leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;