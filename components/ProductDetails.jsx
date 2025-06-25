import React from "react";

const ProductDetails = () => {
  return (
    <div className="w-full justify-items-center">
      <div className="grid container grid-cols-1 lg:grid-cols-2 gap-y-5 lg:gap-x-8 px-6 md:px-8 lg:px-10 pb-10">
        <div className="col-span-1 w-full space-y-6">
          <div className="block space-y-4">
            {/* Product Characteristics */}
            <p className="text-2xl text-black font-semibold text-center md:text-start">Caracteristicas</p>
            <div className="w-full grid grid-cols-1 md:grid-cols-2 space-y-5">
              <div className="col-span-1 space-y-4 justify-center">
                {/* Construction Icon */}
                <div className="icon-wrapper">
                  <div className="icon-bg">
                    <img
                      src="/img/icon-construction.png"
                      alt="icon-construction"
                    />
                  </div>
                  <p className="detail-title"><span className="font-semibold">46.36M2</span>Construcción</p>
                </div>
                {/* Bedroom Icon */}
                <div className="icon-wrapper">
                  <div className="icon-bg">
                    <img src="/img/icon-bed.png" alt="icon-construction" />
                  </div>
                  <p className="detail-title">
                    <span className="font-semibold">1</span>Recamará
                  </p>
                </div>
                {/* Bedroom Icon */}
                <div className="icon-wrapper">
                  <div className="icon-bg">
                    <img src="/img/icon-bathroom.png" alt="icon-construction" />
                  </div>
                  <p className="detail-title">
                    <span className="font-semibold">1</span>Baño
                  </p>
                </div>
              </div>
              <div className="col-span-1 space-y-4">
                {/* Patio Icon */}
                <div className="icon-wrapper">
                  <div className="icon-bg">
                    <img src="/img/icon-patio.png" alt="icon-patio" />
                  </div>
                  <p className="detail-title">
                    <span className="font-semibold">Patio</span>(Nivel 1)
                  </p>
                </div>
                {/* Patio Icon */}
                <div className="icon-wrapper">
                  <div className="icon-bg">
                    <img src="/img/icon-rooftop.png" alt="icon-consrooftop" />
                  </div>
                  <p className="detail-title">
                    <span className="font-semibold">Terraza</span>(Nivel 2)
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Details */}
          <div className="block space-y-4">
            <p className="text-2xl text-black font-semibold text-center md:text-start">Acabados</p>
            <div className="w-full grid grid-cols-1 md:grid-cols-2 space-y-6">
              <div className="col-span-1 space-y-6">
                {/* A/C Icon */}
                <div className="icon-wrapper">
                  <div>
                    <img
                      src="/img/icon-ac.png"
                      alt="icon-ac"
                      className="icon"
                    />
                  </div>
                  <p className="detail-title">Preparacion para A/C</p>
                </div>
                {/* Paint Icon */}
                <div className="icon-wrapper">
                  <div>
                    <img
                      src="/img/icon-paint.png"
                      alt="icon-paint"
                      className="icon"
                    />
                  </div>
                  <p className="detail-title">Preparacion para A/C</p>
                </div>
              </div>
              <div className="col-span-1 space-y-6">
                {/* Floor Icon */}
                <div className="icon-wrapper">
                  <div>
                    <img
                      src="/img/icon-floor.png"
                      alt="icon-floor"
                      className="icon"
                    />
                  </div>
                  <div className="block space-y-0.5">
                    <p className="detail-title">Loseta tipo ceramica</p>
                    <p className="text-xs text-black">Modelo Agape blanco</p>
                  </div>
                </div>
                {/* Floor Icon */}
                <div className="icon-wrapper">
                  <div>
                    <img
                      src="/img/icon-floor.png"
                      alt="icon-floor"
                      className="icon"
                    />
                  </div>
                  <div className="block space-y-0.5">
                    <p className="detail-title">Loseta tipo ceramica en Regaderas</p>
                    <p className="text-xs text-black">Modelo Soul amanpuri blanco</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-1 w-full py-8 justify-items-center">
          <img
            src="https://res.cloudinary.com/dwjc5oivl/image/upload/v1750881371/punto-sur-model-b-ambient-plant_hzqxal.png"
            className="h-[26.25rem] md:hidden"
          />
          <img
            src="https://res.cloudinary.com/dwjc5oivl/image/upload/v1750891025/punto-sur-model-b-ambient-plant-tablet_n0rewn.png"
            alt=""
            className="hidden md:block h-[20rem]"
          />
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
