"use client";
import { useState, useEffect, useRef } from "react";
import { getPageData } from "@/utils/api";
import Link from "next/link";
import gsap from "gsap";
import LeadGenForm from "@/components/Forms/LeadGen/LeadGenForm";
import CalendlyButton from "@/components/Buttons/CalendlyButton";
import { BsWhatsapp } from "react-icons/bs";

export default function Page() {
  const [isClient, setIsClient] = useState(false);
  const [sections, setSections] = useState([]);

  useEffect(() => setIsClient(true), []);

  //Get Page Data
  useEffect(() => {
    const fetchData = async () => {
      const page = await getPageData("pages", "descuento-modelo-b");
      setSections(page?.attributes?.sections || []);
    };

    fetchData();
  }, []);

  return (
    <div className=" w-screen h-screen justify-items-center bg-[url('https://res.cloudinary.com/dwjc5oivl/image/upload/v1751650925/punto-sur_2_paw7gd_utm6jn.png')] bg-center bg-cover">
      <div className="page-container-grid">
        <div className="section-col">
          <h2 className="section-heading text-white">Agenda tu Visita</h2>
          <p className="section-body text-white">
            Agenda tu cita con uno de nuestros asesores, sin compromiso y 100%
            GRATIS.
          </p>
          <div className="flex flex-col md:flex justify-items-center space-y-4 md:space-x-3">
            <a href="+526862477521" className="button button-whatsapp">
              Contactar por WhatsApp
              <BsWhatsapp />
            </a>
            <>
              {isClient && (
                <CalendlyButton url="https://calendly.com/coord-marketing-quantumgrupo/30min" />
              )}
            </>
          </div>
        </div>
        <div className="section-col">
          <div className="form-wrapper">
            <LeadGenForm />
          </div>
        </div>
      </div>
      <div className="w-full h-full"></div>
    </div>
  );
}
