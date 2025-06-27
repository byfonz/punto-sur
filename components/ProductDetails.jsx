"use client";
import React from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ProductDetails = () => {
  const productDetailsRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: productDetailsRef.current,
        start: "top 80%",
        markers: true,
      },
    });
    const q = gsap.utils.selector(productDetailsRef);

    tl.fromTo(
      q(".img-ambient-plant"),
      {
        opacity: 0,
        y: 100,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        delay: 0.5,
        ease: "power2.inOut",
      }
    );

    tl.fromTo(
      q(".description-heading"),
      {
        opacity: 0,
        y: 100,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.5,
        ease: "power2.inOut",
      }
    );

    const icons = q(".icon-wrapper");

    icons.forEach((icon, i) => {
      const heading = icon.querySelector(".description-heading");
      const bg = icon.querySelector(".icon-bg");
      const img = icon.querySelector(".icon-icon");
      const title = icon.querySelector(".detail-title");

      tl.fromTo(
        bg,
        {
          opacity: 0,
          scale: 0,
        },
        {
          opacity: 1,
          scale: 1,
          ease: "power2.inOut",
        },
        "+=0.3"
      )
        .fromTo(
          img,
          {
            opacity: 0,
            y: 100,
          },
          {
            opacity: 1,
            y: 0,
            ease: "power2.inOut",
          }
        )
        .fromTo(
          title,
          {
            opacity: 0,
            y: 100,
          },
          {
            opacity: 1,
            y: 0,
            delay: 0.25,
            ease: "power2.inOut",
          }
        );
    });

    const details = q(".detail-wrapper");

    details.forEach((detail, i) => {
      const img = detail.querySelector(".icon-details");
      const title = detail.querySelector(".detail-title");
      const subtitle = detail.querySelector(".detail-subtitle");

      tl.fromTo(
        img,
        {
          opacity: 0,
          y: 100,
        },
        {
          opacity: 1,
          y: 0,
          ease: "power2.inOut",
        }
      ).fromTo(
        title,
        {
          opacity: 0,
          y: 100,
        },
        {
          opacity: 1,
          y: 0,
          delay: 0.25,
          ease: "power2.inOut",
        }
      ).fromTo(
        subtitle,
        {
          opacity: 0,
          y: 100,
        },
        {
          opacity: 1,
          y: 0,
          delay: 0.25,
          ease: "power2.inOut",
        }
      );
    });
  });

  return (
    <div ref={productDetailsRef} className="w-full justify-items-center">
      <div className="grid container grid-cols-1 lg:grid-cols-2 gap-y-5 lg:gap-x-8 items-center  pb-10">
        <div className="col-span-1 w-full space-y-6">
          <div className="product-description block space-y-4 xl:space-y-12">
            {/* Product Characteristics */}
            <p className="description-heading ">Caracteristicas</p>
            <div className="product-icon w-full grid grid-cols-1 md:grid-cols-2 space-y-5">
              <div className="col-span-1 space-y-4 justify-center">
                {/* Construction Icon */}
                <div className="icon-wrapper">
                  <div className="icon-bg">
                    <img
                      src="/img/icon-construction.png"
                      alt="icon-construction"
                      className="icon-icon"
                    />
                  </div>
                  <p className="detail-title">
                    <span className="font-semibold">46.36M2 </span>Construcción
                  </p>
                </div>
                {/* Bedroom Icon */}
                <div className="icon-wrapper">
                  <div className="icon-bg">
                    <img
                      src="/img/icon-bed.png"
                      alt="icon-construction"
                      className="icon-icon"
                    />
                  </div>
                  <p className="detail-title">
                    <span className="font-semibold">1 </span>Recamará
                  </p>
                </div>
                {/* Bedroom Icon */}
                <div className="icon-wrapper">
                  <div className="icon-bg">
                    <img
                      src="/img/icon-bathroom.png"
                      alt="icon-construction"
                      className="icon-icon"
                    />
                  </div>
                  <p className="detail-title">
                    <span className="font-semibold">1 </span>Baño
                  </p>
                </div>
              </div>
              <div className="col-span-1 space-y-4">
                {/* Patio Icon */}
                <div className="icon-wrapper">
                  <div className="icon-bg">
                    <img
                      src="/img/icon-patio.png"
                      alt="icon-patio"
                      className="icon-icon"
                    />
                  </div>
                  <p className="detail-title">
                    <span className="font-semibold">Patio </span>(Nivel 1)
                  </p>
                </div>
                {/* Patio Icon */}
                <div className="icon-wrapper">
                  <div className="icon-bg">
                    <img
                      src="/img/icon-rooftop.png"
                      alt="icon-consrooftop"
                      className="icon-icon"
                    />
                  </div>
                  <p className="detail-title">
                    <span className="font-semibold">Terraza </span>(Nivel 2)
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Details */}
          <div className="block space-y-4 xl:space-y-12">
            <p className="detail-heading">Acabados</p>
            <div className="w-full grid grid-cols-1 md:grid-cols-2 space-y-6">
              <div className="col-span-1 space-y-6">
                {/* A/C Icon */}
                <div className="detail-wrapper">
                  <div>
                    <img
                      src="/img/icon-ac.png"
                      alt="icon-ac"
                      className="icon-details"
                    />
                  </div>
                  <p className="detail-title">Preparacion para A/C</p>
                </div>
                {/* Paint Icon */}
                <div className="detail-wrapper">
                  <div>
                    <img
                      src="/img/icon-paint.png"
                      alt="icon-paint"
                      className="icon-details"
                    />
                  </div>
                  <p className="detail-title">Preparacion para A/C</p>
                </div>
              </div>
              <div className="col-span-1 space-y-6">
                {/* Floor Icon */}
                <div className="detail-wrapper">
                  <div>
                    <img
                      src="/img/icon-floor.png"
                      alt="icon-floor"
                      className="icon-details"
                    />
                  </div>
                  <div className="block space-y-0.5">
                    <p className="detail-title">Loseta tipo ceramica</p>
                    <p className="detail-subtitle">Modelo Agape blanco</p>
                  </div>
                </div>
                {/* Floor Icon */}
                <div className="detail-wrapper">
                  <div>
                    <img
                      src="/img/icon-floor.png"
                      alt="icon-floor"
                      className="icon-details"
                    />
                  </div>
                  <div className="block space-y-0.5">
                    <p className="detail-title">
                      Loseta tipo ceramica en Regaderas
                    </p>
                    <p className="detail-subtitle">
                      Modelo Soul amanpuri blanco
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="img-ambient-plant col-span-1 w-full py-8 justify-items-center place-items-center">
          <img
            src="https://res.cloudinary.com/dwjc5oivl/image/upload/v1750881371/punto-sur-model-b-ambient-plant_hzqxal.png"
            className="h-[26.25rem] md:hidden"
          />
          <img
            src="https://res.cloudinary.com/dwjc5oivl/image/upload/v1750891025/punto-sur-model-b-ambient-plant-tablet_n0rewn.png"
            alt=""
            className="hidden md:block h-[20rem] xl:h-[28rem]"
          />
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
