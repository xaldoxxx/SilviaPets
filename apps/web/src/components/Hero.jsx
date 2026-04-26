
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden" style={{ backgroundColor: '#808080' }}>
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 dark-overlay"></div>
      </motion.div>

      <div className="relative z-10 text-center px-4 w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <img 
            src="https://horizons-cdn.hostinger.com/4865606d-4394-43b7-922c-cfc67dff3933/4bc4d1cd9a6e84f9e99f4bb8a19a7dcd.png"
            alt="Deli Barf Patagonia Logo"
            className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 mx-auto object-contain"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-caveat text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4"
          style={{ letterSpacing: '-0.01em' }}
        >
          Dale amor, dale carne
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-montserrat-alt text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-12"
        >
          Alimento natural para perros y gatos
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="w-full max-w-2xl mx-auto"
        >
          <img 
            src="https://horizons-cdn.hostinger.com/4865606d-4394-43b7-922c-cfc67dff3933/b0415d5182cf847c5703c5d7ac68d160.jpg"
            alt="Perro en el centro con gatos a los lados"
            className="w-full h-auto rounded-2xl shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
