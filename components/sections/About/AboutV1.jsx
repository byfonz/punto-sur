import React from "react";
import { useState, useEffect, useRef } from "react";
import ChipHeaderSection from "@/components/Chips/ChipHeaderSection";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(SplitText);

const AboutV1 = ({ data }) => {
  const aboutRef = useRef(null);
  const headingRef = useRef(null);
  const paragraphRef = useRef(null);
  const content = Array.isArray(data?.body) ? data.body[0] : null;
  const heading = content?.heading;
  const descriptionBlocks = content?.description || [];

  //Animations
  useEffect(() => {
    const context = gsap.context(() => {
      const tl = gsap.timeline();
      const q = gsap.utils.selector(aboutRef);

      //Split Heading
      const splitHeading = new SplitText(headingRef.current, {
        types: "words, lines",
        lineClass: "line",
        wordClass: "word",
        autoSplit: true,
        mask: "lines",
      });

      //Split Paragraph
      const splitParagraph = new SplitText(paragraphRef.current, {
        types: "words, lines",
        lineClass: "line",
        wordClass: "word",
        autoSplit: true,
        mask: "lines",
      });

      tl.fromTo(
        splitHeading.lines,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.25,
          delay: 0.75,
          ease: "expo.out",
        },
        "start"
      ).fromTo(
        splitParagraph.lines,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.25,
          delay: 0.75,
          ease: "expo.out",
        },
        "start"
      );
    });

    return () => context.revert();
  }, []);

  return (
    <div
      ref={aboutRef}
      className="w-screen block justify-items-center space-y-6"
    >
      <div className="container flex flex-col pt-10 px-6 justify-center">
        {/* Chip Container */}
        <ChipHeaderSection title="Acerca De · Acerca De · Acerca De · Acerca De · Acerca De Acerca De · Acerca De · Acerca De · Acerca De · Acerca De" />
        <div className="inline-flex space-x-1">
          <h2 className="uppercase font-carmen text-5xl font-bold text-white">
            Punto
          </h2>
          <h2 className="uppercase font-nexa text-5xl text-primary">Sur</h2>
        </div>
        <h2
          ref={headingRef}
          className="w-full subheading font-nexa font-bold text-start uppercase"
        >
          {heading}
        </h2>
        <div className="block space-y-3">
          {descriptionBlocks.map((block, index) => (
            <p
              ref={paragraphRef}
              key={index}
              className="font-carmen text-[1.25rem] text-start"
            >
              {block?.children?.map((child) => child.text).join("")}
            </p>
          ))}
        </div>
        <div className="flex space-x-3 justify-center">
          <button className="button button-primary">Agendar Cita</button>
          <button className="button button-primary">Ver Modelos</button>
        </div>
      </div>
    </div>
  );
};

export default AboutV1;
