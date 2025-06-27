"use client";
import React from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Form from "../Form";

gsap.registerPlugin(ScrollTrigger);

const SectionContact = () => {
  const contactRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger:{
        trigger: contactRef.current,
        start: "top 80%",
        markers: true,
      }
    });
    const q = gsap.utils.selector(contactRef);

    tl.fromTo(q('.contact'),
    {scaleY: 0, opacity: 0},
    {scaleY: 1, opacity: 1, duration: 2, delay:0.5, ease:'power1.inOut'},
    );

    tl.fromTo(q('.section-heading'),
    {y: 100, opacity: 0},
    {y: 0, opacity: 1, duration: 1, delay:0.5, ease:'power1.inOut'},
    )

  })
  return (
    <div ref={contactRef} id="contact" className="contact w-full xl:h-[800px] py-10 justify-items-center  justify-between bg-[url(/img/fachade-02.png)] bg-cover bg-center">
      <div className="h-full grid grid-cols md:grid-cols-2 container px-6 md:px-8 gap-x-10 space-y-8 justify-items-center items-center justify-between">
        <div className="col-span-1 w-full place-items-center">
          <h4 className="section-heading h-full text-3xl xl:text-5xl text-center md:text-start">
            Agenda tu cita y conoce el{" "}
            <span className="section-heading font-semibold text-primary">Modelo B</span> con{" "}
            <span className="section-heading font-semibold text-primary">
              15% de descuento.
            </span>
          </h4>
        </div>
        <div className="w-full col-span-1">
            <Form />
        </div>
      </div>
    </div>
  );
};

export default SectionContact;
