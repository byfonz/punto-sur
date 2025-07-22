"use client";
import { useState, useEffect } from "react";
import { getPageData } from "@/utils/api";
import Image from "next/image";
import HeroHomePageV1 from "@/components/sections/Hero/HomePage/HeroHomePageV1";
import AboutV1 from "@/components/sections/About/AboutV1";
import ModelsSectionV1 from "@/components/sections/Product/ModelsSectionV1";
import AmenitiesV1 from "@/components/sections/Product/Amenities/AmenitiesV1";

export default function Home() {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const pageData = await getPageData('pages','inicio','Punto Sur');
        const sectionData = pageData?.attributes?.sections || [];
        setSections(sectionData);
      } catch (error) {
        console.error('Error fetching homepage:', error);
      }finally{
        setLoading(false);
      }
    }

    loadData();
  },[])

   if (loading) return <p className="text-center">Cargando...</p>;

  return (
    <div className="w-screen p-0 m-0 justify-items-center">
      <main className="flex flex-col min-h-full gap-[32px] row-start-2 ">
        {sections.map((section, index) => {
        switch (section.__component) {
          case 'sections.hero-section':
            return <HeroHomePageV1 key={index} data={section} />;
          case 'sections.about-section':
            return <AboutV1 key={index} data={section} />;
          case 'sections.product-section':
            return <ModelsSectionV1 key={index} data={section} />;
          case 'sections.amenities-section':
            return <AmenitiesV1 key={index} data={section} />;
          default:
            return null;
        }
      })}
      </main>
    </div>
  );
}
