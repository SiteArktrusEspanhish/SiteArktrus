import React from 'react';
import { Server, Zap, CreditCard, Clock } from 'lucide-react';

const Diferenciais = () => {
  const diferenciais = [
    {
      icon: <Server className="w-12 h-12 text-purple-400" />,
      title: "Hosting gratuito",
      description: "Tenemos alianza con dos de los mejores hostings del mundo (Netlify y Vercel) y nuestros clientes no pagan hosting. Ofrecemos hosting vitalicio gratuito al hacer el sitio web con nosotros."
    },
    {
      icon: <Zap className="w-12 h-12 text-purple-400" />,
      title: "Sitios web súper rápidos y optimizados",
      description: "Creamos sitios web increíbles con carga optimizada de hasta 1 segundo. Un sitio web con carga rápida impulsa tu negocio a obtener más visitantes."
    },
    {
      icon: <CreditCard className="w-12 h-12 text-purple-400" />,
      title: "No cobramos tasa de mantenimiento",
      description: "Entregamos los sitios web listos y optimizados, totalmente personalizados y sin tasas de mantenimiento mensuales."
    },
    {
      icon: <Clock className="w-12 h-12 text-purple-400" />,
      title: "Entrega del sitio web finalizado en 48 horas",
      description: "Tenemos un equipo con más de 5 años de experiencia listo para hacer tu sitio web en solo 2 días, manteniendo una calidad muy por encima de la media del mercado."
    }
  ];

  return (
    <section id="diferenciais" className="py-12 md:py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent mb-6 leading-tight pb-2">
            Nuestros Diferenciales
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full mt-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {diferenciais.map((diferencial, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-purple-500/20 rounded-3xl p-8 hover:border-purple-400/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 p-3 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  {diferencial.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors duration-300">
                    {diferencial.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {diferencial.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Diferenciais;