
import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Hero from '@/components/Hero.jsx';
import CentralMenu from '@/components/CentralMenu.jsx';
import BarfSection from '@/components/BarfSection.jsx';
import ProductsSection from '@/components/ProductsSection.jsx';
import TestimonialsSection from '@/components/TestimonialsSection.jsx';
import Footer from '@/components/Footer.jsx';

function HomePage() {
  return (
    <>
      <Helmet>
        <title>Deli Barf Patagonia - Alimento natural para perros y gatos en El Calafate</title>
        <meta 
          name="description" 
          content="Alimentación BARF natural y saludable para tu mascota en El Calafate. Productos frescos y entregas a domicilio. Dale amor, dale carne." 
        />
      </Helmet>

      <div className="min-h-screen">
        <Header />
        
        <main>
          <Hero />
          <CentralMenu />
          <BarfSection />
          <ProductsSection />
          <TestimonialsSection />
        </main>

        <Footer />
      </div>
    </>
  );
}

export default HomePage;
