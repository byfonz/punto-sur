"use client";
import React from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SectionLocation = () => {
  const locationRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger:{
        trigger: locationRef.current,
        start: "top 80%",
        markers: true
      }
    });
    const q = gsap.utils.selector(locationRef);

    tl.fromTo(q("h4"), 
      {y:100, opacity:0},
      {y:0, opacity:1, duration:1, delay: 1}
    );

    tl.fromTo(q(".map"), 
      {y:100, opacity:0},
      {y:0, opacity:1, duration:1.25, delay: 0.75}
    );

  });
  return (
    <div ref={locationRef} className="w-full py-10 justify-items-center">
      <div className="container pb-8 space-y-4 lg:space-y-8 justify-items-center border-b border-gray-200">
        <h4 className="text-xl lg:text-5xl">
          Vive en el centro del{" "}
          <span className="font-semibold text-primary">futuro de Mexicali</span>
        </h4>
        <iframe
          width="600"
          height="450"
          loading="lazy"
          allowFullScreen
          referrerpolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps/embed/v1/place?key=AIzaSyAidxEgE6SCVq66UK3IsPbRv_-jhk8Ea9c&q=Punto+Sur,Mexicali+Mexico"
          style={{
            border: 0,
            width: "100%",
            height: "600px",
          }}
          className="map"
        />
      </div>
    </div>
  );
};

export default SectionLocation;
