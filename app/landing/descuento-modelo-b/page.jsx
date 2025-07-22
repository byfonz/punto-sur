"use client";
import { useRef, useState, useEffect } from "react";
import { getPageData } from "@/utils/api";
import NavBar from "@/components/NavBar";
import LandingHero from "@/components/sections/Hero/LandingHero";
import Hero from "@/components/sections/Hero";
import BenefitsSection from "@/components/sections/Benefits/BenefitsSection";
import ProductSection from "@/components/sections/Product/ProductSection";
import CTASection from "@/components/sections/CTA/CTASection";
import ContactSection from "@/components/sections/Contact/ContactSection";
import SectionLocation from "@/components/sections/SectionLocation";
import Footer from "@/components/Footer";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Page() {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);

  //Get Page Data
  useEffect(() => {
    async function loadData() {
      try {
        const pageData = await getPageData('pages','descuento-modelo-b','Punto Sur');
        const sectionData = pageData?.attributes?.sections || [];
        setSections(sectionData);
      } catch (error) {
        console.error('Error fetching homepage:', error);
      }finally{
        setLoading(false);
      }
    }

    loadData();
  }, []);

   if (loading) return <p className="text-center">Cargando...</p>;

  return (
    <div className="w-full min-h-screen justify-center bg-center bg-cover">
      {sections.map((section, index) => {
        const uniqueKey = `${section.__component}-${section.id}-${index}`;

        switch (section.__component) {
          case "sections.hero-section":
            return <LandingHero key={uniqueKey} data={section} />;
          case "sections.benefits-section":
            return <BenefitsSection key={uniqueKey} data={section} />;
          case "sections.contact-section":
            return <ContactSection key={uniqueKey} data={section} />;
          case "sections.location-section":
            return <SectionLocation key={uniqueKey} data={section} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
