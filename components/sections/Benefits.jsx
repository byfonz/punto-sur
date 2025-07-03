"use client";
import React from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import ScrambleTextPlugin from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(ScrambleTextPlugin);

const benefits = [
  {
    id: 1,
    title: "Pet Friendly",
    description: "Espacios cómodos para ti y tu mascota.",
    icon: "img/icon-pet-friendly.png",
  },
  {
    id: 2,
    title: "Ubicación Estratégica",
    description: "En zona de alto crecimiento al sur de Mexicali.",
    icon: "img/icon-location.png",
  },
  {
    id: 3,
    title: "Domótica integrada",
    description: "Controla luz, clima y seguridad desde tu celular.",
    icon: "img/icon-smart.png",
  },
];

const Benefits = () => {
  const benefitsRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: benefitsRef.current,
        start: "top 0%",
        end: "bottom 0%",
      },
    });
    const q = gsap.utils.selector(benefitsRef);


    tl.to((".section-subheading"),
      {
        scrambleText:{
          text:'Por que elegir PUNTO SUR',
          chars: 'ABCDLFGHIJKLMNOPRSTUWXYZ'
        },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.inOut",
      }
    ).to(('.heading-start'),
      {opacity: 1}
    );

    tl.fromTo(('.heading-reveal'),
      {opacity: 0, y:100},
      {opacity: 1, y:0, duration: 1},
    )

    

    const benefit = q(".benefit-icon");
    
    benefit.forEach((item, i) => {
      const bg = item.querySelector(".benefit-icon-bg");
      const icon = item.querySelector(".benefit-icon");
      const title = item.querySelector(".benefit-title");
      const description = item.querySelector(".benefit-description");

      tl.fromTo(
        bg,
        {
          scale: 0,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          ease: "power3.inOut",
        }
      )
        .fromTo(
          icon,
          {
            opacity: 0,
            y: 100,
          },
          {
            opacity: 1,
            y: 0,
            ease: "power2.inOut",
            delay: 0.05,
          }
        )
        .fromTo(
          title,
          {
            opacity: 0,
            y: 100,
          },
          {
            opacity: 1,
            y: 0,
            delay: 0.10,
            ease: "power2.inOut",
          }
        )
        .fromTo(
          description,
          {
            opacity: 0,
          },
          {
            opacity: 1,
            delay: 0.15,
            ease: "power2.inOut",
          }
        );
    });
  });

  return (
    <div
      ref={benefitsRef}
      className="w-screen xl:h-[80vh] block justify-items-center items-start border-t boder-primary bg-black "
    >
      <div className="container px-6 md:px-6 lg:px-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-3 pb-8 justify-between">
          <div className="col-span-1">
            <p className="section-subheading xl:text-3xl">
              Por qué elegir{" "}
              <span className="font-semibold uppercase text-primary">
                Punto Sur
              </span>
            </p>
          </div>
          <div className="col-span-1">
            <h3 className="heading-reveal text-4xl xl:text-5xl leading-12 xl:leading-16 font-medium">
              Combina diseño moderno, ubicación estratégica y amenidades
              exclusivas en un desarrollo{" "}
              <span className="text-black bg-primary">
                pensado para vivir bien o invertir con seguridad.
              </span>
            </h3>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-4 ">
          {benefits.map((item) => (
            <div
              key={item.id}
              className="benefit-icon col-span-1 pt-6 space-x-2.5 justify-items-center  items-center"
            >
              <div className="block w-full space-y-2 justify-items-center">
                {/* Icon */}
                <div className="w-full justify-items-center">
                  <div className="benefit-icon-bg w-18 h-18  xl:w-36 xl:h-36 justify-items-center place-content-center rounded-full border border-primary">
                    <img src={`${item.icon}`} className="benefit-icon h-8 xl:h-12" />
                  </div>
                </div>
                {/* Body */}
                <div className="block space-y-1 justify-items-center">
                  <p className="benefit-title">{item.title}</p>
                  <p className="benefit-description">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Benefits;
