import React from "react";
import { useState, useEffect, useRef } from "react";
import { getProducts } from "@/utils/api";
import gsap from "gsap";
import ModelComponent from "@/components/Tabs/ModelComponent";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger, SplitText);

const tabData = [
  {
    title: "Modelo A",
    content: <ModelComponent />,
  },
  {
    title: "Modelo B",
    content: "",
  },
  {
    title: "Modelo C",
    content: "",
  },
  {
    title: "Modelo D",
    content: "",
  },
  {
    title: "Modelo E",
    content: "",
  },
  {
    title: "Modelo F",
    content: "",
  },
  {
    title: "Modelo G",
    content: "",
  },
];

const ModelsSectionV1 = ({ data }) => {
  const modelRef = useRef(null);
  const heading = data?.body?.heading;
  const subheading = data?.body?.subheading;
  const ambientPlant = data?.body?.ambientPlant;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    async function loadData() {
      try {
        const productData = await getProducts('Punto Sur');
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

  const context = gsap.context(() => {});

  const handleNext = () => {
    setActiveIndex((prev) => (prev === 0 ? tabData.length - 1 : prev - 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? tabData.length - 1 : prev + 1));
  };

  return (
    <div ref={modelRef}>
      <div className="w-full min-h-screen justify-items-center pt-10">
        <div className="container justify-items-center">
          {/* Chip Container */}
          <div className="overflow-x-clip flex w-[200px] items-center px-3 py-1 space-x-2 border rounded-full">
            <div className="w-4 h-4 bg-gray-500 rounded-full animate-pulse"></div>
            <p className="overflow-x-clip whitespace-no-wrap font-nexa text-sm uppercase font-medium animate-marquee hover:bg-primary hover:text-white ">
              Modelos · Modelos · Modelos · Modelos · Modelos
            </p>
          </div>
          <div className="block space-y-4">
            <h2 className="subheading font-nexa font-bold uppercase">
            {heading}
            </h2>
            <h3 className="font-carmen text-[1.25rem]">{subheading}</h3>
          </div>
          <div className="flex w-[375px] px-3 py-2 items-center justify-between border rounded-full">
            <FiChevronLeft
              onClick={handlePrev}
              className="text-xl text-primary"
            />
            <p className="font-carmen uppercase text-primary">
              {tabData[activeIndex].title}
            </p>
            <FiChevronRight
              onClick={handleNext}
              className="text-xl text-primary"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelsSectionV1;
