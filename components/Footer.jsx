"use client";
import React from "react";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: footerRef.current,
        start: "top 80%",
        markers: true,
      },
    });
    const q = gsap.utils.selector(footerRef);

    tl.fromTo(
      q(".logo"),
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: "power2.inOut" }
    );

    q(".footer-item").forEach((item, i) => {
      const subheading = item.querySelector(".footer-subheading");
      const link = item.querySelector(".footer-link");
      
      tl.fromTo(
        subheading,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: "power2.inOut" },
        `+=${i * 0.3}`
      );

      tl.fromTo(
        link,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: "power2.inOut" },
        "+=0.3"
      );
    });

    q('.footer-hour').forEach((item,i) => {
      const hour = item.querySelector('.footer-hour');

      tl.fromTo(
        hour,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: "power2.inOut" },
        `+=${i * 0.3}`
      )
    })
  });

  return (
    <footer
      ref={footerRef}
      className="w-screen py-5 justify-items-center border-t border-primary"
    >
      <div className="block md:flex container pt-10 pb-10 space-y-5 justify-items-center justify-between">
        <a href="/descuento-modelo-b">
          <img src="/img/logo-punto-sur.png" className="logo h-10 lg:h-14" />
        </a>
        <div className="block space-y-5">
          <div className="footer-item block space-y-1">
            <p className="footer-subheading font-semibold">Ubicación</p>
            <p className="footer-link">
              Eje Central, Terrenos Rústicos, 21320 Mexicali, B,.C.
            </p>
          </div>
          <div className="footer-item block space-y-1">
            <p className="footer-subheading font-semibold">Telefono</p>
            <p className="footer-link">(686) 946 2725</p>
          </div>
        </div>
        <div className="block space-y-6">
          <div className="footer-schedule block space-y-1">
            <p className="footer-subheading font-semibold">Horario</p>
            <p className="footer-hour">Lun-Vie 9:00am-6:00pm</p>
            <p className="footer-hour">Sab 9:00am-2:00pm</p>
            <p className="footer-hour">Dom Cerrado</p>
          </div>
          <a href="/" className="footer-link">altitud3.com.mx</a>
        </div>
      </div>
      <div className="w-full justify-items-center border-t border-primary">
        <div className="footer-item block md:flex container pt-10 pb-10 justify-items-center justify-between">
          <p className="footer-link">Derechos Reservados</p>
          <p className="footer-link">Punto Sur © 2025</p>
          <p href="/" className="footer-link">
            Desarrollado por <Link href="/">Grupo Quantum</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
