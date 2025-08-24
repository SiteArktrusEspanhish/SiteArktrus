import React from 'react';
import { Crown, Clock, Search, Zap, Link, TrendingUp } from 'lucide-react';

const PorqueUmSite = () => {
  const beneficios = [
    {
      icon: <Crown className="w-8 h-8 text-purple-400" />,
      title: "Autoridad y Credibilidad",
      description: "Establece autoridad en el mercado con presencia digital profesional"
    },
    {
      icon: <Clock className="w-8 h-8 text-purple-400" />,
      title: "Ventas 24/7",
      description: "Tu sitio web trabaja para ti incluso cuando estás durmiendo"
    },
    {
      icon: <Search className="w-8 h-8 text-purple-400" />,
      title: "Optimización SEO",
      description: "Sé encontrado fácilmente por tus clientes en Google"
    },
    {
      icon: <Zap className="w-8 h-8 text-purple-400" />,
      title: "Velocidad Premium",
      description: "Carga ultra rápida mantiene a los visitantes comprometidos"
    },
    {
      icon: <Link className="w-8 h-8 text-purple-400" />,
      title: "Integraciones Avanzadas",
      description: "Conecta con WhatsApp, redes sociales y herramientas de negocio"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-purple-400" />,
      title: "Escalabilidad",
      description: "Crece sin límites con infraestructura preparada para el futuro"
    }
  ];

  return (
    <section className="py-12 md:py-20 relative bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent mb-6 leading-tight pb-2">
            ¿Por qué deberías tener un sitio web profesional?
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full mt-2"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-7xl mx-auto mb-16">
          {/* Benefits Text */}
          <div className="order-1 lg:order-1">
            <div className="mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                Transforma tu presencia digital en resultados reales
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                Un sitio web profesional es más que un escaparate digital, es una herramienta estratégica 
                que trabaja 24/7 para el crecimiento de tu negocio.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="order-2 lg:order-2">
            <div>
              <img
                src="https://i.ibb.co/DDv2s9kq/Imagem-sess-o-de-Por-que-voc-deveria.png"
               alt="Por qué tener un sitio web profesional"
                className="w-full h-auto rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>

        {/* Benefits Cards - 2 linhas com 3 cards cada */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {beneficios.map((beneficio, index) => (
              <div
                key={index}
                className="group flex flex-col items-center text-center p-6 bg-gradient-to-br from-gray-800/30 to-gray-900/30 border border-purple-500/20 rounded-2xl hover:border-purple-400/50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex-shrink-0 p-3 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {beneficio.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors duration-300">
                    {beneficio.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {beneficio.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PorqueUmSite;