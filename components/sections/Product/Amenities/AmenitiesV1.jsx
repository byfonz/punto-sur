"use client";
import React from "react";
import { useState, useEffect, useRef } from "react";
import { Swiper } from "swiper/react";
import { Navigation, Scrollbar } from "swiper/modules";
import "swiper/css";
import "swiper/css/scrollbar";
import "swiper/css/navigation";
import ChipHeaderSection from "@/components/Chips/ChipHeaderSection";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { SwiperSlide } from "swiper/react";

const AmenitiesV1 = ({ data }) => {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const heading = data?.body?.heading;
  const subheading = data?.body?.subheading;
  const items = data?.items || [];

  const handleNext = () => {
    setActiveIndex((prev) => (prev === 0 ? tabData.length - 1 : prev - 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? tabData.length - 1 : prev + 1));
  };

  return (
    <div className="w-screen justify-items-center">
      <div className="container px-6 md:px-8 block">
        <div className="block space-y-2">
          {/* Chip Container */}
          <ChipHeaderSection title="Amenidades · Amenidades · Amenidades · Amenidades · Amenidades" />
          <h2 className="heading font-nexa text-start">{heading}</h2>
          <p className="subheading font-carmen">{subheading}</p>
        </div>
        <Swiper
          modules={[Scrollbar, Navigation]}
          slidesPerView={1}
          spaceBetween={16}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          scrollbar={{ draggable: true }}
          style={{
            width: "100%",
          }}
        >
          {items.map((item, index) => {
            const image = item?.image?.data?.attributes?.url;

            return (
              <SwiperSlide
                key={item.id || index}
                style={{
                  width: "100%",
                }}
                breakpoints={{
                  640: { slidesPerView: 1 },
                  768: { slidesPerView: 1 },
                  1024: { slidesPerView: 1 },
                  1440: { slidesPerView: 1},
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
                  <div className="block min-w[22.5rem] min-h-[30rem] p-4 space-y-2 border rounded-lg">
                    <h4 className="amenity-title font-nexa uppercase font-bold">
                      {item.title}
                    </h4>
                    <p className="amenity-description font-carmen">
                      {item.description}
                    </p>
                  </div>
                  <div className='w-full'>{image && <img src={image} alt="" />}</div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
};

export default AmenitiesV1;
