"use client";
import { useState, useEffect, useRef } from "react";
import { getPageData, getProducts } from "@/utils/api";
import Head from "next/head";
import LandingHero from "@/components/sections/Hero/LandingHero";
import ProductSectionV2 from "@/components/sections/Product/ProductSectionV2";

export default function Page() {
  const [sections, setSections] = useState([]);
  const [pageMeta, setPageMeta] = useState({});
  const products = getProducts();

  useEffect(() => {
    const fetchData = async () => {
      const page = await getPageData('pages','modelos','Punto Sur');
      setSections(page?.attributes?.sections || []);
      setPageMeta({
        title: page?.attributes?.title,
        meta_title: page?.attributes?.meta_title,
        meta_description: page?.attributes?.meta_description,
      });
    };

    fetchData();
  }, []);

  return (
    <>
      <Head>
        <title>
          {pageMeta.meta_title || pageMeta.title || "Default Title"}
        </title>
        {pageMeta.meta_description && (
          <meta name="description" content={pageMeta.meta_description} />
        )}
      </Head>

      <div>
        {sections.map((section, index) => {
          switch (section.__component) {
            case "sections.hero-section":
              return (
                <LandingHero key={section.id || index} data={section} />
              );
            case "sections.product-section":
              return (
                <ProductSectionV2 key={section.id || index} data={section} />
              );
            default:
              return null;
          }
        })}
      </div>
    </>
  );
}
