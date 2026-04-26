
import React from 'react';
import { motion } from 'framer-motion';

function ProductsSection() {
  return (
    <section id="products-section" className="w-full">
      <div className="golden-bar">
        Nuestros Productos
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
          Carrusel de imagenes
        </p>
      </motion.div>
    </section>
  );
}

export default ProductsSection;
