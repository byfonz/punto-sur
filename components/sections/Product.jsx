"use client";
import React from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import ProductDetails from "../ProductDetails";

gsap.registerPlugin(ScrollTrigger);

const slides = [
  {
    id: 1,
    image:
      "https://res.cloudinary.com/dwjc5oivl/image/upload/v1750795884/modelo-b_5_u3mbhg.jpg",
    alt: "model-b-living-room",
  },
  {
    id: 2,
    image:
      "https://res.cloudinary.com/dwjc5oivl/image/upload/v1750795883/modelo-b_4_csqn8c.jpg",
    alt: "model-b-living-room",
  },
  {
    id: 3,
    image:
      "https://res.cloudinary.com/dwjc5oivl/image/upload/v1750795884/modelo-b_6_etteuk.jpg",
    alt: "model-b-living-room",
  },
  {
    id: 4,
    image:
      "https://res.cloudinary.com/dwjc5oivl/image/upload/v1750795882/modelo-b_1_dnkn7r.jpg",
    alt: "model-b-living-room",
  },
  {
    id: 5,
    image:
      "https://res.cloudinary.com/dwjc5oivl/image/upload/v1750795882/modelo-b_2_tvcgnx.jpg",
    alt: "model-b-living-room",
  },
  {
    id: 6,
    image:
      "https://res.cloudinary.com/dwjc5oivl/image/upload/v1750795885/modelo-b_9_ldhzqm.jpg",
    alt: "model-b-living-room",
  },
  {
    id: 7,
    image:
      "https://res.cloudinary.com/dwjc5oivl/image/upload/v1750795886/modelo-b_7_pqhihf.jpg",
    alt: "model-b-living-room",
  },
  {
    id: 8,
    image:
      "https://res.cloudinary.com/dwjc5oivl/image/upload/v1750795922/punto-sur_4_s4ozbx.jpg",
    alt: "model-b-living-room",
  },
  {
    id: 9,
    image:
      "https://res.cloudinary.com/dwjc5oivl/image/upload/v1750797336/punto-sur_1_turaj1.jpg",
    alt: "model-b-living-room",
  },

  {
    id: 10,
    image:
      "https://res.cloudinary.com/dwjc5oivl/image/upload/v1750797327/punto-sur_3_zpd3eg.jpg",
    alt: "model-b-living-room",
  },
  {
    id: 11,
    image:
      "https://res.cloudinary.com/dwjc5oivl/image/upload/v1750797316/punto-sur_2_paw7gd.jpg",
    alt: "model-b-living-room",
  },
];

const Product = () => {
  const productRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger:{
        trigger: productRef.current,
        start: "top 0%",
        pin: true,
        end: "bottom 80%",
        scrub: true,
        markers: true,
      }
    });
    const q = gsap.utils.selector(productRef);

    tl.fromTo(
      ("h3"),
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
    ).fromTo((".product-body"),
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
    ).fromTo(("button"),
      {
        opacity: 0,
        y: 100,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: 'power2.inOut',
      }
    );
  });

  return (
    <div ref={productRef} className="w-screen justify-center">
      <div className="block w-full h-full px-6 md:px-8 lg:px-10 py-10 space-y-10 justify-items-center bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 container py-10 space-y-5 justify-items-center justify-between">
          <div className="col-span-1 w-full justify-items-center md:justify-start">
            <h3 className="w-full text-4xl xl:text-7xl font-semibold text-center md:text-start text-black">Modelo B</h3>
          </div>
          <div className="col-span-1 space-y-1 lg:space-y-5 xl:space-y-6 justify-items-center md:justify-items-start">
            <p className="product-body xl:text-3xl text-black text-center md:text-left">
              Espacios modernos, domótica y diseño funcional. Conócelo y{" "}
              <span className="font-semibold">
                aprovecha el 15% de descuento.
              </span>
            </p>
            <button className="btn btn-primary">Quiero Apartar Mi Depa</button>
          </div>
        </div>
        {/* Product Details */}
        <ProductDetails />
        {/* Carousel Slider */}
        <div className="container justify-center">
          <Swiper
            spaceBetween={32}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {slides.map((slide) => (
              <SwiperSlide
                key={slide.id}
                style={{
                  backgroundImage: `url('${slide.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  border: "1.5rem",
                  borderRadius: "1.5rem",
                  height: "30rem",
                }}
              />
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default Product;
