"use client";
import React from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import ScrambleTextPlugin from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(ScrambleTextPlugin);

const Benefits = ({data}) => {
  const benefitsRef = useRef(null);
  const heading = data?.body?.heading || [];
  const subheading = data?.body?.subheading || [];
  const description = data?.body?.description || [];
  const benefits = data?.benefits || [];

  return (
     <div className="w-screen min-h-screen justify-items-center bg-black text-white border-t border-primary">
      <div className="container h-full px-6 md:px-6 lg:px-10 py-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-3 pb-8">
          <div className="col-section block space-y-3">
            <p className="text-[2rem] md:text-[2.5rem] lg:text-[3rem] xl:text-[]">
              {heading}{' '}
              <span className="text-[2rem] md:text-[2.5rem] lg:text-[3rem] xl:text-[]">{subheading}</span>
            </p>
          </div>
          <div className="col-section block space-y-3">
            {description.map((paragraph,index) => (
                <h3 key={index}>
                  {paragraph.children?.map((child,i) => {
                    if (child.bold) {
                      <span key={i} className="bg-primary">{child.text}</span>
                    } else {
                      <span key={i}>{child.text}</span>
                    }
                  })}
                </h3>
              ))}
          </div>
        </div>

        {/* Benefit Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 space-y-8 lg:gap-8 items-start">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.id || index}
              className="flex flex-col justify-center text-black shadow-md hover:shadow-lg transition duration-300"
            >
              {/* Icon slot: add icon here if you want */}
              <div className="w-full justify-items-center">
                <div className="w-[8.5rem] h-[8.5rem] text-white flex items-center justify-center border-4 border-primary rounded-full text-xl font-bold">
                {index + 1}
              </div>
              </div>

              <h4 className="font-nexa text-[2rem] font-medium text-center text-white">{benefit?.title}</h4>
              <p className="font-carmen text-white text-center">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Benefits;
