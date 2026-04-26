
import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

function BarfSection() {
  const benefits = [
    'Mejora la digestión y absorción de nutrientes',
    'Fortalece el sistema inmunológico',
    'Reduce problemas de piel y alergias',
    'Mantiene dientes más limpios y sanos',
    'Aumenta la energía y vitalidad',
    'Mejora la calidad del pelaje'
  ];

  return (
    <section id="barf-section" className="w-full">
      <div className="golden-bar">
        ¿Que es la alimentacion BARF?
      </div>

      <div className="relative w-full min-h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300"></div>
        <div className="absolute inset-0 dark-overlay"></div>

        <div className="relative z-10 container mx-auto px-4 py-16 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white space-y-8"
          >
            <div className="space-y-6">
              <p className="text-lg md:text-xl leading-relaxed">
                La alimentación <strong className="text-[#e6b64c]">BARF</strong> (Biologically Appropriate Raw Food) es una dieta basada en alimentos crudos y naturales que imita lo que los perros y gatos comerían en su estado salvaje.
              </p>
              
              <p className="text-lg md:text-xl leading-relaxed">
                Esta dieta se compone principalmente de carne cruda, huesos carnosos, órganos y una pequeña porción de vegetales, proporcionando todos los nutrientes esenciales que tu mascota necesita para una vida saludable y plena.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="space-y-4">
                <h3 className="font-montserrat-alt font-semibold text-2xl text-[#e6b64c]">
                  Componentes principales:
                </h3>
                <ul className="space-y-2 text-lg">
                  <li>🥩 Carne magra</li>
                  <li>🦴 Huesos carnosos</li>
                  <li>🥕 Vegetales frescos</li>
                  <li>🥚 Órganos</li>
                  <li>🐟 Pescado</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="font-montserrat-alt font-semibold text-2xl text-[#e6b64c]">
                  Beneficios:
                </h3>
                <ul className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-2 text-base">
                      <Check className="w-5 h-5 text-[#e6b64c] flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/20">
              <p className="text-lg leading-relaxed">
                En <strong className="text-[#e6b64c]">Deli Barf Patagonia</strong>, preparamos cada porción con ingredientes frescos y de calidad, siguiendo estrictos estándares de higiene y nutrición. Ubicados en El Calafate, ofrecemos entregas locales y asesoramiento personalizado.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default BarfSection;
