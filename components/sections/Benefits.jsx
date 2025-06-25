import React from "react";

const benefits = [
  {
    id: 1,
    title: "Pet Friendly",
    description: "Espacios cómodos para ti y tu mascota.",
    icon: "img/icon-pet-friendly.png",
  },
  {
    id: 2,
    title: "Ubicación Estratégica",
    description: "En zona de alto crecimiento al sur de Mexicali.",
    icon: "img/icon-location.png",
  },
  {
    id: 3,
    title: "Domótica integrada",
    description: "Controla luz, clima y seguridad desde tu celular.",
    icon: "img/icon-smart.png",
  },
];

const Benefits = () => {
  return (
    <div className="w-full block justify-items-center items-start  bg-black">
      <div className="container px-6 md:px-6 lg:px-10 py-10 border-t boder-primary">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-3 pb-8 justify-between">
          <div className="col-span-1">
            <p>
              Por qué elegir{" "}
              <span className="font-semibold uppercase text-primary">
                Punto Sur
              </span>
            </p>
          </div>
          <div className="col-span-1">
            <h3 className="text-4xl font-medium">
              Combina diseño moderno, ubicación estratégica y amenidades
              exclusivas en un desarrollo{" "}
              <span className="text-black bg-primary">
                pensado para vivir bien o invertir con seguridad.
              </span>
            </h3>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-4 border-t border-primary">
          {benefits.map((item) => (
            <div
              key={item.id}
              className="col-span-1 pt-6 space-x-2.5 justify-items-center  items-center"
            >
              <div className="block w-full space-y-2 justify-items-center">
                <div className="w-18 h-18 justify-items-center place-content-center rounded-full border border-primary">
                  <img src={`${item.icon}`} className="h-8" />
                </div>
                <div className="block space-y-1 justify-items-center">
                  <p className="benefit-title">{item.title}</p>
                  <p className="benefit-description">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Benefits;
