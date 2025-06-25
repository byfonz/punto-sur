import React from "react";
import gsap from 'gsap';
import Form from "../Form";

const Hero = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 container h-full px-6 lg:gap-x-8 space-y-8 items-center justify-between">
      <div className="col-span-1 space-y-5 justify-items-center">
        <img src="/img/banner-disccount.png" className="w-[480px]" />
        <p className="text-sm uppercase text-center lg:text-start">
          Vive con domótica, rooftop y ubicación estratégica en uno de los
          desarrollos más exclusivos de Mexicali. Un espacio moderno
          para invertir o vivir.
        </p>
      </div>
      <div className="col-span-1">
        <Form/>
      </div>
    </div>
  );
};

export default Hero;
