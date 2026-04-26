
import React from 'react';
import { motion } from 'framer-motion';

function TestimonialsSection() {
  return (
    <section className="w-full">
      <div className="golden-bar">
        Opinan nuestros clientes
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-20 text-center"
        style={{ backgroundColor: '#808080' }}
      >
        <p className="text-2xl md:text-3xl font-montserrat-alt font-semibold text-white">
          Opiniones de Google
        </p>
      </motion.div>
    </section>
  );
}

export default TestimonialsSection;
