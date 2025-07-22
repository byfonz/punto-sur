import React from 'react';
import CalendlyButton from '@/components/Buttons/CalendlyButton';

const HeroProducts = ({ data }) => {
  const heading = data?.body?.heading || 'Sin título';
  const subheading = data?.body?.subheading;
  const backgroundImage = data?.background_image?.attributes?.url || '';

  const bgImageUrl = backgroundImage ? `${STRAPI_URL}${backgroundImage}` : null;

  return (
    <section 
      className="w-screen h-screen items-center justify-center text-center"
      style={{
        backgroundImage: bgImageUrl ? `url(${bgImageUrl})` : "none",
        backgroundColor: !bgImageUrl ? "#1b1c1c" : "transparent",
      }}
    >
      <div className="container h-full place-content-center">
        <h1 className="hero-heading">{heading}</h1>
        <p className="hero-subheading">{subheading}</p>
        <CalendlyButton url='https://calendly.com/coord-marketing-quantumgrupo/30min'/>
        <button className='button-primary'>Agendar Cita</button>
      </div>

    </section>
  );
};

export default HeroProducts;