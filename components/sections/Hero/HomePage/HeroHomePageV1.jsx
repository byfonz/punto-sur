"use client";
import React from "react";
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Tabs } from "antd";
import LeadGenForm from "@/components/Forms/LeadGen/LeadGenForm";
import ContactForm from "@/components/Forms/Contact/ContactForm";
import { IoMdArrowDown } from "react-icons/io";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(SplitText);

//CTA Tabs
const items = [
  {
    key: "1",
    label: "Agendar Cita",
    children: <LeadGenForm />,
  },
  {
    key: "2",
    label: "Solicitar Información",
    children: <ContactForm />,
  },
];

const HeroHomePageV1 = ({ data }) => {
  const heroRef = useRef(null);
  const headingRef = useRef(null);
  const subheadingRef = useRef(null);
  const descriptionRef = useRef(null);

  const heading = data?.body?.heading;
  const subheading = data?.body?.subheading;
  const description = data?.body?.description || [];

  //Animations
  useEffect(() => {
    if (!headingRef.current || !subheadingRef.current) return;

    const context = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger:{
          trigger: heroRef.current,
          start: "top center",
          end: "bottom center",
        }
      });

      //Heading Animation
      const splitHeading = new SplitText(headingRef.current, {
        type: "lines",
        linesClass: "line",
        mask: 'lines',
      });

      //SubHeading Animation
      const splitSubheading = new SplitText(subheadingRef.current, {
        type: "lines",
        linesClass: "line",
        mask: 'lines',
      });

      tl.from(
        splitHeading.lines,
        {
          y: 100,
          opacity: 0,
          stagger: 0.05,
          ease: "power2.out",
        },
        "start"
      );

      tl.from(
        splitSubheading.lines,
        {
          y: 100,
          opacity: 0,
          duration: 1.5,
          stagger: 0.15,
          ease: "expo.out",
        },
        "start+=0.5"
      );

      tl.from(
        ".button-cta",
        {
          scale: 0.8,
          opacity: 0,
          duration: 1,
          ease: "back.out(1.7)",
        },
        "start+=0.10"
      );

      tl.from(
        '.form',
        {
          scale: 0.08,
          opacity: 0,
          duration: 1,
          ease: 'power2.inOut'
        },
        "start+=0.10"
      )
    }, heroRef);

    return () => context.revert();
  }, [heading, subheading]);

  return (
    <div
      ref={heroRef}
      className="w-screen min-h-screen flex flex-col justify-center bg-blue-300 rounded-b-[48px]"
    >
      <div className="container flex flex-col justify-items-center items-center">
        <h1 ref={headingRef} className="heading text-center font-nexa">
            {heading}
          </h1>
          <h2 ref={subheadingRef} className="text-[1rem] text-center">
            {subheading}
          </h2>
          <a
            href="/"
            className="button-cta button bg-zinc-950 border border-primary font-semibold"
          >
            <p>Agenda Tu Cita</p>
          </a>
          <a href="/" className="button items-center font-semibold">
            <p>Ver Modelos</p>
            <IoMdArrowDown className="text-lg" />
          </a>
      </div>
    </div>
  );
};

export default HeroHomePageV1;
