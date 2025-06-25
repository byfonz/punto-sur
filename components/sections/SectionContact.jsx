import React from "react";
import Form from "../Form";

const SectionContact = () => {
  return (
    <div className="w-full py-10 justify-items-center justify-between bg-[url(/img/fachade-02.png)]">
      <div className="grid grid-cols md:grid-cols-2 container px-6 md:px-8 gap-x-10 space-y-8 justify-items-center justify-between">
        <div className="col-span-1 w-full h-full place-items-center items-center">
          <h4 className="h-full text-2xl">
            Agenda tu cita y conoce el{" "}
            <span className="font-semibold text-primary">Modelo B</span> con{" "}
            <span className="font-semibold text-primary">
              15% de descuento.
            </span>
          </h4>
        </div>
        <div className="w-full col-span-1">
            <Form />
        </div>
      </div>
    </div>
  );
};

export default SectionContact;
