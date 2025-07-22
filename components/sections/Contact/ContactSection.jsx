"use client";
import React from "react";
import { useState,useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import LeadGenForm from "@/components/Forms/LeadGen/LeadGenForm";
import CalendlyButton from "@/components/Buttons/CalendlyButton";

gsap.registerPlugin(ScrollTrigger);

const SectionContact = ({data}) => {
  const [isClient, setIsClient] = useState(false);
  const contactRef = useRef(null);
  const heading = data?.body?.heading;
  const description = data?.body?.description || [];

  useEffect(() => setIsClient(true), []);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger:{
        trigger: contactRef.current,
        start: "top 80%",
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

  });
  
  return (
    <div id="contact" className="contact w-full min-h-screem py-10 justify-items-center  justify-between bg-[url(/img/fachade-02.png)] bg-cover bg-center">
      <div className="h-full grid grid-cols md:grid-cols-2 container px-6 md:px-8 gap-x-10 space-y-8 justify-items-center items-center justify-between">
        <div className="col-span-1 w-full justify-items-start place-items-center space-y-5">
          <h4 className="font-nexa uppercase font-bold text-3xl text-center md:text-start">{heading}</h4>
          <div className="block space-y-2">
            {description.map((paragraph,index) => (
              <p key={index}>
                {paragraph.children?.map((child,i) => {
                  if (child.bold) {
                    return (
                      <span key={i} className="font-nexa text-primary font-bold text-xl">{child.text}</span>
                    )
                  } else {
                    return <span key={i} className="font-carmen text-xl">{child.text}</span>
                  }
                })}
              </p>
            ))}
          </div>
          <>
            <CalendlyButton url='https://calendly.com/coord-marketing-quantumgrupo/30min'/>
          </>
        </div>
        <div className="w-full col-span-1">
            <div className="p-4 md:px-6 lg:px-8 bg-white rounded-lg">
              <LeadGenForm />
            </div>
        </div>
      </div>
    </div>
  );
};

export default SectionContact;