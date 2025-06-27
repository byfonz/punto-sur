"use client";
import React from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";

const NavBar = () => {
  const navRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    const q = gsap.utils.selector(navRef);

    tl.fromTo(q("img"),
      {
        y: 100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.inOut",
      }
    );

    tl.fromTo(q(".btn"),
      {
        y: 100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        delay: 0.75,
        ease: "power2.inOut",
      }
    );
  });
  return (
    <nav ref={navRef} className=" w-full justify-items-center z-10">
      <div className="flex container px-4 md:px-6 lg:px-8 py-6 justify-between">
        <a href="/descuento-modelo-b">
          <img src="/img/logo-punto-sur.png" className="h-10 xl:h-14" />
        </a>
        <Link href="#contact">
          <button className="btn btn-outlined">Contacto</button>
        </Link>
      </div>
    </nav>
  );
};

export default NavBar;
