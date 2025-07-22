"use client";
import React from "react";
import { useState, useEffect, useRef } from "react";
import { getNav } from "@/utils/api";
import gsap from "gsap";
import Link from "next/link";
import NavMenu from "./Menus/NavMenu";
import { useRouter } from "next/navigation";
import { HiMenuAlt2 } from "react-icons/hi";

const NavBar = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const [navItems, setNavItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navRef = useRef(null);
  const router = useRouter();

  //Get Page Data
    useEffect(() => {
      async function loadData() {
        try {
          const navData = await getNav('navs','Punto Sur');
          const navItem = navData?.attributes?.item || [];
          setNavItems(navItem);
        } catch (error) {
          console.error('Error fetching homepage:', error);
        }finally{
          setLoading(false);
        }
      }
  
      loadData();
    }, []);

    

  //Use Animation
  useEffect(() => {
    const tl = gsap.timeline();
    const q = gsap.utils.selector(navRef);

    tl.fromTo(
      q("img"),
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

    tl.fromTo(
      q(".btn"),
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

  const handleOpenMenu = () => {
    setOpenMenu(!openMenu);
  };

  const handleCloseMenu = () => {
    setOpenMenu(false);
  };

  return (
    <header className="flex min-w-screen justify-center items-center mt-6 px-6">
      <nav className="container flex justify-between items-center py-6">
        <a href="/descuento-modelo-b">
          <img src="/img/logo-punto-sur.png" className="nav-logo" />
        </a>
        <div className="flex w-auto space-x-8 items-center">
          {navItems.map((item, index) => (
              <Link key={item.id || index} href={`/${item.link}`}>
                <span className="font-nexa uppercase text-sm font-medium hover:font-semibold">
                  {item.title}
                </span>
              </Link>
            ))
          }
        </div>
        <button
          onClick={handleOpenMenu}
          className="block h-10 w-10 items-center justify-center"
        >
          <HiMenuAlt2 className="nav-toggle" />
        </button>
      </nav>
    </header>
  );
};

export default NavBar;
