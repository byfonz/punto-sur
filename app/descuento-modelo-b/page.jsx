"use client";
import { useRef, useState, useEffect } from "react";
import NavBar from "@/components/NavBar";
import Hero from "@/components/sections/Hero";
import Benefits from "@/components/sections/Benefits";
import Product from "@/components/sections/Product";
import SectionCTA from "@/components/sections/SectionCTA";
import SectionLocation from "@/components/sections/SectionLocation";
import SectionContact from "@/components/sections/SectionContact";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Page() {
  const scrollRef = useRef(null);

  useEffect(() => {
    const sections = gsap.utils.toArray('.panel');
    const width = window.innerWidth * (sections.length - 1);


    gsap.to(scrollRef.current, {
      x: () => `-${width}px`,
      ease: 'none',
      scrollTrigger: {
        trigger: scrollRef.current,
        start: 'top top',
        end: () => `+=${width}`,
        scrub: true,
        pin: true,
        anticipatePin: 1,
        markers: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div>
      <div className="hero-wrapper">
        <NavBar />
        <Hero />
      </div>
      <Benefits />
      <Product />
      <div ref={scrollRef} className="horizontal-scroll flex w-[200vw] h-screen overflow-hidden">
       <div className="panel w-screen h-screen flex-shrink-0">
         <SectionLocation />
       </div>
        <div className="panel w-screen h-screen flex-shrink-0">
          <SectionContact />
        </div>
      </div>
    </div>
  );
}
