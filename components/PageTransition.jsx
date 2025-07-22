// components/PageTransition.jsx
'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { getMedia } from '@/utils/api';
import gsap from 'gsap';

const PageTransition = () => {
  const overlayRef = useRef(null);
  const logoRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const tl = gsap.timeline();

    // Entrance animation when route changes
    tl.set(overlayRef.current, { y: '100%' }) // reset position
      .to(overlayRef.current, {
        y: '0%',
        duration: 0.6,
        ease: 'power4.inOut',
      })
      .fromTo(
        logoRef.current,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: 'power2.out',
        },
        '-=0.3'
      )
      .to(overlayRef.current, {
        y: '-100%',
        duration: 0.6,
        delay: 0.6,
        ease: 'power4.inOut',
      });

  }, [pathname]);

  return (
    <div
      ref={overlayRef}
      className="fixed top-0 left-0 w-full h-full z-[9999] bg-black flex items-center justify-center pointer-events-none"
    >
      {/* Replace with your logo or animation */}
      <img ref={logoRef} src='https://res.cloudinary.com/dwjc5oivl/image/upload/v1751874174/logo_punto_sur_efb7bfd526.png' className="text-3xl font-bold text-white tracking-widest uppercase"/>
    </div>
  );
};

export default PageTransition;
