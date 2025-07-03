"use client";
import React from "react";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import Form from "../Form";

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    const q = gsap.utils.selector(heroRef);

    tl.fromTo(q("img"),
      {
        y: 100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        ease: "power2.inOut",
        duration: 1,
        delay: 0.75,
      }
    );

    tl.fromTo(q(".hero-body"),
      {
        y: 100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        ease: "power2.inOut",
        duration: 1,
        delay: 0.75,
      }
    );

    tl.fromTo(q(".form"),
    {
       y: 100,
        opacity: 0,
    },
    {
       y: 0,
        opacity: 1,
        ease: "power2.inOut",
        duration: 1,
        delay: 0.75,
    }
  )
  });
  return (
    <div
      ref={heroRef}
      className="w-full flex flex-col justify-center"
    >
      <img src="/img/banner-disccount.png" className="w-[480px] xl:w-[680px]" />
        <p className="hero-body text-sm xl:text-xl uppercase text-center lg:text-start">
          Vive con domótica, rooftop y ubicación estratégica en uno de los
          desarrollos más exclusivos de Mexicali. Un espacio moderno para
          invertir o vivir.
        </p>
    </div>
  );
};
