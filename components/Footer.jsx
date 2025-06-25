import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="w-screen py-5 justify-items-center border-t border-primary">
      <div className="block md:flex container pt-10 pb-10 space-y-5 justify-items-center justify-between">
        <img src="/img/logo-punto-sur.png" className="h-10 lg:h-14" />
        <div className="block space-y-5">
          <div className="block space-y-1">
            <p className="font-semibold">Ubicación</p>
            <p>Eje Central, Terrenos Rústicos, 21320 Mexicali, B,.C.</p>
          </div>
          <div className="block space-y-1">
            <p className="font-semibold">Telefono</p>
            <p>(686) 946 2725</p>
          </div>
        </div>
        <div className="block space-y-6">
          <div className="block space-y-1">
            <p className="font-semibold">Horario</p>
            <p>Lun-Vie 9:00am-6:00pm</p>
            <p>Sab 9:00am-2:00pm</p>
            <p>Dom Cerrado</p>
          </div>
          <p>altitud3.com.mx</p>
        </div>
      </div>
      <div className="w-full justify-items-center border-t border-primary">
        <div className="block md:flex container pt-10 pb-10 justify-items-center justify-between">
          <p>Derechos Reservados</p>
          <p>Punto Sur © 2025</p>
          <p href="/">
            Desarrollado por <Link href="/">Grupo Quantum</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
