"use client";
import { useState, useEffect } from "react";
import { getPageData } from "@/utils/api";

export default function Page() {
  const [sections, setSections] = useState([]);

  //Get Page Data
  useEffect(() => {
    const fetchData = async () => {
      const page = await getPageData("pages", "descuento-modelo-b");
      setSections(page?.attributes?.sections || []);
    };

    fetchData();
  }, []);

  return (
    <div>
      {sections.map((section, index) => {
        switch (section.__component) {
          case "sections.hero-section":
            return <LandingHero key={section.id || index} data={section} />;
          case "sections.benefits-section":
            return <BenefitsSection key={section.id || index} data={section} />;
          case "sections.product-section":
            return <ProductSection key={section.id || index} data={section} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
