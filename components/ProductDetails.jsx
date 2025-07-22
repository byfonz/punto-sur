"use client";
import React from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import ScrambleTextPlugin from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(ScrambleTextPlugin);

const ProductDetails = () => {
  const productDetailsRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: productDetailsRef.current,
        start: "top 0%",
        stagger: 0.5,
      },
    });
    const q = gsap.utils.selector(productDetailsRef);

    tl.fromTo(
      ".img-ambient-plant",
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
      ".description-heading",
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

    //Description Animation
    const icons = q(".icon-wrapper");

    icons.forEach((icon, i) => {
      const heading = icon.querySelector(".description-heading");
      const bg = icon.querySelector(".icon-bg");
      const img = icon.querySelector(".icon-icon");
      const scrambleConstruction = icon.querySelector(".scramble-contruction");
      const scrambleNumber = icon.querySelector(".scramble-number");
      const scramblePatio = icon.querySelector(".scramble-patio");
      const subtitle = icon.querySelector(".detail-subtitle");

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
          scrambleConstruction,
          { opacity: 0 },
          {
            scrambleText: {
              text: "46.36 M2",
              chars: "0123456789",
            },
            opacity: 1,
            duration: 1,
          }
        )
        .to(scrambleNumber, {
            scrambleText: {
              text: "1",
              chars: "0123456789",
            },
          }
        ).to(
          scramblePatio,
          {
            scrambleText:{
              text: "Patio",
              chars: "ABCDLFGHIJKLMNOPSRTUWXYZ",
            }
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

    //Details Animation
    const details = q(".detail-wrapper");

    details.forEach((detail, i) => {
      const img = detail.querySelector(".icon-details");
      const scrambleConstruction = detail.querySelector(".scramble-text");
      const subtitle = detail.querySelector(".detail-subtitle");
      const subsubtitle = detail.querySelector(".detail-subsubtitle");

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
      )
        .fromTo(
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
        )
        .fromTo(
          subsubtitle,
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
    <div className="w-full justify-items-center">
      <div className="grid container grid-cols-1 lg:grid-cols-2 gap-y-5 lg:gap-x-8 items-center  pb-10">
        <div className="col-span-1 w-full space-y-6">
          <div className="product-description block space-y-4 xl:space-y-12">
            {/* Product Characteristics */}
            <p className="description-heading detail-title">Caracteristicas</p>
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
                  <div className="flex space-x-0.5">
                    <span className="property-detail scramble-contruction scramble-text"/>
                    <p className="detail-subtitle">Construcción</p>
                  </div>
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
                  <div className="flex space-x-0.5">
                    <span className="property-detail scramble-number scramble-text">1 </span>
                    <p className="detail-subtitle">Recamará</p>
                  </div>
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
                  <p className="detail-subtitle">
                    <span className="property-detail scramble-number scramble-text">1 </span>
                    Baño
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
                  <div className="flex space-x-0">
                    <span className="property-detail scramble-patio scramble-text"/>
                    <p className="property-detail">(Nivel 1)</p>
                  </div>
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
                  <p className="property-detail">
                    <span className="property-detail scramble-roof scramble-text">
                      Terraza{" "}
                    </span>
                    (Nivel 2)
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Details */}
          <div className="block space-y-4 xl:space-y-12">
            <p className="detail-heading detail-title">Acabados</p>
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
                  <p className="detail-subtitle">Preparacion para A/C</p>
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
                  <p className="detail-subtitle">Preparacion para A/C</p>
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
                    <p className="detail-subtitle">Loseta tipo ceramica</p>
                    <p className="detail-subsubtitle">Modelo Agape blanco</p>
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
                    <p className="detail-subtitle">
                      Loseta tipo ceramica en Regaderas
                    </p>
                    <p className="detail-subsubtitle">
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