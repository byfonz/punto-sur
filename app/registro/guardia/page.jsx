'use client';
import { useState, useEffect, useRef } from "react";
import { getPageData } from "@/utils/api";
import HeroProducts from "@/components/sections/Hero/HeroV2";
import SiteShift from "@/components/Forms/Shift/SiteShiftForm";

export default function Page() {
    const [sections, setSections] = useState([]);
    
      useEffect(() => {
        const fetchData = async () => {
          const page = await getPageData("pages", "registro-guardia");
          setSections(page?.attributes?.sections || []);
        };
    
        fetchData();
      }, []);

      if (!sections.length) return <p className="text-center">Loading...</p>;

    return (
        <main className="w-full h-[100vh] justify-items-center place-content-center">
            {sections.map((section, index) => {
                switch (section.__component) {
                    case 'sections.hero-section':
                        return <HeroProducts key={index} section={section} />
                    default:
                        return null;
                }
            })}
            <SiteShift/>
        </main>
    );
}