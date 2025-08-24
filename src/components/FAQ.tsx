import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "¿Cuál es el plazo de entrega de mi sitio web?",
      answer: "Garantizamos la entrega de tu sitio web en 48 horas tras la aprobación de la vista previa y pago del 50% del importe. Nuestro equipo experimentado trabaja con agilidad sin comprometer la calidad."
    },
    {
      question: "¿El diseño del sitio web es exclusivo para mí?",
      answer: "¡Sí, absolutamente! Cada sitio web se crea desde cero, totalmente personalizado para tu marca y necesidades específicas. No utilizamos plantillas prediseñadas, garantizando un diseño único y diferenciado."
    },
    {
      question: "¿Existen costes mensuales o anuales tras la entrega?",
      answer: "¡No! El precio de €397 es un pago único. Ofrecemos hosting gratuito vitalicio a través de nuestras alianzas con Netlify y Vercel, sin tasas mensuales de mantenimiento."
    },
    {
      question: "¿Puedo usar mi propio hosting?",
      answer: "Sí, ofrecemos total flexibilidad. Si prefieres integrar el sitio web en tu plataforma de hosting propia, enviamos todos los códigos organizados para fácil implementación."
    },
    {
      question: "¿El sitio web tendrá integraciones con WhatsApp y redes sociales?",
      answer: "¡Sí! Incluimos integraciones con WhatsApp, redes sociales y otras herramientas esenciales para tu negocio. Todo configurado y listo para usar desde el primer día."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 md:py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent mb-6 leading-tight pb-2">
            Preguntas Frecuentes
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full mt-2"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="mb-4 bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-purple-500/20 rounded-xl overflow-hidden hover:border-purple-400/50 transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-4 md:p-6 text-left flex items-center justify-between hover:bg-gray-800/30 transition-colors duration-300"
              >
                <h3 className="text-lg md:text-xl font-bold text-white pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0 text-purple-400">
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </button>
              
              {openIndex === index && (
                <div className="px-4 md:px-6 pb-4 md:pb-6">
                  <div className="border-t border-purple-500/20 pt-4">
                    <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;