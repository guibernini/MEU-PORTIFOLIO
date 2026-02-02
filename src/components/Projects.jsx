import React, { useState } from 'react';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Ristorante Bella Vista",
      category: "Gastronomía de Lujo",
      coverImage: "/hero-restaurante.png", 
      description: "Plataforma web para un restaurante de alta cocina. Experiencia inmersiva con video de fondo y reservas en tiempo real.",
      modalContent: [
        { type: 'image', src: '/hero-restaurante.png', caption: 'Hero Section' },
        { type: 'video', src: '/video-restaurante.mp4', caption: 'Video Institucional' },
        { type: 'image', src: '/prato-restaurante.png', caption: 'Platos' },
        { type: 'image', src: '/mapa-restaurante.png', caption: 'Ubicación' },
        { type: 'image', src: '/footer-restaurante.png', caption: 'Footer' },
      ]
    },
    {
      id: 2,
      title: "Iron Temple Gym",
      category: "Fitness & Performance",
      coverImage: "/hero-academia.png",
      description: "Landing page de alto impacto para un gimnasio exclusivo. Diseño oscuro, motivador y optimizado para la captación de nuevos miembros.",
      modalContent: [
        { type: 'video', src: '/video-academia.mp4', caption: 'Intro Motivacional' },
        { type: 'image', src: '/hero-academia.png', caption: 'Hero Section' },
        { type: 'image', src: '/evolucao-academia.png', caption: 'Transformaciones' },
        { type: 'image', src: '/planos-academia.png', caption: 'Planes y Precios' },
        { type: 'image', src: '/servicos-academia.png', caption: 'Servicios' },
        { type: 'image', src: '/espaco-academia.png', caption: 'Instalaciones' },
        { type: 'image', src: '/experiencia-academia.png', caption: 'La Experiencia' },
        { type: 'image', src: '/opnioes-academia.png', caption: 'Testimonios' },
        { type: 'image', src: '/perguntas-academia.png', caption: 'FAQ' },
        { type: 'image', src: '/mapa-academia.png', caption: 'Ubicación' },
        { type: 'image', src: '/footer-academia.png', caption: 'Cierre' },
      ]
    },
    {
      id: 3,
      title: "Velox Solar",
      category: "Energía & Tecnología",
      // Capa usando a hero nova
      coverImage: "/hero-veloquinha.png",
      description: "Sitio corporativo moderno para empresa de energía solar. Estética tecnológica que transmite innovación y sostenibilidad.",
      modalContent: [
        // Sequência da Velox
        { type: 'image', src: "/hero-veloquinha.png", caption: 'Hero Solar' },
        { type: 'image', src: "/quiz-velox.png", caption: 'Quiz Interactivo' },
        { type: 'image', src: "/solucoes-velox.png", caption: 'Nuestras Soluciones' },
        { type: 'image', src: "/duvidas-velox.png", caption: 'Dudas Frecuentes' },
        { type: 'image', src: "/footer-velox.png", caption: 'Footer Corporativo' },
      ]
    }
  ];

  return (
    <section className="bg-[#0a0a0a] py-32 px-6 relative" id="proyectos">
      <div className="max-w-7xl mx-auto">
        
        {/* Cabeçalho */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-white/10 pb-8">
          <div>
            <h3 className="text-luxury-gold tracking-widest text-sm font-bold uppercase mb-2">Portfolio</h3>
            <h2 className="text-4xl md:text-5xl text-white font-bold">Obras <span className="italic font-serif text-gray-400">Seleccionadas</span></h2>
          </div>
          <p className="text-gray-400 mt-4 md:mt-0 max-w-md text-right hidden md:block">
            Proyectos reales diseñados con precisión. <br/> Haz clic para ver los detalles.
          </p>
        </div>

        {/* Lista de Projetos */}
        <div className="flex flex-col gap-24">
          {projects.map((project, index) => (
            <div key={project.id} className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center group`}>
              
              {/* Card de Imagem */}
              <div 
                className="w-full md:w-3/5 overflow-hidden relative rounded-sm shadow-2xl shadow-black cursor-pointer aspect-video"
                onClick={() => setSelectedProject(project)}
              >
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all duration-700 z-10 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 text-white font-bold tracking-widest border border-white px-4 py-2 bg-black/50 backdrop-blur-sm transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                        VER PROYECTO
                    </span>
                </div>
                <img 
                  src={project.coverImage} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0"
                />
              </div>

              {/* Texto Lateral */}
              <div className="w-full md:w-2/5 text-left">
                <span className="text-luxury-gold text-xs font-bold tracking-widest uppercase mb-3 block">
                  {project.category}
                </span>
                <h3 className="text-4xl font-bold text-white mb-6 group-hover:text-luxury-gold transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 font-light leading-relaxed mb-8 text-lg">
                  {project.description}
                </p>
                <button 
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center text-white uppercase tracking-widest text-xs font-bold border-b border-white/30 pb-2 hover:text-luxury-gold hover:border-luxury-gold transition-all cursor-pointer"
                >
                  Ver Detalles
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- MODAL --- */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-4 bg-black/95 backdrop-blur-md transition-opacity duration-300"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="relative bg-[#0a0a0a] w-full max-w-6xl h-full md:h-[90vh] overflow-y-auto rounded-sm border border-luxury-gold/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header do Modal */}
            <div className="sticky top-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md p-6 flex justify-between items-center border-b border-white/10">
                <div>
                    <h3 className="text-xl md:text-2xl text-white font-bold">{selectedProject.title}</h3>
                    <p className="text-luxury-gold text-xs tracking-widest uppercase">{selectedProject.category}</p>
                </div>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="text-white hover:text-luxury-gold transition-colors p-2"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </div>

            {/* Conteúdo do Modal */}
            <div className="p-0">
                {selectedProject.modalContent.map((item, idx) => (
                    <div key={idx} className="w-full mb-1">
                        {item.type === 'video' ? (
                            <video 
                                src={item.src} 
                                className="w-full h-auto"
                                autoPlay 
                                loop 
                                muted 
                                playsInline
                            />
                        ) : (
                            <img 
                                src={item.src} 
                                alt={item.caption} 
                                className="w-full h-auto block"
                            />
                        )}
                    </div>
                ))}
            </div>
            
            {/* Footer do Modal */}
            <div className="p-10 text-center bg-[#111] mt-8">
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="px-8 py-3 bg-luxury-gold text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors"
                >
                    Cerrar Proyecto
                </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;