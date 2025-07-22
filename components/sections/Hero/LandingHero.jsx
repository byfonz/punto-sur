"use client";
import React from "react";
import { useState, useEffect, useRef } from "react";
import { getPageData } from "@/utils/api";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button, DatePicker, Tabs } from "antd";
import CalendlyButton from "@/components/Buttons/CalendlyButton";
import LeadGenForm from "@/components/Forms/LeadGen/LeadGenForm";
import ContactForm from "@/components/Forms/Contact/ContactForm";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

//GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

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

const LandingHero = ({ data }) => {
  const [isClient, setIsClient] = useState(false);
  const heroRef = useRef(null);
  const router = useRouter();

  //Strapi API
  const heading = data?.body?.heading;
  const subheading = data?.body?.subheading;
  const banner = data?.banner?.data?.attributes?.url;
  const backgroundImage = data?.background_image?.data?.attributes?.url;

  //Calendly Button
  useEffect(() => setIsClient(true), []);

  //GSAP Animations
  useEffect(() => {
    const tl = gsap.timeline();
    const q = gsap.utils.selector(heroRef);

    tl.fromTo(
      q(".hero-parallax-top"),
      {
        y: -100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power2.inOut",
      }
    );

    tl.fromTo(
      q("img"),
      {
        opacity: 0,
        y: 150,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power2.out",
      }
    );

    tl.fromTo(
      q(".page-heading"),
      {
        opacity: 0,
        y: 150,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power2.out",
      }
    );
  }, []);

  return (
    <div ref={heroRef} className="flex flex-col space-y-4"
      style={{
    backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }}
    >
      <div className="page-container-grid">
        <div className="section-col px-4 md:px-6 lg:px-8 xl:px-10 justify-items-center lg:justify-items-start">
          {/* ✅ Image */}
          {banner && (
            <div className="mt-6 flex justify-center">
              <img
                src={banner}
                className="w-full w-sm max-w-xl  rounded-lg shadow-lg"
              />
            </div>
          )}
          <h2 className="page-heading font-carmen text-center lg:text-start text-xl text-white">
            {heading}
          </h2>
        </div>
        <div className="section-col">
          <div className="p-4 ">
            <Tabs
              items={items}
              style={{
                padding: "16px",
              }}
              className="bg-white rounded-xl"
            />
          </div>
        </div>
      </div>
      <div className="hero-parallax-top min-w-screen">
        <img
          src="https://res.cloudinary.com/dwjc5oivl/image/upload/v1751771800/punto-sur-exterior-01_hb9ayv.png"
          alt=""
          className="w-full md:h-[400px] xl:h-auto"
        />
      </div>
    </div>
  );
};

export default LandingHero;
