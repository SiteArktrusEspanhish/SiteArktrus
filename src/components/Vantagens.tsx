import React from 'react';
import { Layers, Shield, DollarSign, Euro, Zap, Server } from 'lucide-react';

const Vantagens = () => {
  const vantagens = [
    {
      icon: <Layers className="w-10 h-10 text-purple-400" />,
      title: "Versatilidad",
      description: "Con nuestra experiencia conseguimos crear prácticamente cualquier tipo de sitio web, ya sea institucional, páginas de ventas, sitios web de servicios y productos, entre otros."
    },
    {
      icon: <Shield className="w-10 h-10 text-purple-400" />,
      title: "Soporte garantizado",
      description: "Te vamos a dar soporte total durante el proceso de creación, si quieres realizar alguna modificación en el sitio web en el período de 30 días, lo hacemos de forma gratuita."
    },
    {
      icon: <DollarSign className="w-10 h-10 text-purple-400" />,
      title: "Sin costes mensuales",
      description: "No tendrás costes mensuales fijos, es decir, a largo plazo ahorrarás mucho dinero."
    },
    {
      icon: <Euro className="w-10 h-10 text-purple-400" />,
      title: "Precio accesible",
      description: "Nuestro precio de creación de sitio web es de solo €397 (precio único pagado solo una vez) y tendrás un sitio web personalizado con diseño innovador y sofisticado."
    },
    {
      icon: <Zap className="w-10 h-10 text-purple-400" />,
      title: "Entrega rápida",
      description: "Nuestra entrega es súper rápida, y te garantizamos que conseguimos cumplirla."
    },
    {
      icon: <Server className="w-10 h-10 text-purple-400" />,
      title: "Flexibilidad de hosting",
      description: "Si el cliente quiere integrar el sitio web en plataforma de hosting propia, enviamos los códigos del sitio web de forma organizada."
    }
  ];

  return (
    <section className="py-12 md:py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent mb-6 leading-tight pb-2">
            Ventajas de crear un sitio web con Arktrus
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full mt-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {vantagens.map((vantagem, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-purple-500/20 rounded-2xl p-8 hover:border-purple-400/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {vantagem.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors duration-300">
                  {vantagem.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {vantagem.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Vantagens;