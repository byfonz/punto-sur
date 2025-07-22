"use client";
import { useState } from "react";
import Link from "next/link";
import { getProducts } from "@/utils/api";
import { IoBedSharp } from "react-icons/io5";
import { BiSolidBath } from "react-icons/bi";

export default async function Page({ params }) {
  const { slug } = params;
  const product = await getProducts(slug);

  if (!product) return <div>Modelo No Encontrado</div>;

  const { title, price, description, details, image } = product.attributes;

  return (
    <div className="page-container-grid bg-white">
      <div className="section-col h-screen">
        <h2 className="product-heading text-black">{title}</h2>
        <div className="page-container">
          <div className="block h-full p-8 space-y-5">
            {/* Property Details */}
            <div className="flex w-full justify-between space-x-4">
              <div className="flex flex-col">
                <p>{details?.price}</p>
              </div>
              <div className="block md:flex md:space-x-3">
                <div className="flex md:block space-x-4 md:space-y-1">
                  <div className="flex space-x-1">
                    <IoBedSharp className="md:hidden" />
                    <p className="property-detail font-nexa font-bold">
                      {details?.bedrooms}
                    </p>
                  </div>
                  <p className="property-detail">Habitaciones</p>
                </div>
                <div className="flex md:block space-x-4 md:space-y-1">
                  <div className="flex space-x-1">
                    <BiSolidBath className="md:hidden" />
                    <p className="property-detail font-nexa font-bold">
                      {details?.bathrooms}
                    </p>
                  </div>
                  <p className="property-detail">Baños</p>
                </div>
                <div className="flex md:block space-x-4 md:space-y-1">
                  <p className="property-detail font-nexa font-bold">
                    {details?.floors}
                  </p>
                  <p className="property-detail">Pisos</p>
                </div>
              </div>
            </div>
            <div className="block space-y-3">
              <h3 className="property-detail-title">Información</h3>
              {description?.map((block, idx) => {
                if (block.type === "paragraph") {
                  return (
                    <div
                      key={idx}
                      className="flex flex-col space-y-2 justify-start"
                    >
                      <p className="property-description font-carmen text-black">
                        {block.children?.map((child, i) => (
                          <span key={i}>{child.text}</span>
                        ))}
                      </p>
                    </div>
                  );
                }
                return null;
              })}
            </div>
            {/* Location */}
            <div className="block space-y-3">
              <h3 className="property-detail-title">Ubicación</h3>
              <iframe
                width="600"
                height="450"
                loading="lazy"
                allowFullScreen
                referrerpolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed/v1/place?key=AIzaSyAidxEgE6SCVq66UK3IsPbRv_-jhk8Ea9c&q=Punto+Sur,Mexicali+Mexico"
                style={{
                  border: 0,
                  width: "100%",
                  height: "600px",
                }}
                className="map"
              />
            </div>
            {/* Ambient Plant */}
            <div className="block space-y-3">
              <h3 className="property-detail-title">Plant Ambientada</h3>
            </div>
            {/* Contact */}
            <div className="block space-y-4 pb-3 border-b border-gray-300">
              <p className="property-detail-title">Contacto</p>
              <div className="flex flex-col space-y-3">
                <button className="contact-button">
                  <div className="h-10 bg-blue-500"></div>
                  <div className="contact-button-body">
                    <p className="font-nexa text-black text-xl font-medium">
                      Conecta con un Asesor
                    </p>
                    <p className="font-carmen text-black">
                      Obtén información, agenda tu cita y más.
                    </p>
                  </div>
                </button>
                <button className="contact-button">
                  <div className="h-10 bg-blue-500"></div>
                  <div className="contact-button-body">
                    <p className="font-nexa text-black text-xl font-medium">
                      Calcular Mensualidad
                    </p>
                    <p className="font-carmen text-black">
                      Explora las diferentes opciones de financiamiento.
                    </p>
                  </div>
                </button>
              </div>
            </div>
            {/* Property Documents */}
            <div className="block space-y-3">
              <h3 className="property-detail-title">Documentos</h3>
              <button className="document-button">
                <p>Ficha Tecnica</p>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="section-col h-screen">
        <div className="contact-card p-6 md:p-8 border boder-gray-500 rounded-lg">
          <Link href="/agenda-tu-cita">
            <button className="contact-button min-h-12 block space-y-1">
              <p>Agenda una Cita</p>
            </button>
          </Link>
          <button className="whatsapp-button">
            <p>Solicita Información por WhatsApp</p>
          </button>
          <button className="button-outlined min-h-12">
            <p>Contactar Agente</p>
          </button>
        </div>
      </div>
    </div>
  );
}
